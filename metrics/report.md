# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,697 | 0.8% | 36 | 4,724 | 6 | 7.0 |
| Last 30 days | 4,128 | 3.2% | 90 | 5,108 | 9 | 10.0 |
| Last year | 4,938 | 4% | 118 | 10,246 | 10 | 11.1 |
| All time | 4,938 | 4% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,740 |
| `failed` | 147 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

742 sessions.

**Ran to an end without a report:** 166 of 739 sessions whose last run the core recorded as `completed` — 22.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**504,670,447 tokens** over 959 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the 937 of 959 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 285,664 | 1,164,241 | 3,909,043 | 9,592,390 | 504,670,447 |
| messages per session | 43 | 118 | 242 | 345 | 42,087 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 245 | 33% |
| `reviewer` | 245 | 33% |
| `atomaton` | 185 | 24.9% |
| `architect` | 66 | 8.9% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,989 | 259 | 116 | 4.3% |
| `read` | 2,832 | 95 | 6 | 3.4% |
| `grep` | 1,893 | 170 | 7 | 9% |
| `edit` | 731 | 19 | 1 | 2.6% |
| `check_merge_readiness` | 486 | 12 | 1 | 2.5% |
| `create_pr` | 446 | 138 | 3 | 30.9% |
| `commit_and_push` | 434 | 37 | 2 | 8.5% |
| `load_skill` | 305 | 8 | 3 | 2.6% |
| `get_issue_comments` | 235 | 8 | 2 | 3.4% |
| `request_close_issue` | 233 | 2 | 0 | 0.9% |
| `get_issue` | 226 | 2 | 0 | 0.9% |
| `get_pr` | 202 | 7 | 2 | 3.5% |
| `merge_pr` | 191 | 1 | 0 | 0.5% |
| `write` | 170 | 3 | 0 | 1.8% |
| `merge_base_into_branch` | 168 | 49 | 9 | 29.2% |
| `create_sub_issue` | 163 | 7 | 2 | 4.3% |
| `search_issues` | 157 | 1 | 0 | 0.6% |
| `delegate` | 155 | 1 | 0 | 0.6% |
| `get_job_log` | 153 | 9 | 1 | 5.9% |
| `get_pr_diff` | 150 | 4 | 0 | 2.7% |
| `search_code` | 148 | 0 | 0 | 0% |
| `fetch` | 143 | 4 | 0 | 2.8% |
| `get_workflow_run` | 138 | 2 | 3 | 1.4% |
| `list_workflow_runs` | 138 | 2 | 0 | 1.4% |
| `get_branch` | 135 | 4 | 0 | 3% |
| `get_check_runs` | 114 | 3 | 0 | 2.6% |
| `launch_sub_agent` | 110 | 14 | 1 | 12.7% |
| `glob` | 92 | 3 | 0 | 3.3% |
| `update_pr` | 77 | 3 | 0 | 3.9% |
| `delegate_readonly_large` | 63 | 0 | 0 | 0% |
| `delegate_large` | 61 | 0 | 0 | 0% |
| `list` | 55 | 2 | 0 | 3.6% |
| `delegate_readonly` | 47 | 0 | 0 | 0% |
| `create_root_issue` | 39 | 0 | 0 | 0% |
| `list_prs` | 30 | 0 | 0 | 0% |
| `reload_environment` | 25 | 5 | 0 | 20% |
| `sync_branch` | 25 | 8 | 0 | 32% |
| `get_pr_reviews` | 16 | 1 | 0 | 6.3% |
| `search_remote_code` | 13 | 6 | 0 | 46.2% |
| `render` | 9 | 0 | 0 | 0% |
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
| `other` | 4,186 | 69.9% |
| `edit` | 930 | 15.5% |
| `open` | 402 | 6.7% |
| `search` | 331 | 5.5% |
| `verify` | 140 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 160 | 52.5% |
| `conventions` | 125 | 41% |
| `invariant-shape` | 12 | 3.9% |
| `reference-repos` | 3 | 1% |
| `web-search` | 2 | 0.7% |
| `agent-prompt-surface` | 1 | 0.3% |
| `environment` | 1 | 0.3% |
| `vector-design` | 1 | 0.3% |

## Last 30 days

1,821 sessions.

**Ran to an end without a report:** 488 of 1,779 sessions whose last run the core recorded as `completed` — 27.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,713,002,805 tokens** over 2,013 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 1,990 of 2,013 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,522 | 3,168,414 | 9,765,436 | 35,882,108 | 2,713,002,805 |
| messages per session | 77 | 222 | 340 | 598 | 184,343 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 641 | 35.2% |
| `engineer` | 612 | 33.6% |
| `atomaton` | 483 | 26.5% |
| `architect` | 77 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,028 | 867 | 525 | 2.5% |
| `read` | 20,327 | 232 | 20 | 1.1% |
| `grep` | 10,484 | 269 | 26 | 2.6% |
| `edit` | 5,806 | 141 | 1 | 2.4% |
| `load_skill` | 1,546 | 8 | 3 | 0.5% |
| `fetch` | 1,422 | 100 | 1 | 7% |
| `check_merge_readiness` | 1,305 | 22 | 1 | 1.7% |
| `get_issue_comments` | 1,225 | 9 | 3 | 0.7% |
| `get_pr` | 1,181 | 12 | 4 | 1% |
| `commit_and_push` | 1,176 | 90 | 2 | 7.7% |
| `get_check_runs` | 1,118 | 40 | 0 | 3.6% |
| `get_issue` | 1,057 | 3 | 2 | 0.3% |
| `create_pr` | 958 | 193 | 3 | 20.1% |
| `write` | 778 | 13 | 0 | 1.7% |
| `get_branch` | 679 | 8 | 0 | 1.2% |
| `get_pr_diff` | 647 | 5 | 0 | 0.8% |
| `list` | 616 | 6 | 0 | 1% |
| `glob` | 599 | 3 | 1 | 0.5% |
| `request_close_issue` | 594 | 6 | 0 | 1% |
| `merge_pr` | 516 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 469 | 1 | 0 | 0.2% |
| `search_issues` | 421 | 1 | 0 | 0.2% |
| `search_code` | 404 | 0 | 2 | 0% |
| `create_sub_issue` | 313 | 12 | 2 | 3.8% |
| `update_pr` | 292 | 22 | 0 | 7.5% |
| `list_pr_review_comments` | 250 | 0 | 1 | 0% |
| `merge_base_into_branch` | 250 | 54 | 9 | 21.6% |
| `delegate` | 210 | 3 | 0 | 1.4% |
| `launch_sub_agent` | 196 | 16 | 1 | 8.2% |
| `get_job_log` | 153 | 9 | 1 | 5.9% |
| `list_prs` | 144 | 0 | 4 | 0% |
| `get_workflow_run` | 138 | 2 | 3 | 1.4% |
| `list_workflow_runs` | 138 | 2 | 0 | 1.4% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 117 | 34 | 0 | 29.1% |
| `delegate_readonly` | 100 | 0 | 0 | 0% |
| `delegate_large` | 90 | 3 | 0 | 3.3% |
| `create_root_issue` | 85 | 1 | 0 | 1.2% |
| `delegate_readonly_large` | 80 | 0 | 0 | 0% |
| `sync_branch` | 60 | 22 | 0 | 36.7% |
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
| `other` | 24,756 | 72.8% |
| `edit` | 3,834 | 11.3% |
| `search` | 2,796 | 8.2% |
| `open` | 1,503 | 4.4% |
| `verify` | 1,139 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 791 | 51.2% |
| `japanese` | 682 | 44.1% |
| `invariant-shape` | 27 | 1.7% |
| `web-search` | 16 | 1% |
| `project/conventions` | 9 | 0.6% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,133 sessions.

**Ran to an end without a report:** 544 of 2,078 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,845,482,447 tokens** over 2,415 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,390 of 2,415 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,627,295 | 11,979,849 | 73,718,100 | 3,845,482,447 |
| messages per session | 84 | 237 | 401 | 731 | 237,015 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 771 | 36.1% |
| `engineer` | 713 | 33.4% |
| `atomaton` | 563 | 26.4% |
| `architect` | 78 | 3.7% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,438 | 1,038 | 647 | 2.4% |
| `read` | 26,710 | 266 | 20 | 1% |
| `grep` | 15,419 | 381 | 46 | 2.5% |
| `edit` | 8,001 | 176 | 1 | 2.2% |
| `fetch` | 2,476 | 198 | 1 | 8% |
| `load_skill` | 1,638 | 17 | 3 | 1% |
| `get_issue_comments` | 1,585 | 9 | 13 | 0.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,539 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,519 | 22 | 1 | 1.4% |
| `get_check_runs` | 1,468 | 53 | 0 | 3.6% |
| `get_issue` | 1,422 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,376 | 100 | 2 | 7.3% |
| `create_pr` | 1,132 | 249 | 3 | 22% |
| `list` | 1,003 | 11 | 0 | 1.1% |
| `write` | 978 | 15 | 0 | 1.5% |
| `glob` | 924 | 4 | 2 | 0.4% |
| `get_branch` | 891 | 8 | 0 | 0.9% |
| `get_pr_diff` | 788 | 8 | 0 | 1% |
| `request_close_issue` | 700 | 7 | 0 | 1% |
| `merge_pr` | 584 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 556 | 1 | 0 | 0.2% |
| `search_issues` | 553 | 1 | 3 | 0.2% |
| `search_code` | 456 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 292 | 22 | 0 | 7.5% |
| `merge_base_into_branch` | 254 | 54 | 9 | 21.3% |
| `delegate` | 239 | 3 | 0 | 1.3% |
| `launch_sub_agent` | 222 | 18 | 1 | 8.1% |
| `list_prs` | 211 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `get_job_log` | 153 | 9 | 1 | 5.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_workflow_run` | 138 | 2 | 3 | 1.4% |
| `list_workflow_runs` | 138 | 2 | 0 | 1.4% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 129 | 0 | 0 | 0% |
| `create_root_issue` | 119 | 2 | 0 | 1.7% |
| `delegate_large` | 98 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 87 | 0 | 3 | 0% |
| `sync_branch` | 76 | 29 | 0 | 38.2% |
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
| `other` | 31,464 | 74.1% |
| `edit` | 4,490 | 10.6% |
| `search` | 3,329 | 7.8% |
| `open` | 1,771 | 4.2% |
| `verify` | 1,384 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 791 | 42.8% |
| `japanese` | 682 | 36.9% |
| `project/conventions` | 241 | 13% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 27 | 1.5% |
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

2,256 sessions.

**Ran to an end without a report:** 544 of 2,078 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,845,482,447 tokens** over 2,415 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,390 of 2,415 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,627,295 | 11,979,849 | 73,718,100 | 3,845,482,447 |
| messages per session | 79 | 234 | 400 | 731 | 237,527 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 802 | 35.5% |
| `reviewer` | 780 | 34.6% |
| `atomaton` | 587 | 26% |
| `architect` | 78 | 3.5% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,438 | 1,038 | 647 | 2.4% |
| `read` | 26,710 | 266 | 20 | 1% |
| `grep` | 15,419 | 381 | 46 | 2.5% |
| `edit` | 8,001 | 176 | 1 | 2.2% |
| `fetch` | 2,476 | 198 | 1 | 8% |
| `load_skill` | 1,638 | 17 | 3 | 1% |
| `get_issue_comments` | 1,585 | 9 | 13 | 0.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,539 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,519 | 22 | 1 | 1.4% |
| `get_check_runs` | 1,468 | 53 | 0 | 3.6% |
| `get_issue` | 1,422 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,376 | 100 | 2 | 7.3% |
| `create_pr` | 1,132 | 249 | 3 | 22% |
| `list` | 1,003 | 11 | 0 | 1.1% |
| `write` | 978 | 15 | 0 | 1.5% |
| `glob` | 924 | 4 | 2 | 0.4% |
| `get_branch` | 891 | 8 | 0 | 0.9% |
| `get_pr_diff` | 788 | 8 | 0 | 1% |
| `request_close_issue` | 700 | 7 | 0 | 1% |
| `merge_pr` | 584 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 556 | 1 | 0 | 0.2% |
| `search_issues` | 553 | 1 | 3 | 0.2% |
| `search_code` | 456 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 292 | 22 | 0 | 7.5% |
| `merge_base_into_branch` | 254 | 54 | 9 | 21.3% |
| `delegate` | 239 | 3 | 0 | 1.3% |
| `launch_sub_agent` | 222 | 18 | 1 | 8.1% |
| `list_prs` | 211 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `get_job_log` | 153 | 9 | 1 | 5.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_workflow_run` | 138 | 2 | 3 | 1.4% |
| `list_workflow_runs` | 138 | 2 | 0 | 1.4% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 129 | 0 | 0 | 0% |
| `create_root_issue` | 119 | 2 | 0 | 1.7% |
| `delegate_large` | 98 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 87 | 0 | 3 | 0% |
| `sync_branch` | 76 | 29 | 0 | 38.2% |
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
| `other` | 31,464 | 74.1% |
| `edit` | 4,490 | 10.6% |
| `search` | 3,329 | 7.8% |
| `open` | 1,771 | 4.2% |
| `verify` | 1,384 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 791 | 42.8% |
| `japanese` | 682 | 36.9% |
| `project/conventions` | 241 | 13% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 27 | 1.5% |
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
| 2026-12-23 | `github` | 7 | 3 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `github` | 3 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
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
| **Atomaton Runner** | (all) | 1171 |
| Atomaton Runner | `api graphql` | 571 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 112 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 95 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 91 |
| Atomaton Runner | `run list` | 67 |
| Atomaton Runner | `pr view` | 44 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 20 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 19 |
| Atomaton Runner | `api rate_limit` | 12 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 12 |
| Atomaton Runner | `label create` | 12 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 10 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 10 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 10 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 8 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 8 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Runner | `api repos/:repo/collaborators` | 6 |
| Atomaton Runner | `api repos/:repo/commits/1d7784ac237ea793fd7cf3da3fe3586bdd618ea5/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 6 |
| Atomaton Runner | `pr list` | 6 |
| Atomaton Runner | `api repos/:repo/commits/6694d11ae0b47a4ef477644091f214c44dd16a65/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/b00c39cf7cf81c432e93cf981a5d0b7759d772f6/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 5 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 5 |
| Atomaton Runner | `api repos/:repo/commits/e77dd16babd4ee2abf57f54b1d920a6697f30896/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...1d7784ac237ea793fd7cf3da3fe3586bdd618ea5` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...6694d11ae0b47a4ef477644091f214c44dd16a65` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...b00c39cf7cf81c432e93cf981a5d0b7759d772f6` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...e77dd16babd4ee2abf57f54b1d920a6697f30896` | 2 |
| Atomaton Runner | `workflow run` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2109` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2123` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| **Atomaton Validate PR** | (all) | 671 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 490 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 40 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 34 |
| Atomaton Validate PR | `run list` | 20 |
| Atomaton Validate PR | `pr view` | 18 |
| Atomaton Validate PR | `api graphql` | 17 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 10 |
| Atomaton Validate PR | `workflow run` | 8 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/b00c39cf7cf81c432e93cf981a5d0b7759d772f6/check-runs` | 3 |
| Atomaton Validate PR | `workflow view` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/e77dd16babd4ee2abf57f54b1d920a6697f30896/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Validate PR | `label create` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/0ffbaff8f7fa529ca49fb7055e0b25a18039fdac/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/17e57c4294329cf63eef5c8b8b28cea74ba7af9d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/1d7784ac237ea793fd7cf3da3fe3586bdd618ea5/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/44b137ce43b456af7c0ebd6f815d80081f91fa6f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/6694d11ae0b47a4ef477644091f214c44dd16a65/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |
| **Atomaton Entry** | (all) | 376 |
| Atomaton Entry | `api graphql` | 210 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 42 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 38 |
| Atomaton Entry | `api repos/:repo/actions/artifacts/:n/zip` | 28 |
| Atomaton Entry | `run list` | 24 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Entry | `api rate_limit` | 4 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Entry | `label create` | 4 |
| Atomaton Entry | `api repos/:repo/actions/artifacts` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Entry | `api repos/:repo/issues/comments` | 2 |
| Atomaton Entry | `pr list` | 2 |
| Atomaton Entry | `workflow run` | 2 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2133` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2134` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 156 |
| Atomaton Sub-Issue Closed | `api graphql` | 104 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 22 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 16 |
| Atomaton Sub-Issue Closed | `pr list` | 5 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2116` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2129` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2131` | 1 |
| **Atomaton Run Watch** | (all) | 127 |
| Atomaton Run Watch | `run list` | 40 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 24 |
| Atomaton Run Watch | `api graphql` | 20 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 16 |
| Atomaton Run Watch | `api rate_limit` | 12 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Run Watch | `label create` | 4 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Run Watch | `pr view` | 2 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/44b137ce43b456af7c0ebd6f815d80081f91fa6f/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/b00c39cf7cf81c432e93cf981a5d0b7759d772f6/check-runs` | 1 |
| **Atomaton Manual Comment** | (all) | 56 |
| Atomaton Manual Comment | `run list` | 18 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 13 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 8 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 4 |
| Atomaton Manual Comment | `api graphql` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| **Atomaton PR Closed** | (all) | 42 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 12 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 9 |
| Atomaton PR Closed | `api graphql` | 8 |
| Atomaton PR Closed | `pr view` | 4 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton PR Closed | `workflow run` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/6694d11ae0b47a4ef477644091f214c44dd16a65/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/e77dd16babd4ee2abf57f54b1d920a6697f30896/check-runs` | 1 |
| Atomaton PR Closed | `issue comment` | 1 |
| **Atomaton Deploy** | (all) | 8 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 4 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/0298a5a562cedd0d5c89306a1e84c4451d25c86c...a43a6e4d52305f6ccd855d653a0fb8440ee7e9b7` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/a43a6e4d52305f6ccd855d653a0fb8440ee7e9b7...d651686535df894fe5416a984036792705877091` | 1 |
| **Atomaton Patrol** | (all) | 4 |
| Atomaton Patrol | `api rate_limit` | 4 |
| **Atomaton Deploy Entry** | (all) | 2 |
| Atomaton Deploy Entry | `workflow run` | 2 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 4649 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 20:00 | 36 | 6604 | Atomaton Run Watch: 100, Atomaton Check: 1694, Atomaton Entry: 697, Atomaton Runner: 3729, Atomaton Validate PR: 312, Atomaton Manual Comment: 59, Atomaton Patrol: 11, Atomaton New Release: 2 |
| 2026-12-22 21:00 | 53 | 11879 | Atomaton Validate PR: 738, Atomaton Runner: 8044, Atomaton Check: 2373, Atomaton Run Watch: 134, Atomaton Manual Comment: 248, Atomaton Deploy: 64, Atomaton Update: 191, Atomaton PR Closed: 9, Atomaton Patrol: 6, Atomaton Sub-Issue Closed: 69, Atomaton Deploy Entry: 1, Atomaton New Release: 2 |
| 2026-12-22 22:00 | 25 | 5254 | Atomaton Sub-Issue Closed: 20, Atomaton Manual Comment: 38, Atomaton Validate PR: 400, Atomaton Run Watch: 43, Atomaton Runner: 3368, Atomaton Deploy: 4, Atomaton Check: 1356, Atomaton Entry: 3, Atomaton Patrol: 11, Atomaton PR Closed: 9, Atomaton Deploy Entry: 1, Atomaton New Release: 1 |
| 2026-12-22 23:00 | 24 | 3905 | Atomaton Runner: 2907, Atomaton Patrol: 6, Atomaton Validate PR: 153, Atomaton Check: 337, Atomaton Entry: 326, Atomaton Sub-Issue Closed: 118, Atomaton New Release: 1, Atomaton Run Watch: 39, Atomaton Manual Comment: 18 |
| 2026-12-23 00:00 | 68 | 9631 | Atomaton Validate PR: 606, Atomaton Run Watch: 121, Atomaton Check: 3390, Atomaton Manual Comment: 368, Atomaton Patrol: 6, Atomaton Entry: 329, Atomaton Runner: 4752, Atomaton New Release: 2, Atomaton Deploy: 3, Atomaton Sub-Issue Closed: 54 |
| 2026-12-23 01:00 | 45 | 3632 | Atomaton Patrol: 4, Atomaton Check: 1017, Atomaton Validate PR: 671, Atomaton New Release: 2, Atomaton Runner: 1171, Atomaton Entry: 376, Atomaton Sub-Issue Closed: 156, Atomaton PR Closed: 42, Atomaton Deploy: 8, Atomaton Deploy Entry: 2, Atomaton Run Watch: 127, Atomaton Manual Comment: 56 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51220877261#1** |  |  | 73 |  |
| 51220877261 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2129` | 1 |  |
| 51220877261 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |
| 51220877261 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 7 |  |
| 51220877261 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 3 |  |
| 51220877261 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51220877261 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 2 |  |
| 51220877261 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |
| 51220877261 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51220877261 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51220877261 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 42 |  |
| 51220877261 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 8 |  |
| 51220877261 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues` | 2 |  |
| **51220884180#1** |  |  | 71 |  |
| 51220884180 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2131` | 1 |  |
| 51220884180 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |
| 51220884180 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |
| 51220884180 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51220884180 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51220884180 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 7 |  |
| 51220884180 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 3 |  |
| 51220884180 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51220884180 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 2 |  |
| 51220884180 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 42 |  |
| 51220884180 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51220884180 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues` | 2 |  |
| **51220901954#1** |  |  | 22 |  |
| 51220901954 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51220901954 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/6694d11ae0b47a4ef477644091f214c44dd16a65/check-runs` | 1 |  |
| 51220901954 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51220901954 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |
| 51220901954 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |
| 51220901954 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51220901954 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 3 |  |
| 51220901954 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |
| 51220901954 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |
| 51220901954 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |
| 51220901954 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |
| 51220901954 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51220901954 | Atomaton PR Closed / stop-run | `issue comment` | 1 |  |
| 51220901954 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |
| **51220916848#1** |  |  | 20 |  |
| 51220916848 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51220916848 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51220916848 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/e77dd16babd4ee2abf57f54b1d920a6697f30896/check-runs` | 1 |  |
| 51220916848 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51220916848 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |
| 51220916848 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |
| 51220916848 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51220916848 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 3 |  |
| 51220916848 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |
| 51220916848 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |
| 51220916848 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |
| 51220916848 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |
| **51220902154#1** |  |  | 1 |  |
| 51220902154 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |
| **51219598591#1** |  |  | 197 | 144 |
| 51219598591 | Atomaton Runner / run | `api graphql` | 93 |  |
| 51219598591 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51219598591 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 15 |  |
| 51219598591 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 14 |  |
| 51219598591 | Atomaton Runner / run | `run list` | 12 |  |
| 51219598591 | Atomaton Runner / run | `pr view` | 11 |  |
| 51219598591 | Atomaton Runner / run | `api repos/:repo/commits/b00c39cf7cf81c432e93cf981a5d0b7759d772f6/check-runs` | 5 |  |
| 51219598591 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51219598591 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51219598591 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51219598591 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51219598591 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51219598591 | Atomaton Runner / run | `api repos/:repo/compare/main...b00c39cf7cf81c432e93cf981a5d0b7759d772f6` | 2 |  |
| 51219598591 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51219598591 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51219598591 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51219598591 | Atomaton Runner / run | `label create` | 2 |  |
| 51219598591 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51219598591 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51219598591 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51219598591 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51219598591 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51219598591 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51219598591 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51219598591 | Atomaton Runner / run | `pr list` | 1 |  |
| **51220874850#1** |  |  | 18 |  |
| 51220874850 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51220874850 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51220874850 | Atomaton Manual Comment / parse | `api graphql` | 2 |  |
| 51220874850 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51220874850 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51220874850 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51220874850 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51220874850 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51220874850 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51220874850 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51220874850 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51220954220#1** |  |  | 4 |  |
| 51220954220 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/0298a5a562cedd0d5c89306a1e84c4451d25c86c...a43a6e4d52305f6ccd855d653a0fb8440ee7e9b7` | 1 |  |
| 51220954220 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| 51220954220 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |
| 51220954220 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| **51220884597#1** |  |  | 18 |  |
| 51220884597 | Atomaton Manual Comment / parse | `run list` | 8 |  |
| 51220884597 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51220884597 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51220884597 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51220884597 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |
| **51220923646#1** |  |  | 23 | 9 |
| 51220923646 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51220923646 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51220923646 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51220923646 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51220923646 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51220923646 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51220923646 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51220916931#1** |  |  | 1 |  |
| 51220916931 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |
| **51220972099#1** |  |  | 23 | 4 |
| 51220972099 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51220972099 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51220972099 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51220972099 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51220972099 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51220972099 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51220972099 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51220938469#1** |  |  | 25 |  |
| 51220938469 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51220938469 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51220938469 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51220938469 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51220938469 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51220938469 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51220938469 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51220938469 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51220938469 | Atomaton Validate PR / validate | `api repos/:repo/commits/44b137ce43b456af7c0ebd6f815d80081f91fa6f/check-runs` | 1 |  |
| 51220938469 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51220938469 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51220987139#1** |  |  | 25 | 14 |
| 51220987139 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51220987139 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51220987139 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51220987139 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51220987139 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51220987139 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51220987139 | Atomaton Run Watch / watch | `api repos/:repo/commits/44b137ce43b456af7c0ebd6f815d80081f91fa6f/check-runs` | 1 |  |
| 51220987139 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51220987139 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51220987139 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51220987139 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51221010736#1** |  |  | 16 | 3 |
| 51221010736 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51221010736 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51221010736 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51221010736 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51221010736 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| **51221010562#1** |  |  | 4 |  |
| 51221010562 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/a43a6e4d52305f6ccd855d653a0fb8440ee7e9b7...d651686535df894fe5416a984036792705877091` | 1 |  |
| 51221010562 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| 51221010562 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |
| 51221010562 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| **51222045169#1** |  |  | 5 |  |
| 51222045169 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51222045169 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51222045169 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51222045894#1** |  |  | 12 |  |
| 51222045894 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2116` | 1 |  |
| 51222045894 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51222045894 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |
| 51222045894 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |
| 51222045894 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51222045894 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |
| 51222045894 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |
| 51222045894 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |
| **51222122334#1** |  |  | 16 | 0 |
| 51222122334 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51222122334 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51222122334 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51222122334 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51222122334 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| **51220947351#1** |  |  | 204 | 449 |
| 51220947351 | Atomaton Runner / run | `api graphql` | 99 |  |
| 51220947351 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 50 |  |
| 51220947351 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |
| 51220947351 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 13 |  |
| 51220947351 | Atomaton Runner / run | `run list` | 8 |  |
| 51220947351 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51220947351 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51220947351 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51220947351 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51220947351 | Atomaton Runner / run | `label create` | 2 |  |
| 51220947351 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51220947351 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51220947351 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2109` | 1 |  |
| 51220947351 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51220947351 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51220947351 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51220947351 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51220947351 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51220947351 | Atomaton Runner / run | `pr list` | 1 |  |
