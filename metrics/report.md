# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,804 | 0.8% | 37 | 4,724 | 6 | 7.5 |
| Last 30 days | 4,328 | 3% | 93 | 5,108 | 9 | 10.1 |
| Last year | 5,156 | 3.8% | 119 | 10,246 | 10 | 11.1 |
| All time | 5,156 | 3.8% | 119 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,958 |
| `failed` | 147 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

757 sessions.

**Ran to an end without a report:** 166 of 754 sessions whose last run the core recorded as `completed` — 22%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**588,545,392 tokens** over 1,043 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.4% of that prompt was served from cache**, over the 1,020 of 1,043 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 314,796 | 1,280,548 | 3,909,043 | 9,592,390 | 588,545,392 |
| messages per session | 46 | 131 | 258 | 345 | 45,949 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 254 | 33.6% |
| `reviewer` | 245 | 32.4% |
| `atomaton` | 194 | 25.6% |
| `architect` | 64 | 8.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,335 | 292 | 108 | 4.6% |
| `read` | 3,096 | 99 | 4 | 3.2% |
| `grep` | 2,095 | 190 | 7 | 9.1% |
| `edit` | 713 | 19 | 0 | 2.7% |
| `check_merge_readiness` | 612 | 33 | 1 | 5.4% |
| `commit_and_push` | 486 | 59 | 1 | 12.1% |
| `create_pr` | 444 | 135 | 2 | 30.4% |
| `load_skill` | 367 | 14 | 2 | 3.8% |
| `get_issue_comments` | 332 | 14 | 1 | 4.2% |
| `get_issue` | 261 | 3 | 0 | 1.1% |
| `merge_base_into_branch` | 256 | 81 | 9 | 31.6% |
| `list_workflow_runs` | 242 | 11 | 0 | 4.5% |
| `get_pr` | 228 | 8 | 1 | 3.5% |
| `request_close_issue` | 221 | 4 | 0 | 1.8% |
| `delegate` | 216 | 1 | 0 | 0.5% |
| `get_job_log` | 215 | 9 | 1 | 4.2% |
| `get_workflow_run` | 196 | 6 | 3 | 3.1% |
| `search_issues` | 188 | 1 | 0 | 0.5% |
| `merge_pr` | 186 | 2 | 0 | 1.1% |
| `get_pr_diff` | 185 | 2 | 0 | 1.1% |
| `create_sub_issue` | 162 | 7 | 2 | 4.3% |
| `fetch` | 153 | 6 | 0 | 3.9% |
| `search_code` | 149 | 0 | 0 | 0% |
| `get_branch` | 136 | 7 | 0 | 5.1% |
| `get_check_runs` | 135 | 11 | 0 | 8.1% |
| `write` | 129 | 3 | 0 | 2.3% |
| `launch_sub_agent` | 110 | 15 | 1 | 13.6% |
| `glob` | 99 | 3 | 0 | 3% |
| `update_pr` | 96 | 5 | 0 | 5.2% |
| `delegate_large` | 71 | 0 | 0 | 0% |
| `create_root_issue` | 63 | 1 | 0 | 1.6% |
| `delegate_readonly_large` | 62 | 0 | 0 | 0% |
| `list` | 62 | 3 | 0 | 4.8% |
| `delegate_readonly` | 44 | 0 | 0 | 0% |
| `list_prs` | 32 | 0 | 0 | 0% |
| `reload_environment` | 29 | 6 | 0 | 20.7% |
| `get_pr_reviews` | 26 | 0 | 0 | 0% |
| `sync_branch` | 21 | 4 | 0 | 19% |
| `search_remote_code` | 12 | 5 | 0 | 41.7% |
| `list_issues` | 10 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `list_pr_review_comments` | 4 | 0 | 1 | 0% |
| `read_public_thread` | 4 | 0 | 0 | 0% |
| `publish_draft` | 2 | 1 | 0 | 50% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,411 | 69.6% |
| `edit` | 970 | 15.3% |
| `open` | 468 | 7.4% |
| `search` | 336 | 5.3% |
| `verify` | 150 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 216 | 58.9% |
| `conventions` | 133 | 36.2% |
| `invariant-shape` | 13 | 3.5% |
| `reference-repos` | 2 | 0.5% |
| `agent-prompt-surface` | 1 | 0.3% |
| `environment` | 1 | 0.3% |
| `web-search` | 1 | 0.3% |

## Last 30 days

1,874 sessions.

**Ran to an end without a report:** 492 of 1,832 sessions whose last run the core recorded as `completed` — 26.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,820,042,996 tokens** over 2,142 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 2,118 of 2,142 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 578,094 | 3,089,692 | 9,592,390 | 35,882,108 | 2,820,042,996 |
| messages per session | 79 | 223 | 340 | 598 | 190,748 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 655 | 35% |
| `engineer` | 633 | 33.8% |
| `atomaton` | 499 | 26.6% |
| `architect` | 79 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,894 | 935 | 531 | 2.7% |
| `read` | 20,649 | 243 | 19 | 1.2% |
| `grep` | 10,724 | 294 | 26 | 2.7% |
| `edit` | 5,833 | 141 | 1 | 2.4% |
| `load_skill` | 1,626 | 15 | 3 | 0.9% |
| `fetch` | 1,465 | 102 | 1 | 7% |
| `check_merge_readiness` | 1,444 | 43 | 1 | 3% |
| `get_issue_comments` | 1,344 | 15 | 3 | 1.1% |
| `commit_and_push` | 1,253 | 114 | 2 | 9.1% |
| `get_pr` | 1,224 | 14 | 4 | 1.1% |
| `get_check_runs` | 1,156 | 50 | 0 | 4.3% |
| `get_issue` | 1,101 | 4 | 2 | 0.4% |
| `create_pr` | 978 | 195 | 3 | 19.9% |
| `write` | 793 | 13 | 0 | 1.6% |
| `get_branch` | 702 | 11 | 0 | 1.6% |
| `get_pr_diff` | 693 | 3 | 0 | 0.4% |
| `list` | 624 | 7 | 0 | 1.1% |
| `glob` | 613 | 3 | 1 | 0.5% |
| `request_close_issue` | 597 | 8 | 0 | 1.3% |
| `merge_pr` | 521 | 4 | 0 | 0.8% |
| `get_pr_reviews` | 476 | 1 | 0 | 0.2% |
| `search_issues` | 456 | 1 | 0 | 0.2% |
| `search_code` | 412 | 0 | 2 | 0% |
| `merge_base_into_branch` | 345 | 92 | 9 | 26.7% |
| `update_pr` | 320 | 25 | 0 | 7.8% |
| `create_sub_issue` | 315 | 12 | 2 | 3.8% |
| `delegate` | 279 | 3 | 0 | 1.1% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `list_workflow_runs` | 242 | 11 | 0 | 4.5% |
| `get_job_log` | 215 | 9 | 1 | 4.2% |
| `launch_sub_agent` | 198 | 17 | 1 | 8.6% |
| `get_workflow_run` | 196 | 6 | 3 | 3.1% |
| `list_prs` | 150 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `create_root_issue` | 110 | 2 | 0 | 1.8% |
| `delegate_large` | 105 | 3 | 0 | 2.9% |
| `delegate_readonly` | 104 | 0 | 0 | 0% |
| `delegate_readonly_large` | 90 | 0 | 0 | 0% |
| `sync_branch` | 63 | 22 | 0 | 34.9% |
| `list_issues` | 41 | 2 | 0 | 4.9% |
| `reload_environment` | 35 | 6 | 0 | 17.1% |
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
| `other` | 25,305 | 72.5% |
| `edit` | 3,937 | 11.3% |
| `search` | 2,868 | 8.2% |
| `open` | 1,628 | 4.7% |
| `verify` | 1,156 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 815 | 50.1% |
| `japanese` | 743 | 45.7% |
| `invariant-shape` | 29 | 1.8% |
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

2,194 sessions.

**Ran to an end without a report:** 552 of 2,139 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,954,285,461 tokens** over 2,550 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.5% of that prompt was served from cache**, over the 2,524 of 2,550 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 651,095 | 3,529,510 | 11,776,383 | 73,718,100 | 3,954,285,461 |
| messages per session | 85 | 237 | 401 | 731 | 243,955 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 789 | 36% |
| `engineer` | 738 | 33.6% |
| `atomaton` | 579 | 26.4% |
| `architect` | 80 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,367 | 1,106 | 653 | 2.6% |
| `read` | 27,113 | 277 | 19 | 1% |
| `grep` | 15,694 | 406 | 46 | 2.6% |
| `edit` | 8,047 | 179 | 1 | 2.2% |
| `fetch` | 2,519 | 200 | 1 | 7.9% |
| `load_skill` | 1,725 | 24 | 3 | 1.4% |
| `get_issue_comments` | 1,705 | 15 | 13 | 0.9% |
| `check_merge_readiness` | 1,665 | 43 | 1 | 2.6% |
| `get_pr` | 1,587 | 23 | 4 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,510 | 63 | 0 | 4.2% |
| `get_issue` | 1,466 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,459 | 124 | 2 | 8.5% |
| `create_pr` | 1,157 | 252 | 3 | 21.8% |
| `list` | 1,015 | 12 | 0 | 1.2% |
| `write` | 996 | 15 | 0 | 1.5% |
| `glob` | 944 | 4 | 2 | 0.4% |
| `get_branch` | 915 | 11 | 0 | 1.2% |
| `get_pr_diff` | 836 | 6 | 0 | 0.7% |
| `request_close_issue` | 707 | 9 | 0 | 1.3% |
| `merge_pr` | 592 | 4 | 0 | 0.7% |
| `search_issues` | 588 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 567 | 1 | 0 | 0.2% |
| `search_code` | 464 | 0 | 2 | 0% |
| `merge_base_into_branch` | 350 | 92 | 9 | 26.3% |
| `create_sub_issue` | 337 | 12 | 2 | 3.6% |
| `update_pr` | 320 | 25 | 0 | 7.8% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `delegate` | 308 | 3 | 0 | 1% |
| `list_workflow_runs` | 242 | 11 | 0 | 4.5% |
| `launch_sub_agent` | 224 | 19 | 1 | 8.5% |
| `list_prs` | 218 | 0 | 4 | 0% |
| `get_job_log` | 215 | 9 | 1 | 4.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_workflow_run` | 196 | 6 | 3 | 3.1% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 144 | 3 | 0 | 2.1% |
| `delegate_readonly` | 133 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 113 | 3 | 0 | 2.7% |
| `delegate_readonly_large` | 97 | 0 | 3 | 0% |
| `sync_branch` | 79 | 29 | 0 | 36.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 58 | 2 | 0 | 3.4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `reload_environment` | 36 | 6 | 0 | 16.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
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
| `other` | 32,057 | 73.9% |
| `edit` | 4,603 | 10.6% |
| `search` | 3,404 | 7.8% |
| `open` | 1,900 | 4.4% |
| `verify` | 1,403 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 815 | 42.1% |
| `japanese` | 743 | 38.4% |
| `project/conventions` | 241 | 12.5% |
| `writing/japanese` | 33 | 1.7% |
| `invariant-shape` | 29 | 1.5% |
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

2,317 sessions.

**Ran to an end without a report:** 552 of 2,139 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,954,285,461 tokens** over 2,550 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.5% of that prompt was served from cache**, over the 2,524 of 2,550 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 651,095 | 3,529,510 | 11,776,383 | 73,718,100 | 3,954,285,461 |
| messages per session | 80 | 234 | 398 | 731 | 244,467 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 827 | 35.7% |
| `reviewer` | 798 | 34.4% |
| `atomaton` | 603 | 26% |
| `architect` | 80 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,367 | 1,106 | 653 | 2.6% |
| `read` | 27,113 | 277 | 19 | 1% |
| `grep` | 15,694 | 406 | 46 | 2.6% |
| `edit` | 8,047 | 179 | 1 | 2.2% |
| `fetch` | 2,519 | 200 | 1 | 7.9% |
| `load_skill` | 1,725 | 24 | 3 | 1.4% |
| `get_issue_comments` | 1,705 | 15 | 13 | 0.9% |
| `check_merge_readiness` | 1,665 | 43 | 1 | 2.6% |
| `get_pr` | 1,587 | 23 | 4 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,510 | 63 | 0 | 4.2% |
| `get_issue` | 1,466 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,459 | 124 | 2 | 8.5% |
| `create_pr` | 1,157 | 252 | 3 | 21.8% |
| `list` | 1,015 | 12 | 0 | 1.2% |
| `write` | 996 | 15 | 0 | 1.5% |
| `glob` | 944 | 4 | 2 | 0.4% |
| `get_branch` | 915 | 11 | 0 | 1.2% |
| `get_pr_diff` | 836 | 6 | 0 | 0.7% |
| `request_close_issue` | 707 | 9 | 0 | 1.3% |
| `merge_pr` | 592 | 4 | 0 | 0.7% |
| `search_issues` | 588 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 567 | 1 | 0 | 0.2% |
| `search_code` | 464 | 0 | 2 | 0% |
| `merge_base_into_branch` | 350 | 92 | 9 | 26.3% |
| `create_sub_issue` | 337 | 12 | 2 | 3.6% |
| `update_pr` | 320 | 25 | 0 | 7.8% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `delegate` | 308 | 3 | 0 | 1% |
| `list_workflow_runs` | 242 | 11 | 0 | 4.5% |
| `launch_sub_agent` | 224 | 19 | 1 | 8.5% |
| `list_prs` | 218 | 0 | 4 | 0% |
| `get_job_log` | 215 | 9 | 1 | 4.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_workflow_run` | 196 | 6 | 3 | 3.1% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 144 | 3 | 0 | 2.1% |
| `delegate_readonly` | 133 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 113 | 3 | 0 | 2.7% |
| `delegate_readonly_large` | 97 | 0 | 3 | 0% |
| `sync_branch` | 79 | 29 | 0 | 36.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 58 | 2 | 0 | 3.4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `reload_environment` | 36 | 6 | 0 | 16.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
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
| `other` | 32,057 | 73.9% |
| `edit` | 4,603 | 10.6% |
| `search` | 3,404 | 7.8% |
| `open` | 1,900 | 4.4% |
| `verify` | 1,403 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 815 | 42.1% |
| `japanese` | 743 | 38.4% |
| `project/conventions` | 241 | 12.5% |
| `writing/japanese` | 33 | 1.7% |
| `invariant-shape` | 29 | 1.5% |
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
| 2026-12-23 | `github` | 8 | 3 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-22 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push d2ff9a3f12a9 to refs/heads/atomaton- |
| 2026-12-22 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |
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
| **Atomaton Check** | (all) | 4446 |
| Atomaton Check | `run list` | 1599 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1170 |
| Atomaton Check | `api graphql` | 362 |
| Atomaton Check | `issue list` | 273 |
| Atomaton Check | `api repos/:repo/issues/:n` | 242 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 235 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 104 |
| Atomaton Check | `pr list` | 104 |
| Atomaton Check | `api repos/:repo/collaborators` | 91 |
| Atomaton Check | `issue create` | 91 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 26 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 26 |
| Atomaton Check | `workflow run` | 26 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 13 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 13 |
| Atomaton Check | `issue close` | 13 |
| Atomaton Check | `issue comment` | 13 |
| Atomaton Check | `api repos/:repo/releases/latest` | 3 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Check | `pr view` | 1 |
| Atomaton Check | `release download` | 1 |
| **Atomaton Validate PR** | (all) | 1856 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1461 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 79 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 59 |
| Atomaton Validate PR | `pr view` | 53 |
| Atomaton Validate PR | `run list` | 40 |
| Atomaton Validate PR | `api graphql` | 33 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 20 |
| Atomaton Validate PR | `workflow run` | 19 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 11 |
| Atomaton Validate PR | `release download` | 11 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 10 |
| Atomaton Validate PR | `workflow view` | 8 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/compare/0298a5a562cedd0d5c89306a1e84c4451d25c86c...71312c9157acde0117317df3950ae1a9cc775875` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/063f0f6de2d38341fcf32d792423a044b8fe6491...c8a83cebf6562500bbd08a6be508cbbabd24c5fd` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/01ed2b01f894eed2971bb823d752f33325bb2f70...b732315660a89f06144d6f1c5d56a6b92d6cf3ec` | 3 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...f9dc6773e94c86d337d167b186c0067a5d3d8097` | 3 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `label create` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/958bfacc10d09fcd92c7a02e5c6aba60d91450b1/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/c371753bae59db6843091a6561baa58b6b23eed3/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/d1708c1b234a96ef45e8a60516ca1846d4455cf9/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/f9dc6773e94c86d337d167b186c0067a5d3d8097/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...69630a84be8a2ab5f0b097e3813fe1b9fc08af99` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2c28a607d7fed9c9826af4916f4fd013e66137ff/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5224a80a2c7288513e4251eda3806a41c6586db5/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5f59552c900bd5d5e3b188b41d1751fdc44ce117/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/675ae8f4dddaf966cfc60180ab319f05d4986d8e/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/69630a84be8a2ab5f0b097e3813fe1b9fc08af99/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/71312c9157acde0117317df3950ae1a9cc775875/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/b07a8833d184638b18ecf815e60c819c66460e31/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/b732315660a89f06144d6f1c5d56a6b92d6cf3ec/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/c8a83cebf6562500bbd08a6be508cbbabd24c5fd/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/2f9cde4daa942d7ad4ac3617b18801a852947e96...b07a8833d184638b18ecf815e60c819c66460e31` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/2f9cde4daa942d7ad4ac3617b18801a852947e96...c371753bae59db6843091a6561baa58b6b23eed3` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/de31934fa62828ca03ad8d508eaf83167e097e19...5f59552c900bd5d5e3b188b41d1751fdc44ce117` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| **Atomaton Runner** | (all) | 1729 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 316 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 278 |
| Atomaton Runner | `api graphql` | 246 |
| Atomaton Runner | `run list` | 175 |
| Atomaton Runner | `pr view` | 145 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 62 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 51 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 38 |
| Atomaton Runner | `api rate_limit` | 36 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 35 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 29 |
| Atomaton Runner | `label create` | 29 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 27 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 23 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 23 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 19 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 19 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 19 |
| Atomaton Runner | `pr list` | 17 |
| Atomaton Runner | `api repos/:repo/collaborators` | 16 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 13 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 11 |
| Atomaton Runner | `workflow run` | 11 |
| Atomaton Runner | `api repos/:repo/commits/48fefee034ffc8a86efb6db8ed9b46425cde3080/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/5f59552c900bd5d5e3b188b41d1751fdc44ce117/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/b07a8833d184638b18ecf815e60c819c66460e31/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/2c28a607d7fed9c9826af4916f4fd013e66137ff/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/5224a80a2c7288513e4251eda3806a41c6586db5/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/f9dc6773e94c86d337d167b186c0067a5d3d8097/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/05cf328b88eab4b2729bf5b7dc3d111a014c02c9/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/10b32624a304577c6d2a612b3b2698c8352962c4/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/5d5bdcd2465d8f65569bf5fc8ad58ed53d41048c/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/60aec88cdce6750509748e72db2f4569ceaf66d9/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/958bfacc10d09fcd92c7a02e5c6aba60d91450b1/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/cb73379df28d156f32ff499072e725b8878d0876/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...05cf328b88eab4b2729bf5b7dc3d111a014c02c9` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...10b32624a304577c6d2a612b3b2698c8352962c4` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...2c28a607d7fed9c9826af4916f4fd013e66137ff` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...48fefee034ffc8a86efb6db8ed9b46425cde3080` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...5224a80a2c7288513e4251eda3806a41c6586db5` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...5d5bdcd2465d8f65569bf5fc8ad58ed53d41048c` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...5f59552c900bd5d5e3b188b41d1751fdc44ce117` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...60aec88cdce6750509748e72db2f4569ceaf66d9` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...958bfacc10d09fcd92c7a02e5c6aba60d91450b1` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...b07a8833d184638b18ecf815e60c819c66460e31` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...f9dc6773e94c86d337d167b186c0067a5d3d8097` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 2 |
| Atomaton Runner | `api repos/:repo/commits/42fa70167cf0d1cc413f5dd9784ebfc5cd4bbbe6/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/675ae8f4dddaf966cfc60180ab319f05d4986d8e/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/ac2f32d342545ae982bd70b6f74a625f3f46eb95/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...cb73379df28d156f32ff499072e725b8878d0876` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2188` | 1 |
| Atomaton Runner | `api repos/:repo/pulls` | 1 |
| **Atomaton Manual Comment** | (all) | 316 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 63 |
| Atomaton Manual Comment | `api graphql` | 57 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 48 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 43 |
| Atomaton Manual Comment | `run list` | 43 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 11 |
| Atomaton Manual Comment | `api rate_limit` | 6 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 6 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Manual Comment | `issue comment` | 4 |
| Atomaton Manual Comment | `label create` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Manual Comment | `pr list` | 3 |
| Atomaton Manual Comment | `pr view` | 3 |
| Atomaton Manual Comment | `workflow run` | 3 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2167` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2062` | 1 |
| **Atomaton Run Watch** | (all) | 215 |
| Atomaton Run Watch | `run list` | 57 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 43 |
| Atomaton Run Watch | `api graphql` | 34 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 28 |
| Atomaton Run Watch | `api rate_limit` | 26 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton Run Watch | `label create` | 4 |
| Atomaton Run Watch | `pr view` | 4 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/4c592431527c9b6780fdda7f5cfbef151f38feb4/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/69630a84be8a2ab5f0b097e3813fe1b9fc08af99/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/b732315660a89f06144d6f1c5d56a6b92d6cf3ec/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/f9dc6773e94c86d337d167b186c0067a5d3d8097/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Run Watch | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Run Watch | `workflow run` | 1 |
| **Atomaton Patrol** | (all) | 209 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 119 |
| Atomaton Patrol | `api graphql` | 68 |
| Atomaton Patrol | `api rate_limit` | 12 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 8 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| **Atomaton Sub-Issue Closed** | (all) | 80 |
| Atomaton Sub-Issue Closed | `api graphql` | 25 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 23 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 16 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 6 |
| Atomaton Sub-Issue Closed | `pr list` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2103` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2122` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2188` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Sub-Issue Closed | `issue comment` | 1 |
| **Atomaton PR Closed** | (all) | 41 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 11 |
| Atomaton PR Closed | `api graphql` | 9 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 8 |
| Atomaton PR Closed | `pr view` | 5 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/2c28a607d7fed9c9826af4916f4fd013e66137ff/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/4c592431527c9b6780fdda7f5cfbef151f38feb4/check-runs` | 1 |
| Atomaton PR Closed | `issue comment` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton PR Entry** | (all) | 6 |
| Atomaton PR Entry | `workflow run` | 3 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton PR Entry | `issue comment` | 1 |
| Atomaton PR Entry | `pr view` | 1 |
| **Atomaton Deploy** | (all) | 5 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 3 |
| Atomaton Deploy | `api repos/:repo/compare/063f0f6de2d38341fcf32d792423a044b8fe6491...10bf80a4f64cf9afb9c3c17bfde54ccf497f01cf` | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 8906 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 07:00 | 1 | 0 | Atomaton Deploy Entry: 0 |
| 2026-12-23 08:00 | 174 | 7521 | Atomaton PR Closed: 16, Atomaton Deploy: 7, Atomaton Deploy Entry: 1, Atomaton Manual Comment: 658, Atomaton Patrol: 160, Atomaton Run Watch: 605, Atomaton Validate PR: 618, Atomaton Sub-Issue Closed: 326, Atomaton Runner: 3095, Atomaton Check: 2033, Atomaton New Release: 2 |
| 2026-12-23 09:00 | 137 | 10654 | Atomaton Validate PR: 1836, Atomaton Check: 5109, Atomaton Runner: 2906, Atomaton Patrol: 225, Atomaton Sub-Issue Closed: 81, Atomaton Manual Comment: 165, Atomaton Run Watch: 243, Atomaton Deploy: 3, Atomaton New Release: 2, Atomaton Entry: 38, Atomaton PR Closed: 45, Atomaton Deploy Entry: 1 |
| 2026-12-23 10:00 | 118 | 11902 | Atomaton Validate PR: 2573, Atomaton Check: 5796, Atomaton Runner: 2791, Atomaton New Release: 2, Atomaton Patrol: 223, Atomaton Manual Comment: 219, Atomaton Entry: 92, Atomaton Run Watch: 136, Atomaton PR Entry: 10, Atomaton PR Closed: 32, Atomaton Sub-Issue Closed: 24, Atomaton Deploy: 3, Atomaton Deploy Entry: 1 |
| 2026-12-23 11:00 | 153 | 11467 | Atomaton Validate PR: 1549, Atomaton Run Watch: 401, Atomaton Manual Comment: 429, Atomaton Sub-Issue Closed: 156, Atomaton PR Closed: 48, Atomaton Deploy: 27, Atomaton Check: 5829, Atomaton Deploy Entry: 3, Atomaton Patrol: 261, Atomaton Runner: 2737, Atomaton New Release: 3, Atomaton Update: 18, Atomaton PR Entry: 6 |
| 2026-12-23 12:00 | 78 | 7012 | Atomaton Validate PR: 1840, Atomaton Runner: 1429, Atomaton Check: 3093, Atomaton Patrol: 205, Atomaton Manual Comment: 187, Atomaton Run Watch: 170, Atomaton Sub-Issue Closed: 55, Atomaton PR Closed: 26, Atomaton Deploy: 4, Atomaton New Release: 2, Atomaton Deploy Entry: 1 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51331543054#1** |  |  | 92 | 94 |
| 51331543054 | Atomaton Runner / run | `api graphql` | 34 |  |
| 51331543054 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |
| 51331543054 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |
| 51331543054 | Atomaton Runner / run | `run list` | 8 |  |
| 51331543054 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51331543054 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51331543054 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51331543054 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51331543054 | Atomaton Runner / run | `label create` | 2 |  |
| 51331543054 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51331543054 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 1 |  |
| 51331543054 | Atomaton Runner / run | `pr list` | 1 |  |
| **51332702308#1** |  |  | 0 |  |
| **51331524430#1** |  |  | 119 | 112 |
| 51331524430 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 21 |  |
| 51331524430 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51331524430 | Atomaton Runner / run | `run list` | 16 |  |
| 51331524430 | Atomaton Runner / run | `api graphql` | 13 |  |
| 51331524430 | Atomaton Runner / run | `pr view` | 11 |  |
| 51331524430 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51331524430 | Atomaton Runner / run | `api repos/:repo/commits/10b32624a304577c6d2a612b3b2698c8352962c4/check-runs` | 4 |  |
| 51331524430 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51331524430 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |
| 51331524430 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51331524430 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51331524430 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51331524430 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51331524430 | Atomaton Runner / run | `api repos/:repo/compare/main...10b32624a304577c6d2a612b3b2698c8352962c4` | 2 |  |
| 51331524430 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51331524430 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51331524430 | Atomaton Runner / run | `label create` | 2 |  |
| 51331524430 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51331524430 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51331524430 | Atomaton Runner / run | `api repos/:repo/commits/5224a80a2c7288513e4251eda3806a41c6586db5/check-runs` | 1 |  |
| 51331524430 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51331524430 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51331524430 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51331524430 | Atomaton Runner / run | `pr list` | 1 |  |
| 51331524430 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51332987401#1** |  |  | 16 |  |
| 51332987401 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51332987401 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51332987401 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51332987401 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51332987401 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51332987401 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51332987401 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51332987401 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51332987401 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51333200280#1** |  |  | 25 | 17 |
| 51333200280 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51333200280 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51333200280 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51333200280 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51333200280 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51333200280 | Atomaton Run Watch / watch | `api repos/:repo/commits/f9dc6773e94c86d337d167b186c0067a5d3d8097/check-runs` | 1 |  |
| 51333200280 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51333200280 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51333200280 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51333200280 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51333200280 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51333067962#1** |  |  | 0 |  |
| **51333398590#1** |  |  | 21 |  |
| 51333398590 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2103` | 1 |  |
| 51333398590 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |
| 51333398590 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |
| 51333398590 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |
| 51333398590 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51333398590 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |
| 51333398590 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51333398590 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues` | 2 |  |
| 51333398590 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51333398590 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |
| 51333398590 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |
| **51333391242#1** |  |  | 5 |  |
| 51333391242 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51333391242 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51333391242 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51333121006#1** |  |  | 22 |  |
| 51333121006 | Atomaton Validate PR / machinery | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...f9dc6773e94c86d337d167b186c0067a5d3d8097` | 1 |  |
| 51333121006 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| 51333121006 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51333121006 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51333121006 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51333121006 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51333121006 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51333121006 | Atomaton Validate PR / validate | `api repos/:repo/commits/f9dc6773e94c86d337d167b186c0067a5d3d8097/check-runs` | 1 |  |
| 51333121006 | Atomaton Validate PR / validate | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...f9dc6773e94c86d337d167b186c0067a5d3d8097` | 1 |  |
| 51333121006 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51333121006 | Atomaton Validate PR / validate | `release download` | 1 |  |
| 51333121006 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51333396255#1** |  |  | 0 |  |
| **51334013002#1** |  |  | 5 |  |
| 51334013002 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51334013002 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51334013002 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51333952591#1** |  |  | 0 |  |
| **51333498249#1** |  |  | 16 | 0 |
| 51333498249 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51333498249 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51333498249 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51333498249 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51333498249 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| **51334156556#1** |  |  | 18 | 25 |
| 51334156556 | Atomaton Run Watch / watch | `api graphql` | 6 |  |
| 51334156556 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51334156556 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51334156556 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51334156556 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| **51334233804#1** |  |  | 64 | 71 |
| 51334233804 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 57 |  |
| 51334233804 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |
| 51334233804 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51334233804 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| **51334365632#1** |  |  | 5 |  |
| 51334365632 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51334365632 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51334365632 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51334367074#1** |  |  | 3 |  |
| 51334367074 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2122` | 1 |  |
| 51334367074 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |
| **51334200354#1** |  |  | 25 | 10 |
| 51334200354 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51334200354 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51334200354 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51334200354 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51334200354 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51334200354 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51334200354 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51334200354 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51334200354 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51334497858#1** |  |  | 22 |  |
| 51334497858 | Atomaton Manual Comment / parse | `run list` | 8 |  |
| 51334497858 | Atomaton Manual Comment / parse | `api graphql` | 4 |  |
| 51334497858 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51334497858 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51334497858 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51334497858 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51334497858 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |
| **51334656061#1** |  |  | 16 | 1 |
| 51334656061 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51334656061 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51334656061 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51334656061 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51334656061 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
