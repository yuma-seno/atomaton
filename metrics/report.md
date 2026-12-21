# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-21.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,577 | 0.5% | 34 | 4,391 | 6 | 7.0 |
| Last 30 days | 3,887 | 3.3% | 90 | 5,108 | 9 | 10.0 |
| Last year | 4,679 | 4% | 122 | 10,246 | 10 | 11.2 |
| All time | 4,679 | 4% | 122 | 10,246 | 10 | 11.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,490 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

688 sessions.

**Ran to an end without a report:** 149 of 687 sessions whose last run the core recorded as `completed` — 21.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**486,553,165 tokens** over 892 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.5% of that prompt was served from cache**, over the 871 of 892 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 263,225 | 1,175,623 | 4,714,238 | 10,378,153 | 486,553,165 |
| messages per session | 40 | 123 | 272 | 345 | 38,776 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 238 | 34.6% |
| `engineer` | 222 | 32.3% |
| `atomaton` | 160 | 23.3% |
| `architect` | 63 | 9.2% |
| `designer` | 5 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,839 | 242 | 117 | 4.1% |
| `read` | 2,570 | 90 | 5 | 3.5% |
| `grep` | 1,662 | 137 | 7 | 8.2% |
| `edit` | 850 | 19 | 1 | 2.2% |
| `check_merge_readiness` | 438 | 6 | 1 | 1.4% |
| `create_pr` | 413 | 130 | 3 | 31.5% |
| `commit_and_push` | 381 | 25 | 2 | 6.6% |
| `request_close_issue` | 243 | 2 | 0 | 0.8% |
| `load_skill` | 215 | 4 | 2 | 1.9% |
| `get_pr` | 200 | 6 | 2 | 3% |
| `merge_pr` | 197 | 1 | 0 | 0.5% |
| `get_issue` | 185 | 5 | 0 | 2.7% |
| `write` | 164 | 4 | 0 | 2.4% |
| `create_sub_issue` | 158 | 7 | 3 | 4.4% |
| `get_issue_comments` | 155 | 5 | 2 | 3.2% |
| `fetch` | 148 | 7 | 0 | 4.7% |
| `get_check_runs` | 145 | 5 | 0 | 3.4% |
| `search_code` | 143 | 1 | 0 | 0.7% |
| `get_pr_diff` | 138 | 0 | 0 | 0% |
| `merge_base_into_branch` | 129 | 35 | 8 | 27.1% |
| `get_branch` | 128 | 3 | 0 | 2.3% |
| `render` | 112 | 1 | 0 | 0.9% |
| `search_issues` | 106 | 1 | 0 | 0.9% |
| `launch_sub_agent` | 102 | 8 | 1 | 7.8% |
| `glob` | 95 | 2 | 0 | 2.1% |
| `get_job_log` | 89 | 7 | 1 | 7.9% |
| `list_workflow_runs` | 88 | 1 | 0 | 1.1% |
| `get_workflow_run` | 86 | 1 | 3 | 1.2% |
| `delegate` | 83 | 1 | 0 | 1.2% |
| `update_pr` | 80 | 6 | 0 | 7.5% |
| `delegate_readonly_large` | 57 | 0 | 0 | 0% |
| `list` | 52 | 0 | 0 | 0% |
| `delegate_readonly` | 45 | 0 | 0 | 0% |
| `delegate_large` | 37 | 1 | 0 | 2.7% |
| `get_pr_reviews` | 24 | 1 | 0 | 4.2% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `sync_branch` | 22 | 10 | 0 | 45.5% |
| `reload_environment` | 15 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 5 | 0 | 41.7% |
| `publish_draft` | 10 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `edit_sub_issue_body` | 4 | 0 | 1 | 0% |
| `list_issues` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 3 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,096 | 70.1% |
| `edit` | 946 | 16.2% |
| `search` | 335 | 5.7% |
| `open` | 315 | 5.4% |
| `verify` | 147 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 111 | 51.6% |
| `japanese` | 86 | 40% |
| `invariant-shape` | 7 | 3.3% |
| `reference-repos` | 3 | 1.4% |
| `vector-design` | 3 | 1.4% |
| `web-search` | 3 | 1.4% |
| `agent-prompt-surface` | 1 | 0.5% |
| `environment` | 1 | 0.5% |

## Last 30 days

1,701 sessions.

**Ran to an end without a report:** 455 of 1,661 sessions whose last run the core recorded as `completed` — 27.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,622,370,382 tokens** over 1,888 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 1,867 of 1,888 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 579,363 | 3,264,920 | 10,570,996 | 35,882,108 | 2,622,370,382 |
| messages per session | 79 | 225 | 340 | 598 | 174,442 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 612 | 36% |
| `engineer` | 569 | 33.5% |
| `atomaton` | 440 | 25.9% |
| `architect` | 72 | 4.2% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 32,460 | 811 | 496 | 2.5% |
| `read` | 19,523 | 219 | 19 | 1.1% |
| `grep` | 10,046 | 231 | 26 | 2.3% |
| `edit` | 5,746 | 140 | 1 | 2.4% |
| `load_skill` | 1,404 | 4 | 2 | 0.3% |
| `fetch` | 1,356 | 97 | 1 | 7.2% |
| `check_merge_readiness` | 1,218 | 16 | 1 | 1.3% |
| `get_pr` | 1,135 | 10 | 4 | 0.9% |
| `get_issue_comments` | 1,106 | 6 | 3 | 0.5% |
| `get_check_runs` | 1,104 | 40 | 0 | 3.6% |
| `commit_and_push` | 1,085 | 75 | 2 | 6.9% |
| `get_issue` | 958 | 6 | 2 | 0.6% |
| `create_pr` | 893 | 175 | 3 | 19.6% |
| `write` | 743 | 13 | 0 | 1.7% |
| `get_branch` | 653 | 7 | 0 | 1.1% |
| `get_pr_diff` | 605 | 1 | 0 | 0.2% |
| `list` | 605 | 4 | 0 | 0.7% |
| `glob` | 579 | 2 | 1 | 0.3% |
| `request_close_issue` | 577 | 6 | 0 | 1% |
| `merge_pr` | 509 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 464 | 1 | 0 | 0.2% |
| `search_code` | 393 | 1 | 2 | 0.3% |
| `search_issues` | 362 | 1 | 0 | 0.3% |
| `create_sub_issue` | 291 | 12 | 3 | 4.1% |
| `update_pr` | 276 | 21 | 0 | 7.6% |
| `list_pr_review_comments` | 250 | 0 | 0 | 0% |
| `merge_base_into_branch` | 204 | 39 | 8 | 19.1% |
| `launch_sub_agent` | 177 | 9 | 1 | 5.1% |
| `delegate` | 134 | 3 | 0 | 2.2% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 132 | 0 | 4 | 0% |
| `search_remote_code` | 116 | 33 | 0 | 28.4% |
| `delegate_readonly` | 96 | 0 | 0 | 0% |
| `get_job_log` | 89 | 7 | 1 | 7.9% |
| `list_workflow_runs` | 88 | 1 | 0 | 1.1% |
| `get_workflow_run` | 86 | 1 | 3 | 1.2% |
| `delegate_readonly_large` | 74 | 0 | 0 | 0% |
| `delegate_large` | 64 | 3 | 0 | 4.7% |
| `create_root_issue` | 57 | 1 | 0 | 1.8% |
| `sync_branch` | 53 | 21 | 0 | 39.6% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 15 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `edit_sub_issue_body` | 4 | 0 | 1 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 23,617 | 72.8% |
| `edit` | 3,612 | 11.1% |
| `search` | 2,738 | 8.4% |
| `open` | 1,369 | 4.2% |
| `verify` | 1,124 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 746 | 53.1% |
| `japanese` | 587 | 41.8% |
| `invariant-shape` | 21 | 1.5% |
| `web-search` | 16 | 1.1% |
| `project/conventions` | 13 | 0.9% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,006 sessions.

**Ran to an end without a report:** 510 of 1,953 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,749,704,576 tokens** over 2,284 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,261 of 2,284 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 670,462 | 3,772,716 | 12,578,255 | 73,718,100 | 3,749,704,576 |
| messages per session | 87 | 241 | 402 | 731 | 226,562 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 738 | 36.8% |
| `engineer` | 667 | 33.3% |
| `atomaton` | 520 | 25.9% |
| `architect` | 73 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,807 | 979 | 617 | 2.4% |
| `read` | 25,814 | 252 | 19 | 1% |
| `grep` | 14,902 | 343 | 46 | 2.3% |
| `edit` | 7,920 | 175 | 1 | 2.2% |
| `fetch` | 2,409 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,492 | 13 | 2 | 0.9% |
| `get_pr` | 1,487 | 19 | 4 | 1.3% |
| `get_issue_comments` | 1,463 | 6 | 13 | 0.4% |
| `get_check_runs` | 1,450 | 53 | 0 | 3.7% |
| `check_merge_readiness` | 1,428 | 16 | 1 | 1.1% |
| `get_issue` | 1,323 | 20 | 7 | 1.5% |
| `commit_and_push` | 1,282 | 85 | 2 | 6.6% |
| `create_pr` | 1,063 | 230 | 3 | 21.6% |
| `list` | 989 | 9 | 0 | 0.9% |
| `write` | 943 | 15 | 0 | 1.6% |
| `glob` | 902 | 3 | 2 | 0.3% |
| `get_branch` | 861 | 7 | 0 | 0.8% |
| `get_pr_diff` | 745 | 4 | 0 | 0.5% |
| `request_close_issue` | 680 | 7 | 0 | 1% |
| `merge_pr` | 574 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 547 | 1 | 0 | 0.2% |
| `search_issues` | 494 | 1 | 3 | 0.2% |
| `search_code` | 445 | 1 | 2 | 0.2% |
| `create_sub_issue` | 313 | 12 | 3 | 3.8% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 276 | 21 | 0 | 7.6% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_base_into_branch` | 208 | 39 | 8 | 18.8% |
| `launch_sub_agent` | 203 | 11 | 1 | 5.4% |
| `list_prs` | 199 | 0 | 4 | 0% |
| `delegate` | 163 | 3 | 0 | 1.8% |
| `search_remote_code` | 161 | 49 | 0 | 30.4% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `create_root_issue` | 91 | 2 | 0 | 2.2% |
| `get_job_log` | 89 | 7 | 1 | 7.9% |
| `list_workflow_runs` | 88 | 1 | 0 | 1.1% |
| `get_workflow_run` | 86 | 1 | 3 | 1.2% |
| `delegate_readonly_large` | 81 | 0 | 3 | 0% |
| `delegate_large` | 72 | 3 | 0 | 4.2% |
| `sync_branch` | 69 | 28 | 0 | 40.6% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 16 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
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
| `edit_sub_issue_body` | 4 | 0 | 1 | 0% |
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
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 30,278 | 74.2% |
| `edit` | 4,267 | 10.5% |
| `search` | 3,265 | 8% |
| `open` | 1,632 | 4% |
| `verify` | 1,365 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 746 | 43.8% |
| `japanese` | 587 | 34.5% |
| `project/conventions` | 241 | 14.2% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 21 | 1.2% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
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

2,125 sessions.

**Ran to an end without a report:** 510 of 1,953 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 119 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,749,704,576 tokens** over 2,284 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,261 of 2,284 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 670,462 | 3,772,716 | 12,578,255 | 73,718,100 | 3,749,704,576 |
| messages per session | 81 | 237 | 401 | 731 | 227,062 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 752 | 35.4% |
| `reviewer` | 747 | 35.2% |
| `atomaton` | 544 | 25.6% |
| `architect` | 73 | 3.4% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,807 | 979 | 617 | 2.4% |
| `read` | 25,814 | 252 | 19 | 1% |
| `grep` | 14,902 | 343 | 46 | 2.3% |
| `edit` | 7,920 | 175 | 1 | 2.2% |
| `fetch` | 2,409 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,492 | 13 | 2 | 0.9% |
| `get_pr` | 1,487 | 19 | 4 | 1.3% |
| `get_issue_comments` | 1,463 | 6 | 13 | 0.4% |
| `get_check_runs` | 1,450 | 53 | 0 | 3.7% |
| `check_merge_readiness` | 1,428 | 16 | 1 | 1.1% |
| `get_issue` | 1,323 | 20 | 7 | 1.5% |
| `commit_and_push` | 1,282 | 85 | 2 | 6.6% |
| `create_pr` | 1,063 | 230 | 3 | 21.6% |
| `list` | 989 | 9 | 0 | 0.9% |
| `write` | 943 | 15 | 0 | 1.6% |
| `glob` | 902 | 3 | 2 | 0.3% |
| `get_branch` | 861 | 7 | 0 | 0.8% |
| `get_pr_diff` | 745 | 4 | 0 | 0.5% |
| `request_close_issue` | 680 | 7 | 0 | 1% |
| `merge_pr` | 574 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 547 | 1 | 0 | 0.2% |
| `search_issues` | 494 | 1 | 3 | 0.2% |
| `search_code` | 445 | 1 | 2 | 0.2% |
| `create_sub_issue` | 313 | 12 | 3 | 3.8% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 276 | 21 | 0 | 7.6% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_base_into_branch` | 208 | 39 | 8 | 18.8% |
| `launch_sub_agent` | 203 | 11 | 1 | 5.4% |
| `list_prs` | 199 | 0 | 4 | 0% |
| `delegate` | 163 | 3 | 0 | 1.8% |
| `search_remote_code` | 161 | 49 | 0 | 30.4% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `create_root_issue` | 91 | 2 | 0 | 2.2% |
| `get_job_log` | 89 | 7 | 1 | 7.9% |
| `list_workflow_runs` | 88 | 1 | 0 | 1.1% |
| `get_workflow_run` | 86 | 1 | 3 | 1.2% |
| `delegate_readonly_large` | 81 | 0 | 3 | 0% |
| `delegate_large` | 72 | 3 | 0 | 4.2% |
| `sync_branch` | 69 | 28 | 0 | 40.6% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 16 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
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
| `edit_sub_issue_body` | 4 | 0 | 1 | 0% |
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
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 30,278 | 74.2% |
| `edit` | 4,267 | 10.5% |
| `search` | 3,265 | 8% |
| `open` | 1,632 | 4% |
| `verify` | 1,365 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 746 | 43.8% |
| `japanese` | 587 | 34.5% |
| `project/conventions` | 241 | 14.2% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 21 | 1.2% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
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
| 2026-12-21 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-21 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-21 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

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
