# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-21.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,611 | 0.5% | 35 | 4,391 | 6 | 7.2 |
| Last 30 days | 3,836 | 3.3% | 91 | 5,108 | 9 | 10.0 |
| Last year | 4,628 | 4.1% | 125 | 10,246 | 10 | 11.2 |
| All time | 4,628 | 4.1% | 125 | 10,246 | 10 | 11.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,439 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

704 sessions.

**Ran to an end without a report:** 153 of 703 sessions whose last run the core recorded as `completed` — 21.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**568,975,966 tokens** over 897 runs that reported them, **99.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 876 of 897 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 266,338 | 1,448,792 | 6,215,889 | 11,424,370 | 568,975,966 |
| messages per session | 41 | 133 | 275 | 345 | 41,632 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 240 | 34.1% |
| `engineer` | 233 | 33.1% |
| `atomaton` | 162 | 23% |
| `architect` | 63 | 8.9% |
| `designer` | 6 | 0.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,546 | 260 | 121 | 4% |
| `read` | 2,972 | 92 | 5 | 3.1% |
| `grep` | 1,801 | 135 | 5 | 7.5% |
| `edit` | 1,003 | 22 | 1 | 2.2% |
| `check_merge_readiness` | 435 | 6 | 1 | 1.4% |
| `create_pr` | 417 | 129 | 3 | 30.9% |
| `commit_and_push` | 396 | 24 | 2 | 6.1% |
| `load_skill` | 250 | 3 | 2 | 1.2% |
| `request_close_issue` | 245 | 2 | 0 | 0.8% |
| `get_pr` | 216 | 6 | 2 | 2.8% |
| `get_issue` | 201 | 2 | 0 | 1% |
| `merge_pr` | 199 | 1 | 0 | 0.5% |
| `get_issue_comments` | 184 | 4 | 2 | 2.2% |
| `fetch` | 183 | 8 | 0 | 4.4% |
| `write` | 180 | 4 | 0 | 2.2% |
| `get_check_runs` | 173 | 6 | 0 | 3.5% |
| `create_sub_issue` | 159 | 7 | 2 | 4.4% |
| `search_code` | 146 | 0 | 0 | 0% |
| `get_pr_diff` | 142 | 0 | 0 | 0% |
| `get_branch` | 133 | 3 | 0 | 2.3% |
| `merge_base_into_branch` | 112 | 28 | 7 | 25% |
| `render` | 112 | 1 | 0 | 0.9% |
| `search_issues` | 109 | 1 | 0 | 0.9% |
| `glob` | 102 | 2 | 0 | 2% |
| `launch_sub_agent` | 102 | 8 | 1 | 7.8% |
| `get_job_log` | 88 | 6 | 1 | 6.8% |
| `update_pr` | 87 | 7 | 0 | 8% |
| `get_workflow_run` | 84 | 1 | 3 | 1.2% |
| `delegate` | 82 | 1 | 0 | 1.2% |
| `list_workflow_runs` | 82 | 0 | 0 | 0% |
| `list` | 59 | 0 | 0 | 0% |
| `delegate_readonly_large` | 57 | 0 | 0 | 0% |
| `delegate_readonly` | 45 | 0 | 0 | 0% |
| `delegate_large` | 37 | 1 | 0 | 2.7% |
| `get_pr_reviews` | 37 | 1 | 0 | 2.7% |
| `list_prs` | 24 | 0 | 0 | 0% |
| `sync_branch` | 22 | 10 | 0 | 45.5% |
| `reload_environment` | 15 | 0 | 0 | 0% |
| `publish_draft` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 5 | 0 | 41.7% |
| `list_pr_review_comments` | 10 | 0 | 0 | 0% |
| `list_issues` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `edit_sub_issue_body` | 4 | 0 | 1 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,633 | 70.8% |
| `edit` | 1,031 | 15.8% |
| `search` | 387 | 5.9% |
| `open` | 332 | 5.1% |
| `verify` | 163 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 129 | 51.6% |
| `japanese` | 99 | 39.6% |
| `invariant-shape` | 8 | 3.2% |
| `reference-repos` | 4 | 1.6% |
| `vector-design` | 3 | 1.2% |
| `web-search` | 3 | 1.2% |
| `environment` | 2 | 0.8% |
| `agent-prompt-surface` | 1 | 0.4% |
| `visual-design` | 1 | 0.4% |

## Last 30 days

1,687 sessions.

**Ran to an end without a report:** 452 of 1,647 sessions whose last run the core recorded as `completed` — 27.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,598,371,676 tokens** over 1,854 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 1,833 of 1,854 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 588,701 | 3,293,604 | 10,570,996 | 35,882,108 | 2,598,371,676 |
| messages per session | 79 | 226 | 343 | 598 | 173,345 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 605 | 35.9% |
| `engineer` | 565 | 33.5% |
| `atomaton` | 437 | 25.9% |
| `architect` | 72 | 4.3% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 32,304 | 804 | 492 | 2.5% |
| `read` | 19,484 | 219 | 19 | 1.1% |
| `grep` | 10,003 | 227 | 24 | 2.3% |
| `edit` | 5,724 | 140 | 1 | 2.4% |
| `load_skill` | 1,404 | 3 | 2 | 0.2% |
| `fetch` | 1,356 | 97 | 1 | 7.2% |
| `check_merge_readiness` | 1,189 | 16 | 1 | 1.3% |
| `get_pr` | 1,127 | 10 | 4 | 0.9% |
| `get_issue_comments` | 1,105 | 5 | 3 | 0.5% |
| `get_check_runs` | 1,100 | 40 | 0 | 3.6% |
| `commit_and_push` | 1,073 | 73 | 2 | 6.8% |
| `get_issue` | 953 | 3 | 2 | 0.3% |
| `create_pr` | 882 | 173 | 3 | 19.6% |
| `write` | 737 | 12 | 0 | 1.6% |
| `get_branch` | 647 | 7 | 0 | 1.1% |
| `list` | 605 | 4 | 0 | 0.7% |
| `get_pr_diff` | 597 | 1 | 0 | 0.2% |
| `glob` | 579 | 2 | 1 | 0.3% |
| `request_close_issue` | 569 | 6 | 0 | 1.1% |
| `merge_pr` | 505 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 463 | 1 | 0 | 0.2% |
| `search_code` | 392 | 0 | 2 | 0% |
| `search_issues` | 362 | 1 | 0 | 0.3% |
| `create_sub_issue` | 291 | 12 | 2 | 4.1% |
| `update_pr` | 269 | 21 | 0 | 7.8% |
| `list_pr_review_comments` | 250 | 0 | 0 | 0% |
| `merge_base_into_branch` | 184 | 32 | 7 | 17.4% |
| `launch_sub_agent` | 176 | 9 | 1 | 5.1% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate` | 132 | 3 | 0 | 2.3% |
| `list_prs` | 132 | 0 | 4 | 0% |
| `search_remote_code` | 116 | 33 | 0 | 28.4% |
| `delegate_readonly` | 96 | 0 | 0 | 0% |
| `get_job_log` | 88 | 6 | 1 | 6.8% |
| `get_workflow_run` | 84 | 1 | 3 | 1.2% |
| `list_workflow_runs` | 82 | 0 | 0 | 0% |
| `delegate_readonly_large` | 74 | 0 | 0 | 0% |
| `delegate_large` | 64 | 3 | 0 | 4.7% |
| `create_root_issue` | 55 | 1 | 0 | 1.8% |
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
| `other` | 23,493 | 72.7% |
| `edit` | 3,593 | 11.1% |
| `search` | 2,734 | 8.5% |
| `open` | 1,363 | 4.2% |
| `verify` | 1,121 | 3.5% |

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

1,992 sessions.

**Ran to an end without a report:** 507 of 1,939 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,725,705,870 tokens** over 2,250 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,227 of 2,250 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 682,198 | 3,798,693 | 12,578,255 | 73,718,100 | 3,725,705,870 |
| messages per session | 87 | 241 | 403 | 731 | 225,465 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 731 | 36.7% |
| `engineer` | 663 | 33.3% |
| `atomaton` | 517 | 26% |
| `architect` | 73 | 3.7% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,651 | 972 | 613 | 2.4% |
| `read` | 25,775 | 252 | 19 | 1% |
| `grep` | 14,859 | 339 | 44 | 2.3% |
| `edit` | 7,898 | 175 | 1 | 2.2% |
| `fetch` | 2,409 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,492 | 12 | 2 | 0.8% |
| `get_pr` | 1,479 | 19 | 4 | 1.3% |
| `get_issue_comments` | 1,462 | 5 | 13 | 0.3% |
| `get_check_runs` | 1,446 | 53 | 0 | 3.7% |
| `check_merge_readiness` | 1,399 | 16 | 1 | 1.1% |
| `get_issue` | 1,318 | 17 | 7 | 1.3% |
| `commit_and_push` | 1,270 | 83 | 2 | 6.5% |
| `create_pr` | 1,052 | 228 | 3 | 21.7% |
| `list` | 989 | 9 | 0 | 0.9% |
| `write` | 937 | 14 | 0 | 1.5% |
| `glob` | 902 | 3 | 2 | 0.3% |
| `get_branch` | 855 | 7 | 0 | 0.8% |
| `get_pr_diff` | 737 | 4 | 0 | 0.5% |
| `request_close_issue` | 672 | 7 | 0 | 1% |
| `merge_pr` | 570 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 546 | 1 | 0 | 0.2% |
| `search_issues` | 494 | 1 | 3 | 0.2% |
| `search_code` | 444 | 0 | 2 | 0% |
| `create_sub_issue` | 313 | 12 | 2 | 3.8% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 269 | 21 | 0 | 7.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `launch_sub_agent` | 202 | 11 | 1 | 5.4% |
| `list_prs` | 199 | 0 | 4 | 0% |
| `merge_base_into_branch` | 188 | 32 | 7 | 17% |
| `delegate` | 161 | 3 | 0 | 1.9% |
| `search_remote_code` | 161 | 49 | 0 | 30.4% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `create_root_issue` | 89 | 2 | 0 | 2.2% |
| `get_job_log` | 88 | 6 | 1 | 6.8% |
| `get_workflow_run` | 84 | 1 | 3 | 1.2% |
| `list_workflow_runs` | 82 | 0 | 0 | 0% |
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
| `other` | 30,154 | 74.2% |
| `edit` | 4,248 | 10.4% |
| `search` | 3,261 | 8% |
| `open` | 1,626 | 4% |
| `verify` | 1,362 | 3.4% |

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

2,111 sessions.

**Ran to an end without a report:** 507 of 1,939 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 119 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,725,705,870 tokens** over 2,250 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,227 of 2,250 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 682,198 | 3,798,693 | 12,578,255 | 73,718,100 | 3,725,705,870 |
| messages per session | 81 | 237 | 401 | 731 | 225,965 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 748 | 35.4% |
| `reviewer` | 740 | 35.1% |
| `atomaton` | 541 | 25.6% |
| `architect` | 73 | 3.5% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,651 | 972 | 613 | 2.4% |
| `read` | 25,775 | 252 | 19 | 1% |
| `grep` | 14,859 | 339 | 44 | 2.3% |
| `edit` | 7,898 | 175 | 1 | 2.2% |
| `fetch` | 2,409 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,492 | 12 | 2 | 0.8% |
| `get_pr` | 1,479 | 19 | 4 | 1.3% |
| `get_issue_comments` | 1,462 | 5 | 13 | 0.3% |
| `get_check_runs` | 1,446 | 53 | 0 | 3.7% |
| `check_merge_readiness` | 1,399 | 16 | 1 | 1.1% |
| `get_issue` | 1,318 | 17 | 7 | 1.3% |
| `commit_and_push` | 1,270 | 83 | 2 | 6.5% |
| `create_pr` | 1,052 | 228 | 3 | 21.7% |
| `list` | 989 | 9 | 0 | 0.9% |
| `write` | 937 | 14 | 0 | 1.5% |
| `glob` | 902 | 3 | 2 | 0.3% |
| `get_branch` | 855 | 7 | 0 | 0.8% |
| `get_pr_diff` | 737 | 4 | 0 | 0.5% |
| `request_close_issue` | 672 | 7 | 0 | 1% |
| `merge_pr` | 570 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 546 | 1 | 0 | 0.2% |
| `search_issues` | 494 | 1 | 3 | 0.2% |
| `search_code` | 444 | 0 | 2 | 0% |
| `create_sub_issue` | 313 | 12 | 2 | 3.8% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 269 | 21 | 0 | 7.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `launch_sub_agent` | 202 | 11 | 1 | 5.4% |
| `list_prs` | 199 | 0 | 4 | 0% |
| `merge_base_into_branch` | 188 | 32 | 7 | 17% |
| `delegate` | 161 | 3 | 0 | 1.9% |
| `search_remote_code` | 161 | 49 | 0 | 30.4% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `create_root_issue` | 89 | 2 | 0 | 2.2% |
| `get_job_log` | 88 | 6 | 1 | 6.8% |
| `get_workflow_run` | 84 | 1 | 3 | 1.2% |
| `list_workflow_runs` | 82 | 0 | 0 | 0% |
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
| `other` | 30,154 | 74.2% |
| `edit` | 4,248 | 10.4% |
| `search` | 3,261 | 8% |
| `open` | 1,626 | 4% |
| `verify` | 1,362 | 3.4% |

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
