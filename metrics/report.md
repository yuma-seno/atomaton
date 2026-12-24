# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,297 | 2.3% | 45 | 4,724 | 7 | 8.0 |
| Last 30 days | 4,894 | 3.4% | 93 | 5,108 | 9 | 10.0 |
| Last year | 5,728 | 4.1% | 113 | 10,246 | 9 | 11.0 |
| All time | 5,728 | 4.1% | 113 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,491 |
| `failed` | 180 |
| `stopped` | 38 |
| `context_limit` | 19 |

## Last 7 days

841 sessions.

**Ran to an end without a report:** 196 of 828 sessions whose last run the core recorded as `completed` — 23.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**759,333,157 tokens** over 1,259 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 1,236 of 1,259 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 362,807 | 1,356,440 | 3,600,761 | 9,592,390 | 759,333,157 |
| messages per session | 52 | 146 | 279 | 345 | 58,873 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 285 | 33.9% |
| `reviewer` | 284 | 33.8% |
| `atomaton` | 203 | 24.1% |
| `architect` | 69 | 8.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,792 | 343 | 121 | 4.4% |
| `read` | 4,273 | 99 | 3 | 2.3% |
| `grep` | 2,771 | 225 | 7 | 8.1% |
| `check_merge_readiness` | 913 | 43 | 1 | 4.7% |
| `edit` | 715 | 17 | 0 | 2.4% |
| `get_issue_comments` | 607 | 17 | 1 | 2.8% |
| `commit_and_push` | 587 | 66 | 1 | 11.2% |
| `load_skill` | 557 | 14 | 1 | 2.5% |
| `create_pr` | 472 | 132 | 2 | 28% |
| `merge_base_into_branch` | 407 | 69 | 9 | 17% |
| `get_issue` | 393 | 4 | 0 | 1% |
| `list_workflow_runs` | 376 | 19 | 0 | 5.1% |
| `get_pr` | 346 | 8 | 1 | 2.3% |
| `get_pr_diff` | 330 | 2 | 0 | 0.6% |
| `search_issues` | 279 | 0 | 0 | 0% |
| `get_workflow_run` | 251 | 9 | 3 | 3.6% |
| `request_close_issue` | 247 | 4 | 0 | 1.6% |
| `get_job_log` | 240 | 8 | 1 | 3.3% |
| `delegate` | 239 | 1 | 0 | 0.4% |
| `get_check_runs` | 197 | 12 | 0 | 6.1% |
| `merge_pr` | 192 | 2 | 0 | 1% |
| `fetch` | 175 | 8 | 0 | 4.6% |
| `get_branch` | 172 | 5 | 1 | 2.9% |
| `update_pr` | 153 | 6 | 0 | 3.9% |
| `write` | 153 | 3 | 0 | 2% |
| `search_code` | 149 | 0 | 0 | 0% |
| `create_sub_issue` | 147 | 7 | 1 | 4.8% |
| `glob` | 115 | 3 | 0 | 2.6% |
| `launch_sub_agent` | 101 | 15 | 1 | 14.9% |
| `create_root_issue` | 85 | 0 | 0 | 0% |
| `delegate_large` | 82 | 0 | 0 | 0% |
| `delegate_readonly_large` | 76 | 0 | 0 | 0% |
| `list` | 65 | 3 | 0 | 4.6% |
| `list_prs` | 58 | 0 | 0 | 0% |
| `get_pr_reviews` | 50 | 0 | 0 | 0% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 24 | 3 | 0 | 12.5% |
| `list_issues` | 16 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `get_issue_family` | 7 | 0 | 0 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,280 | 67.8% |
| `edit` | 1,287 | 16.5% |
| `open` | 621 | 8% |
| `search` | 402 | 5.2% |
| `verify` | 202 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 353 | 63.4% |
| `conventions` | 173 | 31.1% |
| `invariant-shape` | 22 | 3.9% |
| `reference-repos` | 4 | 0.7% |
| `screenshot` | 2 | 0.4% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,990 sessions.

**Ran to an end without a report:** 524 of 1,938 sessions whose last run the core recorded as `completed` — 27%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,014,364,080 tokens** over 2,407 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.6% of that prompt was served from cache**, over the 2,382 of 2,407 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 578,094 | 2,853,736 | 9,293,897 | 35,882,108 | 3,014,364,080 |
| messages per session | 82 | 223 | 340 | 598 | 204,852 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 705 | 35.4% |
| `engineer` | 671 | 33.7% |
| `atomaton` | 520 | 26.1% |
| `architect` | 86 | 4.3% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,418 | 993 | 553 | 2.7% |
| `read` | 21,895 | 248 | 20 | 1.1% |
| `grep` | 11,426 | 333 | 26 | 2.9% |
| `edit` | 5,838 | 141 | 1 | 2.4% |
| `load_skill` | 1,817 | 15 | 3 | 0.8% |
| `check_merge_readiness` | 1,771 | 53 | 1 | 3% |
| `get_issue_comments` | 1,624 | 18 | 3 | 1.1% |
| `fetch` | 1,490 | 104 | 1 | 7% |
| `commit_and_push` | 1,370 | 123 | 2 | 9% |
| `get_pr` | 1,349 | 14 | 4 | 1% |
| `get_issue` | 1,236 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,225 | 51 | 0 | 4.2% |
| `create_pr` | 1,025 | 196 | 3 | 19.1% |
| `get_pr_diff` | 844 | 3 | 0 | 0.4% |
| `write` | 817 | 13 | 0 | 1.6% |
| `get_branch` | 746 | 9 | 1 | 1.2% |
| `request_close_issue` | 634 | 8 | 0 | 1.3% |
| `glob` | 628 | 3 | 1 | 0.5% |
| `list` | 627 | 7 | 0 | 1.1% |
| `search_issues` | 549 | 1 | 0 | 0.2% |
| `merge_pr` | 535 | 4 | 0 | 0.7% |
| `merge_base_into_branch` | 500 | 81 | 9 | 16.2% |
| `get_pr_reviews` | 499 | 1 | 0 | 0.2% |
| `search_code` | 417 | 0 | 2 | 0% |
| `update_pr` | 379 | 26 | 0 | 6.9% |
| `list_workflow_runs` | 376 | 19 | 0 | 5.1% |
| `create_sub_issue` | 320 | 12 | 2 | 3.8% |
| `delegate` | 302 | 3 | 0 | 1% |
| `get_workflow_run` | 253 | 9 | 3 | 3.6% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `get_job_log` | 242 | 10 | 1 | 4.1% |
| `launch_sub_agent` | 205 | 17 | 1 | 8.3% |
| `list_prs` | 177 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `create_root_issue` | 132 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `delegate_large` | 116 | 3 | 0 | 2.6% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate_readonly_large` | 105 | 0 | 0 | 0% |
| `sync_branch` | 68 | 22 | 0 | 32.4% |
| `list_issues` | 47 | 2 | 0 | 4.3% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `get_issue_family` | 7 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 26,180 | 71.9% |
| `edit` | 4,280 | 11.8% |
| `search` | 2,946 | 8.1% |
| `open` | 1,795 | 4.9% |
| `verify` | 1,217 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 882 | 48.5% |
| `conventions` | 856 | 47.1% |
| `invariant-shape` | 38 | 2.1% |
| `web-search` | 16 | 0.9% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `screenshot` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,313 sessions.

**Ran to an end without a report:** 586 of 2,248 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,148,809,172 tokens** over 2,816 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,789 of 2,816 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 638,662 | 3,264,920 | 11,486,057 | 73,718,100 | 4,148,809,172 |
| messages per session | 88 | 235 | 398 | 731 | 258,413 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 840 | 36.3% |
| `engineer` | 778 | 33.6% |
| `atomaton` | 600 | 25.9% |
| `architect` | 87 | 3.8% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,995 | 1,165 | 676 | 2.6% |
| `read` | 28,387 | 282 | 20 | 1% |
| `grep` | 16,407 | 445 | 46 | 2.7% |
| `edit` | 8,071 | 179 | 1 | 2.2% |
| `fetch` | 2,551 | 202 | 1 | 7.9% |
| `check_merge_readiness` | 1,993 | 53 | 1 | 2.7% |
| `get_issue_comments` | 1,986 | 18 | 13 | 0.9% |
| `load_skill` | 1,918 | 24 | 3 | 1.3% |
| `get_pr` | 1,714 | 23 | 4 | 1.3% |
| `get_issue` | 1,603 | 19 | 7 | 1.2% |
| `get_check_runs` | 1,580 | 64 | 0 | 4.1% |
| `commit_and_push` | 1,578 | 133 | 2 | 8.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,207 | 254 | 3 | 21% |
| `write` | 1,022 | 15 | 0 | 1.5% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `get_pr_diff` | 987 | 6 | 0 | 0.6% |
| `glob` | 960 | 4 | 2 | 0.4% |
| `get_branch` | 959 | 9 | 1 | 0.9% |
| `request_close_issue` | 746 | 9 | 0 | 1.2% |
| `search_issues` | 683 | 1 | 3 | 0.1% |
| `merge_pr` | 606 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 505 | 81 | 9 | 16% |
| `search_code` | 469 | 0 | 2 | 0% |
| `update_pr` | 379 | 26 | 0 | 6.9% |
| `list_workflow_runs` | 376 | 19 | 0 | 5.1% |
| `create_sub_issue` | 342 | 12 | 2 | 3.5% |
| `delegate` | 331 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 253 | 9 | 3 | 3.6% |
| `list_prs` | 245 | 0 | 4 | 0% |
| `get_job_log` | 242 | 10 | 1 | 4.1% |
| `launch_sub_agent` | 231 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 167 | 2 | 0 | 1.2% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 124 | 3 | 0 | 2.4% |
| `delegate_readonly_large` | 112 | 0 | 3 | 0% |
| `sync_branch` | 84 | 29 | 0 | 34.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 64 | 2 | 0 | 3.1% |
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
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `get_issue_family` | 7 | 0 | 0 | 0% |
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
| `other` | 33,027 | 73.4% |
| `edit` | 4,953 | 11% |
| `search` | 3,483 | 7.7% |
| `open` | 2,068 | 4.6% |
| `verify` | 1,464 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 882 | 41.4% |
| `conventions` | 856 | 40.2% |
| `project/conventions` | 241 | 11.3% |
| `invariant-shape` | 38 | 1.8% |
| `writing/japanese` | 33 | 1.6% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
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

2,442 sessions.

**Ran to an end without a report:** 586 of 2,248 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 129 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,148,809,172 tokens** over 2,816 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,789 of 2,816 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 638,662 | 3,264,920 | 11,486,057 | 73,718,100 | 4,148,809,172 |
| messages per session | 83 | 232 | 397 | 731 | 258,980 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 871 | 35.7% |
| `reviewer` | 851 | 34.8% |
| `atomaton` | 624 | 25.6% |
| `architect` | 87 | 3.6% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,995 | 1,165 | 676 | 2.6% |
| `read` | 28,387 | 282 | 20 | 1% |
| `grep` | 16,407 | 445 | 46 | 2.7% |
| `edit` | 8,071 | 179 | 1 | 2.2% |
| `fetch` | 2,551 | 202 | 1 | 7.9% |
| `check_merge_readiness` | 1,993 | 53 | 1 | 2.7% |
| `get_issue_comments` | 1,986 | 18 | 13 | 0.9% |
| `load_skill` | 1,918 | 24 | 3 | 1.3% |
| `get_pr` | 1,714 | 23 | 4 | 1.3% |
| `get_issue` | 1,603 | 19 | 7 | 1.2% |
| `get_check_runs` | 1,580 | 64 | 0 | 4.1% |
| `commit_and_push` | 1,578 | 133 | 2 | 8.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,207 | 254 | 3 | 21% |
| `write` | 1,022 | 15 | 0 | 1.5% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `get_pr_diff` | 987 | 6 | 0 | 0.6% |
| `glob` | 960 | 4 | 2 | 0.4% |
| `get_branch` | 959 | 9 | 1 | 0.9% |
| `request_close_issue` | 746 | 9 | 0 | 1.2% |
| `search_issues` | 683 | 1 | 3 | 0.1% |
| `merge_pr` | 606 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 505 | 81 | 9 | 16% |
| `search_code` | 469 | 0 | 2 | 0% |
| `update_pr` | 379 | 26 | 0 | 6.9% |
| `list_workflow_runs` | 376 | 19 | 0 | 5.1% |
| `create_sub_issue` | 342 | 12 | 2 | 3.5% |
| `delegate` | 331 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 253 | 9 | 3 | 3.6% |
| `list_prs` | 245 | 0 | 4 | 0% |
| `get_job_log` | 242 | 10 | 1 | 4.1% |
| `launch_sub_agent` | 231 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 167 | 2 | 0 | 1.2% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 124 | 3 | 0 | 2.4% |
| `delegate_readonly_large` | 112 | 0 | 3 | 0% |
| `sync_branch` | 84 | 29 | 0 | 34.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 64 | 2 | 0 | 3.1% |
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
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `get_issue_family` | 7 | 0 | 0 | 0% |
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
| `other` | 33,027 | 73.4% |
| `edit` | 4,953 | 11% |
| `search` | 3,483 | 7.7% |
| `open` | 2,068 | 4.6% |
| `verify` | 1,464 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 882 | 41.4% |
| `conventions` | 856 | 40.2% |
| `project/conventions` | 241 | 11.3% |
| `invariant-shape` | 38 | 1.8% |
| `writing/japanese` | 33 | 1.6% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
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
- `secrets-in-a-check`

## GitHub API calls

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Check** | (all) | 2788 |
| Atomaton Check | `run list` | 1002 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 694 |
| Atomaton Check | `api graphql` | 250 |
| Atomaton Check | `api repos/:repo/issues/:n` | 166 |
| Atomaton Check | `issue list` | 147 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 146 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 59 |
| Atomaton Check | `pr list` | 56 |
| Atomaton Check | `api repos/:repo/collaborators` | 49 |
| Atomaton Check | `issue create` | 49 |
| Atomaton Check | `workflow run` | 22 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 15 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 14 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 14 |
| Atomaton Check | `pr view` | 13 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 7 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 7 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 7 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 7 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 7 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 7 |
| Atomaton Check | `issue close` | 7 |
| Atomaton Check | `issue comment` | 7 |
| Atomaton Check | `api rate_limit` | 5 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 5 |
| Atomaton Check | `api user` | 5 |
| Atomaton Check | `release download` | 5 |
| Atomaton Check | `api repos/:repo/commits/0a82a41614829c8dbe63942b8f9c72eeb7eed45f/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/3527dd84b7139d531f83ada113b3db9249b51db5/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/3d1c68cb83df37c33bda6ee84a25b122f78c642b/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/44280eccf7d4e1693d326c997d18f3850e3b0476/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/6467851e835bdd61f9ad5344d6ec59ed7311de4e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/7b603a762ad2db8f3b97cb613f41ea034706752b/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/88d5c8fbb85bb07918e446dcf5e2471767ec7c6d/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/eba3dd183a5a740ec36d62d02724dd31616a5590/check-runs` | 1 |
| **Atomaton Runner** | (all) | 1876 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 533 |
| Atomaton Runner | `api graphql` | 264 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 193 |
| Atomaton Runner | `run list` | 192 |
| Atomaton Runner | `pr view` | 137 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 53 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 49 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 43 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 41 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 38 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 35 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 31 |
| Atomaton Runner | `api rate_limit` | 26 |
| Atomaton Runner | `pr list` | 21 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 19 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 19 |
| Atomaton Runner | `api repos/:repo/collaborators` | 16 |
| Atomaton Runner | `workflow run` | 16 |
| Atomaton Runner | `api repos/:repo/commits/3527dd84b7139d531f83ada113b3db9249b51db5/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/eba3dd183a5a740ec36d62d02724dd31616a5590/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/7b603a762ad2db8f3b97cb613f41ea034706752b/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 9 |
| Atomaton Runner | `label create` | 9 |
| Atomaton Runner | `api repos/:repo/commits/0a82a41614829c8dbe63942b8f9c72eeb7eed45f/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/commits/88d5c8fbb85bb07918e446dcf5e2471767ec7c6d/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/compare/main...3527dd84b7139d531f83ada113b3db9249b51db5` | 7 |
| Atomaton Runner | `api repos/:repo/compare/main...7b603a762ad2db8f3b97cb613f41ea034706752b` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...eba3dd183a5a740ec36d62d02724dd31616a5590` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...0a82a41614829c8dbe63942b8f9c72eeb7eed45f` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...88d5c8fbb85bb07918e446dcf5e2471767ec7c6d` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 5 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2183` | 5 |
| Atomaton Runner | `api repos/:repo/commits/3d1c68cb83df37c33bda6ee84a25b122f78c642b/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/6467851e835bdd61f9ad5344d6ec59ed7311de4e/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Runner | `api repos/:repo/commits/d139f334d21497dec72760171760ca9676f4e76a/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/pulls` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...6467851e835bdd61f9ad5344d6ec59ed7311de4e` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...3d1c68cb83df37c33bda6ee84a25b122f78c642b` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1999` | 2 |
| Atomaton Runner | `issue comment` | 2 |
| Atomaton Runner | `pr edit` | 2 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` | 1 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-1991` | 1 |
| Atomaton Runner | `api repos/:repo/commits/34e61addc043fca3f8db0e9ecd4b80084c94c80f/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/51cff499944af257b0044b7feac3df6e94750d53/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/c0468fed2489fb649f98f84ef58155b1f3ab874a/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/e4cb7a79c54442d5564466f1d5f721ab78fc95f6/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/f33464268e16a5671f73fc927b1c4b85a8704abb/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...51cff499944af257b0044b7feac3df6e94750d53` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...d139f334d21497dec72760171760ca9676f4e76a` | 1 |
| Atomaton Runner | `issue view` | 1 |
| Atomaton Runner | `pr create` | 1 |
| **Atomaton Patrol** | (all) | 1053 |
| Atomaton Patrol | `api graphql` | 418 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 348 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 99 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 66 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 48 |
| Atomaton Patrol | `pr view` | 15 |
| Atomaton Patrol | `api rate_limit` | 9 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 9 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/44280eccf7d4e1693d326c997d18f3850e3b0476/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/3527dd84b7139d531f83ada113b3db9249b51db5/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/3d1c68cb83df37c33bda6ee84a25b122f78c642b/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/60380149c1d0ab95d23c6cd3cfe69b897ed982e8/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/6467851e835bdd61f9ad5344d6ec59ed7311de4e/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/81cdbe3c1b651b4743a47cc528901a6d24982200/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/e4cb7a79c54442d5564466f1d5f721ab78fc95f6/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/eba3dd183a5a740ec36d62d02724dd31616a5590/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1872...44280eccf7d4e1693d326c997d18f3850e3b0476` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1872` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |
| Atomaton Patrol | `label create` | 1 |
| **Atomaton Validate PR** | (all) | 442 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 59 |
| Atomaton Validate PR | `run list` | 56 |
| Atomaton Validate PR | `pr view` | 49 |
| Atomaton Validate PR | `api graphql` | 43 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 37 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 22 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 19 |
| Atomaton Validate PR | `workflow run` | 16 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 14 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 12 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 12 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 11 |
| Atomaton Validate PR | `api repos/:repo/commits/88d5c8fbb85bb07918e446dcf5e2471767ec7c6d/check-runs` | 9 |
| Atomaton Validate PR | `workflow view` | 9 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 8 |
| Atomaton Validate PR | `release download` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/eba3dd183a5a740ec36d62d02724dd31616a5590/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/0a82a41614829c8dbe63942b8f9c72eeb7eed45f/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/3527dd84b7139d531f83ada113b3db9249b51db5/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/3d1c68cb83df37c33bda6ee84a25b122f78c642b/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/6467851e835bdd61f9ad5344d6ec59ed7311de4e/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/7b603a762ad2db8f3b97cb613f41ea034706752b/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/15428400a23369687916952caa3c41b658c33d9a...6467851e835bdd61f9ad5344d6ec59ed7311de4e` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/f6ea6e32dfc89afd8de2124c2f954d4ef813cdd7...3d1c68cb83df37c33bda6ee84a25b122f78c642b` | 4 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/44280eccf7d4e1693d326c997d18f3850e3b0476/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/4fd992aa4def1c86cc89a9dc5764202328d72d80/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/60380149c1d0ab95d23c6cd3cfe69b897ed982e8/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/b6c0def27ccfaef5c0f3053f8686c8735a27a34c/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/e4cb7a79c54442d5564466f1d5f721ab78fc95f6/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/5c3f3aad8c4467a457d0efd4f7e71f733cd4b91c...e4cb7a79c54442d5564466f1d5f721ab78fc95f6` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/8fa810007457364548318c6944e6ad794ac015d2...60380149c1d0ab95d23c6cd3cfe69b897ed982e8` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...44280eccf7d4e1693d326c997d18f3850e3b0476` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2183` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/5c3f3aad8c4467a457d0efd4f7e71f733cd4b91c...0c00727ca50e6b957b1653d73eb8644c6781f898` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/d939002535c9c19e63633f149b2cd4742235dc7a...0c00727ca50e6b957b1653d73eb8644c6781f898` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1872` | 1 |
| **Atomaton Manual Comment** | (all) | 204 |
| Atomaton Manual Comment | `api graphql` | 57 |
| Atomaton Manual Comment | `run list` | 36 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 34 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 22 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 7 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 6 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 5 |
| Atomaton Manual Comment | `issue view` | 5 |
| Atomaton Manual Comment | `pr view` | 5 |
| Atomaton Manual Comment | `workflow run` | 5 |
| Atomaton Manual Comment | `api repos/:repo/actions/jobs/:n/logs` | 4 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/workflows/atomaton-deploy.yml/runs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/actions/workflows/release.yml/runs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/branches/atomaton/issue-1991` | 1 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1999` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| **Atomaton PR Closed** | (all) | 104 |
| Atomaton PR Closed | `api graphql` | 44 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 24 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 13 |
| Atomaton PR Closed | `pr view` | 6 |
| Atomaton PR Closed | `run list` | 4 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton PR Closed | `workflow run` | 3 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/0a82a41614829c8dbe63942b8f9c72eeb7eed45f/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/3527dd84b7139d531f83ada113b3db9249b51db5/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/88d5c8fbb85bb07918e446dcf5e2471767ec7c6d/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton PR Closed | `issue comment` | 1 |
| **Atomaton Deploy** | (all) | 12 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 6 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Deploy | `api repos/:repo/compare/aaf476e394188926816f5b58ae77dd021d7828a6...d939002535c9c19e63633f149b2cd4742235dc7a` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/d939002535c9c19e63633f149b2cd4742235dc7a...88a56e82372c1258140d3bad89b2d35421df0b77` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/f711218a252f8c98cde970ffdf77da4bc9a23076...aaf476e394188926816f5b58ae77dd021d7828a6` | 1 |
| **Atomaton Deploy Entry** | (all) | 3 |
| Atomaton Deploy Entry | `workflow run` | 3 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 6484 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-23 21:00 | 129 | 12518 | 0 | Atomaton Validate PR: 2199, Atomaton Check: 5441, Atomaton Runner: 3529, Atomaton Patrol: 774, Atomaton PR Closed: 114, Atomaton Manual Comment: 407, Atomaton Deploy: 44, Atomaton Deploy Entry: 8, Atomaton New Release: 2 |
| 2026-12-23 22:00 | 168 | 17210 | 721 | Atomaton Validate PR: 1079, Atomaton Manual Comment: 555, Atomaton Check: 8921, Atomaton Runner: 4857, Atomaton Patrol: 1550, Atomaton PR Closed: 163, Atomaton Deploy Entry: 7, Atomaton Deploy: 30, Atomaton Update: 19, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 26 |
| 2026-12-23 23:00 | 157 | 16871 | 1874 | Atomaton Validate PR: 955, Atomaton PR Closed: 140, Atomaton Manual Comment: 529, Atomaton Check: 7565, Atomaton Deploy: 45, Atomaton Runner: 5231, Atomaton Deploy Entry: 9, Atomaton Patrol: 2376, Atomaton New Release: 3, Atomaton Update: 18 |
| 2026-12-24 00:00 | 118 | 13954 | 4231 | Atomaton Manual Comment: 404, Atomaton Sub-Issue Closed: 3720, Atomaton PR Closed: 73, Atomaton Validate PR: 469, Atomaton Check: 4994, Atomaton Runner: 2151, Atomaton Deploy: 16, Atomaton PR Entry: 5, Atomaton Deploy Entry: 4, Atomaton Patrol: 2099, Atomaton New Release: 3, Atomaton Update: 16 |
| 2026-12-24 01:00 | 69 | 9697 | 1141 | Atomaton Validate PR: 402, Atomaton PR Closed: 112, Atomaton Check: 4459, Atomaton Deploy: 12, Atomaton Runner: 2619, Atomaton Deploy Entry: 3, Atomaton Patrol: 1910, Atomaton Manual Comment: 178, Atomaton New Release: 2 |
| 2026-12-24 02:00 | 19 | 798 | 135 | Atomaton Validate PR: 172, Atomaton Manual Comment: 26, Atomaton PR Closed: 22, Atomaton Deploy: 4, Atomaton Runner: 508, Atomaton New Release: 2, Atomaton Check: 5, Atomaton Deploy Entry: 1, Atomaton Patrol: 58 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51483376726#1** |  |  | 156 | 26 | 300 | 263 |
| 51483376726 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 58 |  |  |  |
| 51483376726 | Atomaton Runner / run | `run list` | 17 |  |  |  |
| 51483376726 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51483376726 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51483376726 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51483376726 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 6 |  |  |  |
| 51483376726 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51483376726 | Atomaton Runner / run | `workflow run` | 4 |  |  |  |
| 51483376726 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51483376726 | Atomaton Runner / run | `api repos/:repo/commits/88d5c8fbb85bb07918e446dcf5e2471767ec7c6d/check-runs` | 3 |  |  |  |
| 51483376726 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51483376726 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51483376726 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51483376726 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51483376726 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51483376726 | Atomaton Runner / run | `api repos/:repo/compare/main...88d5c8fbb85bb07918e446dcf5e2471767ec7c6d` | 2 |  |  |  |
| 51483376726 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51483376726 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51483376726 | Atomaton Runner / run | `api repos/:repo/commits/e4cb7a79c54442d5564466f1d5f721ab78fc95f6/check-runs` | 1 |  |  |  |
| 51483376726 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51483376726 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51483376726 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51483376726 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51483376726 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51483376726 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51487066546#1** |  |  | 36 | 7 |  |  |
| 51487066546 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51487066546 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51487066546 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51487066546 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51487066546 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51487066546 | Atomaton Validate PR / validate | `api repos/:repo/commits/7b603a762ad2db8f3b97cb613f41ea034706752b/check-runs` | 2 |  |  |  |
| 51487066546 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51487066546 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51487066546 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51487066546 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51487066546 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51487064621#1** |  |  | 38 | 7 |  |  |
| 51487064621 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51487064621 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51487064621 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51487064621 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51487064621 | Atomaton Validate PR / validate | `api repos/:repo/commits/88d5c8fbb85bb07918e446dcf5e2471767ec7c6d/check-runs` | 3 |  |  |  |
| 51487064621 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51487064621 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 2 |  |  |  |
| 51487064621 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51487064621 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51487064621 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51487064621 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51487064621 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51487115090#1** |  |  | 35 | 7 |  |  |
| 51487115090 | Atomaton Validate PR / machinery | `api repos/:repo/compare/f6ea6e32dfc89afd8de2124c2f954d4ef813cdd7...3d1c68cb83df37c33bda6ee84a25b122f78c642b` | 1 |  |  |  |
| 51487115090 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51487115090 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51487115090 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51487115090 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51487115090 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51487115090 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51487115090 | Atomaton Validate PR / validate | `api repos/:repo/commits/3d1c68cb83df37c33bda6ee84a25b122f78c642b/check-runs` | 2 |  |  |  |
| 51487115090 | Atomaton Validate PR / validate | `api graphql` | 1 |  |  |  |
| 51487115090 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51487115090 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51487115090 | Atomaton Validate PR / validate | `api repos/:repo/compare/f6ea6e32dfc89afd8de2124c2f954d4ef813cdd7...3d1c68cb83df37c33bda6ee84a25b122f78c642b` | 1 |  |  |  |
| 51487115090 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51487115090 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51487115090 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51487387238#1** |  |  | 43 | 8 |  |  |
| 51487387238 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 8 |  |  |  |
| 51487387238 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51487387238 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51487387238 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51487387238 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51487387238 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51487387238 | Atomaton Validate PR / validate | `api repos/:repo/commits/88d5c8fbb85bb07918e446dcf5e2471767ec7c6d/check-runs` | 2 |  |  |  |
| 51487387238 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51487387238 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51487387238 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51487466580#1** |  |  | 113 | 27 | 83 | 26 |
| 51487466580 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |  |  |
| 51487466580 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 51487466580 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51487466580 | Atomaton Runner / run | `api graphql` | 13 |  |  |  |
| 51487466580 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51487466580 | Atomaton Runner / run | `api repos/:repo/commits/88d5c8fbb85bb07918e446dcf5e2471767ec7c6d/check-runs` | 5 |  |  |  |
| 51487466580 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51487466580 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51487466580 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51487466580 | Atomaton Runner / run | `api repos/:repo/compare/main...88d5c8fbb85bb07918e446dcf5e2471767ec7c6d` | 3 |  |  |  |
| 51487466580 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51487466580 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51487466580 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51487466580 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51487466580 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51487466580 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51487466580 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51487466580 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51487466580 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51487466580 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51487466580 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51487466580 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51487392146#1** |  |  | 115 | 26 | 90 | 28 |
| 51487392146 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 20 |  |  |  |
| 51487392146 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51487392146 | Atomaton Runner / run | `pr view` | 13 |  |  |  |
| 51487392146 | Atomaton Runner / run | `api graphql` | 12 |  |  |  |
| 51487392146 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51487392146 | Atomaton Runner / run | `api repos/:repo/commits/7b603a762ad2db8f3b97cb613f41ea034706752b/check-runs` | 6 |  |  |  |
| 51487392146 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 6 |  |  |  |
| 51487392146 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51487392146 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51487392146 | Atomaton Runner / run | `api repos/:repo/compare/main...7b603a762ad2db8f3b97cb613f41ea034706752b` | 4 |  |  |  |
| 51487392146 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51487392146 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51487392146 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51487392146 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51487392146 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51487392146 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51487392146 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51487392146 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51487392146 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51487392146 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51487392146 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51487392146 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51487598172#1** |  |  | 128 | 31 | 80 | 25 |
| 51487598172 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51487598172 | Atomaton Runner / run | `run list` | 24 |  |  |  |
| 51487598172 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51487598172 | Atomaton Runner / run | `api graphql` | 15 |  |  |  |
| 51487598172 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51487598172 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 51487598172 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 4 |  |  |  |
| 51487598172 | Atomaton Runner / run | `api repos/:repo/commits/3d1c68cb83df37c33bda6ee84a25b122f78c642b/check-runs` | 4 |  |  |  |
| 51487598172 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51487598172 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51487598172 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51487598172 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51487598172 | Atomaton Runner / run | `api repos/:repo/compare/main...3d1c68cb83df37c33bda6ee84a25b122f78c642b` | 2 |  |  |  |
| 51487598172 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51487598172 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 51487598172 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51487598172 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51487598172 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51487598172 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51487598172 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51487598172 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51487598172 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51487598172 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51487598172 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51488448566#1** |  |  | 13 | 1 |  |  |
| 51488448566 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51488448566 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51488448566 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51488448566 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51488448566 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51488448566 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51488448566 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51488448566 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51488554505#1** |  |  | 27 | 6 |  |  |
| 51488554505 | Atomaton Validate PR / machinery | `api repos/:repo/compare/15428400a23369687916952caa3c41b658c33d9a...6467851e835bdd61f9ad5344d6ec59ed7311de4e` | 1 |  |  |  |
| 51488554505 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51488554505 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51488554505 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51488554505 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51488554505 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51488554505 | Atomaton Validate PR / validate | `api repos/:repo/commits/6467851e835bdd61f9ad5344d6ec59ed7311de4e/check-runs` | 2 |  |  |  |
| 51488554505 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51488554505 | Atomaton Validate PR / validate | `api repos/:repo/compare/15428400a23369687916952caa3c41b658c33d9a...6467851e835bdd61f9ad5344d6ec59ed7311de4e` | 1 |  |  |  |
| 51488554505 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |  |  |  |
| 51488554505 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51488554505 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51488929450#1** |  |  | 13 | 1 |  |  |
| 51488929450 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51488929450 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51488929450 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51488929450 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51488929450 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51488929450 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51488929450 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51488929450 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51489083587#1** |  |  | 22 | 2 |  |  |
| 51489083587 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51489083587 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 5 |  |  |  |
| 51489083587 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51489083587 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51489083587 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51489083587 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| 51489083587 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51489083587 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/88d5c8fbb85bb07918e446dcf5e2471767ec7c6d/check-runs` | 1 |  |  |  |
| 51489083587 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51489083587 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51489083587 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51489083587 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |
| **51489083822#1** |  |  | 1 | 0 |  |  |
| 51489083822 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51489119396#1** |  |  | 4 | 0 |  |  |
| 51489119396 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/d939002535c9c19e63633f149b2cd4742235dc7a...88a56e82372c1258140d3bad89b2d35421df0b77` | 1 |  |  |  |
| 51489119396 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51489119396 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51489119396 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51489041617#1** |  |  | 14 | 1 |  |  |
| 51489041617 | Atomaton Validate PR / machinery | `api repos/:repo/compare/8fa810007457364548318c6944e6ad794ac015d2...60380149c1d0ab95d23c6cd3cfe69b897ed982e8` | 1 |  |  |  |
| 51489041617 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51489041617 | Atomaton Validate PR / validate | `api repos/:repo/commits/60380149c1d0ab95d23c6cd3cfe69b897ed982e8/check-runs` | 2 |  |  |  |
| 51489041617 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51489041617 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51489041617 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51489041617 | Atomaton Validate PR / validate | `api repos/:repo/compare/8fa810007457364548318c6944e6ad794ac015d2...60380149c1d0ab95d23c6cd3cfe69b897ed982e8` | 1 |  |  |  |
| 51489041617 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51489041617 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51489041617 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51489041617 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51489041617 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51489124140#1** |  |  | 8 | 1 |  |  |
| 51489124140 | Atomaton Validate PR / validate | `api repos/:repo/commits/b6c0def27ccfaef5c0f3053f8686c8735a27a34c/check-runs` | 2 |  |  |  |
| 51489124140 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51489124140 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51489124140 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51489124140 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51489124140 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51489124140 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51485171044#1** |  |  | 152 | 16 | -387 | -329 |
| 51485171044 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 60 |  |  |  |
| 51485171044 | Atomaton Runner / run | `api graphql` | 36 |  |  |  |
| 51485171044 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51485171044 | Atomaton Runner / run | `run list` | 13 |  |  |  |
| 51485171044 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 6 |  |  |  |
| 51485171044 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51485171044 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 3 |  |  |  |
| 51485171044 | Atomaton Runner / run | `api repos/:repo/pulls` | 3 |  |  |  |
| 51485171044 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51485171044 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51485171044 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1999` | 2 |  |  |  |
| 51485171044 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51485171044 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-1991` | 1 |  |  |  |
| 51485171044 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51485171044 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51485171044 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51485171044 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51485171044 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| 51485171044 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51489334602#1** |  |  | 2 | 0 |  |  |
| 51489334602 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51489334602 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51489302350#1** |  |  | 58 | 0 | 63 | 14 |
| 51489302350 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 51 |  |  |  |
| 51489302350 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |  |  |
| 51489302350 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51489302350 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| **51489295123#1** |  |  | 9 | 1 |  |  |
| 51489295123 | Atomaton Validate PR / validate | `api repos/:repo/commits/4fd992aa4def1c86cc89a9dc5764202328d72d80/check-runs` | 2 |  |  |  |
| 51489295123 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51489295123 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51489295123 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51489295123 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51489295123 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51489295123 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51489295123 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
