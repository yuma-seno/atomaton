# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,783 | 0.8% | 37 | 4,724 | 6 | 7.3 |
| Last 30 days | 4,261 | 3% | 92 | 5,108 | 9 | 10.0 |
| Last year | 5,089 | 3.9% | 119 | 10,246 | 10 | 11.1 |
| All time | 5,089 | 3.9% | 119 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,891 |
| `failed` | 147 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

770 sessions.

**Ran to an end without a report:** 167 of 767 sessions whose last run the core recorded as `completed` — 21.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**564,852,495 tokens** over 1,015 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.6% of that prompt was served from cache**, over the 992 of 1,015 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 301,567 | 1,263,490 | 3,909,043 | 9,592,390 | 564,852,495 |
| messages per session | 44 | 125 | 256 | 345 | 45,878 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 257 | 33.4% |
| `reviewer` | 251 | 32.6% |
| `atomaton` | 198 | 25.7% |
| `architect` | 64 | 8.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,489 | 302 | 116 | 4.7% |
| `read` | 3,070 | 99 | 4 | 3.2% |
| `grep` | 2,047 | 189 | 7 | 9.2% |
| `edit` | 741 | 20 | 0 | 2.7% |
| `check_merge_readiness` | 572 | 33 | 1 | 5.8% |
| `commit_and_push` | 478 | 51 | 1 | 10.7% |
| `create_pr` | 453 | 136 | 2 | 30% |
| `load_skill` | 359 | 14 | 2 | 3.9% |
| `get_issue_comments` | 315 | 12 | 1 | 3.8% |
| `get_issue` | 256 | 4 | 0 | 1.6% |
| `merge_base_into_branch` | 231 | 79 | 9 | 34.2% |
| `request_close_issue` | 227 | 2 | 0 | 0.9% |
| `get_pr` | 222 | 11 | 2 | 5% |
| `list_workflow_runs` | 219 | 9 | 0 | 4.1% |
| `delegate` | 212 | 1 | 0 | 0.5% |
| `get_job_log` | 210 | 10 | 1 | 4.8% |
| `merge_pr` | 192 | 2 | 0 | 1% |
| `get_workflow_run` | 186 | 6 | 3 | 3.2% |
| `search_issues` | 180 | 1 | 0 | 0.6% |
| `get_pr_diff` | 178 | 3 | 0 | 1.7% |
| `fetch` | 166 | 6 | 0 | 3.6% |
| `create_sub_issue` | 161 | 7 | 2 | 4.3% |
| `write` | 150 | 3 | 0 | 2% |
| `search_code` | 149 | 0 | 0 | 0% |
| `get_branch` | 144 | 7 | 0 | 4.9% |
| `get_check_runs` | 131 | 10 | 0 | 7.6% |
| `launch_sub_agent` | 110 | 15 | 1 | 13.6% |
| `glob` | 103 | 3 | 0 | 2.9% |
| `update_pr` | 94 | 6 | 0 | 6.4% |
| `delegate_large` | 69 | 0 | 0 | 0% |
| `list` | 63 | 3 | 0 | 4.8% |
| `create_root_issue` | 60 | 1 | 0 | 1.7% |
| `delegate_readonly_large` | 58 | 0 | 0 | 0% |
| `delegate_readonly` | 44 | 0 | 0 | 0% |
| `list_prs` | 34 | 0 | 0 | 0% |
| `reload_environment` | 27 | 5 | 0 | 18.5% |
| `get_pr_reviews` | 23 | 2 | 0 | 8.7% |
| `sync_branch` | 23 | 8 | 0 | 34.8% |
| `search_remote_code` | 14 | 5 | 0 | 35.7% |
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
| `other` | 4,476 | 69% |
| `edit` | 988 | 15.2% |
| `open` | 501 | 7.7% |
| `search` | 369 | 5.7% |
| `verify` | 155 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 206 | 57.4% |
| `conventions` | 136 | 37.9% |
| `invariant-shape` | 12 | 3.3% |
| `reference-repos` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `environment` | 1 | 0.3% |
| `web-search` | 1 | 0.3% |

## Last 30 days

1,865 sessions.

**Ran to an end without a report:** 490 of 1,823 sessions whose last run the core recorded as `completed` — 26.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,788,851,686 tokens** over 2,095 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 2,071 of 2,095 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 583,920 | 3,119,260 | 9,765,436 | 35,882,108 | 2,788,851,686 |
| messages per session | 78 | 223 | 340 | 598 | 189,406 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 652 | 35% |
| `engineer` | 628 | 33.7% |
| `atomaton` | 499 | 26.8% |
| `architect` | 78 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,814 | 927 | 531 | 2.7% |
| `read` | 20,571 | 239 | 19 | 1.2% |
| `grep` | 10,658 | 290 | 26 | 2.7% |
| `edit` | 5,821 | 141 | 1 | 2.4% |
| `load_skill` | 1,610 | 15 | 3 | 0.9% |
| `fetch` | 1,458 | 102 | 1 | 7% |
| `check_merge_readiness` | 1,395 | 43 | 1 | 3.1% |
| `get_issue_comments` | 1,320 | 13 | 3 | 1% |
| `commit_and_push` | 1,230 | 105 | 2 | 8.5% |
| `get_pr` | 1,209 | 16 | 4 | 1.3% |
| `get_check_runs` | 1,144 | 48 | 0 | 4.2% |
| `get_issue` | 1,092 | 5 | 2 | 0.5% |
| `create_pr` | 973 | 192 | 3 | 19.7% |
| `write` | 786 | 13 | 0 | 1.7% |
| `get_branch` | 695 | 11 | 0 | 1.6% |
| `get_pr_diff` | 680 | 4 | 0 | 0.6% |
| `list` | 624 | 7 | 0 | 1.1% |
| `glob` | 612 | 3 | 1 | 0.5% |
| `request_close_issue` | 594 | 6 | 0 | 1% |
| `merge_pr` | 520 | 4 | 0 | 0.8% |
| `get_pr_reviews` | 472 | 2 | 0 | 0.4% |
| `search_issues` | 447 | 1 | 0 | 0.2% |
| `search_code` | 409 | 0 | 2 | 0% |
| `merge_base_into_branch` | 316 | 87 | 9 | 27.5% |
| `update_pr` | 314 | 26 | 0 | 8.3% |
| `create_sub_issue` | 313 | 12 | 2 | 3.8% |
| `delegate` | 272 | 3 | 0 | 1.1% |
| `list_pr_review_comments` | 248 | 0 | 1 | 0% |
| `list_workflow_runs` | 219 | 9 | 0 | 4.1% |
| `get_job_log` | 210 | 10 | 1 | 4.8% |
| `launch_sub_agent` | 197 | 17 | 1 | 8.6% |
| `get_workflow_run` | 186 | 6 | 3 | 3.2% |
| `list_prs` | 148 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `create_root_issue` | 107 | 2 | 0 | 1.9% |
| `delegate_readonly` | 104 | 0 | 0 | 0% |
| `delegate_large` | 103 | 3 | 0 | 2.9% |
| `delegate_readonly_large` | 86 | 0 | 0 | 0% |
| `sync_branch` | 62 | 23 | 0 | 37.1% |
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
| `other` | 25,242 | 72.5% |
| `edit` | 3,922 | 11.3% |
| `search` | 2,868 | 8.2% |
| `open` | 1,627 | 4.7% |
| `verify` | 1,155 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 812 | 50.4% |
| `japanese` | 731 | 45.4% |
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

2,185 sessions.

**Ran to an end without a report:** 550 of 2,130 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,923,094,151 tokens** over 2,503 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,477 of 2,503 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,563,017 | 11,776,383 | 73,718,100 | 3,923,094,151 |
| messages per session | 85 | 237 | 401 | 731 | 242,613 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 786 | 36% |
| `engineer` | 733 | 33.5% |
| `atomaton` | 579 | 26.5% |
| `architect` | 79 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,287 | 1,098 | 653 | 2.5% |
| `read` | 27,035 | 273 | 19 | 1% |
| `grep` | 15,628 | 402 | 46 | 2.6% |
| `edit` | 8,035 | 179 | 1 | 2.2% |
| `fetch` | 2,512 | 200 | 1 | 8% |
| `load_skill` | 1,709 | 24 | 3 | 1.4% |
| `get_issue_comments` | 1,681 | 13 | 13 | 0.8% |
| `check_merge_readiness` | 1,616 | 43 | 1 | 2.7% |
| `get_pr` | 1,572 | 25 | 4 | 1.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,498 | 61 | 0 | 4.1% |
| `get_issue` | 1,457 | 19 | 7 | 1.3% |
| `commit_and_push` | 1,436 | 115 | 2 | 8% |
| `create_pr` | 1,152 | 249 | 3 | 21.6% |
| `list` | 1,015 | 12 | 0 | 1.2% |
| `write` | 989 | 15 | 0 | 1.5% |
| `glob` | 943 | 4 | 2 | 0.4% |
| `get_branch` | 908 | 11 | 0 | 1.2% |
| `get_pr_diff` | 823 | 7 | 0 | 0.9% |
| `request_close_issue` | 704 | 7 | 0 | 1% |
| `merge_pr` | 591 | 4 | 0 | 0.7% |
| `search_issues` | 579 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 563 | 2 | 0 | 0.4% |
| `search_code` | 461 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `merge_base_into_branch` | 321 | 87 | 9 | 27.1% |
| `list_pr_review_comments` | 316 | 0 | 1 | 0% |
| `update_pr` | 314 | 26 | 0 | 8.3% |
| `delegate` | 301 | 3 | 0 | 1% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_workflow_runs` | 219 | 9 | 0 | 4.1% |
| `list_prs` | 216 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_job_log` | 210 | 10 | 1 | 4.8% |
| `get_workflow_run` | 186 | 6 | 3 | 3.2% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 141 | 3 | 0 | 2.1% |
| `delegate_readonly` | 133 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 111 | 3 | 0 | 2.7% |
| `delegate_readonly_large` | 93 | 0 | 3 | 0% |
| `sync_branch` | 78 | 30 | 0 | 38.5% |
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
| `other` | 31,994 | 73.9% |
| `edit` | 4,588 | 10.6% |
| `search` | 3,404 | 7.9% |
| `open` | 1,899 | 4.4% |
| `verify` | 1,402 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 812 | 42.3% |
| `japanese` | 731 | 38.1% |
| `project/conventions` | 241 | 12.6% |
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

2,308 sessions.

**Ran to an end without a report:** 550 of 2,130 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,923,094,151 tokens** over 2,503 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,477 of 2,503 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,563,017 | 11,776,383 | 73,718,100 | 3,923,094,151 |
| messages per session | 79 | 234 | 398 | 731 | 243,125 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 822 | 35.6% |
| `reviewer` | 795 | 34.4% |
| `atomaton` | 603 | 26.1% |
| `architect` | 79 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,287 | 1,098 | 653 | 2.5% |
| `read` | 27,035 | 273 | 19 | 1% |
| `grep` | 15,628 | 402 | 46 | 2.6% |
| `edit` | 8,035 | 179 | 1 | 2.2% |
| `fetch` | 2,512 | 200 | 1 | 8% |
| `load_skill` | 1,709 | 24 | 3 | 1.4% |
| `get_issue_comments` | 1,681 | 13 | 13 | 0.8% |
| `check_merge_readiness` | 1,616 | 43 | 1 | 2.7% |
| `get_pr` | 1,572 | 25 | 4 | 1.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,498 | 61 | 0 | 4.1% |
| `get_issue` | 1,457 | 19 | 7 | 1.3% |
| `commit_and_push` | 1,436 | 115 | 2 | 8% |
| `create_pr` | 1,152 | 249 | 3 | 21.6% |
| `list` | 1,015 | 12 | 0 | 1.2% |
| `write` | 989 | 15 | 0 | 1.5% |
| `glob` | 943 | 4 | 2 | 0.4% |
| `get_branch` | 908 | 11 | 0 | 1.2% |
| `get_pr_diff` | 823 | 7 | 0 | 0.9% |
| `request_close_issue` | 704 | 7 | 0 | 1% |
| `merge_pr` | 591 | 4 | 0 | 0.7% |
| `search_issues` | 579 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 563 | 2 | 0 | 0.4% |
| `search_code` | 461 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `merge_base_into_branch` | 321 | 87 | 9 | 27.1% |
| `list_pr_review_comments` | 316 | 0 | 1 | 0% |
| `update_pr` | 314 | 26 | 0 | 8.3% |
| `delegate` | 301 | 3 | 0 | 1% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_workflow_runs` | 219 | 9 | 0 | 4.1% |
| `list_prs` | 216 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_job_log` | 210 | 10 | 1 | 4.8% |
| `get_workflow_run` | 186 | 6 | 3 | 3.2% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 141 | 3 | 0 | 2.1% |
| `delegate_readonly` | 133 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 111 | 3 | 0 | 2.7% |
| `delegate_readonly_large` | 93 | 0 | 3 | 0% |
| `sync_branch` | 78 | 30 | 0 | 38.5% |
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
| `other` | 31,994 | 73.9% |
| `edit` | 4,588 | 10.6% |
| `search` | 3,404 | 7.9% |
| `open` | 1,899 | 4.4% |
| `verify` | 1,402 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 812 | 42.3% |
| `japanese` | 731 | 38.1% |
| `project/conventions` | 241 | 12.6% |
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
| **Atomaton Check** | (all) | 3382 |
| Atomaton Check | `run list` | 1220 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 889 |
| Atomaton Check | `api graphql` | 270 |
| Atomaton Check | `issue list` | 210 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 180 |
| Atomaton Check | `api repos/:repo/issues/:n` | 180 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 80 |
| Atomaton Check | `pr list` | 80 |
| Atomaton Check | `api repos/:repo/collaborators` | 70 |
| Atomaton Check | `issue create` | 70 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 20 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 20 |
| Atomaton Check | `workflow run` | 20 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 10 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 10 |
| Atomaton Check | `issue close` | 10 |
| Atomaton Check | `issue comment` | 10 |
| Atomaton Check | `api repos/:repo/releases/latest` | 3 |
| **Atomaton Validate PR** | (all) | 2565 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2136 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 96 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 68 |
| Atomaton Validate PR | `pr view` | 50 |
| Atomaton Validate PR | `run list` | 36 |
| Atomaton Validate PR | `api graphql` | 34 |
| Atomaton Validate PR | `workflow run` | 20 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 19 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 17 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 14 |
| Atomaton Validate PR | `workflow view` | 10 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 9 |
| Atomaton Validate PR | `issue comment` | 7 |
| Atomaton Validate PR | `release download` | 6 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Validate PR | `label create` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/1813474e0ff59fa544281cf99677b070b26bd433/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/cb781f3930890ad5d2c5caa63c9927a6e9655736/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/e2053371511915ff27da308feb120219ede5d12e/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/f23b3b3a60a9d2b6a31f6e70c7ecdcdda859423b/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d651686535df894fe5416a984036792705877091...2390413074bc7f0978dc40e6ffa3c9c028d65c1b` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1991` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2076` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/0554a1c81db42fa14c8e6d9945f38cb2dc1b3e70/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2390413074bc7f0978dc40e6ffa3c9c028d65c1b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2a3a3eb812e7b97144a292e956f4b71cb930c746/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2e3447c60df94b9f8121d4ed07bb1ae60bbaf8e6/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/4285ad4ce7e5785ee166929bf08f2e6a82a46187/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5fbe97ea615f7e99981ccc12a00ad1bfcde4ed19/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/675ae8f4dddaf966cfc60180ab319f05d4986d8e/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/7cb400f430b7f9d0d375807b7e008a1143b2db9f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/9116a06edb20ccf103c9539f990df5413f7458d2/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/a62042d34930f4c3435fbfd41b7ff7561f450fa7/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ac451c28f2b595fa5168ccf57926ca9899d9476a/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ad5ef4e9abadc67e29224ffb097488c9e56848df/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/f088e038682f6571c25411d248c43f7e92340f56/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/5becb77be5135af0fe576394106acfcd229f894a...4285ad4ce7e5785ee166929bf08f2e6a82a46187` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/63290f28b09f419978fa22bc79c840f7e9678bf4...9116a06edb20ccf103c9539f990df5413f7458d2` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/f62fbd1a1e12aeb7b9bb5083fa2acdeac8c7c529...7cb400f430b7f9d0d375807b7e008a1143b2db9f` | 1 |
| **Atomaton Runner** | (all) | 1380 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 237 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 194 |
| Atomaton Runner | `api graphql` | 191 |
| Atomaton Runner | `run list` | 159 |
| Atomaton Runner | `pr view` | 125 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 42 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 35 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 35 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 32 |
| Atomaton Runner | `api rate_limit` | 24 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 22 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 22 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 22 |
| Atomaton Runner | `label create` | 22 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 21 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 16 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 16 |
| Atomaton Runner | `pr list` | 13 |
| Atomaton Runner | `workflow run` | 12 |
| Atomaton Runner | `api repos/:repo/collaborators` | 11 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-1991` | 10 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2076` | 10 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/4285ad4ce7e5785ee166929bf08f2e6a82a46187/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/7cb400f430b7f9d0d375807b7e008a1143b2db9f/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/9116a06edb20ccf103c9539f990df5413f7458d2/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/ad5ef4e9abadc67e29224ffb097488c9e56848df/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 6 |
| Atomaton Runner | `api repos/:repo/commits/0554a1c81db42fa14c8e6d9945f38cb2dc1b3e70/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/2a3a3eb812e7b97144a292e956f4b71cb930c746/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/5fbe97ea615f7e99981ccc12a00ad1bfcde4ed19/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/a62042d34930f4c3435fbfd41b7ff7561f450fa7/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/ac451c28f2b595fa5168ccf57926ca9899d9476a/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/f088e038682f6571c25411d248c43f7e92340f56/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/f23b3b3a60a9d2b6a31f6e70c7ecdcdda859423b/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/merges` | 4 |
| Atomaton Runner | `api repos/:repo/pulls` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Runner | `issue comment` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1991...2a3a3eb812e7b97144a292e956f4b71cb930c746` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1991...7cb400f430b7f9d0d375807b7e008a1143b2db9f` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2076...4285ad4ce7e5785ee166929bf08f2e6a82a46187` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2076...5fbe97ea615f7e99981ccc12a00ad1bfcde4ed19` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...0554a1c81db42fa14c8e6d9945f38cb2dc1b3e70` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...9116a06edb20ccf103c9539f990df5413f7458d2` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...a62042d34930f4c3435fbfd41b7ff7561f450fa7` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ac451c28f2b595fa5168ccf57926ca9899d9476a` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ad5ef4e9abadc67e29224ffb097488c9e56848df` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...f088e038682f6571c25411d248c43f7e92340f56` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...f23b3b3a60a9d2b6a31f6e70c7ecdcdda859423b` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 2 |
| Atomaton Runner | `api repos/:repo/commits/0f4c20d823f6e72cd476f7c716cdf917e693b163/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/5e876ca2ce9f606dd67933dc61ae246892cda382/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/62a27777119de4184fd4e18bd2eeb380905f6045/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |
| **Atomaton Patrol** | (all) | 221 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 134 |
| Atomaton Patrol | `api graphql` | 67 |
| Atomaton Patrol | `api rate_limit` | 10 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 8 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| **Atomaton Manual Comment** | (all) | 219 |
| Atomaton Manual Comment | `api graphql` | 76 |
| Atomaton Manual Comment | `run list` | 42 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 30 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 22 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 14 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Manual Comment | `workflow run` | 3 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `issue comment` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1898` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1911` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/merges` | 1 |
| Atomaton Manual Comment | `label create` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| **Atomaton Run Watch** | (all) | 136 |
| Atomaton Run Watch | `run list` | 44 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 22 |
| Atomaton Run Watch | `api graphql` | 18 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 18 |
| Atomaton Run Watch | `api rate_limit` | 14 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Run Watch | `label create` | 5 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Run Watch | `pr view` | 2 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Run Watch | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/2390413074bc7f0978dc40e6ffa3c9c028d65c1b/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Entry** | (all) | 92 |
| Atomaton Entry | `api graphql` | 25 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 21 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 19 |
| Atomaton Entry | `run list` | 12 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Entry | `api rate_limit` | 2 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Entry | `label create` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2178` | 1 |
| Atomaton Entry | `pr list` | 1 |
| Atomaton Entry | `workflow run` | 1 |
| **Atomaton PR Closed** | (all) | 65 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 15 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 11 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 9 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 9 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 9 |
| Atomaton PR Closed | `api graphql` | 5 |
| Atomaton PR Closed | `pr view` | 3 |
| Atomaton PR Closed | `run list` | 2 |
| Atomaton PR Closed | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton PR Closed | `issue comment` | 1 |
| **Atomaton PR Entry** | (all) | 5 |
| Atomaton PR Entry | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton PR Entry | `pr view` | 1 |
| Atomaton PR Entry | `run list` | 1 |
| Atomaton PR Entry | `workflow run` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 8068 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 06:00 | 1 | 0 | Atomaton Deploy Entry: 0 |
| 2026-12-23 07:00 | 1 | 0 | Atomaton Deploy Entry: 0 |
| 2026-12-23 08:00 | 174 | 7521 | Atomaton PR Closed: 16, Atomaton Deploy: 7, Atomaton Deploy Entry: 1, Atomaton Manual Comment: 658, Atomaton Patrol: 160, Atomaton Run Watch: 605, Atomaton Validate PR: 618, Atomaton Sub-Issue Closed: 326, Atomaton Runner: 3095, Atomaton Check: 2033, Atomaton New Release: 2 |
| 2026-12-23 09:00 | 137 | 10654 | Atomaton Validate PR: 1836, Atomaton Check: 5109, Atomaton Runner: 2906, Atomaton Patrol: 225, Atomaton Sub-Issue Closed: 81, Atomaton Manual Comment: 165, Atomaton Run Watch: 243, Atomaton Deploy: 3, Atomaton New Release: 2, Atomaton Entry: 38, Atomaton PR Closed: 45, Atomaton Deploy Entry: 1 |
| 2026-12-23 10:00 | 74 | 7975 | Atomaton Validate PR: 2565, Atomaton Check: 3382, Atomaton Runner: 1351, Atomaton New Release: 2, Atomaton Patrol: 221, Atomaton Manual Comment: 209, Atomaton Entry: 92, Atomaton Run Watch: 128, Atomaton PR Entry: 5, Atomaton PR Closed: 20 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51307928082#1** |  |  | 97 |  |
| 51307928082 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 73 |  |
| 51307928082 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51307928082 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51307928082 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51307928082 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51307928082 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51307928082 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51307928082 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51307928082 | Atomaton Validate PR / validate | `api repos/:repo/commits/a62042d34930f4c3435fbfd41b7ff7561f450fa7/check-runs` | 1 |  |
| 51307928082 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51307928082 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51308341230#1** |  |  | 24 | 6 |
| 51308341230 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51308341230 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51308341230 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51308341230 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51308341230 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51308341230 | Atomaton Run Watch / watch | `api repos/:repo/commits/2390413074bc7f0978dc40e6ffa3c9c028d65c1b/check-runs` | 1 |  |
| 51308341230 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51308341230 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51308341230 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51308341230 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51308077248#1** |  |  | 133 |  |
| 51308077248 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 125 |  |
| 51308077248 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51308077248 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51308077248 | Atomaton Validate PR / validate | `api repos/:repo/commits/ac451c28f2b595fa5168ccf57926ca9899d9476a/check-runs` | 1 |  |
| 51308077248 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |
| 51308077248 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51308077248 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51308077248 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| **51308282681#1** |  |  | 22 |  |
| 51308282681 | Atomaton Validate PR / machinery | `api repos/:repo/compare/d651686535df894fe5416a984036792705877091...2390413074bc7f0978dc40e6ffa3c9c028d65c1b` | 1 |  |
| 51308282681 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| 51308282681 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51308282681 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51308282681 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51308282681 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51308282681 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51308282681 | Atomaton Validate PR / validate | `api repos/:repo/commits/2390413074bc7f0978dc40e6ffa3c9c028d65c1b/check-runs` | 1 |  |
| 51308282681 | Atomaton Validate PR / validate | `api repos/:repo/compare/d651686535df894fe5416a984036792705877091...2390413074bc7f0978dc40e6ffa3c9c028d65c1b` | 1 |  |
| 51308282681 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51308282681 | Atomaton Validate PR / validate | `release download` | 1 |  |
| 51308282681 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51308347411#1** |  |  | 0 |  |
| **51309007128#1** |  |  | 144 | 73 |
| 51309007128 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51309007128 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51309007128 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51309007128 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51309007128 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51309007128 | Atomaton Manual Comment / run | `api graphql` | 72 |  |
| 51309007128 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51309007128 | Atomaton Manual Comment / run | `run list` | 16 |  |
| 51309007128 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 10 |  |
| 51309007128 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |
| 51309007128 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51309007128 | Atomaton Manual Comment / run | `api repos/:repo/pulls` | 2 |  |
| 51309007128 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |
| 51309007128 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 1 |  |
| 51309007128 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1898` | 1 |  |
| 51309007128 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1911` | 1 |  |
| 51309007128 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51309007128 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51309007128 | Atomaton Manual Comment / run | `api repos/:repo/merges` | 1 |  |
| 51309007128 | Atomaton Manual Comment / run | `issue comment` | 1 |  |
| 51309007128 | Atomaton Manual Comment / run | `label create` | 1 |  |
| 51309007128 | Atomaton Manual Comment / run | `pr list` | 1 |  |
| 51309007128 | Atomaton Manual Comment / run | `workflow run` | 1 |  |
| **51308697912#1** |  |  | 0 |  |
| **51308767140#1** |  |  | 0 |  |
| **51309184575#1** |  |  | 23 | 4 |
| 51309184575 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51309184575 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51309184575 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51309184575 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51309184575 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51309184575 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51309184575 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51310946835#1** |  |  | 5 |  |
| 51310946835 | Atomaton PR Entry / hand-off | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51310946835 | Atomaton PR Entry / hand-off | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51310946835 | Atomaton PR Entry / hand-off | `pr view` | 1 |  |
| 51310946835 | Atomaton PR Entry / hand-off | `run list` | 1 |  |
| 51310946835 | Atomaton PR Entry / hand-off | `workflow run` | 1 |  |
| **51310867969#1** |  |  | 79 | 96 |
| 51310867969 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 70 |  |
| 51310867969 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |
| 51310867969 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51310867969 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51310867969 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51311287873#1** |  |  | 32 | 26 |
| 51311287873 | Atomaton Run Watch / watch | `run list` | 12 |  |
| 51311287873 | Atomaton Run Watch / watch | `api graphql` | 6 |  |
| 51311287873 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51311287873 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51311287873 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51311287873 | Atomaton Run Watch / watch | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51311287873 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51311287873 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51311287873 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51311716533#1** |  |  | 0 |  |
| **51312277537#1** |  |  | 16 |  |
| 51312277537 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51312277537 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51312277537 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51312277537 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51312277537 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51312277537 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51312277537 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51312277537 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51312277537 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51312365980#1** |  |  | 11 |  |
| 51312365980 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51312365980 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51312365980 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51312365980 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51312365980 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| **51311982649#1** |  |  | 0 |  |
| **51312465104#1** |  |  | 25 | 6 |
| 51312465104 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51312465104 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51312465104 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51312465104 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51312465104 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51312465104 | Atomaton Run Watch / watch | `api repos/:repo/commits/fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1/check-runs` | 1 |  |
| 51312465104 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51312465104 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51312465104 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51312465104 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51312465104 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51311283701#1** |  |  | 0 |  |
| **51312405049#1** |  |  | 20 |  |
| 51312405049 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51312405049 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51312405049 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51312405049 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51312405049 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51312405049 | Atomaton Validate PR / validate | `api repos/:repo/commits/fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1/check-runs` | 1 |  |
| 51312405049 | Atomaton Validate PR / validate | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1` | 1 |  |
| 51312405049 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51312405049 | Atomaton Validate PR / validate | `release download` | 1 |  |
| 51312405049 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51314182337#1** |  |  | 20 |  |
| 51314182337 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51314182337 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |
| 51314182337 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51314182337 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 5 |  |
| 51314182337 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |  |
| 51314182337 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |  |
| 51314182337 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |  |
