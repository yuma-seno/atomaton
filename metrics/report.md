# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-21.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,487 | 0.7% | 36 | 4,391 | 7 | 7.1 |
| Last 30 days | 3,666 | 3.6% | 96 | 5,108 | 10 | 10.0 |
| Last year | 4,449 | 4.2% | 136 | 10,246 | 10 | 11.3 |
| All time | 4,449 | 4.2% | 136 | 10,246 | 10 | 11.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,260 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

663 sessions.

**Ran to an end without a report:** 142 of 661 sessions whose last run the core recorded as `completed` — 21.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**567,793,096 tokens** over 806 runs that reported them, **99.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 786 of 806 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 283,292 | 1,742,839 | 6,215,889 | 11,424,370 | 567,793,096 |
| messages per session | 43 | 144 | 294 | 345 | 41,876 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 229 | 34.5% |
| `engineer` | 223 | 33.6% |
| `atomaton` | 144 | 21.7% |
| `architect` | 61 | 9.2% |
| `designer` | 6 | 0.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,095 | 255 | 113 | 3.6% |
| `read` | 3,133 | 91 | 3 | 2.9% |
| `grep` | 1,814 | 123 | 4 | 6.8% |
| `edit` | 988 | 26 | 1 | 2.6% |
| `create_pr` | 395 | 116 | 3 | 29.4% |
| `commit_and_push` | 383 | 22 | 2 | 5.7% |
| `check_merge_readiness` | 374 | 1 | 0 | 0.3% |
| `load_skill` | 252 | 1 | 2 | 0.4% |
| `request_close_issue` | 232 | 0 | 0 | 0% |
| `write` | 223 | 3 | 0 | 1.3% |
| `get_pr` | 216 | 3 | 3 | 1.4% |
| `get_issue` | 199 | 2 | 1 | 1% |
| `merge_pr` | 192 | 1 | 0 | 0.5% |
| `get_issue_comments` | 188 | 3 | 2 | 1.6% |
| `fetch` | 187 | 8 | 0 | 4.3% |
| `get_check_runs` | 182 | 6 | 0 | 3.3% |
| `get_pr_diff` | 149 | 1 | 0 | 0.7% |
| `create_sub_issue` | 143 | 5 | 2 | 3.5% |
| `search_code` | 139 | 0 | 0 | 0% |
| `get_branch` | 116 | 1 | 0 | 0.9% |
| `render` | 112 | 1 | 0 | 0.9% |
| `search_issues` | 105 | 1 | 0 | 1% |
| `glob` | 103 | 1 | 0 | 1% |
| `launch_sub_agent` | 99 | 7 | 1 | 7.1% |
| `update_pr` | 88 | 8 | 0 | 9.1% |
| `get_job_log` | 77 | 4 | 1 | 5.2% |
| `delegate` | 73 | 1 | 0 | 1.4% |
| `get_workflow_run` | 73 | 1 | 2 | 1.4% |
| `list_workflow_runs` | 67 | 0 | 0 | 0% |
| `list` | 60 | 0 | 0 | 0% |
| `delegate_readonly_large` | 55 | 0 | 0 | 0% |
| `merge_base_into_branch` | 54 | 13 | 3 | 24.1% |
| `get_pr_reviews` | 49 | 1 | 0 | 2% |
| `delegate_readonly` | 42 | 0 | 0 | 0% |
| `delegate_large` | 34 | 1 | 0 | 2.9% |
| `list_prs` | 24 | 0 | 0 | 0% |
| `sync_branch` | 20 | 10 | 0 | 50% |
| `list_pr_review_comments` | 14 | 0 | 0 | 0% |
| `reload_environment` | 14 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `search_remote_code` | 9 | 5 | 0 | 55.6% |
| `list_issues` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 1 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,136 | 72.4% |
| `edit` | 1,107 | 15.6% |
| `search` | 380 | 5.4% |
| `open` | 318 | 4.5% |
| `verify` | 154 | 2.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 127 | 50.4% |
| `japanese` | 105 | 41.7% |
| `invariant-shape` | 6 | 2.4% |
| `reference-repos` | 4 | 1.6% |
| `vector-design` | 3 | 1.2% |
| `web-search` | 3 | 1.2% |
| `environment` | 2 | 0.8% |
| `agent-prompt-surface` | 1 | 0.4% |
| `visual-design` | 1 | 0.4% |

## Last 30 days

1,628 sessions.

**Ran to an end without a report:** 432 of 1,588 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,559,555,663 tokens** over 1,740 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 1,720 of 1,740 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 638,042 | 3,445,983 | 10,793,806 | 35,882,108 | 2,559,555,663 |
| messages per session | 82 | 229 | 343 | 598 | 170,681 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 588 | 36.1% |
| `engineer` | 546 | 33.5% |
| `atomaton` | 416 | 25.6% |
| `architect` | 70 | 4.3% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 32,005 | 789 | 479 | 2.5% |
| `read` | 19,453 | 216 | 17 | 1.1% |
| `grep` | 9,945 | 214 | 23 | 2.2% |
| `edit` | 5,656 | 142 | 1 | 2.5% |
| `load_skill` | 1,393 | 1 | 2 | 0.1% |
| `fetch` | 1,366 | 97 | 1 | 7.1% |
| `check_merge_readiness` | 1,117 | 11 | 0 | 1% |
| `get_pr` | 1,101 | 7 | 5 | 0.6% |
| `get_check_runs` | 1,097 | 40 | 0 | 3.6% |
| `get_issue_comments` | 1,095 | 4 | 3 | 0.4% |
| `commit_and_push` | 1,036 | 67 | 2 | 6.5% |
| `get_issue` | 937 | 3 | 3 | 0.3% |
| `create_pr` | 848 | 160 | 3 | 18.9% |
| `write` | 729 | 11 | 0 | 1.5% |
| `get_branch` | 632 | 5 | 0 | 0.8% |
| `list` | 612 | 4 | 0 | 0.7% |
| `get_pr_diff` | 589 | 1 | 0 | 0.2% |
| `glob` | 579 | 1 | 1 | 0.2% |
| `request_close_issue` | 549 | 4 | 0 | 0.7% |
| `merge_pr` | 494 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 464 | 1 | 0 | 0.2% |
| `search_code` | 384 | 0 | 2 | 0% |
| `search_issues` | 356 | 1 | 0 | 0.3% |
| `create_sub_issue` | 272 | 10 | 2 | 3.7% |
| `update_pr` | 264 | 21 | 0 | 8% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `launch_sub_agent` | 167 | 7 | 1 | 4.2% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 130 | 0 | 4 | 0% |
| `merge_base_into_branch` | 126 | 17 | 3 | 13.5% |
| `delegate` | 123 | 3 | 0 | 2.4% |
| `search_remote_code` | 115 | 35 | 0 | 30.4% |
| `delegate_readonly` | 92 | 0 | 0 | 0% |
| `get_job_log` | 77 | 4 | 1 | 5.2% |
| `get_workflow_run` | 73 | 1 | 2 | 1.4% |
| `delegate_readonly_large` | 72 | 0 | 0 | 0% |
| `list_workflow_runs` | 67 | 0 | 0 | 0% |
| `delegate_large` | 61 | 3 | 0 | 4.9% |
| `create_root_issue` | 56 | 1 | 0 | 1.8% |
| `sync_branch` | 51 | 21 | 0 | 41.2% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 1 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 23,284 | 72.8% |
| `edit` | 3,561 | 11.1% |
| `search` | 2,713 | 8.5% |
| `open` | 1,341 | 4.2% |
| `verify` | 1,106 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 736 | 52.8% |
| `japanese` | 584 | 41.9% |
| `invariant-shape` | 19 | 1.4% |
| `web-search` | 16 | 1.1% |
| `project/conventions` | 15 | 1.1% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `research/web-search` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

1,930 sessions.

**Ran to an end without a report:** 487 of 1,877 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,671,177,760 tokens** over 2,132 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 2,110 of 2,132 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 749,396 | 3,960,230 | 12,751,838 | 73,718,100 | 3,671,177,760 |
| messages per session | 89 | 244 | 403 | 731 | 222,240 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 712 | 36.9% |
| `engineer` | 643 | 33.3% |
| `atomaton` | 496 | 25.7% |
| `architect` | 71 | 3.7% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,281 | 957 | 600 | 2.4% |
| `read` | 25,615 | 248 | 17 | 1% |
| `grep` | 14,730 | 326 | 43 | 2.2% |
| `edit` | 7,816 | 177 | 1 | 2.3% |
| `fetch` | 2,408 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,477 | 10 | 2 | 0.7% |
| `get_pr` | 1,451 | 16 | 5 | 1.1% |
| `get_issue_comments` | 1,450 | 4 | 13 | 0.3% |
| `get_check_runs` | 1,436 | 53 | 0 | 3.7% |
| `check_merge_readiness` | 1,324 | 11 | 0 | 0.8% |
| `get_issue` | 1,301 | 17 | 8 | 1.3% |
| `commit_and_push` | 1,232 | 76 | 2 | 6.2% |
| `create_pr` | 1,018 | 215 | 3 | 21.1% |
| `list` | 982 | 9 | 0 | 0.9% |
| `write` | 928 | 13 | 0 | 1.4% |
| `glob` | 898 | 2 | 2 | 0.2% |
| `get_branch` | 837 | 5 | 0 | 0.6% |
| `get_pr_diff` | 728 | 4 | 0 | 0.5% |
| `request_close_issue` | 652 | 5 | 0 | 0.8% |
| `merge_pr` | 559 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 546 | 1 | 0 | 0.2% |
| `search_issues` | 488 | 1 | 3 | 0.2% |
| `search_code` | 436 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 294 | 10 | 2 | 3.4% |
| `update_pr` | 264 | 21 | 0 | 8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 197 | 0 | 4 | 0% |
| `launch_sub_agent` | 193 | 9 | 1 | 4.7% |
| `search_remote_code` | 158 | 49 | 0 | 31% |
| `delegate` | 152 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 130 | 17 | 3 | 13.1% |
| `delegate_readonly` | 121 | 0 | 0 | 0% |
| `create_root_issue` | 89 | 2 | 0 | 2.2% |
| `delegate_readonly_large` | 79 | 0 | 3 | 0% |
| `get_job_log` | 77 | 4 | 1 | 5.2% |
| `get_workflow_run` | 73 | 1 | 2 | 1.4% |
| `delegate_large` | 69 | 3 | 0 | 4.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `list_workflow_runs` | 67 | 0 | 0 | 0% |
| `sync_branch` | 67 | 28 | 0 | 41.8% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `reload_environment` | 15 | 0 | 0 | 0% |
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
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 1 | 0% |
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
| `other` | 29,897 | 74.2% |
| `edit` | 4,193 | 10.4% |
| `search` | 3,240 | 8% |
| `open` | 1,604 | 4% |
| `verify` | 1,347 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 736 | 43.6% |
| `japanese` | 584 | 34.6% |
| `project/conventions` | 241 | 14.3% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 19 | 1.1% |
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

2,049 sessions.

**Ran to an end without a report:** 487 of 1,877 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 119 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,671,177,760 tokens** over 2,132 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 2,110 of 2,132 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 749,396 | 3,960,230 | 12,751,838 | 73,718,100 | 3,671,177,760 |
| messages per session | 83 | 240 | 402 | 731 | 222,740 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 728 | 35.5% |
| `reviewer` | 721 | 35.2% |
| `atomaton` | 520 | 25.4% |
| `architect` | 71 | 3.5% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,281 | 957 | 600 | 2.4% |
| `read` | 25,615 | 248 | 17 | 1% |
| `grep` | 14,730 | 326 | 43 | 2.2% |
| `edit` | 7,816 | 177 | 1 | 2.3% |
| `fetch` | 2,408 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,477 | 10 | 2 | 0.7% |
| `get_pr` | 1,451 | 16 | 5 | 1.1% |
| `get_issue_comments` | 1,450 | 4 | 13 | 0.3% |
| `get_check_runs` | 1,436 | 53 | 0 | 3.7% |
| `check_merge_readiness` | 1,324 | 11 | 0 | 0.8% |
| `get_issue` | 1,301 | 17 | 8 | 1.3% |
| `commit_and_push` | 1,232 | 76 | 2 | 6.2% |
| `create_pr` | 1,018 | 215 | 3 | 21.1% |
| `list` | 982 | 9 | 0 | 0.9% |
| `write` | 928 | 13 | 0 | 1.4% |
| `glob` | 898 | 2 | 2 | 0.2% |
| `get_branch` | 837 | 5 | 0 | 0.6% |
| `get_pr_diff` | 728 | 4 | 0 | 0.5% |
| `request_close_issue` | 652 | 5 | 0 | 0.8% |
| `merge_pr` | 559 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 546 | 1 | 0 | 0.2% |
| `search_issues` | 488 | 1 | 3 | 0.2% |
| `search_code` | 436 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 294 | 10 | 2 | 3.4% |
| `update_pr` | 264 | 21 | 0 | 8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 197 | 0 | 4 | 0% |
| `launch_sub_agent` | 193 | 9 | 1 | 4.7% |
| `search_remote_code` | 158 | 49 | 0 | 31% |
| `delegate` | 152 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 130 | 17 | 3 | 13.1% |
| `delegate_readonly` | 121 | 0 | 0 | 0% |
| `create_root_issue` | 89 | 2 | 0 | 2.2% |
| `delegate_readonly_large` | 79 | 0 | 3 | 0% |
| `get_job_log` | 77 | 4 | 1 | 5.2% |
| `get_workflow_run` | 73 | 1 | 2 | 1.4% |
| `delegate_large` | 69 | 3 | 0 | 4.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `list_workflow_runs` | 67 | 0 | 0 | 0% |
| `sync_branch` | 67 | 28 | 0 | 41.8% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `reload_environment` | 15 | 0 | 0 | 0% |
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
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 1 | 0% |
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
| `other` | 29,897 | 74.2% |
| `edit` | 4,193 | 10.4% |
| `search` | 3,240 | 8% |
| `open` | 1,604 | 4% |
| `verify` | 1,347 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 736 | 43.6% |
| `japanese` | 584 | 34.6% |
| `project/conventions` | 241 | 14.3% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 19 | 1.1% |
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
