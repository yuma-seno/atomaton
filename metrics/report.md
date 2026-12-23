# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,684 | 0.8% | 36 | 4,724 | 6 | 7.0 |
| Last 30 days | 4,119 | 3.2% | 90 | 5,108 | 9 | 10.0 |
| Last year | 4,925 | 4% | 118 | 10,246 | 10 | 11.1 |
| All time | 4,925 | 4% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,727 |
| `failed` | 147 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

736 sessions.

**Ran to an end without a report:** 164 of 733 sessions whose last run the core recorded as `completed` — 22.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**500,406,120 tokens** over 951 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.9% of that prompt was served from cache**, over the 929 of 951 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 283,292 | 1,164,241 | 3,909,043 | 9,592,390 | 500,406,120 |
| messages per session | 43 | 119 | 242 | 345 | 41,703 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 245 | 33.3% |
| `reviewer` | 243 | 33% |
| `atomaton` | 183 | 24.9% |
| `architect` | 64 | 8.7% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,984 | 260 | 115 | 4.3% |
| `read` | 2,793 | 95 | 6 | 3.4% |
| `grep` | 1,861 | 169 | 7 | 9.1% |
| `edit` | 731 | 19 | 1 | 2.6% |
| `check_merge_readiness` | 479 | 12 | 1 | 2.5% |
| `create_pr` | 445 | 138 | 3 | 31% |
| `commit_and_push` | 433 | 38 | 2 | 8.8% |
| `load_skill` | 294 | 8 | 3 | 2.7% |
| `request_close_issue` | 231 | 2 | 0 | 0.9% |
| `get_issue_comments` | 228 | 8 | 2 | 3.5% |
| `get_issue` | 219 | 2 | 0 | 0.9% |
| `get_pr` | 199 | 7 | 2 | 3.5% |
| `merge_pr` | 191 | 1 | 0 | 0.5% |
| `write` | 170 | 3 | 0 | 1.8% |
| `merge_base_into_branch` | 166 | 50 | 9 | 30.1% |
| `create_sub_issue` | 159 | 7 | 2 | 4.4% |
| `delegate` | 155 | 1 | 0 | 0.6% |
| `get_job_log` | 153 | 9 | 1 | 5.9% |
| `search_code` | 147 | 0 | 0 | 0% |
| `search_issues` | 146 | 1 | 0 | 0.7% |
| `get_pr_diff` | 145 | 4 | 0 | 2.8% |
| `fetch` | 143 | 4 | 0 | 2.8% |
| `get_workflow_run` | 137 | 2 | 3 | 1.5% |
| `list_workflow_runs` | 132 | 2 | 0 | 1.5% |
| `get_branch` | 128 | 4 | 0 | 3.1% |
| `get_check_runs` | 110 | 3 | 0 | 2.7% |
| `launch_sub_agent` | 109 | 14 | 1 | 12.8% |
| `glob` | 91 | 3 | 0 | 3.3% |
| `update_pr` | 76 | 3 | 0 | 3.9% |
| `delegate_large` | 61 | 0 | 0 | 0% |
| `delegate_readonly_large` | 61 | 0 | 0 | 0% |
| `list` | 55 | 2 | 0 | 3.6% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `create_root_issue` | 38 | 0 | 0 | 0% |
| `list_prs` | 29 | 0 | 0 | 0% |
| `reload_environment` | 25 | 5 | 0 | 20% |
| `sync_branch` | 25 | 8 | 0 | 32% |
| `get_pr_reviews` | 15 | 1 | 0 | 6.7% |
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
| `other` | 4,181 | 69.9% |
| `edit` | 930 | 15.5% |
| `open` | 402 | 6.7% |
| `search` | 331 | 5.5% |
| `verify` | 140 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 153 | 52% |
| `conventions` | 123 | 41.8% |
| `invariant-shape` | 10 | 3.4% |
| `reference-repos` | 3 | 1% |
| `web-search` | 2 | 0.7% |
| `agent-prompt-surface` | 1 | 0.3% |
| `environment` | 1 | 0.3% |
| `vector-design` | 1 | 0.3% |

## Last 30 days

1,816 sessions.

**Ran to an end without a report:** 486 of 1,774 sessions whose last run the core recorded as `completed` — 27.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,712,375,243 tokens** over 2,008 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 1,985 of 2,008 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 579,363 | 3,171,499 | 9,765,436 | 35,882,108 | 2,712,375,243 |
| messages per session | 77 | 223 | 340 | 598 | 184,062 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 640 | 35.2% |
| `engineer` | 612 | 33.7% |
| `atomaton` | 481 | 26.5% |
| `architect` | 75 | 4.1% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,023 | 868 | 524 | 2.6% |
| `read` | 20,311 | 232 | 20 | 1.1% |
| `grep` | 10,478 | 268 | 26 | 2.6% |
| `edit` | 5,806 | 141 | 1 | 2.4% |
| `load_skill` | 1,536 | 8 | 3 | 0.5% |
| `fetch` | 1,422 | 100 | 1 | 7% |
| `check_merge_readiness` | 1,299 | 22 | 1 | 1.7% |
| `get_issue_comments` | 1,220 | 9 | 3 | 0.7% |
| `get_pr` | 1,180 | 12 | 4 | 1% |
| `commit_and_push` | 1,175 | 91 | 2 | 7.7% |
| `get_check_runs` | 1,116 | 40 | 0 | 3.6% |
| `get_issue` | 1,050 | 3 | 2 | 0.3% |
| `create_pr` | 957 | 193 | 3 | 20.2% |
| `write` | 778 | 13 | 0 | 1.7% |
| `get_branch` | 674 | 8 | 0 | 1.2% |
| `get_pr_diff` | 643 | 5 | 0 | 0.8% |
| `list` | 616 | 6 | 0 | 1% |
| `glob` | 599 | 3 | 1 | 0.5% |
| `request_close_issue` | 592 | 6 | 0 | 1% |
| `merge_pr` | 516 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 470 | 1 | 0 | 0.2% |
| `search_issues` | 410 | 1 | 0 | 0.2% |
| `search_code` | 403 | 0 | 2 | 0% |
| `create_sub_issue` | 309 | 12 | 2 | 3.9% |
| `update_pr` | 291 | 22 | 0 | 7.6% |
| `list_pr_review_comments` | 250 | 0 | 1 | 0% |
| `merge_base_into_branch` | 248 | 55 | 9 | 22.2% |
| `delegate` | 210 | 3 | 0 | 1.4% |
| `launch_sub_agent` | 195 | 16 | 1 | 8.2% |
| `get_job_log` | 153 | 9 | 1 | 5.9% |
| `list_prs` | 143 | 0 | 4 | 0% |
| `get_workflow_run` | 137 | 2 | 3 | 1.5% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_workflow_runs` | 132 | 2 | 0 | 1.5% |
| `search_remote_code` | 117 | 34 | 0 | 29.1% |
| `delegate_readonly` | 99 | 0 | 0 | 0% |
| `delegate_large` | 90 | 3 | 0 | 3.3% |
| `create_root_issue` | 84 | 1 | 0 | 1.2% |
| `delegate_readonly_large` | 78 | 0 | 0 | 0% |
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
| `other` | 24,751 | 72.7% |
| `edit` | 3,834 | 11.3% |
| `search` | 2,796 | 8.2% |
| `open` | 1,503 | 4.4% |
| `verify` | 1,139 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 789 | 51.4% |
| `japanese` | 675 | 43.9% |
| `invariant-shape` | 25 | 1.6% |
| `web-search` | 16 | 1% |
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

2,127 sessions.

**Ran to an end without a report:** 542 of 2,072 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,841,218,120 tokens** over 2,407 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,382 of 2,407 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 661,163 | 3,650,924 | 11,979,849 | 73,718,100 | 3,841,218,120 |
| messages per session | 84 | 238 | 401 | 731 | 236,631 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 769 | 36.2% |
| `engineer` | 713 | 33.5% |
| `atomaton` | 561 | 26.4% |
| `architect` | 76 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,433 | 1,039 | 646 | 2.4% |
| `read` | 26,671 | 266 | 20 | 1% |
| `grep` | 15,387 | 380 | 46 | 2.5% |
| `edit` | 8,001 | 176 | 1 | 2.2% |
| `fetch` | 2,476 | 198 | 1 | 8% |
| `load_skill` | 1,627 | 17 | 3 | 1% |
| `get_issue_comments` | 1,578 | 9 | 13 | 0.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,536 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,512 | 22 | 1 | 1.5% |
| `get_check_runs` | 1,464 | 53 | 0 | 3.6% |
| `get_issue` | 1,415 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,375 | 101 | 2 | 7.3% |
| `create_pr` | 1,131 | 249 | 3 | 22% |
| `list` | 1,003 | 11 | 0 | 1.1% |
| `write` | 978 | 15 | 0 | 1.5% |
| `glob` | 923 | 4 | 2 | 0.4% |
| `get_branch` | 884 | 8 | 0 | 0.9% |
| `get_pr_diff` | 783 | 8 | 0 | 1% |
| `request_close_issue` | 698 | 7 | 0 | 1% |
| `merge_pr` | 584 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 555 | 1 | 0 | 0.2% |
| `search_issues` | 542 | 1 | 3 | 0.2% |
| `search_code` | 455 | 0 | 2 | 0% |
| `create_sub_issue` | 331 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 291 | 22 | 0 | 7.6% |
| `merge_base_into_branch` | 252 | 55 | 9 | 21.8% |
| `delegate` | 239 | 3 | 0 | 1.3% |
| `launch_sub_agent` | 221 | 18 | 1 | 8.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 210 | 0 | 4 | 0% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `get_job_log` | 153 | 9 | 1 | 5.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_workflow_run` | 137 | 2 | 3 | 1.5% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_workflow_runs` | 132 | 2 | 0 | 1.5% |
| `delegate_readonly` | 128 | 0 | 0 | 0% |
| `create_root_issue` | 118 | 2 | 0 | 1.7% |
| `delegate_large` | 98 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 85 | 0 | 3 | 0% |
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
| `other` | 31,459 | 74.1% |
| `edit` | 4,490 | 10.6% |
| `search` | 3,329 | 7.8% |
| `open` | 1,771 | 4.2% |
| `verify` | 1,384 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 789 | 43% |
| `japanese` | 675 | 36.7% |
| `project/conventions` | 241 | 13.1% |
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

2,250 sessions.

**Ran to an end without a report:** 542 of 2,072 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,841,218,120 tokens** over 2,407 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,382 of 2,407 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 661,163 | 3,650,924 | 11,979,849 | 73,718,100 | 3,841,218,120 |
| messages per session | 79 | 234 | 400 | 731 | 237,143 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 802 | 35.6% |
| `reviewer` | 778 | 34.6% |
| `atomaton` | 585 | 26% |
| `architect` | 76 | 3.4% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,433 | 1,039 | 646 | 2.4% |
| `read` | 26,671 | 266 | 20 | 1% |
| `grep` | 15,387 | 380 | 46 | 2.5% |
| `edit` | 8,001 | 176 | 1 | 2.2% |
| `fetch` | 2,476 | 198 | 1 | 8% |
| `load_skill` | 1,627 | 17 | 3 | 1% |
| `get_issue_comments` | 1,578 | 9 | 13 | 0.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,536 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,512 | 22 | 1 | 1.5% |
| `get_check_runs` | 1,464 | 53 | 0 | 3.6% |
| `get_issue` | 1,415 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,375 | 101 | 2 | 7.3% |
| `create_pr` | 1,131 | 249 | 3 | 22% |
| `list` | 1,003 | 11 | 0 | 1.1% |
| `write` | 978 | 15 | 0 | 1.5% |
| `glob` | 923 | 4 | 2 | 0.4% |
| `get_branch` | 884 | 8 | 0 | 0.9% |
| `get_pr_diff` | 783 | 8 | 0 | 1% |
| `request_close_issue` | 698 | 7 | 0 | 1% |
| `merge_pr` | 584 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 555 | 1 | 0 | 0.2% |
| `search_issues` | 542 | 1 | 3 | 0.2% |
| `search_code` | 455 | 0 | 2 | 0% |
| `create_sub_issue` | 331 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 291 | 22 | 0 | 7.6% |
| `merge_base_into_branch` | 252 | 55 | 9 | 21.8% |
| `delegate` | 239 | 3 | 0 | 1.3% |
| `launch_sub_agent` | 221 | 18 | 1 | 8.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 210 | 0 | 4 | 0% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `get_job_log` | 153 | 9 | 1 | 5.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_workflow_run` | 137 | 2 | 3 | 1.5% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_workflow_runs` | 132 | 2 | 0 | 1.5% |
| `delegate_readonly` | 128 | 0 | 0 | 0% |
| `create_root_issue` | 118 | 2 | 0 | 1.7% |
| `delegate_large` | 98 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 85 | 0 | 3 | 0% |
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
| `other` | 31,459 | 74.1% |
| `edit` | 4,490 | 10.6% |
| `search` | 3,329 | 7.8% |
| `open` | 1,771 | 4.2% |
| `verify` | 1,384 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 789 | 43% |
| `japanese` | 675 | 36.7% |
| `project/conventions` | 241 | 13.1% |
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
| **Atomaton Runner** | (all) | 4752 |
| Atomaton Runner | `api graphql` | 2078 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 965 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 365 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 353 |
| Atomaton Runner | `run list` | 185 |
| Atomaton Runner | `pr view` | 121 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 67 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 57 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 51 |
| Atomaton Runner | `api rate_limit` | 44 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 34 |
| Atomaton Runner | `label create` | 34 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 30 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 27 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 26 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 26 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 24 |
| Atomaton Runner | `pr list` | 23 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 22 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 22 |
| Atomaton Runner | `api repos/:repo/collaborators` | 21 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 19 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 19 |
| Atomaton Runner | `workflow run` | 15 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 13 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 13 |
| Atomaton Runner | `api repos/:repo/commits/058ff9d2284988ad2e39f343e9abcc0ecfc3d83a/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/4494aa500c81c3fc0b3322ec8a90ddd143eb913f/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/468fbcbc2f55860c50a140b4fa6eaee60bbd7fe0/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/7c2ce63d7365dd0beb340b4f6e1eccd2f5678474/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/ef161b1391620824f4fc5a1b8a1ebedf12a87264/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/fa3cef9884dd49cc4faa7f5728c76c58bb608e6a/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/0ffbaff8f7fa529ca49fb7055e0b25a18039fdac/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/44b137ce43b456af7c0ebd6f815d80081f91fa6f/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/6694d11ae0b47a4ef477644091f214c44dd16a65/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/pulls` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...058ff9d2284988ad2e39f343e9abcc0ecfc3d83a` | 3 |
| Atomaton Runner | `issue comment` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...0ffbaff8f7fa529ca49fb7055e0b25a18039fdac` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...4494aa500c81c3fc0b3322ec8a90ddd143eb913f` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...44b137ce43b456af7c0ebd6f815d80081f91fa6f` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...468fbcbc2f55860c50a140b4fa6eaee60bbd7fe0` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...6694d11ae0b47a4ef477644091f214c44dd16a65` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...7c2ce63d7365dd0beb340b4f6e1eccd2f5678474` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ef161b1391620824f4fc5a1b8a1ebedf12a87264` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...fa3cef9884dd49cc4faa7f5728c76c58bb608e6a` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2116` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2123` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2125` | 2 |
| Atomaton Runner | `api repos/:repo/merges` | 2 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2076` | 2 |
| Atomaton Runner | `api repos/:repo/commits/34f8c9c0e2ed3b85ac9e42fc2452261169b5916f/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/a9f9a0a129024cb8a97982d45ea2ffc7020137d8/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2030` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2084` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2114` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2127` | 1 |
| **Atomaton Check** | (all) | 3390 |
| Atomaton Check | `run list` | 1220 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 890 |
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
| Atomaton Check | `api repos/:repo/releases/latest` | 10 |
| Atomaton Check | `issue close` | 10 |
| Atomaton Check | `issue comment` | 10 |
| **Atomaton Validate PR** | (all) | 974 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 722 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 54 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 46 |
| Atomaton Validate PR | `pr view` | 35 |
| Atomaton Validate PR | `api graphql` | 20 |
| Atomaton Validate PR | `run list` | 20 |
| Atomaton Validate PR | `workflow run` | 14 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 11 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 9 |
| Atomaton Validate PR | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...fa3cef9884dd49cc4faa7f5728c76c58bb608e6a` | 8 |
| Atomaton Validate PR | `release download` | 7 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Validate PR | `workflow view` | 5 |
| Atomaton Validate PR | `api repos/:repo/compare/1f448eb4c4513a62fd3106ac8ab664f7503e7171...4494aa500c81c3fc0b3322ec8a90ddd143eb913f` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...ef161b1391620824f4fc5a1b8a1ebedf12a87264` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/058ff9d2284988ad2e39f343e9abcc0ecfc3d83a/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/0ffbaff8f7fa529ca49fb7055e0b25a18039fdac/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/1d7784ac237ea793fd7cf3da3fe3586bdd618ea5/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/4494aa500c81c3fc0b3322ec8a90ddd143eb913f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/468fbcbc2f55860c50a140b4fa6eaee60bbd7fe0/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/6694d11ae0b47a4ef477644091f214c44dd16a65/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/7c2ce63d7365dd0beb340b4f6e1eccd2f5678474/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/a9f9a0a129024cb8a97982d45ea2ffc7020137d8/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ef161b1391620824f4fc5a1b8a1ebedf12a87264/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/fa3cef9884dd49cc4faa7f5728c76c58bb608e6a/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...7c2ce63d7365dd0beb340b4f6e1eccd2f5678474` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2076` | 1 |
| **Atomaton Manual Comment** | (all) | 342 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts/:n/zip` | 150 |
| Atomaton Manual Comment | `api graphql` | 99 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 21 |
| Atomaton Manual Comment | `run list` | 21 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 14 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 14 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2030` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Entry** | (all) | 326 |
| Atomaton Entry | `api repos/:repo/actions/artifacts/:n/zip` | 150 |
| Atomaton Entry | `api graphql` | 105 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 21 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 17 |
| Atomaton Entry | `run list` | 12 |
| Atomaton Entry | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Entry | `api rate_limit` | 2 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Entry | `label create` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2123` | 1 |
| Atomaton Entry | `api repos/:repo/issues/comments` | 1 |
| Atomaton Entry | `pr list` | 1 |
| Atomaton Entry | `workflow run` | 1 |
| **Atomaton Run Watch** | (all) | 91 |
| Atomaton Run Watch | `run list` | 28 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 17 |
| Atomaton Run Watch | `api graphql` | 14 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 12 |
| Atomaton Run Watch | `api rate_limit` | 10 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Run Watch | `label create` | 3 |
| Atomaton Run Watch | `api repos/:repo/commits/ef161b1391620824f4fc5a1b8a1ebedf12a87264/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Run Watch | `pr view` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 54 |
| Atomaton Sub-Issue Closed | `api graphql` | 44 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 6 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2127` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2129` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 1 |
| Atomaton Sub-Issue Closed | `issue comment` | 1 |
| **Atomaton Patrol** | (all) | 6 |
| Atomaton Patrol | `api rate_limit` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 1 |
| **Atomaton Deploy** | (all) | 3 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 9940 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 20:00 | 36 | 6604 | Atomaton Run Watch: 100, Atomaton Check: 1694, Atomaton Entry: 697, Atomaton Runner: 3729, Atomaton Validate PR: 312, Atomaton Manual Comment: 59, Atomaton Patrol: 11, Atomaton New Release: 2 |
| 2026-12-22 21:00 | 53 | 11879 | Atomaton Validate PR: 738, Atomaton Runner: 8044, Atomaton Check: 2373, Atomaton Run Watch: 134, Atomaton Manual Comment: 248, Atomaton Deploy: 64, Atomaton Update: 191, Atomaton PR Closed: 9, Atomaton Patrol: 6, Atomaton Sub-Issue Closed: 69, Atomaton Deploy Entry: 1, Atomaton New Release: 2 |
| 2026-12-22 22:00 | 25 | 5254 | Atomaton Sub-Issue Closed: 20, Atomaton Manual Comment: 38, Atomaton Validate PR: 400, Atomaton Run Watch: 43, Atomaton Runner: 3368, Atomaton Deploy: 4, Atomaton Check: 1356, Atomaton Entry: 3, Atomaton Patrol: 11, Atomaton PR Closed: 9, Atomaton Deploy Entry: 1, Atomaton New Release: 1 |
| 2026-12-22 23:00 | 24 | 3905 | Atomaton Runner: 2907, Atomaton Patrol: 6, Atomaton Validate PR: 153, Atomaton Check: 337, Atomaton Entry: 326, Atomaton Sub-Issue Closed: 118, Atomaton New Release: 1, Atomaton Run Watch: 39, Atomaton Manual Comment: 18 |
| 2026-12-23 00:00 | 68 | 9631 | Atomaton Validate PR: 606, Atomaton Run Watch: 121, Atomaton Check: 3390, Atomaton Manual Comment: 368, Atomaton Patrol: 6, Atomaton Entry: 329, Atomaton Runner: 4752, Atomaton New Release: 2, Atomaton Deploy: 3, Atomaton Sub-Issue Closed: 54 |
| 2026-12-23 01:00 | 5 | 375 | Atomaton Check: 0, Atomaton Validate PR: 375 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51209979878#1** |  |  | 49 |  |
| 51209979878 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2127` | 1 |  |
| 51209979878 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51209979878 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |
| 51209979878 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |
| 51209979878 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |
| 51209979878 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues` | 1 |  |
| 51209979878 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 42 |  |
| **51210082406#1** |  |  | 16 | 0 |
| 51210082406 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51210082406 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51210082406 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51210082406 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51210082406 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| **51210025750#1** |  |  | 2 |  |
| 51210025750 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51210025750 | Atomaton Validate PR / validate | `pr view` | 1 |  |
| **51210077789#1** |  |  | 2 |  |
| 51210077789 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51210077789 | Atomaton Validate PR / validate | `pr view` | 1 |  |
| **51208785498#1** |  |  | 157 | 319 |
| 51208785498 | Atomaton Runner / run | `api graphql` | 99 |  |
| 51208785498 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51208785498 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 13 |  |
| 51208785498 | Atomaton Runner / run | `run list` | 8 |  |
| 51208785498 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 4 |  |
| 51208785498 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51208785498 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51208785498 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51208785498 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51208785498 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51208785498 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2114` | 1 |  |
| 51208785498 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51208785498 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51208785498 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51208785498 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51208785498 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51208785498 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51208785498 | Atomaton Runner / run | `label create` | 1 |  |
| 51208785498 | Atomaton Runner / run | `pr list` | 1 |  |
| **51208566637#1** |  |  | 201 | 369 |
| 51208566637 | Atomaton Runner / run | `api graphql` | 93 |  |
| 51208566637 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |
| 51208566637 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51208566637 | Atomaton Runner / run | `run list` | 14 |  |
| 51208566637 | Atomaton Runner / run | `pr view` | 12 |  |
| 51208566637 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51208566637 | Atomaton Runner / run | `api repos/:repo/commits/6694d11ae0b47a4ef477644091f214c44dd16a65/check-runs` | 4 |  |
| 51208566637 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51208566637 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |
| 51208566637 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51208566637 | Atomaton Runner / run | `workflow run` | 3 |  |
| 51208566637 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51208566637 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |
| 51208566637 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51208566637 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51208566637 | Atomaton Runner / run | `api repos/:repo/compare/main...6694d11ae0b47a4ef477644091f214c44dd16a65` | 2 |  |
| 51208566637 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51208566637 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51208566637 | Atomaton Runner / run | `label create` | 2 |  |
| 51208566637 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51208566637 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51208566637 | Atomaton Runner / run | `api repos/:repo/commits/7c2ce63d7365dd0beb340b4f6e1eccd2f5678474/check-runs` | 1 |  |
| 51208566637 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51208566637 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51208566637 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51208566637 | Atomaton Runner / run | `issue comment` | 1 |  |
| 51208566637 | Atomaton Runner / run | `pr list` | 1 |  |
| **51209712397#1** |  |  | 106 | 152 |
| 51209712397 | Atomaton Runner / run | `api graphql` | 49 |  |
| 51209712397 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 23 |  |
| 51209712397 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 11 |  |
| 51209712397 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51209712397 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |  |
| 51209712397 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |  |
| 51209712397 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |  |
| 51209712397 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51209712397 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51209712397 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2127` | 1 |  |
| 51209712397 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51209712397 | Atomaton Runner / run | `pr list` | 1 |  |
| **51209246990#1** |  |  | 174 | 252 |
| 51209246990 | Atomaton Runner / run | `api graphql` | 91 |  |
| 51209246990 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51209246990 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51209246990 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 12 |  |
| 51209246990 | Atomaton Runner / run | `pr view` | 8 |  |
| 51209246990 | Atomaton Runner / run | `run list` | 4 |  |
| 51209246990 | Atomaton Runner / run | `api repos/:repo/commits/058ff9d2284988ad2e39f343e9abcc0ecfc3d83a/check-runs` | 3 |  |
| 51209246990 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 3 |  |
| 51209246990 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51209246990 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51209246990 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51209246990 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51209246990 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 1 |  |
| 51209246990 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51209246990 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51209246990 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51209246990 | Atomaton Runner / run | `api repos/:repo/compare/main...058ff9d2284988ad2e39f343e9abcc0ecfc3d83a` | 1 |  |
| 51209246990 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51209246990 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51209246990 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51209246990 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51209246990 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51209246990 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51209246990 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51209246990 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51209246990 | Atomaton Runner / run | `label create` | 1 |  |
| 51209246990 | Atomaton Runner / run | `pr list` | 1 |  |
| **51211141762#1** |  |  | 4 | 0 |
| 51211141762 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51211141762 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 1 |  |
| **51209510562#1** |  |  | 168 | 251 |
| 51209510562 | Atomaton Runner / run | `api graphql` | 90 |  |
| 51209510562 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51209510562 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 15 |  |
| 51209510562 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 10 |  |
| 51209510562 | Atomaton Runner / run | `pr view` | 6 |  |
| 51209510562 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |  |
| 51209510562 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |  |
| 51209510562 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |  |
| 51209510562 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51209510562 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51209510562 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51209510562 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 2 |  |
| 51209510562 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51209510562 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51209510562 | Atomaton Runner / run | `api repos/:repo/commits/4494aa500c81c3fc0b3322ec8a90ddd143eb913f/check-runs` | 1 |  |
| 51209510562 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51209510562 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51209510562 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51209510562 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51209510562 | Atomaton Runner / run | `label create` | 1 |  |
| 51209510562 | Atomaton Runner / run | `pr list` | 1 |  |
| **51209602949#1** |  |  | 171 | 247 |
| 51209602949 | Atomaton Runner / run | `api graphql` | 98 |  |
| 51209602949 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |
| 51209602949 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51209602949 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 10 |  |
| 51209602949 | Atomaton Runner / run | `pr view` | 6 |  |
| 51209602949 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51209602949 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51209602949 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51209602949 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2076` | 2 |  |
| 51209602949 | Atomaton Runner / run | `pr list` | 2 |  |
| 51209602949 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51209602949 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51209602949 | Atomaton Runner / run | `api repos/:repo/commits/a9f9a0a129024cb8a97982d45ea2ffc7020137d8/check-runs` | 1 |  |
| 51209602949 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 1 |  |
| 51209602949 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51209602949 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51209602949 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51209602949 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51209602949 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51209602949 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51209602949 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51209602949 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51209602949 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51209602949 | Atomaton Runner / run | `label create` | 1 |  |
| **51211352782#1** |  |  | 5 |  |
| 51211352782 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51211352782 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51211352782 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51211351247#1** |  |  | 5 |  |
| 51211351247 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/issues/:n` | 2 |  |
| 51211351247 | Atomaton Sub-Issue Closed / branch-guard | `api graphql` | 1 |  |
| 51211351247 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2129` | 1 |  |
| 51211351247 | Atomaton Sub-Issue Closed / branch-guard | `issue comment` | 1 |  |
| **51211421753#1** |  |  | 4 | 1 |
| 51211421753 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51211421753 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51211421753 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51208488163#1** |  |  | 154 | 485 |
| 51208488163 | Atomaton Runner / run | `api graphql` | 96 |  |
| 51208488163 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51208488163 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51208488163 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |  |
| 51208488163 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |  |
| 51208488163 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |  |
| 51208488163 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 3 |  |
| 51208488163 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51208488163 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51208488163 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51208488163 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51208488163 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2125` | 1 |  |
| 51208488163 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51208488163 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51208488163 | Atomaton Runner / run | `label create` | 1 |  |
| 51208488163 | Atomaton Runner / run | `pr list` | 1 |  |
| **51205621216#1** |  |  | 156 | 1595 |
| 51205621216 | Atomaton Runner / run | `api graphql` | 95 |  |
| 51205621216 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51205621216 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51205621216 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |  |
| 51205621216 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |  |
| 51205621216 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |  |
| 51205621216 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 3 |  |
| 51205621216 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51205621216 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51205621216 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51205621216 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51205621216 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2030` | 1 |  |
| 51205621216 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51205621216 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51205621216 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51205621216 | Atomaton Runner / run | `label create` | 1 |  |
| 51205621216 | Atomaton Runner / run | `pr list` | 1 |  |
| **51209057081#1** |  |  | 155 | 425 |
| 51209057081 | Atomaton Runner / run | `api graphql` | 96 |  |
| 51209057081 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51209057081 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51209057081 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 4 |  |
| 51209057081 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |  |
| 51209057081 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |  |
| 51209057081 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |  |
| 51209057081 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51209057081 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51209057081 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51209057081 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51209057081 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2123` | 1 |  |
| 51209057081 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51209057081 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51209057081 | Atomaton Runner / run | `label create` | 1 |  |
| 51209057081 | Atomaton Runner / run | `pr list` | 1 |  |
| **51214636694#1** |  |  | 0 |  |
| **51214763000#1** |  |  | 28 |  |
| 51214763000 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51214763000 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51214763000 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51214763000 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51214763000 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51214763000 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51214763000 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51214763000 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51214763000 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51214763000 | Atomaton Validate PR / validate | `api repos/:repo/commits/0ffbaff8f7fa529ca49fb7055e0b25a18039fdac/check-runs` | 1 |  |
| 51214763000 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| **51214923781#1** |  |  | 0 |  |
