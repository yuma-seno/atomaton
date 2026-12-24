# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,727 | 4.5% | 64 | 4,724 | 7 | 9.0 |
| Last 30 days | 5,469 | 4.3% | 97 | 5,108 | 9 | 10.1 |
| Last year | 6,303 | 4.9% | 116 | 10,246 | 9 | 11.1 |
| All time | 6,303 | 4.9% | 116 | 10,246 | 9 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,995 |
| `failed` | 185 |
| `context_limit` | 82 |
| `stopped` | 41 |

## Last 7 days

880 sessions.

**Ran to an end without a report:** 216 of 863 sessions whose last run the core recorded as `completed` — 25%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**852,565,545 tokens** over 1,317 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.3% of that prompt was served from cache**, over the 1,295 of 1,317 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 389,370 | 1,410,419 | 4,049,856 | 9,592,390 | 852,565,545 |
| messages per session | 59 | 150 | 283 | 345 | 66,238 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 312 | 35.5% |
| `engineer` | 305 | 34.7% |
| `atomaton` | 200 | 22.7% |
| `architect` | 63 | 7.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,600 | 379 | 138 | 4.4% |
| `read` | 5,027 | 100 | 3 | 2% |
| `grep` | 3,100 | 243 | 7 | 7.8% |
| `check_merge_readiness` | 1,039 | 41 | 2 | 3.9% |
| `edit` | 699 | 16 | 0 | 2.3% |
| `get_issue_comments` | 679 | 16 | 2 | 2.4% |
| `commit_and_push` | 633 | 65 | 4 | 10.3% |
| `load_skill` | 628 | 13 | 1 | 2.1% |
| `merge_base_into_branch` | 483 | 61 | 9 | 12.6% |
| `create_pr` | 472 | 123 | 2 | 26.1% |
| `get_issue` | 460 | 5 | 0 | 1.1% |
| `list_workflow_runs` | 423 | 20 | 1 | 4.7% |
| `get_pr` | 421 | 9 | 1 | 2.1% |
| `get_pr_diff` | 383 | 2 | 0 | 0.5% |
| `get_workflow_run` | 284 | 9 | 3 | 3.2% |
| `search_issues` | 279 | 0 | 0 | 0% |
| `request_close_issue` | 254 | 4 | 0 | 1.6% |
| `get_job_log` | 246 | 7 | 1 | 2.8% |
| `delegate` | 238 | 1 | 0 | 0.4% |
| `get_check_runs` | 217 | 13 | 0 | 6% |
| `get_branch` | 192 | 5 | 1 | 2.6% |
| `merge_pr` | 190 | 2 | 0 | 1.1% |
| `update_pr` | 184 | 6 | 0 | 3.3% |
| `fetch` | 178 | 10 | 0 | 5.6% |
| `create_sub_issue` | 144 | 9 | 1 | 6.3% |
| `write` | 140 | 3 | 0 | 2.1% |
| `search_code` | 133 | 0 | 0 | 0% |
| `glob` | 116 | 3 | 0 | 2.6% |
| `delegate_large` | 100 | 0 | 0 | 0% |
| `launch_sub_agent` | 96 | 15 | 1 | 15.6% |
| `delegate_readonly_large` | 89 | 0 | 0 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `list_prs` | 79 | 0 | 1 | 0% |
| `list` | 59 | 2 | 0 | 3.4% |
| `get_pr_reviews` | 53 | 0 | 0 | 0% |
| `delegate_readonly` | 44 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 29 | 4 | 0 | 13.8% |
| `list_issues` | 24 | 0 | 0 | 0% |
| `get_issue_family` | 21 | 0 | 0 | 0% |
| `search_remote_code` | 13 | 3 | 0 | 23.1% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,854 | 68.1% |
| `edit` | 1,511 | 17.6% |
| `open` | 628 | 7.3% |
| `search` | 393 | 4.6% |
| `verify` | 214 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 397 | 63.2% |
| `conventions` | 196 | 31.2% |
| `invariant-shape` | 26 | 4.1% |
| `reference-repos` | 4 | 0.6% |
| `screenshot` | 3 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,084 sessions.

**Ran to an end without a report:** 548 of 2,028 sessions whose last run the core recorded as `completed` — 27%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,136,474,232 tokens** over 2,551 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.5% of that prompt was served from cache**, over the 2,526 of 2,551 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 570,512 | 2,803,923 | 9,217,315 | 35,882,108 | 3,136,474,232 |
| messages per session | 84 | 221 | 338 | 598 | 214,591 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 750 | 36% |
| `engineer` | 708 | 34% |
| `atomaton` | 531 | 25.5% |
| `architect` | 87 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,491 | 1,034 | 572 | 2.8% |
| `read` | 22,825 | 250 | 20 | 1.1% |
| `grep` | 11,894 | 364 | 26 | 3.1% |
| `edit` | 5,862 | 141 | 1 | 2.4% |
| `check_merge_readiness` | 1,928 | 51 | 2 | 2.6% |
| `load_skill` | 1,902 | 14 | 3 | 0.7% |
| `get_issue_comments` | 1,702 | 17 | 4 | 1% |
| `fetch` | 1,505 | 107 | 1 | 7.1% |
| `commit_and_push` | 1,438 | 122 | 5 | 8.5% |
| `get_pr` | 1,429 | 15 | 4 | 1% |
| `get_issue` | 1,311 | 6 | 2 | 0.5% |
| `get_check_runs` | 1,248 | 52 | 0 | 4.2% |
| `create_pr` | 1,055 | 197 | 3 | 18.7% |
| `get_pr_diff` | 903 | 3 | 0 | 0.3% |
| `write` | 820 | 13 | 0 | 1.6% |
| `get_branch` | 767 | 9 | 1 | 1.2% |
| `request_close_issue` | 658 | 8 | 0 | 1.2% |
| `glob` | 640 | 3 | 1 | 0.5% |
| `list` | 631 | 6 | 0 | 1% |
| `merge_base_into_branch` | 577 | 73 | 9 | 12.7% |
| `search_issues` | 567 | 1 | 0 | 0.2% |
| `merge_pr` | 549 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 502 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 427 | 20 | 1 | 4.7% |
| `search_code` | 420 | 0 | 2 | 0% |
| `update_pr` | 411 | 26 | 0 | 6.3% |
| `create_sub_issue` | 325 | 14 | 2 | 4.3% |
| `delegate` | 303 | 3 | 0 | 1% |
| `get_workflow_run` | 293 | 9 | 3 | 3.1% |
| `get_job_log` | 254 | 9 | 1 | 3.5% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 207 | 17 | 1 | 8.2% |
| `list_prs` | 199 | 0 | 5 | 0% |
| `delegate_large` | 137 | 3 | 0 | 2.2% |
| `create_root_issue` | 135 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 123 | 0 | 0 | 0% |
| `search_remote_code` | 121 | 34 | 0 | 28.1% |
| `delegate_readonly` | 110 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `get_issue_family` | 21 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `read_public_thread` | 10 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 26,934 | 71.8% |
| `edit` | 4,540 | 12.1% |
| `search` | 2,961 | 7.9% |
| `open` | 1,821 | 4.9% |
| `verify` | 1,235 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 933 | 49.1% |
| `conventions` | 885 | 46.5% |
| `invariant-shape` | 42 | 2.2% |
| `web-search` | 16 | 0.8% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `screenshot` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,407 sessions.

**Ran to an end without a report:** 610 of 2,338 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,270,919,324 tokens** over 2,960 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 2,933 of 2,960 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 629,847 | 3,206,288 | 11,424,370 | 73,718,100 | 4,270,919,324 |
| messages per session | 89 | 234 | 397 | 731 | 268,152 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 885 | 36.8% |
| `engineer` | 815 | 33.9% |
| `atomaton` | 611 | 25.4% |
| `architect` | 88 | 3.7% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,068 | 1,206 | 695 | 2.6% |
| `read` | 29,317 | 284 | 20 | 1% |
| `grep` | 16,875 | 476 | 46 | 2.8% |
| `edit` | 8,095 | 179 | 1 | 2.2% |
| `fetch` | 2,566 | 205 | 1 | 8% |
| `check_merge_readiness` | 2,150 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,064 | 17 | 14 | 0.8% |
| `load_skill` | 2,003 | 23 | 3 | 1.1% |
| `get_pr` | 1,794 | 24 | 4 | 1.3% |
| `get_issue` | 1,678 | 20 | 7 | 1.2% |
| `commit_and_push` | 1,646 | 132 | 5 | 8% |
| `get_check_runs` | 1,603 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,237 | 255 | 3 | 20.6% |
| `get_pr_diff` | 1,046 | 6 | 0 | 0.6% |
| `write` | 1,025 | 15 | 0 | 1.5% |
| `list` | 1,023 | 11 | 0 | 1.1% |
| `get_branch` | 980 | 9 | 1 | 0.9% |
| `glob` | 972 | 4 | 2 | 0.4% |
| `request_close_issue` | 770 | 9 | 0 | 1.2% |
| `search_issues` | 701 | 1 | 3 | 0.1% |
| `merge_pr` | 620 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 582 | 73 | 9 | 12.5% |
| `search_code` | 472 | 0 | 2 | 0% |
| `list_workflow_runs` | 427 | 20 | 1 | 4.7% |
| `update_pr` | 411 | 26 | 0 | 6.3% |
| `create_sub_issue` | 347 | 14 | 2 | 4% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 293 | 9 | 3 | 3.1% |
| `list_prs` | 267 | 0 | 5 | 0% |
| `get_job_log` | 254 | 9 | 1 | 3.5% |
| `launch_sub_agent` | 233 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `search_remote_code` | 169 | 51 | 0 | 30.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 145 | 3 | 0 | 2.1% |
| `delegate_readonly` | 139 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 130 | 0 | 3 | 0% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 72 | 2 | 0 | 2.8% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_issue_family` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `read_public_thread` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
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
| `other` | 33,781 | 73.3% |
| `edit` | 5,213 | 11.3% |
| `search` | 3,498 | 7.6% |
| `open` | 2,094 | 4.5% |
| `verify` | 1,482 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 933 | 42.2% |
| `conventions` | 885 | 40% |
| `project/conventions` | 241 | 10.9% |
| `invariant-shape` | 42 | 1.9% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,539 sessions.

**Ran to an end without a report:** 610 of 2,338 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 132 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,270,919,324 tokens** over 2,960 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 2,933 of 2,960 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 629,847 | 3,206,288 | 11,424,370 | 73,718,100 | 4,270,919,324 |
| messages per session | 84 | 231 | 396 | 731 | 268,767 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 909 | 35.8% |
| `reviewer` | 898 | 35.4% |
| `atomaton` | 635 | 25% |
| `architect` | 88 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,068 | 1,206 | 695 | 2.6% |
| `read` | 29,317 | 284 | 20 | 1% |
| `grep` | 16,875 | 476 | 46 | 2.8% |
| `edit` | 8,095 | 179 | 1 | 2.2% |
| `fetch` | 2,566 | 205 | 1 | 8% |
| `check_merge_readiness` | 2,150 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,064 | 17 | 14 | 0.8% |
| `load_skill` | 2,003 | 23 | 3 | 1.1% |
| `get_pr` | 1,794 | 24 | 4 | 1.3% |
| `get_issue` | 1,678 | 20 | 7 | 1.2% |
| `commit_and_push` | 1,646 | 132 | 5 | 8% |
| `get_check_runs` | 1,603 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,237 | 255 | 3 | 20.6% |
| `get_pr_diff` | 1,046 | 6 | 0 | 0.6% |
| `write` | 1,025 | 15 | 0 | 1.5% |
| `list` | 1,023 | 11 | 0 | 1.1% |
| `get_branch` | 980 | 9 | 1 | 0.9% |
| `glob` | 972 | 4 | 2 | 0.4% |
| `request_close_issue` | 770 | 9 | 0 | 1.2% |
| `search_issues` | 701 | 1 | 3 | 0.1% |
| `merge_pr` | 620 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 582 | 73 | 9 | 12.5% |
| `search_code` | 472 | 0 | 2 | 0% |
| `list_workflow_runs` | 427 | 20 | 1 | 4.7% |
| `update_pr` | 411 | 26 | 0 | 6.3% |
| `create_sub_issue` | 347 | 14 | 2 | 4% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 293 | 9 | 3 | 3.1% |
| `list_prs` | 267 | 0 | 5 | 0% |
| `get_job_log` | 254 | 9 | 1 | 3.5% |
| `launch_sub_agent` | 233 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `search_remote_code` | 169 | 51 | 0 | 30.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 145 | 3 | 0 | 2.1% |
| `delegate_readonly` | 139 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 130 | 0 | 3 | 0% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 72 | 2 | 0 | 2.8% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_issue_family` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `read_public_thread` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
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
| `other` | 33,781 | 73.3% |
| `edit` | 5,213 | 11.3% |
| `search` | 3,498 | 7.6% |
| `open` | 2,094 | 4.5% |
| `verify` | 1,482 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 933 | 42.2% |
| `conventions` | 885 | 40% |
| `project/conventions` | 241 | 10.9% |
| `invariant-shape` | 42 | 1.9% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-24 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-24 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-24 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-24 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-24 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-24 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-24 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `customer-doc`
- `diagram`
- `explainer-video`
- `gh-actions-surface`
- `object-design`
- `project-bootstrap`
- `secrets-in-a-check`
- `testing`

## GitHub API calls

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Check** | (all) | 2115 |
| Atomaton Check | `run list` | 774 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 545 |
| Atomaton Check | `api graphql` | 175 |
| Atomaton Check | `api repos/:repo/issues/:n` | 131 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 110 |
| Atomaton Check | `issue list` | 105 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 40 |
| Atomaton Check | `pr list` | 40 |
| Atomaton Check | `api repos/:repo/collaborators` | 35 |
| Atomaton Check | `issue create` | 35 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 15 |
| Atomaton Check | `workflow run` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 12 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 10 |
| Atomaton Check | `pr view` | 9 |
| Atomaton Check | `api rate_limit` | 5 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 5 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 5 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 5 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 5 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 5 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Check | `api user` | 5 |
| Atomaton Check | `issue close` | 5 |
| Atomaton Check | `issue comment` | 5 |
| Atomaton Check | `release download` | 5 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 4 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Check | `api repos/:repo/commits/4b59b4ea61cd1d7cc44e42240b0ef8a7a02bcbef/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/4fa26be3beab1f64d734e44ff6096099d04bdba4/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/cb7a17fd13147edfdfad175c1a7d38ebea3792ee/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0/check-runs` | 1 |
| **Atomaton Runner** | (all) | 1037 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 266 |
| Atomaton Runner | `api graphql` | 232 |
| Atomaton Runner | `run list` | 113 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 105 |
| Atomaton Runner | `pr view` | 59 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 23 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 22 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 22 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 20 |
| Atomaton Runner | `issue view` | 15 |
| Atomaton Runner | `api rate_limit` | 14 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 14 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 13 |
| Atomaton Runner | `pr list` | 13 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 12 |
| Atomaton Runner | `workflow run` | 10 |
| Atomaton Runner | `api repos/:repo/collaborators` | 9 |
| Atomaton Runner | `api repos/:repo/commits/e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/4fa26be3beab1f64d734e44ff6096099d04bdba4/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...4fa26be3beab1f64d734e44ff6096099d04bdba4` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Runner | `label create` | 4 |
| Atomaton Runner | `api repos/:repo/commits/0c458d72cf6741453fc476216b90d759f10a54cc/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...0c458d72cf6741453fc476216b90d759f10a54cc` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Runner | `pr edit` | 2 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-patrol.yml/runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/857e50ce3970a8f1dc8c44f77ef80f4142c66b24/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/8d68dd305053ba7d07b808a22815fb64f5de422e/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1935` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |
| Atomaton Runner | `api repos/:repo/issues` | 1 |
| Atomaton Runner | `api repos/:repo/pulls` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| Atomaton Runner | `issue list` | 1 |
| **Atomaton Patrol** | (all) | 551 |
| Atomaton Patrol | `api graphql` | 189 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 184 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 54 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 35 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 19 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `pr view` | 9 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 7 |
| Atomaton Patrol | `run list` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/46089d5695827b855da06b320d8185246e837fa9/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/4fa26be3beab1f64d734e44ff6096099d04bdba4/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `label create` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-pr-entry.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...46089d5695827b855da06b320d8185246e837fa9` | 1 |
| Atomaton Patrol | `issue comment` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 311 |
| Atomaton Sub-Issue Closed | `api graphql` | 172 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 88 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 25 |
| Atomaton Sub-Issue Closed | `pr list` | 18 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Sub-Issue Closed | `issue comment` | 3 |
| Atomaton Sub-Issue Closed | `workflow run` | 2 |
| **Atomaton Validate PR** | (all) | 210 |
| Atomaton Validate PR | `pr view` | 26 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 23 |
| Atomaton Validate PR | `run list` | 20 |
| Atomaton Validate PR | `api graphql` | 16 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 14 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 10 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 10 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 9 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 8 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 8 |
| Atomaton Validate PR | `release download` | 7 |
| Atomaton Validate PR | `workflow run` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/0c458d72cf6741453fc476216b90d759f10a54cc/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/4fa26be3beab1f64d734e44ff6096099d04bdba4/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 5 |
| Atomaton Validate PR | `workflow view` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/9d1ed43d440e5a97489b93a7506ce257e4e0b796/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/cb7a17fd13147edfdfad175c1a7d38ebea3792ee/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/4b59b4ea61cd1d7cc44e42240b0ef8a7a02bcbef/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/cb7a17fd13147edfdfad175c1a7d38ebea3792ee/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/27fde70cf3a809941e90883648ab1af5cd55db4f...cb7a17fd13147edfdfad175c1a7d38ebea3792ee` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/27fde70cf3a809941e90883648ab1af5cd55db4f...e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/eeb4f514ddd3801cc67ccb54429bea145deed0ef...4fa26be3beab1f64d734e44ff6096099d04bdba4` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...cb7a17fd13147edfdfad175c1a7d38ebea3792ee` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Manual Comment** | (all) | 108 |
| Atomaton Manual Comment | `api graphql` | 31 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 21 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 11 |
| Atomaton Manual Comment | `pr list` | 9 |
| Atomaton Manual Comment | `run list` | 8 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 5 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Manual Comment | `issue comment` | 3 |
| Atomaton Manual Comment | `workflow run` | 3 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1937` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1943` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1944` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1945` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1946` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1947` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1961` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2037` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2054` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/refs/heads/atomaton/issue-1937` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/refs/heads/atomaton/issue-2037` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/refs/heads/atomaton/issue-2054` | 1 |
| **Atomaton PR Closed** | (all) | 7 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/cb7a17fd13147edfdfad175c1a7d38ebea3792ee/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy** | (all) | 4 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/27fde70cf3a809941e90883648ab1af5cd55db4f...bbd87d96094142bdba6b07b74b929eb822f06b69` | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 4344 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 08:00 | 92 | 6057 | 595 | Atomaton PR Closed: 57, Atomaton Validate PR: 318, Atomaton Patrol: 1006, Atomaton Deploy: 19, Atomaton Runner: 1044, Atomaton Check: 2981, Atomaton Deploy Entry: 3, Atomaton Manual Comment: 357, Atomaton Sub-Issue Closed: 243, Atomaton Update: 18, Atomaton New Release: 3, Atomaton PR Entry: 8 |
| 2026-12-24 09:00 | 61 | 4713 | 656 | Atomaton Validate PR: 221, Atomaton PR Closed: 16, Atomaton Patrol: 931, Atomaton Check: 2141, Atomaton Deploy: 10, Atomaton Deploy Entry: 2, Atomaton Runner: 725, Atomaton Entry: 174, Atomaton Manual Comment: 146, Atomaton Sub-Issue Closed: 327, Atomaton Update: 17, Atomaton New Release: 3 |
| 2026-12-24 10:00 | 82 | 9605 | 1027 | Atomaton Validate PR: 558, Atomaton Manual Comment: 627, Atomaton Check: 5103, Atomaton Deploy: 9, Atomaton Runner: 2029, Atomaton Patrol: 1107, Atomaton Sub-Issue Closed: 137, Atomaton PR Closed: 7, Atomaton PR Entry: 9, Atomaton Deploy Entry: 1, Atomaton New Release: 3, Atomaton Update: 15 |
| 2026-12-24 11:00 | 72 | 7239 | 967 | Atomaton Validate PR: 506, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 29, Atomaton Runner: 2638, Atomaton Check: 2984, Atomaton Deploy: 13, Atomaton Patrol: 1061, Atomaton PR Entry: 4, Atomaton New Release: 2, Atomaton Deploy Entry: 0 |
| 2026-12-24 12:00 | 50 | 5105 | 674 | Atomaton Validate PR: 285, Atomaton Manual Comment: 103, Atomaton PR Closed: 16, Atomaton Patrol: 940, Atomaton Deploy: 8, Atomaton Check: 2147, Atomaton Runner: 1275, Atomaton Deploy Entry: 2, Atomaton Update: 15, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 311 |
| 2026-12-24 13:00 | 9 | 503 | 8 | Atomaton Validate PR: 41, Atomaton Manual Comment: 18, Atomaton Check: 414, Atomaton Patrol: 30 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51587801395#1** |  |  | 50 | 17 |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 7 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 2 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / stop-run | `issue comment` | 1 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51588255279#1** |  |  | 17 | 2 |  |  |
| 51588255279 | Atomaton Manual Comment / parse | `api graphql` | 4 |  |  |  |
| 51588255279 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51588255279 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51588255279 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51588255279 | Atomaton Manual Comment / parse | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2037` | 1 |  |  |  |
| 51588255279 | Atomaton Manual Comment / parse | `api repos/:repo/git/refs/heads/atomaton/issue-2037` | 1 |  |  |  |
| 51588255279 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51588255279 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |  |
| 51588255279 | Atomaton Manual Comment / parse | `pr list` | 1 |  |  |  |
| 51588255279 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51588312050#1** |  |  | 99 | 8 |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / check | `api graphql` | 2 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 10 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 2 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / stop-run | `issue comment` | 1 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 4 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / aggregate | `api graphql` | 46 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / aggregate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / aggregate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / aggregate | `workflow run` | 1 |  |  |  |
| **51587578899#1** |  |  | 119 | 31 | 73 | 45 |
| 51587578899 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |  |  |
| 51587578899 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51587578899 | Atomaton Runner / run | `api graphql` | 15 |  |  |  |
| 51587578899 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51587578899 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51587578899 | Atomaton Runner / run | `api repos/:repo/commits/e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0/check-runs` | 5 |  |  |  |
| 51587578899 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51587578899 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51587578899 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51587578899 | Atomaton Runner / run | `api repos/:repo/compare/main...e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0` | 3 |  |  |  |
| 51587578899 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51587578899 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51587578899 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51587578899 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51587578899 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51587578899 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51587578899 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51587578899 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51587578899 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51587578899 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51587578899 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51587578899 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51587578899 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51588798375#1** |  |  | 57 | 2 |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api graphql` | 24 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 11 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `pr list` | 7 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1937` | 1 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1943` | 1 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1944` | 1 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1945` | 1 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1946` | 1 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1947` | 1 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1961` | 1 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/git/refs/heads/atomaton/issue-1937` | 1 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51588900686#1** |  |  | 162 | 17 |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / check | `api graphql` | 2 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 3 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 52 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 21 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 14 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / stop-run | `issue comment` | 1 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / aggregate | `api graphql` | 40 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / aggregate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / aggregate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / aggregate | `workflow run` | 1 |  |  |  |
| **51587142306#1** |  |  | 147 | 37 | 108 | 80 |
| 51587142306 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 36 |  |  |  |
| 51587142306 | Atomaton Runner / run | `run list` | 20 |  |  |  |
| 51587142306 | Atomaton Runner / run | `api graphql` | 19 |  |  |  |
| 51587142306 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51587142306 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51587142306 | Atomaton Runner / run | `api repos/:repo/commits/4fa26be3beab1f64d734e44ff6096099d04bdba4/check-runs` | 5 |  |  |  |
| 51587142306 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51587142306 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51587142306 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51587142306 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51587142306 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51587142306 | Atomaton Runner / run | `api repos/:repo/compare/main...4fa26be3beab1f64d734e44ff6096099d04bdba4` | 3 |  |  |  |
| 51587142306 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51587142306 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51587142306 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51587142306 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51587142306 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51587142306 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51587142306 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51587142306 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51587142306 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51587142306 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51587142306 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51589647415#1** |  |  | 8 | 1 |  |  |
| 51589647415 | Atomaton Validate PR / validate | `api repos/:repo/commits/0c458d72cf6741453fc476216b90d759f10a54cc/check-runs` | 2 |  |  |  |
| 51589647415 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51589647415 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51589647415 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51589647415 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51589647415 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51589647415 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51588504540#1** |  |  | 194 | 21 | 75 | 101 |
| 51588504540 | Atomaton Runner / run | `api graphql` | 96 |  |  |  |
| 51588504540 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 31 |  |  |  |
| 51588504540 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51588504540 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51588504540 | Atomaton Runner / run | `issue view` | 10 |  |  |  |
| 51588504540 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 5 |  |  |  |
| 51588504540 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 4 |  |  |  |
| 51588504540 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51588504540 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51588504540 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 2 |  |  |  |
| 51588504540 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51588504540 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51588504540 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-patrol.yml/runs` | 1 |  |  |  |
| 51588504540 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51588504540 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |  |  |  |
| 51588504540 | Atomaton Runner / run | `api repos/:repo/issues` | 1 |  |  |  |
| 51588504540 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51588504540 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51588504540 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51588504540 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51588504540 | Atomaton Runner / run | `issue list` | 1 |  |  |  |
| 51588504540 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51588504540 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51588504540 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| **51588541511#1** |  |  | 110 | 28 | 68 | 110 |
| 51588541511 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 23 |  |  |  |
| 51588541511 | Atomaton Runner / run | `run list` | 17 |  |  |  |
| 51588541511 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51588541511 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51588541511 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51588541511 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51588541511 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51588541511 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51588541511 | Atomaton Runner / run | `api repos/:repo/commits/0c458d72cf6741453fc476216b90d759f10a54cc/check-runs` | 3 |  |  |  |
| 51588541511 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51588541511 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51588541511 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51588541511 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51588541511 | Atomaton Runner / run | `api repos/:repo/compare/main...0c458d72cf6741453fc476216b90d759f10a54cc` | 2 |  |  |  |
| 51588541511 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51588541511 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51588541511 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51588541511 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51588541511 | Atomaton Runner / run | `api repos/:repo/commits/e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0/check-runs` | 1 |  |  |  |
| 51588541511 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51588541511 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| **51589937995#1** |  |  | 414 | 0 |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `run list` | 150 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 109 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `api graphql` | 35 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 26 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `issue list` | 21 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `pr list` | 8 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `issue create` | 7 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `api user` | 1 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `issue close` | 1 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `pr view` | 1 |  |  |  |
| 51589937995 | Atomaton Check / checks-w1 | `release download` | 1 |  |  |  |
| **51589825337#1** |  |  | 7 | 1 |  |  |
| 51589825337 | Atomaton Validate PR / validate | `api repos/:repo/commits/0c458d72cf6741453fc476216b90d759f10a54cc/check-runs` | 2 |  |  |  |
| 51589825337 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51589825337 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51589825337 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51589825337 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51589825337 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51589871128#1** |  |  | 8 | 1 |  |  |
| 51589871128 | Atomaton Validate PR / validate | `api repos/:repo/commits/9d1ed43d440e5a97489b93a7506ce257e4e0b796/check-runs` | 2 |  |  |  |
| 51589871128 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51589871128 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51589871128 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51589871128 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51589871128 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51589871128 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51589140840#1** |  |  | 143 | 22 | 55 | 45 |
| 51589140840 | Atomaton Runner / run | `api graphql` | 72 |  |  |  |
| 51589140840 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |  |  |
| 51589140840 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51589140840 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51589140840 | Atomaton Runner / run | `issue view` | 5 |  |  |  |
| 51589140840 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51589140840 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51589140840 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51589140840 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51589140840 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51589140840 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1935` | 1 |  |  |  |
| 51589140840 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51589140840 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51589140840 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51589140840 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51589140840 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| **51590238964#1** |  |  | 0 | 0 |  |  |
| **51590762590#1** |  |  | 9 | 1 |  |  |
| 51590762590 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51590762590 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51590762590 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51590762590 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51590762590 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51591264615#1** |  |  | 9 | 1 |  |  |
| 51591264615 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51591264615 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51591264615 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51591264615 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51591264615 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51591567517#1** |  |  | 30 | 0 | 27 | 1 |
| 51591567517 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51591567517 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51591567517 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 20 |  |  |  |
| 51591567517 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51591567517 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51591567517 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51591567517 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51591894427#1** |  |  | 7 | 1 |  |  |
| 51591894427 | Atomaton Validate PR / validate | `api repos/:repo/commits/0c458d72cf6741453fc476216b90d759f10a54cc/check-runs` | 2 |  |  |  |
| 51591894427 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51591894427 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51591894427 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51591894427 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51591894427 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51592185301#1** |  |  | 19 | 3 |  |  |
| 51592185301 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51592185301 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51592185301 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51592185301 | Atomaton Validate PR / validate | `api repos/:repo/commits/9d1ed43d440e5a97489b93a7506ce257e4e0b796/check-runs` | 2 |  |  |  |
| 51592185301 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51592185301 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51592185301 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51592185301 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51592185301 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51592185301 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
