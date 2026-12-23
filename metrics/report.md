# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,661 | 0.8% | 35 | 4,724 | 6 | 7.0 |
| Last 30 days | 4,097 | 3.2% | 90 | 5,108 | 9 | 10.0 |
| Last year | 4,902 | 4% | 118 | 10,246 | 10 | 11.1 |
| All time | 4,902 | 4% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,704 |
| `failed` | 147 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

726 sessions.

**Ran to an end without a report:** 163 of 723 sessions whose last run the core recorded as `completed` — 22.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**483,207,928 tokens** over 934 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.9% of that prompt was served from cache**, over the 912 of 934 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 275,215 | 1,139,278 | 3,909,043 | 9,592,390 | 483,207,928 |
| messages per session | 43 | 119 | 242 | 345 | 40,854 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 241 | 33.2% |
| `reviewer` | 240 | 33.1% |
| `atomaton` | 181 | 24.9% |
| `architect` | 63 | 8.7% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,932 | 257 | 114 | 4.3% |
| `read` | 2,696 | 92 | 6 | 3.4% |
| `grep` | 1,791 | 164 | 7 | 9.2% |
| `edit` | 728 | 19 | 1 | 2.6% |
| `check_merge_readiness` | 467 | 11 | 2 | 2.4% |
| `create_pr` | 442 | 138 | 3 | 31.2% |
| `commit_and_push` | 419 | 28 | 2 | 6.7% |
| `load_skill` | 281 | 7 | 3 | 2.5% |
| `request_close_issue` | 230 | 2 | 0 | 0.9% |
| `get_issue_comments` | 213 | 7 | 2 | 3.3% |
| `get_issue` | 211 | 2 | 0 | 0.9% |
| `get_pr` | 196 | 7 | 2 | 3.6% |
| `merge_pr` | 190 | 1 | 0 | 0.5% |
| `write` | 168 | 3 | 0 | 1.8% |
| `create_sub_issue` | 159 | 7 | 2 | 4.4% |
| `merge_base_into_branch` | 157 | 44 | 10 | 28% |
| `delegate` | 150 | 1 | 0 | 0.7% |
| `get_job_log` | 149 | 9 | 1 | 6% |
| `search_code` | 147 | 0 | 0 | 0% |
| `get_pr_diff` | 140 | 4 | 0 | 2.9% |
| `fetch` | 138 | 4 | 0 | 2.9% |
| `search_issues` | 135 | 1 | 0 | 0.7% |
| `get_workflow_run` | 133 | 1 | 3 | 0.8% |
| `list_workflow_runs` | 126 | 2 | 0 | 1.6% |
| `get_branch` | 122 | 3 | 0 | 2.5% |
| `launch_sub_agent` | 109 | 14 | 1 | 12.8% |
| `get_check_runs` | 108 | 3 | 0 | 2.8% |
| `glob` | 86 | 3 | 0 | 3.5% |
| `update_pr` | 74 | 3 | 0 | 4.1% |
| `delegate_large` | 61 | 0 | 0 | 0% |
| `delegate_readonly_large` | 60 | 0 | 0 | 0% |
| `list` | 53 | 2 | 0 | 3.8% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `create_root_issue` | 33 | 0 | 0 | 0% |
| `list_prs` | 28 | 0 | 0 | 0% |
| `sync_branch` | 24 | 8 | 0 | 33.3% |
| `reload_environment` | 23 | 3 | 0 | 13% |
| `get_pr_reviews` | 14 | 1 | 0 | 7.1% |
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
| `other` | 4,144 | 69.9% |
| `edit` | 920 | 15.5% |
| `open` | 397 | 6.7% |
| `search` | 331 | 5.6% |
| `verify` | 140 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 143 | 50.9% |
| `conventions` | 120 | 42.7% |
| `invariant-shape` | 10 | 3.6% |
| `reference-repos` | 3 | 1.1% |
| `web-search` | 2 | 0.7% |
| `agent-prompt-surface` | 1 | 0.4% |
| `environment` | 1 | 0.4% |
| `vector-design` | 1 | 0.4% |

## Last 30 days

1,806 sessions.

**Ran to an end without a report:** 485 of 1,764 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,695,177,051 tokens** over 1,991 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 1,968 of 1,991 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,522 | 3,174,001 | 10,378,153 | 35,882,108 | 2,695,177,051 |
| messages per session | 77 | 223 | 340 | 598 | 183,213 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 637 | 35.3% |
| `engineer` | 608 | 33.7% |
| `atomaton` | 479 | 26.5% |
| `architect` | 74 | 4.1% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 33,971 | 865 | 523 | 2.5% |
| `read` | 20,214 | 229 | 20 | 1.1% |
| `grep` | 10,408 | 263 | 26 | 2.5% |
| `edit` | 5,803 | 141 | 1 | 2.4% |
| `load_skill` | 1,523 | 7 | 3 | 0.5% |
| `fetch` | 1,417 | 100 | 1 | 7.1% |
| `check_merge_readiness` | 1,287 | 21 | 2 | 1.6% |
| `get_issue_comments` | 1,205 | 8 | 3 | 0.7% |
| `get_pr` | 1,177 | 12 | 4 | 1% |
| `commit_and_push` | 1,161 | 81 | 2 | 7% |
| `get_check_runs` | 1,114 | 40 | 0 | 3.6% |
| `get_issue` | 1,042 | 3 | 2 | 0.3% |
| `create_pr` | 954 | 193 | 3 | 20.2% |
| `write` | 776 | 13 | 0 | 1.7% |
| `get_branch` | 668 | 7 | 0 | 1% |
| `get_pr_diff` | 638 | 5 | 0 | 0.8% |
| `list` | 614 | 6 | 0 | 1% |
| `glob` | 594 | 3 | 1 | 0.5% |
| `request_close_issue` | 591 | 6 | 0 | 1% |
| `merge_pr` | 515 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 469 | 1 | 0 | 0.2% |
| `search_code` | 403 | 0 | 2 | 0% |
| `search_issues` | 399 | 1 | 0 | 0.3% |
| `create_sub_issue` | 309 | 12 | 2 | 3.9% |
| `update_pr` | 289 | 22 | 0 | 7.6% |
| `list_pr_review_comments` | 250 | 0 | 1 | 0% |
| `merge_base_into_branch` | 239 | 49 | 10 | 20.5% |
| `delegate` | 205 | 3 | 0 | 1.5% |
| `launch_sub_agent` | 195 | 16 | 1 | 8.2% |
| `get_job_log` | 149 | 9 | 1 | 6% |
| `list_prs` | 142 | 0 | 4 | 0% |
| `get_workflow_run` | 133 | 1 | 3 | 0.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_workflow_runs` | 126 | 2 | 0 | 1.6% |
| `search_remote_code` | 117 | 34 | 0 | 29.1% |
| `delegate_readonly` | 99 | 0 | 0 | 0% |
| `delegate_large` | 90 | 3 | 0 | 3.3% |
| `create_root_issue` | 79 | 1 | 0 | 1.3% |
| `delegate_readonly_large` | 77 | 0 | 0 | 0% |
| `sync_branch` | 59 | 22 | 0 | 37.3% |
| `list_issues` | 38 | 2 | 0 | 5.3% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `reload_environment` | 25 | 3 | 0 | 12% |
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
| `other` | 24,714 | 72.8% |
| `edit` | 3,824 | 11.3% |
| `search` | 2,796 | 8.2% |
| `open` | 1,498 | 4.4% |
| `verify` | 1,139 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 786 | 51.6% |
| `japanese` | 665 | 43.7% |
| `invariant-shape` | 25 | 1.6% |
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

2,117 sessions.

**Ran to an end without a report:** 541 of 2,062 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,824,019,928 tokens** over 2,390 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,365 of 2,390 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,663,305 | 12,553,063 | 73,718,100 | 3,824,019,928 |
| messages per session | 84 | 238 | 401 | 731 | 235,782 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 766 | 36.2% |
| `engineer` | 709 | 33.5% |
| `atomaton` | 559 | 26.4% |
| `architect` | 75 | 3.5% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,381 | 1,036 | 645 | 2.4% |
| `read` | 26,574 | 263 | 20 | 1% |
| `grep` | 15,317 | 375 | 46 | 2.4% |
| `edit` | 7,998 | 176 | 1 | 2.2% |
| `fetch` | 2,471 | 198 | 1 | 8% |
| `load_skill` | 1,614 | 16 | 3 | 1% |
| `get_issue_comments` | 1,563 | 8 | 13 | 0.5% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,533 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,500 | 21 | 2 | 1.4% |
| `get_check_runs` | 1,462 | 53 | 0 | 3.6% |
| `get_issue` | 1,407 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,361 | 91 | 2 | 6.7% |
| `create_pr` | 1,128 | 249 | 3 | 22.1% |
| `list` | 1,001 | 11 | 0 | 1.1% |
| `write` | 976 | 15 | 0 | 1.5% |
| `glob` | 918 | 4 | 2 | 0.4% |
| `get_branch` | 878 | 7 | 0 | 0.8% |
| `get_pr_diff` | 778 | 8 | 0 | 1% |
| `request_close_issue` | 697 | 7 | 0 | 1% |
| `merge_pr` | 583 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 554 | 1 | 0 | 0.2% |
| `search_issues` | 531 | 1 | 3 | 0.2% |
| `search_code` | 455 | 0 | 2 | 0% |
| `create_sub_issue` | 331 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 289 | 22 | 0 | 7.6% |
| `merge_base_into_branch` | 243 | 49 | 10 | 20.2% |
| `delegate` | 234 | 3 | 0 | 1.3% |
| `launch_sub_agent` | 221 | 18 | 1 | 8.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 209 | 0 | 4 | 0% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `get_job_log` | 149 | 9 | 1 | 6% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_workflow_run` | 133 | 1 | 3 | 0.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 128 | 0 | 0 | 0% |
| `list_workflow_runs` | 126 | 2 | 0 | 1.6% |
| `create_root_issue` | 113 | 2 | 0 | 1.8% |
| `delegate_large` | 98 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 84 | 0 | 3 | 0% |
| `sync_branch` | 75 | 29 | 0 | 38.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 26 | 3 | 0 | 11.5% |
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
| `other` | 31,422 | 74.1% |
| `edit` | 4,480 | 10.6% |
| `search` | 3,329 | 7.9% |
| `open` | 1,766 | 4.2% |
| `verify` | 1,384 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 786 | 43.1% |
| `japanese` | 665 | 36.5% |
| `project/conventions` | 241 | 13.2% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 25 | 1.4% |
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

2,240 sessions.

**Ran to an end without a report:** 541 of 2,062 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,824,019,928 tokens** over 2,390 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,365 of 2,390 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,663,305 | 12,553,063 | 73,718,100 | 3,824,019,928 |
| messages per session | 79 | 234 | 400 | 731 | 236,294 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 798 | 35.6% |
| `reviewer` | 775 | 34.6% |
| `atomaton` | 583 | 26% |
| `architect` | 75 | 3.3% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,381 | 1,036 | 645 | 2.4% |
| `read` | 26,574 | 263 | 20 | 1% |
| `grep` | 15,317 | 375 | 46 | 2.4% |
| `edit` | 7,998 | 176 | 1 | 2.2% |
| `fetch` | 2,471 | 198 | 1 | 8% |
| `load_skill` | 1,614 | 16 | 3 | 1% |
| `get_issue_comments` | 1,563 | 8 | 13 | 0.5% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,533 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,500 | 21 | 2 | 1.4% |
| `get_check_runs` | 1,462 | 53 | 0 | 3.6% |
| `get_issue` | 1,407 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,361 | 91 | 2 | 6.7% |
| `create_pr` | 1,128 | 249 | 3 | 22.1% |
| `list` | 1,001 | 11 | 0 | 1.1% |
| `write` | 976 | 15 | 0 | 1.5% |
| `glob` | 918 | 4 | 2 | 0.4% |
| `get_branch` | 878 | 7 | 0 | 0.8% |
| `get_pr_diff` | 778 | 8 | 0 | 1% |
| `request_close_issue` | 697 | 7 | 0 | 1% |
| `merge_pr` | 583 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 554 | 1 | 0 | 0.2% |
| `search_issues` | 531 | 1 | 3 | 0.2% |
| `search_code` | 455 | 0 | 2 | 0% |
| `create_sub_issue` | 331 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 289 | 22 | 0 | 7.6% |
| `merge_base_into_branch` | 243 | 49 | 10 | 20.2% |
| `delegate` | 234 | 3 | 0 | 1.3% |
| `launch_sub_agent` | 221 | 18 | 1 | 8.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 209 | 0 | 4 | 0% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `get_job_log` | 149 | 9 | 1 | 6% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_workflow_run` | 133 | 1 | 3 | 0.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 128 | 0 | 0 | 0% |
| `list_workflow_runs` | 126 | 2 | 0 | 1.6% |
| `create_root_issue` | 113 | 2 | 0 | 1.8% |
| `delegate_large` | 98 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 84 | 0 | 3 | 0% |
| `sync_branch` | 75 | 29 | 0 | 38.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 26 | 3 | 0 | 11.5% |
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
| `other` | 31,422 | 74.1% |
| `edit` | 4,480 | 10.6% |
| `search` | 3,329 | 7.9% |
| `open` | 1,766 | 4.2% |
| `verify` | 1,384 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 786 | 43.1% |
| `japanese` | 665 | 36.5% |
| `project/conventions` | 241 | 13.2% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 25 | 1.4% |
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
| **Atomaton Runner** | (all) | 837 |
| Atomaton Runner | `api graphql` | 507 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 74 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 74 |
| Atomaton Runner | `run list` | 52 |
| Atomaton Runner | `pr view` | 18 |
| Atomaton Runner | `api rate_limit` | 10 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 10 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 10 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 9 |
| Atomaton Runner | `label create` | 9 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 7 |
| Atomaton Runner | `pr list` | 6 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 5 |
| Atomaton Runner | `api repos/:repo/collaborators` | 5 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 5 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 3 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/fa3cef9884dd49cc4faa7f5728c76c58bb608e6a/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Runner | `api repos/:repo/commits/7c2ce63d7365dd0beb340b4f6e1eccd2f5678474/check-runs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...fa3cef9884dd49cc4faa7f5728c76c58bb608e6a` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 2 |
| Atomaton Runner | `api repos/:repo/pulls` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 2 |
| Atomaton Runner | `api repos/:repo/commits/06d5304e4779c81265cb5c0650ad11d02a343b71/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/c490adad0351745ba574a9035902ca77347ca1f5/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...7c2ce63d7365dd0beb340b4f6e1eccd2f5678474` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2084` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2102` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2114` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Runner | `api repos/:repo/merges` | 1 |
| **Atomaton Manual Comment** | (all) | 345 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts/:n/zip` | 150 |
| Atomaton Manual Comment | `api graphql` | 99 |
| Atomaton Manual Comment | `run list` | 22 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 19 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 16 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 13 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2030` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| **Atomaton Check** | (all) | 337 |
| Atomaton Check | `run list` | 122 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 88 |
| Atomaton Check | `api graphql` | 27 |
| Atomaton Check | `issue list` | 21 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 18 |
| Atomaton Check | `api repos/:repo/issues/:n` | 18 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 8 |
| Atomaton Check | `pr list` | 8 |
| Atomaton Check | `api repos/:repo/collaborators` | 7 |
| Atomaton Check | `issue create` | 7 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 2 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 2 |
| Atomaton Check | `workflow run` | 2 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 1 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 1 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 1 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 1 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton Check | `issue close` | 1 |
| Atomaton Check | `issue comment` | 1 |
| **Atomaton Validate PR** | (all) | 121 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 71 |
| Atomaton Validate PR | `pr view` | 14 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 7 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 4 |
| Atomaton Validate PR | `release download` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...7c2ce63d7365dd0beb340b4f6e1eccd2f5678474` | 3 |
| Atomaton Validate PR | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...fa3cef9884dd49cc4faa7f5728c76c58bb608e6a` | 3 |
| Atomaton Validate PR | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...ef161b1391620824f4fc5a1b8a1ebedf12a87264` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Validate PR | `api graphql` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/6493f69c6b11d5d75a764263eef1207152eace99/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ef161b1391620824f4fc5a1b8a1ebedf12a87264/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/1f448eb4c4513a62fd3106ac8ab664f7503e7171...4494aa500c81c3fc0b3322ec8a90ddd143eb913f` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/1f448eb4c4513a62fd3106ac8ab664f7503e7171...6493f69c6b11d5d75a764263eef1207152eace99` | 1 |
| Atomaton Validate PR | `workflow run` | 1 |
| **Atomaton Run Watch** | (all) | 55 |
| Atomaton Run Watch | `run list` | 17 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 8 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 7 |
| Atomaton Run Watch | `api graphql` | 4 |
| Atomaton Run Watch | `api rate_limit` | 4 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Run Watch | `label create` | 2 |
| Atomaton Run Watch | `pr view` | 2 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/7c2ce63d7365dd0beb340b4f6e1eccd2f5678474/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/ef161b1391620824f4fc5a1b8a1ebedf12a87264/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Run Watch | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Run Watch | `workflow run` | 1 |
| **Atomaton Patrol** | (all) | 6 |
| Atomaton Patrol | `api rate_limit` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 1 |
| **Atomaton Entry** | (all) | 3 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |

Total: 1704 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 19:00 | 22 | 6283 | Atomaton Deploy: 3, Atomaton Check: 1697, Atomaton Runner: 3579, Atomaton Validate PR: 265, Atomaton Manual Comment: 717, Atomaton Run Watch: 22 |
| 2026-12-22 20:00 | 34 | 6448 | Atomaton Run Watch: 100, Atomaton Check: 1694, Atomaton Entry: 697, Atomaton Runner: 3575, Atomaton Validate PR: 312, Atomaton Manual Comment: 59, Atomaton Patrol: 11 |
| 2026-12-22 21:00 | 53 | 11879 | Atomaton Validate PR: 738, Atomaton Runner: 8044, Atomaton Check: 2373, Atomaton Run Watch: 134, Atomaton Manual Comment: 248, Atomaton Deploy: 64, Atomaton Update: 191, Atomaton PR Closed: 9, Atomaton Patrol: 6, Atomaton Sub-Issue Closed: 69, Atomaton Deploy Entry: 1, Atomaton New Release: 2 |
| 2026-12-22 22:00 | 25 | 5254 | Atomaton Sub-Issue Closed: 20, Atomaton Manual Comment: 38, Atomaton Validate PR: 400, Atomaton Run Watch: 43, Atomaton Runner: 3368, Atomaton Deploy: 4, Atomaton Check: 1356, Atomaton Entry: 3, Atomaton Patrol: 11, Atomaton PR Closed: 9, Atomaton Deploy Entry: 1, Atomaton New Release: 1 |
| 2026-12-22 23:00 | 24 | 3905 | Atomaton Runner: 2907, Atomaton Patrol: 6, Atomaton Validate PR: 153, Atomaton Check: 337, Atomaton Entry: 326, Atomaton Sub-Issue Closed: 118, Atomaton New Release: 1, Atomaton Run Watch: 39, Atomaton Manual Comment: 18 |
| 2026-12-23 00:00 | 20 | 443 | Atomaton Validate PR: 38, Atomaton Check: 0, Atomaton Manual Comment: 345, Atomaton Patrol: 2, Atomaton Entry: 3, Atomaton Run Watch: 55 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51203453252#1** |  |  | 315 | 631 |
| 51203453252 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51203453252 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51203453252 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51203453252 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51203453252 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51203453252 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts/:n/zip` | 150 |  |
| 51203453252 | Atomaton Manual Comment / run | `api graphql` | 99 |  |
| 51203453252 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51203453252 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 13 |  |
| 51203453252 | Atomaton Manual Comment / run | `run list` | 8 |  |
| 51203453252 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts` | 6 |  |
| 51203453252 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51203453252 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |
| 51203453252 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51203453252 | Atomaton Manual Comment / run | `label create` | 2 |  |
| 51203453252 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |
| 51203453252 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2030` | 1 |  |
| 51203453252 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments` | 1 |  |
| 51203453252 | Atomaton Manual Comment / run | `pr list` | 1 |  |
| **51203614456#1** |  |  | 3 |  |
| 51203614456 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |
| 51203614456 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| **51203740782#1** |  |  | 15 |  |
| 51203740782 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51203740782 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51203740782 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51203740782 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51203740782 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51203740782 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51203740782 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51203740782 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51203740782 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51203793840#1** |  |  | 5 |  |
| 51203793840 | Atomaton Validate PR / machinery | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...7c2ce63d7365dd0beb340b4f6e1eccd2f5678474` | 1 |  |
| 51203793840 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| 51203793840 | Atomaton Validate PR / validate | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...7c2ce63d7365dd0beb340b4f6e1eccd2f5678474` | 1 |  |
| 51203793840 | Atomaton Validate PR / validate | `pr view` | 1 |  |
| 51203793840 | Atomaton Validate PR / validate | `release download` | 1 |  |
| **51203842430#1** |  |  | 30 | 16 |
| 51203842430 | Atomaton Run Watch / watch | `run list` | 9 |  |
| 51203842430 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51203842430 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51203842430 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51203842430 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51203842430 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51203842430 | Atomaton Run Watch / watch | `api repos/:repo/commits/7c2ce63d7365dd0beb340b4f6e1eccd2f5678474/check-runs` | 1 |  |
| 51203842430 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51203842430 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51203842430 | Atomaton Run Watch / watch | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51203842430 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51203842430 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51203842430 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| 51203842430 | Atomaton Run Watch / watch | `workflow run` | 1 |  |
| **51203963270#1** |  |  | 2 |  |
| 51203963270 | Atomaton Validate PR / machinery | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...7c2ce63d7365dd0beb340b4f6e1eccd2f5678474` | 1 |  |
| 51203963270 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| **51204106289#1** |  |  | 0 |  |
| **51204561126#1** |  |  | 0 |  |
| **51204625270#1** |  |  | 2 |  |
| 51204625270 | Atomaton Validate PR / machinery | `api repos/:repo/compare/1f448eb4c4513a62fd3106ac8ab664f7503e7171...4494aa500c81c3fc0b3322ec8a90ddd143eb913f` | 1 |  |
| 51204625270 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| **51204890955#1** |  |  | 0 |  |
| **51204847259#1** |  |  | 5 |  |
| 51204847259 | Atomaton Validate PR / machinery | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...fa3cef9884dd49cc4faa7f5728c76c58bb608e6a` | 1 |  |
| 51204847259 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| 51204847259 | Atomaton Validate PR / validate | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...fa3cef9884dd49cc4faa7f5728c76c58bb608e6a` | 1 |  |
| 51204847259 | Atomaton Validate PR / validate | `pr view` | 1 |  |
| 51204847259 | Atomaton Validate PR / validate | `release download` | 1 |  |
| **51205036474#1** |  |  | 0 |  |
| **51205165086#1** |  |  | 0 |  |
| **51204395439#1** |  |  | 2 | 103 |
| 51204395439 | Atomaton Patrol / patrol | `api rate_limit` | 2 |  |
| **51205395840#1** |  |  | 2 |  |
| 51205395840 | Atomaton Validate PR / machinery | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...fa3cef9884dd49cc4faa7f5728c76c58bb608e6a` | 1 |  |
| 51205395840 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| **51205703669#1** |  |  | 15 |  |
| 51205703669 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51205703669 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51205703669 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51205703669 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51205703669 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51205703669 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51205703669 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51205703669 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51205757784#1** |  |  | 22 |  |
| 51205757784 | Atomaton Validate PR / machinery | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...ef161b1391620824f4fc5a1b8a1ebedf12a87264` | 1 |  |
| 51205757784 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| 51205757784 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51205757784 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51205757784 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51205757784 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51205757784 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51205757784 | Atomaton Validate PR / validate | `api repos/:repo/commits/ef161b1391620824f4fc5a1b8a1ebedf12a87264/check-runs` | 1 |  |
| 51205757784 | Atomaton Validate PR / validate | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...ef161b1391620824f4fc5a1b8a1ebedf12a87264` | 1 |  |
| 51205757784 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51205757784 | Atomaton Validate PR / validate | `release download` | 1 |  |
| 51205757784 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51205810607#1** |  |  | 25 | 30 |
| 51205810607 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51205810607 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51205810607 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51205810607 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51205810607 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51205810607 | Atomaton Run Watch / watch | `api repos/:repo/commits/ef161b1391620824f4fc5a1b8a1ebedf12a87264/check-runs` | 1 |  |
| 51205810607 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51205810607 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51205810607 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51205810607 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51205810607 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51205991463#1** |  |  | 0 |  |
| **51206052612#1** |  |  | 0 |  |

> 173 artifacts in the window are not read yet; later reports read them.
