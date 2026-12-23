# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,033 | 2.2% | 42 | 4,724 | 6 | 7.9 |
| Last 30 days | 4,615 | 3.4% | 93 | 5,108 | 9 | 10.0 |
| Last year | 5,449 | 4.2% | 116 | 10,246 | 9 | 11.0 |
| All time | 5,449 | 4.2% | 116 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,220 |
| `failed` | 178 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

804 sessions.

**Ran to an end without a report:** 178 of 792 sessions whose last run the core recorded as `completed` — 22.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**668,401,076 tokens** over 1,148 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 1,126 of 1,148 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 342,012 | 1,298,086 | 3,909,043 | 9,592,390 | 668,401,076 |
| messages per session | 49 | 137 | 279 | 345 | 52,806 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 270 | 33.6% |
| `reviewer` | 268 | 33.3% |
| `atomaton` | 197 | 24.5% |
| `architect` | 69 | 8.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,037 | 312 | 110 | 4.4% |
| `read` | 3,797 | 108 | 2 | 2.8% |
| `grep` | 2,517 | 214 | 7 | 8.5% |
| `check_merge_readiness` | 771 | 40 | 1 | 5.2% |
| `edit` | 713 | 16 | 0 | 2.2% |
| `commit_and_push` | 536 | 65 | 1 | 12.1% |
| `get_issue_comments` | 488 | 14 | 1 | 2.9% |
| `load_skill` | 485 | 14 | 2 | 2.9% |
| `create_pr` | 456 | 135 | 2 | 29.6% |
| `get_issue` | 335 | 3 | 0 | 0.9% |
| `merge_base_into_branch` | 333 | 70 | 9 | 21% |
| `list_workflow_runs` | 330 | 19 | 0 | 5.8% |
| `get_pr` | 283 | 8 | 1 | 2.8% |
| `get_pr_diff` | 261 | 2 | 0 | 0.8% |
| `search_issues` | 251 | 0 | 0 | 0% |
| `delegate` | 234 | 1 | 0 | 0.4% |
| `get_job_log` | 233 | 10 | 1 | 4.3% |
| `get_workflow_run` | 229 | 7 | 3 | 3.1% |
| `request_close_issue` | 225 | 4 | 0 | 1.8% |
| `merge_pr` | 186 | 2 | 0 | 1.1% |
| `get_check_runs` | 157 | 10 | 0 | 6.4% |
| `fetch` | 156 | 7 | 0 | 4.5% |
| `search_code` | 150 | 0 | 0 | 0% |
| `create_sub_issue` | 145 | 7 | 1 | 4.8% |
| `get_branch` | 145 | 7 | 0 | 4.8% |
| `write` | 142 | 3 | 0 | 2.1% |
| `update_pr` | 124 | 6 | 0 | 4.8% |
| `glob` | 114 | 3 | 0 | 2.6% |
| `launch_sub_agent` | 98 | 16 | 1 | 16.3% |
| `create_root_issue` | 75 | 1 | 0 | 1.3% |
| `delegate_readonly_large` | 74 | 0 | 0 | 0% |
| `delegate_large` | 73 | 0 | 0 | 0% |
| `list` | 65 | 3 | 0 | 4.6% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `list_prs` | 45 | 0 | 0 | 0% |
| `get_pr_reviews` | 38 | 0 | 0 | 0% |
| `reload_environment` | 31 | 7 | 0 | 22.6% |
| `sync_branch` | 22 | 3 | 0 | 13.6% |
| `list_issues` | 15 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `list_pr_review_comments` | 4 | 0 | 1 | 0% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,792 | 68.1% |
| `edit` | 1,142 | 16.2% |
| `open` | 551 | 7.8% |
| `search` | 380 | 5.4% |
| `verify` | 172 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 299 | 61.6% |
| `conventions` | 159 | 32.8% |
| `invariant-shape` | 19 | 3.9% |
| `reference-repos` | 3 | 0.6% |
| `screenshot` | 2 | 0.4% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,943 sessions.

**Ran to an end without a report:** 503 of 1,892 sessions whose last run the core recorded as `completed` — 26.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,919,927,623 tokens** over 2,288 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the 2,264 of 2,288 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 571,954 | 2,990,728 | 9,427,728 | 35,882,108 | 2,919,927,623 |
| messages per session | 80 | 222 | 340 | 598 | 198,270 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 684 | 35.2% |
| `engineer` | 654 | 33.7% |
| `atomaton` | 511 | 26.3% |
| `architect` | 86 | 4.4% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 35,586 | 959 | 538 | 2.7% |
| `read` | 21,376 | 253 | 19 | 1.2% |
| `grep` | 11,157 | 320 | 26 | 2.9% |
| `edit` | 5,829 | 140 | 1 | 2.4% |
| `load_skill` | 1,744 | 15 | 3 | 0.9% |
| `check_merge_readiness` | 1,623 | 50 | 1 | 3.1% |
| `get_issue_comments` | 1,504 | 15 | 3 | 1% |
| `fetch` | 1,469 | 103 | 1 | 7% |
| `commit_and_push` | 1,311 | 122 | 2 | 9.3% |
| `get_pr` | 1,283 | 14 | 4 | 1.1% |
| `get_check_runs` | 1,183 | 49 | 0 | 4.1% |
| `get_issue` | 1,178 | 4 | 2 | 0.3% |
| `create_pr` | 1,000 | 196 | 3 | 19.6% |
| `write` | 804 | 13 | 0 | 1.6% |
| `get_pr_diff` | 774 | 3 | 0 | 0.4% |
| `get_branch` | 718 | 11 | 0 | 1.5% |
| `glob` | 627 | 3 | 1 | 0.5% |
| `list` | 627 | 7 | 0 | 1.1% |
| `request_close_issue` | 608 | 8 | 0 | 1.3% |
| `merge_pr` | 526 | 4 | 0 | 0.8% |
| `search_issues` | 521 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 487 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 426 | 82 | 9 | 19.2% |
| `search_code` | 416 | 0 | 2 | 0% |
| `update_pr` | 349 | 26 | 0 | 7.4% |
| `list_workflow_runs` | 330 | 19 | 0 | 5.8% |
| `create_sub_issue` | 318 | 12 | 2 | 3.8% |
| `delegate` | 297 | 3 | 0 | 1% |
| `list_pr_review_comments` | 248 | 0 | 1 | 0% |
| `get_job_log` | 233 | 10 | 1 | 4.3% |
| `get_workflow_run` | 229 | 7 | 3 | 3.1% |
| `launch_sub_agent` | 202 | 18 | 1 | 8.9% |
| `list_prs` | 164 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `create_root_issue` | 121 | 2 | 0 | 1.7% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `delegate_large` | 107 | 3 | 0 | 2.8% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate_readonly_large` | 102 | 0 | 0 | 0% |
| `sync_branch` | 66 | 22 | 0 | 33.3% |
| `list_issues` | 46 | 2 | 0 | 4.3% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 25,636 | 72% |
| `edit` | 4,120 | 11.6% |
| `search` | 2,923 | 8.2% |
| `open` | 1,723 | 4.8% |
| `verify` | 1,184 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 841 | 48.2% |
| `japanese` | 828 | 47.5% |
| `invariant-shape` | 35 | 2% |
| `web-search` | 16 | 0.9% |
| `reference-repos` | 5 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `screenshot` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,266 sessions.

**Ran to an end without a report:** 565 of 2,202 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,054,372,715 tokens** over 2,697 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.4% of that prompt was served from cache**, over the 2,671 of 2,697 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 638,185 | 3,366,622 | 11,772,980 | 73,718,100 | 4,054,372,715 |
| messages per session | 86 | 236 | 400 | 731 | 251,831 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 819 | 36.1% |
| `engineer` | 761 | 33.6% |
| `atomaton` | 591 | 26.1% |
| `architect` | 87 | 3.8% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,163 | 1,131 | 661 | 2.6% |
| `read` | 27,868 | 287 | 19 | 1% |
| `grep` | 16,138 | 432 | 46 | 2.7% |
| `edit` | 8,062 | 178 | 1 | 2.2% |
| `fetch` | 2,530 | 201 | 1 | 7.9% |
| `get_issue_comments` | 1,866 | 15 | 13 | 0.8% |
| `check_merge_readiness` | 1,845 | 50 | 1 | 2.7% |
| `load_skill` | 1,845 | 24 | 3 | 1.3% |
| `get_pr` | 1,648 | 23 | 4 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue` | 1,545 | 18 | 7 | 1.2% |
| `get_check_runs` | 1,538 | 62 | 0 | 4% |
| `commit_and_push` | 1,519 | 132 | 2 | 8.7% |
| `create_pr` | 1,182 | 254 | 3 | 21.5% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,009 | 15 | 0 | 1.5% |
| `glob` | 959 | 4 | 2 | 0.4% |
| `get_branch` | 931 | 11 | 0 | 1.2% |
| `get_pr_diff` | 917 | 6 | 0 | 0.7% |
| `request_close_issue` | 720 | 9 | 0 | 1.3% |
| `search_issues` | 655 | 1 | 3 | 0.2% |
| `merge_pr` | 597 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 579 | 1 | 0 | 0.2% |
| `search_code` | 468 | 0 | 2 | 0% |
| `merge_base_into_branch` | 431 | 82 | 9 | 19% |
| `update_pr` | 349 | 26 | 0 | 7.4% |
| `create_sub_issue` | 340 | 12 | 2 | 3.5% |
| `list_workflow_runs` | 330 | 19 | 0 | 5.8% |
| `delegate` | 326 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `get_job_log` | 233 | 10 | 1 | 4.3% |
| `list_prs` | 232 | 0 | 4 | 0% |
| `get_workflow_run` | 229 | 7 | 3 | 3.1% |
| `launch_sub_agent` | 228 | 20 | 1 | 8.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `create_root_issue` | 156 | 3 | 0 | 1.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 115 | 3 | 0 | 2.6% |
| `delegate_readonly_large` | 109 | 0 | 3 | 0% |
| `sync_branch` | 82 | 29 | 0 | 35.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 63 | 2 | 0 | 3.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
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
| `read_public_thread` | 8 | 0 | 0 | 0% |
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
| `other` | 32,483 | 73.6% |
| `edit` | 4,793 | 10.9% |
| `search` | 3,460 | 7.8% |
| `open` | 1,996 | 4.5% |
| `verify` | 1,431 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 841 | 40.9% |
| `japanese` | 828 | 40.3% |
| `project/conventions` | 241 | 11.7% |
| `invariant-shape` | 35 | 1.7% |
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
| `screenshot` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,390 sessions.

**Ran to an end without a report:** 565 of 2,202 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 124 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,054,372,715 tokens** over 2,697 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.4% of that prompt was served from cache**, over the 2,671 of 2,697 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 638,185 | 3,366,622 | 11,772,980 | 73,718,100 | 4,054,372,715 |
| messages per session | 81 | 234 | 398 | 731 | 252,346 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 851 | 35.6% |
| `reviewer` | 828 | 34.6% |
| `atomaton` | 615 | 25.7% |
| `architect` | 87 | 3.6% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,163 | 1,131 | 661 | 2.6% |
| `read` | 27,868 | 287 | 19 | 1% |
| `grep` | 16,138 | 432 | 46 | 2.7% |
| `edit` | 8,062 | 178 | 1 | 2.2% |
| `fetch` | 2,530 | 201 | 1 | 7.9% |
| `get_issue_comments` | 1,866 | 15 | 13 | 0.8% |
| `check_merge_readiness` | 1,845 | 50 | 1 | 2.7% |
| `load_skill` | 1,845 | 24 | 3 | 1.3% |
| `get_pr` | 1,648 | 23 | 4 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue` | 1,545 | 18 | 7 | 1.2% |
| `get_check_runs` | 1,538 | 62 | 0 | 4% |
| `commit_and_push` | 1,519 | 132 | 2 | 8.7% |
| `create_pr` | 1,182 | 254 | 3 | 21.5% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,009 | 15 | 0 | 1.5% |
| `glob` | 959 | 4 | 2 | 0.4% |
| `get_branch` | 931 | 11 | 0 | 1.2% |
| `get_pr_diff` | 917 | 6 | 0 | 0.7% |
| `request_close_issue` | 720 | 9 | 0 | 1.3% |
| `search_issues` | 655 | 1 | 3 | 0.2% |
| `merge_pr` | 597 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 579 | 1 | 0 | 0.2% |
| `search_code` | 468 | 0 | 2 | 0% |
| `merge_base_into_branch` | 431 | 82 | 9 | 19% |
| `update_pr` | 349 | 26 | 0 | 7.4% |
| `create_sub_issue` | 340 | 12 | 2 | 3.5% |
| `list_workflow_runs` | 330 | 19 | 0 | 5.8% |
| `delegate` | 326 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `get_job_log` | 233 | 10 | 1 | 4.3% |
| `list_prs` | 232 | 0 | 4 | 0% |
| `get_workflow_run` | 229 | 7 | 3 | 3.1% |
| `launch_sub_agent` | 228 | 20 | 1 | 8.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `create_root_issue` | 156 | 3 | 0 | 1.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 115 | 3 | 0 | 2.6% |
| `delegate_readonly_large` | 109 | 0 | 3 | 0% |
| `sync_branch` | 82 | 29 | 0 | 35.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 63 | 2 | 0 | 3.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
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
| `read_public_thread` | 8 | 0 | 0 | 0% |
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
| `other` | 32,483 | 73.6% |
| `edit` | 4,793 | 10.9% |
| `search` | 3,460 | 7.8% |
| `open` | 1,996 | 4.5% |
| `verify` | 1,431 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 841 | 40.9% |
| `japanese` | 828 | 40.3% |
| `project/conventions` | 241 | 11.7% |
| `invariant-shape` | 35 | 1.7% |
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
| `screenshot` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-23 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-23 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |
| 2026-12-23 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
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
- `secrets-in-a-check`

## GitHub API calls

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Check** | (all) | 6287 |
| Atomaton Check | `run list` | 2310 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1569 |
| Atomaton Check | `api graphql` | 623 |
| Atomaton Check | `api repos/:repo/issues/:n` | 390 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 330 |
| Atomaton Check | `issue list` | 315 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 120 |
| Atomaton Check | `pr list` | 120 |
| Atomaton Check | `api repos/:repo/collaborators` | 105 |
| Atomaton Check | `issue create` | 105 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 45 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 30 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 30 |
| Atomaton Check | `workflow run` | 30 |
| Atomaton Check | `api rate_limit` | 15 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 15 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 15 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 15 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 15 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 15 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 15 |
| Atomaton Check | `issue close` | 15 |
| Atomaton Check | `issue comment` | 15 |
| Atomaton Check | `pr view` | 15 |
| Atomaton Check | `release download` | 15 |
| **Atomaton Runner** | (all) | 2986 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 528 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 454 |
| Atomaton Runner | `api graphql` | 426 |
| Atomaton Runner | `run list` | 346 |
| Atomaton Runner | `pr view` | 253 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 115 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 84 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 67 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 60 |
| Atomaton Runner | `api rate_limit` | 54 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 52 |
| Atomaton Runner | `label create` | 52 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 47 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 46 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 46 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 30 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 30 |
| Atomaton Runner | `pr list` | 28 |
| Atomaton Runner | `api repos/:repo/collaborators` | 27 |
| Atomaton Runner | `workflow run` | 24 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 18 |
| Atomaton Runner | `api repos/:repo/commits/728d3e9a50ba65b711a46c08236099e38b697ee4/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/7f2303fab8484b09d6f3b45b88ecb18899250826/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/84df614e5fa86d58a2cc0af3ed1220a6a370f198/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 7 |
| Atomaton Runner | `api repos/:repo/pulls` | 7 |
| Atomaton Runner | `api repos/:repo/commits/022a2cd725979fc751fdaf4dc8d95f78f1aaf40e/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/3f05ce9510abe25e0e178fe2f97c5bdbd4e9bc8e/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/76d1c8ba268448fbfb10ad02b59b3cc6346b1e68/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/79b192f08fcd7c5f333d0ce73f1f6df01ec2838c/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/87bb26cb9eb45b7baba683648b4180cc68fa02ea/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/eed1fe3e209772d363edd83dd66df8a7de397c7b/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/2356e613115db59a1f91606e1d9ea3def3bd9dc3/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/3b3fedb94ff7a57b1cdf8bb5a44b1e6d4d43d559/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/4e15766b27aea3f990247b4d5ad7a2d986b46701/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/92a3f4308dc88a09949af73defa5b654791958e0/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/9c4cec5a8023538ae9cb8a44d5b02949a34f1b9f/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/d488e1423d31e37c1561e71bcaaacc3a699e0bfb/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/0d64cca5fb8bf0e7febb963a207f7c8bc1cd8405/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/5a11b16279b57e0efcea1f538c4874e684a67cac/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/635f639a2b2e241e05fd59c0878117d2c8470bfb/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/dc7d6ef3c6f0ad653b53d4251be916c5614a31be/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/eaf065ab8c3be8a340d0eba977de402e395e1f3f/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...728d3e9a50ba65b711a46c08236099e38b697ee4` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...7f2303fab8484b09d6f3b45b88ecb18899250826` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...84df614e5fa86d58a2cc0af3ed1220a6a370f198` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1886` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton/business-docs/images/:n/desktop.png` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton/business-docs/images/:n/phone.png` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton/business-docs/images/:n/tree-800.png` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton/business-docs/images/:n/tree.png` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...022a2cd725979fc751fdaf4dc8d95f78f1aaf40e` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...0d64cca5fb8bf0e7febb963a207f7c8bc1cd8405` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...2356e613115db59a1f91606e1d9ea3def3bd9dc3` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...3b3fedb94ff7a57b1cdf8bb5a44b1e6d4d43d559` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...3f05ce9510abe25e0e178fe2f97c5bdbd4e9bc8e` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...4e15766b27aea3f990247b4d5ad7a2d986b46701` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...5a11b16279b57e0efcea1f538c4874e684a67cac` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...635f639a2b2e241e05fd59c0878117d2c8470bfb` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...76d1c8ba268448fbfb10ad02b59b3cc6346b1e68` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...79b192f08fcd7c5f333d0ce73f1f6df01ec2838c` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...87bb26cb9eb45b7baba683648b4180cc68fa02ea` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...92a3f4308dc88a09949af73defa5b654791958e0` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...9c4cec5a8023538ae9cb8a44d5b02949a34f1b9f` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...d488e1423d31e37c1561e71bcaaacc3a699e0bfb` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...dc7d6ef3c6f0ad653b53d4251be916c5614a31be` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...eaf065ab8c3be8a340d0eba977de402e395e1f3f` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...eed1fe3e209772d363edd83dd66df8a7de397c7b` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2071` | 2 |
| Atomaton Runner | `issue comment` | 2 |
| Atomaton Runner | `api repos/:repo/commits/17353c5e5af4fe9cfb723c3f1973664d9e1e2f60/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/d7236cc6319a6b1c1fdd95522f13b65b3f53fd7f/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2043` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2208` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2223` | 1 |
| Atomaton Runner | `api repos/:repo/merges` | 1 |
| **Atomaton Validate PR** | (all) | 1861 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1372 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 109 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 90 |
| Atomaton Validate PR | `run list` | 52 |
| Atomaton Validate PR | `api graphql` | 49 |
| Atomaton Validate PR | `pr view` | 47 |
| Atomaton Validate PR | `workflow run` | 29 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 20 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 17 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 14 |
| Atomaton Validate PR | `workflow view` | 12 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 11 |
| Atomaton Validate PR | `release download` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/3a754113edb12da94b489ff60e7bb1493e80456d/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/3b3fedb94ff7a57b1cdf8bb5a44b1e6d4d43d559/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/dccf649399b8f735cea2176341b3e41e64ca317a/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b82b9a099310a73313273e7c64bb57f88cba77b6...e6cc76a10c7636413d8f5b5555b3ae9a07aa2662` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1886` | 2 |
| Atomaton Validate PR | `issue comment` | 2 |
| Atomaton Validate PR | `label create` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/0d64cca5fb8bf0e7febb963a207f7c8bc1cd8405/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/1edaa1f2a7eb1bea8602550fbb3b5a3f6d2fdff1/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/4e15766b27aea3f990247b4d5ad7a2d986b46701/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/635f639a2b2e241e05fd59c0878117d2c8470bfb/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/728d3e9a50ba65b711a46c08236099e38b697ee4/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/76d1c8ba268448fbfb10ad02b59b3cc6346b1e68/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/79b192f08fcd7c5f333d0ce73f1f6df01ec2838c/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/7f2303fab8484b09d6f3b45b88ecb18899250826/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/84df614e5fa86d58a2cc0af3ed1220a6a370f198/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/8f78ce8a2de8f5ae1afa321b7634480fc791e6c9/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/9afd27ca9e84dab7e65a691fdb12a947d4beafb3/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/9c4cec5a8023538ae9cb8a44d5b02949a34f1b9f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/d2e319b1d302c882dba040a5a901597aad7dbf6b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/d488e1423d31e37c1561e71bcaaacc3a699e0bfb/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/d7236cc6319a6b1c1fdd95522f13b65b3f53fd7f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/e6cc76a10c7636413d8f5b5555b3ae9a07aa2662/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/eed1fe3e209772d363edd83dd66df8a7de397c7b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/5f407e8f9d7a521e77157684fd9bf7bc266beb6d...2a18aa724990f30d087dd0556e3a5f89fb811fc8` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2196` | 1 |
| **Atomaton Patrol** | (all) | 312 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 213 |
| Atomaton Patrol | `api graphql` | 69 |
| Atomaton Patrol | `api rate_limit` | 14 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 13 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 3 |
| **Atomaton Manual Comment** | (all) | 258 |
| Atomaton Manual Comment | `run list` | 51 |
| Atomaton Manual Comment | `api graphql` | 48 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 34 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 33 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 27 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 10 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 7 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 7 |
| Atomaton Manual Comment | `pr view` | 7 |
| Atomaton Manual Comment | `workflow run` | 7 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Manual Comment | `label create` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Manual Comment | `pr list` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2203` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2211` | 1 |
| **Atomaton Run Watch** | (all) | 207 |
| Atomaton Run Watch | `run list` | 65 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 32 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 25 |
| Atomaton Run Watch | `api graphql` | 20 |
| Atomaton Run Watch | `api rate_limit` | 16 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 8 |
| Atomaton Run Watch | `label create` | 8 |
| Atomaton Run Watch | `pr view` | 6 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/30dc880af2f03e3fede7df70e08fc7130492eecb/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/9afd27ca9e84dab7e65a691fdb12a947d4beafb3/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/9c4cec5a8023538ae9cb8a44d5b02949a34f1b9f/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/a4e720d00021b5f1e742125df4d512a75e1d1ec6/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/d2e319b1d302c882dba040a5a901597aad7dbf6b/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/e6cc76a10c7636413d8f5b5555b3ae9a07aa2662/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-2196` | 1 |
| Atomaton Run Watch | `workflow run` | 1 |
| **Atomaton PR Closed** | (all) | 53 |
| Atomaton PR Closed | `api graphql` | 16 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 14 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 11 |
| Atomaton PR Closed | `pr view` | 4 |
| Atomaton PR Closed | `workflow run` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/8f78ce8a2de8f5ae1afa321b7634480fc791e6c9/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/dccf649399b8f735cea2176341b3e41e64ca317a/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/atomaton/issue-1886` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton PR Closed | `issue comment` | 1 |
| **Atomaton Deploy** | (all) | 37 |
| Atomaton Deploy | `run view` | 23 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 5 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Deploy | `run list` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/2c32712b89ed3e64235b7b08207794179edfb67c...c6af86fe969cb49a0341fe0a1620b5aebf0a8626` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/c6af86fe969cb49a0341fe0a1620b5aebf0a8626...5f407e8f9d7a521e77157684fd9bf7bc266beb6d` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/main...c6af86fe969cb49a0341fe0a1620b5aebf0a8626` | 1 |
| Atomaton Deploy | `workflow run` | 1 |
| **Atomaton Update** | (all) | 18 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/2a18aa724990f30d087dd0556e3a5f89fb811fc8` | 1 |
| Atomaton Update | `issue comment` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton New Release** | (all) | 3 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 12023 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 15:00 | 133 | 10123 | Atomaton Validate PR: 1967, Atomaton Runner: 3097, Atomaton Manual Comment: 464, Atomaton Patrol: 188, Atomaton Run Watch: 301, Atomaton PR Closed: 18, Atomaton Entry: 346, Atomaton Sub-Issue Closed: 97, Atomaton Check: 3620, Atomaton Deploy Entry: 2, Atomaton PR Entry: 13, Atomaton Deploy: 8, Atomaton New Release: 2 |
| 2026-12-23 16:00 | 122 | 9158 | Atomaton Validate PR: 1091, Atomaton Manual Comment: 514, Atomaton Sub-Issue Closed: 24, Atomaton Run Watch: 489, Atomaton Runner: 2475, Atomaton Check: 4325, Atomaton Patrol: 223, Atomaton PR Entry: 15, Atomaton Deploy Entry: 0, Atomaton New Release: 2 |
| 2026-12-23 17:00 | 25 | 4098 | Atomaton Validate PR: 1000, Atomaton Check: 1894, Atomaton Runner: 1045, Atomaton Patrol: 157, Atomaton New Release: 2 |
| 2026-12-23 18:00 | 128 | 9024 | Atomaton PR Closed: 64, Atomaton PR Entry: 9, Atomaton Deploy: 12, Atomaton Deploy Entry: 3, Atomaton Validate PR: 862, Atomaton Manual Comment: 445, Atomaton Patrol: 159, Atomaton Run Watch: 476, Atomaton Entry: 1, Atomaton Runner: 2529, Atomaton Check: 4462, Atomaton New Release: 2 |
| 2026-12-23 19:00 | 140 | 9958 | Atomaton Validate PR: 1538, Atomaton Manual Comment: 480, Atomaton Run Watch: 218, Atomaton Runner: 2279, Atomaton Check: 4979, Atomaton Patrol: 239, Atomaton Deploy Entry: 3, Atomaton Sub-Issue Closed: 52, Atomaton PR Closed: 107, Atomaton Deploy: 43, Atomaton PR Entry: 18, Atomaton New Release: 2 |
| 2026-12-23 20:00 | 78 | 8469 | Atomaton Validate PR: 1328, Atomaton Check: 4620, Atomaton Deploy Entry: 0, Atomaton Runner: 2034, Atomaton New Release: 3, Atomaton Update: 18, Atomaton Deploy: 1, Atomaton Manual Comment: 104, Atomaton Patrol: 234, Atomaton Run Watch: 127 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51430366892#1** |  |  | 25 | 10 |
| 51430366892 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51430366892 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51430366892 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51430366892 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51430366892 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51430366892 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51430366892 | Atomaton Run Watch / watch | `api repos/:repo/commits/d2e319b1d302c882dba040a5a901597aad7dbf6b/check-runs` | 1 |  |
| 51430366892 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51430366892 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51430366892 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51430366892 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51429929589#1** |  |  | 0 |  |
| **51430086144#1** |  |  | 0 |  |
| **51430489737#1** |  |  | 27 | 11 |
| 51430489737 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51430489737 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51430489737 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51430489737 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51430489737 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51430489737 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51430489737 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51430489737 | Atomaton Run Watch / watch | `api repos/:repo/commits/30dc880af2f03e3fede7df70e08fc7130492eecb/check-runs` | 1 |  |
| 51430489737 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51430489737 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51430489737 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51430489737 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51430028664#1** |  |  | 29 |  |
| 51430028664 | Atomaton Validate PR / machinery | `api repos/:repo/compare/b82b9a099310a73313273e7c64bb57f88cba77b6...e6cc76a10c7636413d8f5b5555b3ae9a07aa2662` | 1 |  |
| 51430028664 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| 51430028664 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51430028664 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51430028664 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51430028664 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51430028664 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51430028664 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51430028664 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51430028664 | Atomaton Validate PR / validate | `api repos/:repo/commits/e6cc76a10c7636413d8f5b5555b3ae9a07aa2662/check-runs` | 1 |  |
| 51430028664 | Atomaton Validate PR / validate | `api repos/:repo/compare/b82b9a099310a73313273e7c64bb57f88cba77b6...e6cc76a10c7636413d8f5b5555b3ae9a07aa2662` | 1 |  |
| 51430028664 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51430028664 | Atomaton Validate PR / validate | `release download` | 1 |  |
| 51430028664 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51426234343#1** |  |  | 119 | -849 |
| 51426234343 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |
| 51426234343 | Atomaton Runner / run | `run list` | 16 |  |
| 51426234343 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51426234343 | Atomaton Runner / run | `api graphql` | 11 |  |
| 51426234343 | Atomaton Runner / run | `pr view` | 11 |  |
| 51426234343 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51426234343 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 4 |  |
| 51426234343 | Atomaton Runner / run | `api repos/:repo/commits/eaf065ab8c3be8a340d0eba977de402e395e1f3f/check-runs` | 4 |  |
| 51426234343 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |
| 51426234343 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |
| 51426234343 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51426234343 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51426234343 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51426234343 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51426234343 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51426234343 | Atomaton Runner / run | `api repos/:repo/compare/main...eaf065ab8c3be8a340d0eba977de402e395e1f3f` | 2 |  |
| 51426234343 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51426234343 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |
| 51426234343 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |
| 51426234343 | Atomaton Runner / run | `label create` | 2 |  |
| 51426234343 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51426234343 | Atomaton Runner / run | `api repos/:repo/commits/76d1c8ba268448fbfb10ad02b59b3cc6346b1e68/check-runs` | 1 |  |
| 51426234343 | Atomaton Runner / run | `pr list` | 1 |  |
| 51426234343 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51430306992#1** |  |  | 24 |  |
| 51430306992 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51430306992 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51430306992 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51430306992 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51430306992 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51430306992 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51430306992 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51430306992 | Atomaton Validate PR / validate | `api repos/:repo/commits/d2e319b1d302c882dba040a5a901597aad7dbf6b/check-runs` | 1 |  |
| 51430306992 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51430306992 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51426414159#1** |  |  | 119 | -917 |
| 51426414159 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 23 |  |
| 51426414159 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51426414159 | Atomaton Runner / run | `api graphql` | 12 |  |
| 51426414159 | Atomaton Runner / run | `run list` | 12 |  |
| 51426414159 | Atomaton Runner / run | `pr view` | 11 |  |
| 51426414159 | Atomaton Runner / run | `api repos/:repo/commits/d488e1423d31e37c1561e71bcaaacc3a699e0bfb/check-runs` | 5 |  |
| 51426414159 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51426414159 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |
| 51426414159 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 3 |  |
| 51426414159 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51426414159 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51426414159 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51426414159 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51426414159 | Atomaton Runner / run | `api repos/:repo/compare/main...d488e1423d31e37c1561e71bcaaacc3a699e0bfb` | 2 |  |
| 51426414159 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51426414159 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |
| 51426414159 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51426414159 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |
| 51426414159 | Atomaton Runner / run | `label create` | 2 |  |
| 51426414159 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51426414159 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51426414159 | Atomaton Runner / run | `pr list` | 1 |  |
| 51426414159 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51430421328#1** |  |  | 0 |  |
| **51430483168#1** |  |  | 0 |  |
| **51430700719#1** |  |  | 0 |  |
| **51428683514#1** |  |  | 110 | 167 |
| 51428683514 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 21 |  |
| 51428683514 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51428683514 | Atomaton Runner / run | `api graphql` | 12 |  |
| 51428683514 | Atomaton Runner / run | `run list` | 12 |  |
| 51428683514 | Atomaton Runner / run | `pr view` | 11 |  |
| 51428683514 | Atomaton Runner / run | `api repos/:repo/commits/7f2303fab8484b09d6f3b45b88ecb18899250826/check-runs` | 5 |  |
| 51428683514 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51428683514 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51428683514 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51428683514 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51428683514 | Atomaton Runner / run | `api repos/:repo/compare/main...7f2303fab8484b09d6f3b45b88ecb18899250826` | 2 |  |
| 51428683514 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51428683514 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51428683514 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51428683514 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51428683514 | Atomaton Runner / run | `label create` | 2 |  |
| 51428683514 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51428683514 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51428683514 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51428683514 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51428683514 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51428683514 | Atomaton Runner / run | `pr list` | 1 |  |
| 51428683514 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51428804258#1** |  |  | 110 | 177 |
| 51428804258 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 21 |  |
| 51428804258 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51428804258 | Atomaton Runner / run | `api graphql` | 12 |  |
| 51428804258 | Atomaton Runner / run | `run list` | 12 |  |
| 51428804258 | Atomaton Runner / run | `pr view` | 11 |  |
| 51428804258 | Atomaton Runner / run | `api repos/:repo/commits/728d3e9a50ba65b711a46c08236099e38b697ee4/check-runs` | 5 |  |
| 51428804258 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51428804258 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51428804258 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51428804258 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51428804258 | Atomaton Runner / run | `api repos/:repo/compare/main...728d3e9a50ba65b711a46c08236099e38b697ee4` | 2 |  |
| 51428804258 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51428804258 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51428804258 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51428804258 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51428804258 | Atomaton Runner / run | `label create` | 2 |  |
| 51428804258 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51428804258 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51428804258 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51428804258 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51428804258 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51428804258 | Atomaton Runner / run | `pr list` | 1 |  |
| 51428804258 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51430666388#1** |  |  | 0 |  |
| **51429349863#1** |  |  | 113 | 177 |
| 51429349863 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51429349863 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51429349863 | Atomaton Runner / run | `api graphql` | 13 |  |
| 51429349863 | Atomaton Runner / run | `run list` | 12 |  |
| 51429349863 | Atomaton Runner / run | `pr view` | 11 |  |
| 51429349863 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 6 |  |
| 51429349863 | Atomaton Runner / run | `api repos/:repo/commits/9c4cec5a8023538ae9cb8a44d5b02949a34f1b9f/check-runs` | 5 |  |
| 51429349863 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51429349863 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 3 |  |
| 51429349863 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 3 |  |
| 51429349863 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51429349863 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51429349863 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51429349863 | Atomaton Runner / run | `api repos/:repo/compare/main...9c4cec5a8023538ae9cb8a44d5b02949a34f1b9f` | 2 |  |
| 51429349863 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51429349863 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51429349863 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51429349863 | Atomaton Runner / run | `label create` | 2 |  |
| 51429349863 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51429349863 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51429349863 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51429349863 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51429349863 | Atomaton Runner / run | `pr list` | 1 |  |
| **51430971264#1** |  |  | 0 |  |
| **51429058187#1** |  |  | 111 | 224 |
| 51429058187 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |
| 51429058187 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51429058187 | Atomaton Runner / run | `api graphql` | 12 |  |
| 51429058187 | Atomaton Runner / run | `run list` | 12 |  |
| 51429058187 | Atomaton Runner / run | `pr view` | 11 |  |
| 51429058187 | Atomaton Runner / run | `api repos/:repo/commits/3b3fedb94ff7a57b1cdf8bb5a44b1e6d4d43d559/check-runs` | 5 |  |
| 51429058187 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51429058187 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51429058187 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51429058187 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51429058187 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51429058187 | Atomaton Runner / run | `api repos/:repo/compare/main...3b3fedb94ff7a57b1cdf8bb5a44b1e6d4d43d559` | 2 |  |
| 51429058187 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51429058187 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51429058187 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51429058187 | Atomaton Runner / run | `label create` | 2 |  |
| 51429058187 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51429058187 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51429058187 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51429058187 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51429058187 | Atomaton Runner / run | `pr list` | 1 |  |
| 51429058187 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51431121151#1** |  |  | 0 |  |
| **51432286639#1** |  |  | 45 | 43 |
| 51432286639 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 38 |  |
| 51432286639 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |
| 51432286639 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51432286639 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| **51432233716#1** |  |  | 16 |  |
| 51432233716 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51432233716 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51432233716 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51432233716 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51432233716 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51432233716 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51432233716 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51432233716 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51432233716 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
