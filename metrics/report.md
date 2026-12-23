# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,983 | 2.2% | 42 | 4,724 | 6 | 7.9 |
| Last 30 days | 4,565 | 3.4% | 93 | 5,108 | 9 | 10.0 |
| Last year | 5,399 | 4.2% | 116 | 10,246 | 10 | 11.1 |
| All time | 5,399 | 4.2% | 116 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,172 |
| `failed` | 176 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

791 sessions.

**Ran to an end without a report:** 177 of 776 sessions whose last run the core recorded as `completed` — 22.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**633,169,654 tokens** over 1,101 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.9% of that prompt was served from cache**, over the 1,079 of 1,101 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 331,294 | 1,291,066 | 3,600,761 | 9,592,390 | 633,169,654 |
| messages per session | 49 | 135 | 262 | 345 | 51,164 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 266 | 33.6% |
| `reviewer` | 260 | 32.9% |
| `atomaton` | 196 | 24.8% |
| `architect` | 69 | 8.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,770 | 299 | 109 | 4.4% |
| `read` | 3,652 | 101 | 2 | 2.8% |
| `grep` | 2,447 | 205 | 7 | 8.4% |
| `check_merge_readiness` | 733 | 40 | 1 | 5.5% |
| `edit` | 709 | 17 | 0 | 2.4% |
| `commit_and_push` | 522 | 64 | 1 | 12.3% |
| `get_issue_comments` | 464 | 14 | 2 | 3% |
| `load_skill` | 460 | 14 | 2 | 3% |
| `create_pr` | 450 | 135 | 2 | 30% |
| `get_issue` | 323 | 3 | 0 | 0.9% |
| `merge_base_into_branch` | 317 | 70 | 9 | 22.1% |
| `list_workflow_runs` | 316 | 17 | 0 | 5.4% |
| `get_pr` | 274 | 8 | 2 | 2.9% |
| `get_pr_diff` | 250 | 2 | 0 | 0.8% |
| `search_issues` | 247 | 0 | 0 | 0% |
| `get_job_log` | 231 | 10 | 1 | 4.3% |
| `delegate` | 230 | 1 | 0 | 0.4% |
| `get_workflow_run` | 223 | 7 | 3 | 3.1% |
| `request_close_issue` | 221 | 4 | 0 | 1.8% |
| `merge_pr` | 186 | 2 | 0 | 1.1% |
| `fetch` | 156 | 7 | 0 | 4.5% |
| `get_check_runs` | 152 | 10 | 0 | 6.6% |
| `search_code` | 150 | 0 | 0 | 0% |
| `create_sub_issue` | 145 | 7 | 1 | 4.8% |
| `get_branch` | 143 | 7 | 0 | 4.9% |
| `write` | 141 | 3 | 0 | 2.1% |
| `update_pr` | 117 | 6 | 0 | 5.1% |
| `glob` | 114 | 3 | 0 | 2.6% |
| `launch_sub_agent` | 98 | 16 | 1 | 16.3% |
| `create_root_issue` | 74 | 1 | 0 | 1.4% |
| `delegate_large` | 73 | 0 | 0 | 0% |
| `delegate_readonly_large` | 73 | 0 | 0 | 0% |
| `list` | 65 | 3 | 0 | 4.6% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `list_prs` | 45 | 0 | 0 | 0% |
| `get_pr_reviews` | 36 | 0 | 0 | 0% |
| `reload_environment` | 31 | 7 | 0 | 22.6% |
| `sync_branch` | 20 | 3 | 0 | 15% |
| `list_issues` | 14 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `list_pr_review_comments` | 4 | 0 | 1 | 0% |
| `read_public_thread` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `publish_draft` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,653 | 68.7% |
| `edit` | 1,072 | 15.8% |
| `open` | 518 | 7.7% |
| `search` | 364 | 5.4% |
| `verify` | 163 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 282 | 61.3% |
| `conventions` | 154 | 33.5% |
| `invariant-shape` | 18 | 3.9% |
| `reference-repos` | 3 | 0.7% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,930 sessions.

**Ran to an end without a report:** 502 of 1,876 sessions whose last run the core recorded as `completed` — 26.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,884,696,201 tokens** over 2,241 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the 2,217 of 2,241 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 572,441 | 3,020,992 | 9,427,728 | 35,882,108 | 2,884,696,201 |
| messages per session | 80 | 222 | 340 | 598 | 196,628 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 676 | 35% |
| `engineer` | 650 | 33.7% |
| `atomaton` | 510 | 26.4% |
| `architect` | 86 | 4.5% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 35,319 | 946 | 537 | 2.7% |
| `read` | 21,231 | 246 | 19 | 1.2% |
| `grep` | 11,087 | 311 | 26 | 2.8% |
| `edit` | 5,825 | 141 | 1 | 2.4% |
| `load_skill` | 1,719 | 15 | 3 | 0.9% |
| `check_merge_readiness` | 1,585 | 50 | 1 | 3.2% |
| `get_issue_comments` | 1,480 | 15 | 4 | 1% |
| `fetch` | 1,469 | 103 | 1 | 7% |
| `commit_and_push` | 1,297 | 121 | 2 | 9.3% |
| `get_pr` | 1,274 | 14 | 5 | 1.1% |
| `get_check_runs` | 1,178 | 49 | 0 | 4.2% |
| `get_issue` | 1,166 | 4 | 2 | 0.3% |
| `create_pr` | 994 | 196 | 3 | 19.7% |
| `write` | 803 | 13 | 0 | 1.6% |
| `get_pr_diff` | 763 | 3 | 0 | 0.4% |
| `get_branch` | 716 | 11 | 0 | 1.5% |
| `glob` | 627 | 3 | 1 | 0.5% |
| `list` | 627 | 7 | 0 | 1.1% |
| `request_close_issue` | 604 | 8 | 0 | 1.3% |
| `merge_pr` | 526 | 4 | 0 | 0.8% |
| `search_issues` | 517 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 485 | 1 | 0 | 0.2% |
| `search_code` | 416 | 0 | 2 | 0% |
| `merge_base_into_branch` | 410 | 82 | 9 | 20% |
| `update_pr` | 342 | 26 | 0 | 7.6% |
| `create_sub_issue` | 318 | 12 | 2 | 3.8% |
| `list_workflow_runs` | 316 | 17 | 0 | 5.4% |
| `delegate` | 293 | 3 | 0 | 1% |
| `list_pr_review_comments` | 248 | 0 | 1 | 0% |
| `get_job_log` | 231 | 10 | 1 | 4.3% |
| `get_workflow_run` | 223 | 7 | 3 | 3.1% |
| `launch_sub_agent` | 202 | 18 | 1 | 8.9% |
| `list_prs` | 164 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `create_root_issue` | 120 | 2 | 0 | 1.7% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `delegate_large` | 107 | 3 | 0 | 2.8% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate_readonly_large` | 101 | 0 | 0 | 0% |
| `sync_branch` | 64 | 22 | 0 | 34.4% |
| `list_issues` | 45 | 2 | 0 | 4.4% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 28 | 6 | 0 | 21.4% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 25,497 | 72.2% |
| `edit` | 4,050 | 11.5% |
| `search` | 2,907 | 8.2% |
| `open` | 1,690 | 4.8% |
| `verify` | 1,175 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 836 | 48.6% |
| `japanese` | 811 | 47.2% |
| `invariant-shape` | 34 | 2% |
| `web-search` | 16 | 0.9% |
| `reference-repos` | 5 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,253 sessions.

**Ran to an end without a report:** 564 of 2,186 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,019,141,293 tokens** over 2,650 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.4% of that prompt was served from cache**, over the 2,624 of 2,650 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 640,573 | 3,420,967 | 11,772,980 | 73,718,100 | 4,019,141,293 |
| messages per session | 87 | 236 | 400 | 731 | 250,189 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 811 | 36% |
| `engineer` | 757 | 33.6% |
| `atomaton` | 590 | 26.2% |
| `architect` | 87 | 3.9% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,896 | 1,118 | 660 | 2.5% |
| `read` | 27,723 | 280 | 19 | 1% |
| `grep` | 16,068 | 423 | 46 | 2.6% |
| `edit` | 8,058 | 179 | 1 | 2.2% |
| `fetch` | 2,530 | 201 | 1 | 7.9% |
| `get_issue_comments` | 1,842 | 15 | 14 | 0.8% |
| `load_skill` | 1,820 | 24 | 3 | 1.3% |
| `check_merge_readiness` | 1,807 | 50 | 1 | 2.8% |
| `get_pr` | 1,639 | 23 | 5 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,533 | 62 | 0 | 4% |
| `get_issue` | 1,533 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,505 | 131 | 2 | 8.7% |
| `create_pr` | 1,176 | 254 | 3 | 21.6% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,008 | 15 | 0 | 1.5% |
| `glob` | 959 | 4 | 2 | 0.4% |
| `get_branch` | 929 | 11 | 0 | 1.2% |
| `get_pr_diff` | 906 | 6 | 0 | 0.7% |
| `request_close_issue` | 716 | 9 | 0 | 1.3% |
| `search_issues` | 651 | 1 | 3 | 0.2% |
| `merge_pr` | 597 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 577 | 1 | 0 | 0.2% |
| `search_code` | 468 | 0 | 2 | 0% |
| `merge_base_into_branch` | 415 | 82 | 9 | 19.8% |
| `update_pr` | 342 | 26 | 0 | 7.6% |
| `create_sub_issue` | 340 | 12 | 2 | 3.5% |
| `delegate` | 322 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `list_workflow_runs` | 316 | 17 | 0 | 5.4% |
| `list_prs` | 232 | 0 | 4 | 0% |
| `get_job_log` | 231 | 10 | 1 | 4.3% |
| `launch_sub_agent` | 228 | 20 | 1 | 8.8% |
| `get_workflow_run` | 223 | 7 | 3 | 3.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `create_root_issue` | 155 | 3 | 0 | 1.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 115 | 3 | 0 | 2.6% |
| `delegate_readonly_large` | 108 | 0 | 3 | 0% |
| `sync_branch` | 80 | 29 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 62 | 2 | 0 | 3.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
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
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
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
| `other` | 32,344 | 73.7% |
| `edit` | 4,723 | 10.8% |
| `search` | 3,444 | 7.8% |
| `open` | 1,963 | 4.5% |
| `verify` | 1,422 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 836 | 41.2% |
| `japanese` | 811 | 40% |
| `project/conventions` | 241 | 11.9% |
| `invariant-shape` | 34 | 1.7% |
| `writing/japanese` | 33 | 1.6% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 5 | 0.2% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,377 sessions.

**Ran to an end without a report:** 564 of 2,186 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 124 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,019,141,293 tokens** over 2,650 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.4% of that prompt was served from cache**, over the 2,624 of 2,650 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 640,573 | 3,420,967 | 11,772,980 | 73,718,100 | 4,019,141,293 |
| messages per session | 81 | 233 | 398 | 731 | 250,704 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 847 | 35.6% |
| `reviewer` | 820 | 34.5% |
| `atomaton` | 614 | 25.8% |
| `architect` | 87 | 3.7% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,896 | 1,118 | 660 | 2.5% |
| `read` | 27,723 | 280 | 19 | 1% |
| `grep` | 16,068 | 423 | 46 | 2.6% |
| `edit` | 8,058 | 179 | 1 | 2.2% |
| `fetch` | 2,530 | 201 | 1 | 7.9% |
| `get_issue_comments` | 1,842 | 15 | 14 | 0.8% |
| `load_skill` | 1,820 | 24 | 3 | 1.3% |
| `check_merge_readiness` | 1,807 | 50 | 1 | 2.8% |
| `get_pr` | 1,639 | 23 | 5 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,533 | 62 | 0 | 4% |
| `get_issue` | 1,533 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,505 | 131 | 2 | 8.7% |
| `create_pr` | 1,176 | 254 | 3 | 21.6% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,008 | 15 | 0 | 1.5% |
| `glob` | 959 | 4 | 2 | 0.4% |
| `get_branch` | 929 | 11 | 0 | 1.2% |
| `get_pr_diff` | 906 | 6 | 0 | 0.7% |
| `request_close_issue` | 716 | 9 | 0 | 1.3% |
| `search_issues` | 651 | 1 | 3 | 0.2% |
| `merge_pr` | 597 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 577 | 1 | 0 | 0.2% |
| `search_code` | 468 | 0 | 2 | 0% |
| `merge_base_into_branch` | 415 | 82 | 9 | 19.8% |
| `update_pr` | 342 | 26 | 0 | 7.6% |
| `create_sub_issue` | 340 | 12 | 2 | 3.5% |
| `delegate` | 322 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `list_workflow_runs` | 316 | 17 | 0 | 5.4% |
| `list_prs` | 232 | 0 | 4 | 0% |
| `get_job_log` | 231 | 10 | 1 | 4.3% |
| `launch_sub_agent` | 228 | 20 | 1 | 8.8% |
| `get_workflow_run` | 223 | 7 | 3 | 3.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `create_root_issue` | 155 | 3 | 0 | 1.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 115 | 3 | 0 | 2.6% |
| `delegate_readonly_large` | 108 | 0 | 3 | 0% |
| `sync_branch` | 80 | 29 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 62 | 2 | 0 | 3.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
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
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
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
| `other` | 32,344 | 73.7% |
| `edit` | 4,723 | 10.8% |
| `search` | 3,444 | 7.8% |
| `open` | 1,963 | 4.5% |
| `verify` | 1,422 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 836 | 41.2% |
| `japanese` | 811 | 40% |
| `project/conventions` | 241 | 11.9% |
| `invariant-shape` | 34 | 1.7% |
| `writing/japanese` | 33 | 1.6% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 5 | 0.2% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-23 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-23 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-23 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-23 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-23 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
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
| **Atomaton Check** | (all) | 5306 |
| Atomaton Check | `run list` | 1971 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1323 |
| Atomaton Check | `api graphql` | 513 |
| Atomaton Check | `api repos/:repo/issues/:n` | 314 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 283 |
| Atomaton Check | `issue list` | 273 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 104 |
| Atomaton Check | `pr list` | 104 |
| Atomaton Check | `api repos/:repo/collaborators` | 91 |
| Atomaton Check | `issue create` | 91 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 30 |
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
| Atomaton Check | `api rate_limit` | 10 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 10 |
| Atomaton Check | `pr view` | 10 |
| Atomaton Check | `release download` | 10 |
| **Atomaton Runner** | (all) | 3060 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 546 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 486 |
| Atomaton Runner | `api graphql` | 480 |
| Atomaton Runner | `run list` | 283 |
| Atomaton Runner | `pr view` | 264 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 98 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 66 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 64 |
| Atomaton Runner | `api rate_limit` | 60 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 55 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 49 |
| Atomaton Runner | `label create` | 49 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 40 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 40 |
| Atomaton Runner | `pr list` | 36 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 35 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 32 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 32 |
| Atomaton Runner | `api repos/:repo/collaborators` | 27 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 23 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 22 |
| Atomaton Runner | `workflow run` | 18 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 17 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-1886` | 15 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-1991` | 15 |
| Atomaton Runner | `api repos/:repo/pulls` | 13 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2196` | 12 |
| Atomaton Runner | `api repos/:repo/merges` | 10 |
| Atomaton Runner | `api repos/:repo/commits/24e1d0d9b08fa3c9f2c951e4bd3812327ad14e6d/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/a8dc42d533524e470f2095750fef18a58db0cec0/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/d9a52cabb2833d736c04d6d24123504bf9373770/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/9afd27ca9e84dab7e65a691fdb12a947d4beafb3/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/0e038f0490a809b41e28db6b74076a3f8747cef6/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/2a3a3eb812e7b97144a292e956f4b71cb930c746/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/4fa59378fc467014cccf470a5ab95cf9d111a143/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/8dabec45a5bddc608c706cdc9ea5ff3857e78255/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/97ccae635412d43174c31a91cc7d30936eaafd97/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/c58224dd5ee5b3bd1069bd5d0e89f0255a4482b0/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/e1969fffddd27a00cbb8fd641ca93a8f8182f48d/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/11307408a7a06b5639b0bfe567bb5afa72f28452/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/58e88e1f50e1265fdd1514cebd5317a6485d0e80/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/81cdbe3c1b651b4743a47cc528901a6d24982200/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/96c6b284a6663f6e402893688012dc1d9c248808/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/92a3f4308dc88a09949af73defa5b654791958e0/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/a1eb62487e9ec42584df2bffbaf98ba9548804eb/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1886...d9a52cabb2833d736c04d6d24123504bf9373770` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1991...24e1d0d9b08fa3c9f2c951e4bd3812327ad14e6d` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...a8dc42d533524e470f2095750fef18a58db0cec0` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1886` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2196` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1886...8dabec45a5bddc608c706cdc9ea5ff3857e78255` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1991...2a3a3eb812e7b97144a292e956f4b71cb930c746` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2196...9afd27ca9e84dab7e65a691fdb12a947d4beafb3` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2196...e1969fffddd27a00cbb8fd641ca93a8f8182f48d` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...0e038f0490a809b41e28db6b74076a3f8747cef6` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...11307408a7a06b5639b0bfe567bb5afa72f28452` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...4fa59378fc467014cccf470a5ab95cf9d111a143` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...58e88e1f50e1265fdd1514cebd5317a6485d0e80` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...81cdbe3c1b651b4743a47cc528901a6d24982200` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...92a3f4308dc88a09949af73defa5b654791958e0` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...96c6b284a6663f6e402893688012dc1d9c248808` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...97ccae635412d43174c31a91cc7d30936eaafd97` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...a1eb62487e9ec42584df2bffbaf98ba9548804eb` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...c58224dd5ee5b3bd1069bd5d0e89f0255a4482b0` | 2 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2183` | 2 |
| Atomaton Runner | `issue comment` | 2 |
| Atomaton Runner | `api repos/:repo/commits/4319968f487f4893ebe3008e3a4d6013c226a819/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/5d5bdcd2465d8f65569bf5fc8ad58ed53d41048c/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/78da89c0b86e7b969c4b9fc6e9adcb133fe7f9bf/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2102` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2178` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 1 |
| **Atomaton Validate PR** | (all) | 1427 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 910 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 140 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 98 |
| Atomaton Validate PR | `pr view` | 58 |
| Atomaton Validate PR | `api graphql` | 51 |
| Atomaton Validate PR | `run list` | 32 |
| Atomaton Validate PR | `workflow run` | 28 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 25 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 14 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 11 |
| Atomaton Validate PR | `workflow view` | 10 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/78da89c0b86e7b969c4b9fc6e9adcb133fe7f9bf/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/a8dc42d533524e470f2095750fef18a58db0cec0/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/b49aea6d40ccb9ed55e71e473b9ccd85333bf529/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/e384b161fe7154a22a4e9f5f4099ba410c3ffd4a/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1886` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2183` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2196` | 2 |
| Atomaton Validate PR | `label create` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/0e038f0490a809b41e28db6b74076a3f8747cef6/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/11307408a7a06b5639b0bfe567bb5afa72f28452/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2356e613115db59a1f91606e1d9ea3def3bd9dc3/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/24e1d0d9b08fa3c9f2c951e4bd3812327ad14e6d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2a640fc12e3ab8fc5f28a6e2948518e07ad63c41/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2bbc370b03d365d636e810af8bc0884b918ed23d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/4319968f487f4893ebe3008e3a4d6013c226a819/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/4fa59378fc467014cccf470a5ab95cf9d111a143/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/58e88e1f50e1265fdd1514cebd5317a6485d0e80/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/81cdbe3c1b651b4743a47cc528901a6d24982200/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/8dabec45a5bddc608c706cdc9ea5ff3857e78255/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/96c6b284a6663f6e402893688012dc1d9c248808/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/97ccae635412d43174c31a91cc7d30936eaafd97/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/9afd27ca9e84dab7e65a691fdb12a947d4beafb3/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/a1eb62487e9ec42584df2bffbaf98ba9548804eb/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/c136ba623acef8eb3475a64daef1ff6fcf5a1919/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/c58224dd5ee5b3bd1069bd5d0e89f0255a4482b0/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/d9a52cabb2833d736c04d6d24123504bf9373770/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/da8ebabe9c760a8e208f237bbd81d95cdfeb137e/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/e1969fffddd27a00cbb8fd641ca93a8f8182f48d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |
| **Atomaton Manual Comment** | (all) | 533 |
| Atomaton Manual Comment | `run list` | 104 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 94 |
| Atomaton Manual Comment | `api graphql` | 80 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 76 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 59 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 22 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 12 |
| Atomaton Manual Comment | `pr view` | 12 |
| Atomaton Manual Comment | `workflow run` | 12 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 9 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 7 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 7 |
| Atomaton Manual Comment | `api rate_limit` | 6 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Manual Comment | `label create` | 5 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 3 |
| Atomaton Manual Comment | `pr list` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2060` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2071` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2214` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| **Atomaton Run Watch** | (all) | 467 |
| Atomaton Run Watch | `run list` | 128 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 76 |
| Atomaton Run Watch | `api graphql` | 68 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 66 |
| Atomaton Run Watch | `api rate_limit` | 44 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 16 |
| Atomaton Run Watch | `label create` | 16 |
| Atomaton Run Watch | `pr view` | 13 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 10 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 9 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Run Watch | `api repos/:repo/commits/07fd4947dda44ebdd00ea98a018b5106f37a338a/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/11307408a7a06b5639b0bfe567bb5afa72f28452/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/2356e613115db59a1f91606e1d9ea3def3bd9dc3/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/2a640fc12e3ab8fc5f28a6e2948518e07ad63c41/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/4319968f487f4893ebe3008e3a4d6013c226a819/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/4fa59378fc467014cccf470a5ab95cf9d111a143/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/58e88e1f50e1265fdd1514cebd5317a6485d0e80/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/78da89c0b86e7b969c4b9fc6e9adcb133fe7f9bf/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/81cdbe3c1b651b4743a47cc528901a6d24982200/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/8dabec45a5bddc608c706cdc9ea5ff3857e78255/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/c58224dd5ee5b3bd1069bd5d0e89f0255a4482b0/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/d2e319b1d302c882dba040a5a901597aad7dbf6b/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/e1969fffddd27a00cbb8fd641ca93a8f8182f48d/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-1886` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-2196` | 1 |
| **Atomaton Patrol** | (all) | 301 |
| Atomaton Patrol | `api graphql` | 138 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 137 |
| Atomaton Patrol | `api rate_limit` | 17 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/issues` | 1 |
| **Atomaton PR Closed** | (all) | 55 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 14 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 12 |
| Atomaton PR Closed | `api graphql` | 9 |
| Atomaton PR Closed | `pr view` | 6 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton PR Closed | `issue comment` | 2 |
| Atomaton PR Closed | `workflow run` | 2 |
| Atomaton PR Closed | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/07fd4947dda44ebdd00ea98a018b5106f37a338a/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/2bbc370b03d365d636e810af8bc0884b918ed23d/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/da8ebabe9c760a8e208f237bbd81d95cdfeb137e/check-runs` | 1 |
| **Atomaton Deploy** | (all) | 8 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 4 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/1c0cff986c6ecc2b0bccd69c2105bb6695ed47cb...46a9a0e2cc841de89073c20b2c575d851aac549a` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/585512f8562f89086ac84e6d6920f3ffcc18e3cf...1c0cff986c6ecc2b0bccd69c2105bb6695ed47cb` | 1 |
| **Atomaton PR Entry** | (all) | 5 |
| Atomaton PR Entry | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton PR Entry | `pr view` | 1 |
| Atomaton PR Entry | `run list` | 1 |
| Atomaton PR Entry | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 2 |
| Atomaton Deploy Entry | `workflow run` | 2 |
| **Atomaton Entry** | (all) | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 1 |

Total: 11165 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 14:00 | 149 | 13033 | Atomaton Validate PR: 1365, Atomaton Run Watch: 347, Atomaton Manual Comment: 283, Atomaton PR Closed: 41, Atomaton Check: 6850, Atomaton Runner: 3152, Atomaton Deploy: 8, Atomaton Deploy Entry: 2, Atomaton Patrol: 974, Atomaton Entry: 4, Atomaton PR Entry: 5, Atomaton New Release: 2 |
| 2026-12-23 15:00 | 133 | 10123 | Atomaton Validate PR: 1967, Atomaton Runner: 3097, Atomaton Manual Comment: 464, Atomaton Patrol: 188, Atomaton Run Watch: 301, Atomaton PR Closed: 18, Atomaton Entry: 346, Atomaton Sub-Issue Closed: 97, Atomaton Check: 3620, Atomaton Deploy Entry: 2, Atomaton PR Entry: 13, Atomaton Deploy: 8, Atomaton New Release: 2 |
| 2026-12-23 16:00 | 122 | 9158 | Atomaton Validate PR: 1091, Atomaton Manual Comment: 514, Atomaton Sub-Issue Closed: 24, Atomaton Run Watch: 489, Atomaton Runner: 2475, Atomaton Check: 4325, Atomaton Patrol: 223, Atomaton PR Entry: 15, Atomaton Deploy Entry: 0, Atomaton New Release: 2 |
| 2026-12-23 17:00 | 25 | 4098 | Atomaton Validate PR: 1000, Atomaton Check: 1894, Atomaton Runner: 1045, Atomaton Patrol: 157, Atomaton New Release: 2 |
| 2026-12-23 18:00 | 128 | 9024 | Atomaton PR Closed: 64, Atomaton PR Entry: 9, Atomaton Deploy: 12, Atomaton Deploy Entry: 3, Atomaton Validate PR: 862, Atomaton Manual Comment: 445, Atomaton Patrol: 159, Atomaton Run Watch: 476, Atomaton Entry: 1, Atomaton Runner: 2529, Atomaton Check: 4462, Atomaton New Release: 2 |
| 2026-12-23 19:00 | 33 | 2237 | Atomaton Validate PR: 582, Atomaton Manual Comment: 103, Atomaton Run Watch: 16, Atomaton Runner: 531, Atomaton Check: 844, Atomaton Patrol: 161, Atomaton Deploy Entry: 0 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51412028928#1** |  |  | 96 | 116 |
| 51412028928 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 20 |  |
| 51412028928 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51412028928 | Atomaton Runner / run | `api graphql` | 18 |  |
| 51412028928 | Atomaton Runner / run | `pr view` | 6 |  |
| 51412028928 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 5 |  |
| 51412028928 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |
| 51412028928 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |  |
| 51412028928 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |  |
| 51412028928 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51412028928 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51412028928 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 2 |  |
| 51412028928 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51412028928 | Atomaton Runner / run | `api repos/:repo/commits/96c6b284a6663f6e402893688012dc1d9c248808/check-runs` | 1 |  |
| 51412028928 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |  |
| 51412028928 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51412028928 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51412028928 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51412028928 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51412028928 | Atomaton Runner / run | `label create` | 1 |  |
| 51412028928 | Atomaton Runner / run | `pr list` | 1 |  |
| **51413003987#1** |  |  | 0 |  |
| **51412515994#1** |  |  | 36 | 67 |
| 51412515994 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 8 |  |
| 51412515994 | Atomaton Runner / run | `api graphql` | 7 |  |
| 51412515994 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51412515994 | Atomaton Runner / run | `pr view` | 4 |  |
| 51412515994 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51412515994 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51412515994 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51412515994 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51412515994 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51412515994 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51412515994 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51412515994 | Atomaton Runner / run | `pr list` | 1 |  |
| **51411394079#1** |  |  | 87 | 219 |
| 51411394079 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |
| 51411394079 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51411394079 | Atomaton Runner / run | `api graphql` | 10 |  |
| 51411394079 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 6 |  |
| 51411394079 | Atomaton Runner / run | `pr view` | 6 |  |
| 51411394079 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |  |
| 51411394079 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |  |
| 51411394079 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |  |
| 51411394079 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 3 |  |
| 51411394079 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 3 |  |
| 51411394079 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51411394079 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51411394079 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 2 |  |
| 51411394079 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51411394079 | Atomaton Runner / run | `api repos/:repo/commits/78da89c0b86e7b969c4b9fc6e9adcb133fe7f9bf/check-runs` | 1 |  |
| 51411394079 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51411394079 | Atomaton Runner / run | `label create` | 1 |  |
| 51411394079 | Atomaton Runner / run | `pr list` | 1 |  |
| **51413144040#1** |  |  | 2 |  |
| 51413144040 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51413144040 | Atomaton Validate PR / validate | `pr view` | 1 |  |
| **51411582059#1** |  |  | 71 | 182 |
| 51411582059 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |
| 51411582059 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51411582059 | Atomaton Runner / run | `api graphql` | 8 |  |
| 51411582059 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 7 |  |
| 51411582059 | Atomaton Runner / run | `pr view` | 6 |  |
| 51411582059 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51411582059 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51411582059 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 2 |  |
| 51411582059 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51411582059 | Atomaton Runner / run | `api repos/:repo/commits/4fa59378fc467014cccf470a5ab95cf9d111a143/check-runs` | 1 |  |
| 51411582059 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51411582059 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51411582059 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51411582059 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51411582059 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51411582059 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51411582059 | Atomaton Runner / run | `issue comment` | 1 |  |
| 51411582059 | Atomaton Runner / run | `label create` | 1 |  |
| 51411582059 | Atomaton Runner / run | `pr list` | 1 |  |
| **51413593953#1** |  |  | 5 |  |
| 51413593953 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51413593953 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51413593953 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51412524003#1** |  |  | 35 | 88 |
| 51412524003 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 8 |  |
| 51412524003 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51412524003 | Atomaton Runner / run | `api graphql` | 6 |  |
| 51412524003 | Atomaton Runner / run | `pr view` | 4 |  |
| 51412524003 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51412524003 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51412524003 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51412524003 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51412524003 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51412524003 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51412524003 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51412524003 | Atomaton Runner / run | `pr list` | 1 |  |
| **51412795914#1** |  |  | 47 | 83 |
| 51412795914 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 10 |  |
| 51412795914 | Atomaton Runner / run | `api graphql` | 7 |  |
| 51412795914 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51412795914 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |  |
| 51412795914 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |  |
| 51412795914 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |  |
| 51412795914 | Atomaton Runner / run | `pr view` | 4 |  |
| 51412795914 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51412795914 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51412795914 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51412795914 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51412795914 | Atomaton Runner / run | `pr list` | 1 |  |
| **51413771867#1** |  |  | 4 | 0 |
| 51413771867 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51413771867 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51413771867 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51414105013#1** |  |  | 5 |  |
| 51414105013 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51414105013 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51414105013 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51414183025#1** |  |  | 0 |  |
| **51414186505#1** |  |  | 4 | 0 |
| 51414186505 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51414186505 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51414186505 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51414092802#1** |  |  | 2 |  |
| 51414092802 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |  |
| 51414092802 | Atomaton Validate PR / validate | `pr view` | 1 |  |
| **51410021475#1** |  |  | 77 | 546 |
| 51410021475 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |
| 51410021475 | Atomaton Runner / run | `api graphql` | 16 |  |
| 51410021475 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51410021475 | Atomaton Runner / run | `pr view` | 6 |  |
| 51410021475 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51410021475 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51410021475 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51410021475 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2183` | 2 |  |
| 51410021475 | Atomaton Runner / run | `pr list` | 2 |  |
| 51410021475 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51410021475 | Atomaton Runner / run | `api repos/:repo/commits/4319968f487f4893ebe3008e3a4d6013c226a819/check-runs` | 1 |  |
| 51410021475 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 1 |  |
| 51410021475 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51410021475 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51410021475 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51410021475 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51410021475 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51410021475 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51410021475 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51410021475 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51410021475 | Atomaton Runner / run | `label create` | 1 |  |
| **51414617417#1** |  |  | 5 |  |
| 51414617417 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51414617417 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51414617417 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51414685368#1** |  |  | 4 | 0 |
| 51414685368 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51414685368 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51414685368 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51414772470#1** |  |  | 4 | 0 |
| 51414772470 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51414772470 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51414772470 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51414862717#1** |  |  | 161 | 185 |
| 51414862717 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51414862717 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 1 |  |
| 51414862717 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 80 |  |
| 51414862717 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |
| 51414862717 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51414862717 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51414862717 | Atomaton Patrol / dashboard | `api graphql` | 69 |  |
| 51414862717 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51415656084#1** |  |  | 11 |  |
| 51415656084 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51415656084 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51415656084 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51415656084 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51415656084 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51415656084 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
