# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-22.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,613 | 0.8% | 35 | 4,323 | 6 | 7.0 |
| Last 30 days | 4,049 | 3.3% | 90 | 5,108 | 9 | 10.0 |
| Last year | 4,854 | 4.1% | 119 | 10,246 | 10 | 11.1 |
| All time | 4,854 | 4.1% | 119 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,657 |
| `failed` | 146 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

700 sessions.

**Ran to an end without a report:** 159 of 697 sessions whose last run the core recorded as `completed` — 22.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**467,899,773 tokens** over 915 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.9% of that prompt was served from cache**, over the 894 of 915 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 271,843 | 1,133,537 | 3,600,761 | 9,592,390 | 467,899,773 |
| messages per session | 42 | 117 | 242 | 345 | 38,571 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 232 | 33.1% |
| `reviewer` | 231 | 33% |
| `atomaton` | 174 | 24.9% |
| `architect` | 62 | 8.9% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,613 | 252 | 102 | 4.5% |
| `read` | 2,459 | 90 | 5 | 3.7% |
| `grep` | 1,671 | 158 | 6 | 9.5% |
| `edit` | 721 | 19 | 1 | 2.6% |
| `check_merge_readiness` | 447 | 10 | 1 | 2.2% |
| `create_pr` | 425 | 130 | 3 | 30.6% |
| `commit_and_push` | 405 | 28 | 2 | 6.9% |
| `load_skill` | 241 | 7 | 3 | 2.9% |
| `request_close_issue` | 229 | 2 | 0 | 0.9% |
| `get_issue` | 190 | 2 | 0 | 1.1% |
| `merge_pr` | 189 | 1 | 0 | 0.5% |
| `get_issue_comments` | 184 | 7 | 2 | 3.8% |
| `get_pr` | 184 | 7 | 2 | 3.8% |
| `write` | 158 | 3 | 0 | 1.9% |
| `create_sub_issue` | 156 | 7 | 2 | 4.5% |
| `merge_base_into_branch` | 153 | 43 | 9 | 28.1% |
| `search_code` | 142 | 0 | 0 | 0% |
| `fetch` | 131 | 4 | 0 | 3.1% |
| `delegate` | 130 | 1 | 0 | 0.8% |
| `get_pr_diff` | 129 | 1 | 0 | 0.8% |
| `get_job_log` | 126 | 7 | 1 | 5.6% |
| `search_issues` | 122 | 1 | 0 | 0.8% |
| `get_branch` | 118 | 3 | 0 | 2.5% |
| `get_workflow_run` | 118 | 1 | 3 | 0.8% |
| `list_workflow_runs` | 109 | 1 | 0 | 0.9% |
| `launch_sub_agent` | 104 | 13 | 1 | 12.5% |
| `get_check_runs` | 101 | 3 | 0 | 3% |
| `glob` | 81 | 2 | 0 | 2.5% |
| `update_pr` | 70 | 3 | 0 | 4.3% |
| `delegate_large` | 59 | 0 | 0 | 0% |
| `delegate_readonly_large` | 58 | 0 | 0 | 0% |
| `list` | 52 | 2 | 0 | 3.8% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `create_root_issue` | 28 | 0 | 0 | 0% |
| `list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 21 | 7 | 0 | 33.3% |
| `reload_environment` | 20 | 1 | 0 | 5% |
| `search_remote_code` | 13 | 6 | 0 | 46.2% |
| `get_pr_reviews` | 11 | 1 | 0 | 9.1% |
| `render` | 9 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `list_issues` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 1 | 0 | 0 | 0% |
| `publish_draft` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,898 | 69.4% |
| `edit` | 884 | 15.7% |
| `open` | 374 | 6.7% |
| `search` | 319 | 5.7% |
| `verify` | 138 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 115 | 47.7% |
| `conventions` | 109 | 45.2% |
| `invariant-shape` | 9 | 3.7% |
| `reference-repos` | 3 | 1.2% |
| `web-search` | 2 | 0.8% |
| `agent-prompt-surface` | 1 | 0.4% |
| `environment` | 1 | 0.4% |
| `vector-design` | 1 | 0.4% |

## Last 30 days

1,780 sessions.

**Ran to an end without a report:** 481 of 1,738 sessions whose last run the core recorded as `completed` — 27.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,679,868,896 tokens** over 1,972 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 1,950 of 1,972 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,883 | 3,181,471 | 10,378,153 | 35,882,108 | 2,679,868,896 |
| messages per session | 78 | 224 | 342 | 598 | 180,930 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 628 | 35.3% |
| `engineer` | 599 | 33.7% |
| `atomaton` | 472 | 26.5% |
| `architect` | 73 | 4.1% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 33,652 | 860 | 511 | 2.6% |
| `read` | 19,977 | 227 | 19 | 1.1% |
| `grep` | 10,288 | 257 | 25 | 2.5% |
| `edit` | 5,796 | 141 | 1 | 2.4% |
| `load_skill` | 1,483 | 7 | 3 | 0.5% |
| `fetch` | 1,410 | 100 | 1 | 7.1% |
| `check_merge_readiness` | 1,267 | 20 | 1 | 1.6% |
| `get_issue_comments` | 1,176 | 8 | 3 | 0.7% |
| `get_pr` | 1,165 | 12 | 4 | 1% |
| `commit_and_push` | 1,147 | 81 | 2 | 7.1% |
| `get_check_runs` | 1,107 | 40 | 0 | 3.6% |
| `get_issue` | 1,021 | 3 | 2 | 0.3% |
| `create_pr` | 937 | 185 | 3 | 19.7% |
| `write` | 766 | 13 | 0 | 1.7% |
| `get_branch` | 664 | 7 | 0 | 1.1% |
| `get_pr_diff` | 627 | 2 | 0 | 0.3% |
| `list` | 613 | 6 | 0 | 1% |
| `request_close_issue` | 590 | 6 | 0 | 1% |
| `glob` | 589 | 2 | 1 | 0.3% |
| `merge_pr` | 514 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 466 | 1 | 0 | 0.2% |
| `search_code` | 398 | 0 | 2 | 0% |
| `search_issues` | 386 | 1 | 0 | 0.3% |
| `create_sub_issue` | 306 | 12 | 2 | 3.9% |
| `update_pr` | 285 | 22 | 0 | 7.7% |
| `list_pr_review_comments` | 249 | 0 | 0 | 0% |
| `merge_base_into_branch` | 235 | 48 | 9 | 20.4% |
| `launch_sub_agent` | 190 | 15 | 1 | 7.9% |
| `delegate` | 185 | 3 | 0 | 1.6% |
| `list_prs` | 141 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `get_job_log` | 126 | 7 | 1 | 5.6% |
| `get_workflow_run` | 118 | 1 | 3 | 0.8% |
| `search_remote_code` | 117 | 34 | 0 | 29.1% |
| `list_workflow_runs` | 109 | 1 | 0 | 0.9% |
| `delegate_readonly` | 96 | 0 | 0 | 0% |
| `delegate_large` | 88 | 3 | 0 | 3.4% |
| `delegate_readonly_large` | 75 | 0 | 0 | 0% |
| `create_root_issue` | 74 | 1 | 0 | 1.4% |
| `sync_branch` | 56 | 21 | 0 | 37.5% |
| `list_issues` | 36 | 2 | 0 | 5.6% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `reload_environment` | 22 | 1 | 0 | 4.5% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 24,468 | 72.7% |
| `edit` | 3,788 | 11.3% |
| `search` | 2,784 | 8.3% |
| `open` | 1,475 | 4.4% |
| `verify` | 1,137 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 775 | 52.3% |
| `japanese` | 637 | 43% |
| `invariant-shape` | 24 | 1.6% |
| `web-search` | 16 | 1.1% |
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

2,091 sessions.

**Ran to an end without a report:** 537 of 2,036 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,808,711,773 tokens** over 2,371 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,347 of 2,371 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 662,110 | 3,663,305 | 12,553,063 | 73,718,100 | 3,808,711,773 |
| messages per session | 85 | 239 | 402 | 731 | 233,499 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 757 | 36.2% |
| `engineer` | 700 | 33.5% |
| `atomaton` | 552 | 26.4% |
| `architect` | 74 | 3.5% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,062 | 1,031 | 633 | 2.5% |
| `read` | 26,337 | 261 | 19 | 1% |
| `grep` | 15,197 | 369 | 45 | 2.4% |
| `edit` | 7,991 | 176 | 1 | 2.2% |
| `fetch` | 2,464 | 198 | 1 | 8% |
| `load_skill` | 1,574 | 16 | 3 | 1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,534 | 8 | 13 | 0.5% |
| `get_pr` | 1,521 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,480 | 20 | 1 | 1.4% |
| `get_check_runs` | 1,455 | 53 | 0 | 3.6% |
| `get_issue` | 1,386 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,347 | 91 | 2 | 6.8% |
| `create_pr` | 1,111 | 241 | 3 | 21.7% |
| `list` | 1,000 | 11 | 0 | 1.1% |
| `write` | 966 | 15 | 0 | 1.6% |
| `glob` | 913 | 3 | 2 | 0.3% |
| `get_branch` | 874 | 7 | 0 | 0.8% |
| `get_pr_diff` | 767 | 5 | 0 | 0.7% |
| `request_close_issue` | 696 | 7 | 0 | 1% |
| `merge_pr` | 582 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 551 | 1 | 0 | 0.2% |
| `search_issues` | 518 | 1 | 3 | 0.2% |
| `search_code` | 450 | 0 | 2 | 0% |
| `create_sub_issue` | 328 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 314 | 0 | 0 | 0% |
| `update_pr` | 285 | 22 | 0 | 7.7% |
| `merge_base_into_branch` | 239 | 48 | 9 | 20.1% |
| `launch_sub_agent` | 216 | 17 | 1 | 7.9% |
| `delegate` | 214 | 3 | 0 | 1.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 208 | 0 | 4 | 0% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `get_job_log` | 126 | 7 | 1 | 5.6% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_workflow_run` | 118 | 1 | 3 | 0.8% |
| `list_workflow_runs` | 109 | 1 | 0 | 0.9% |
| `create_root_issue` | 108 | 2 | 0 | 1.9% |
| `delegate_large` | 96 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 82 | 0 | 3 | 0% |
| `sync_branch` | 72 | 28 | 0 | 38.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 53 | 2 | 0 | 3.8% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 23 | 1 | 0 | 4.3% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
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
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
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
| `other` | 31,176 | 74.1% |
| `edit` | 4,444 | 10.6% |
| `search` | 3,317 | 7.9% |
| `open` | 1,743 | 4.1% |
| `verify` | 1,382 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 775 | 43.4% |
| `japanese` | 637 | 35.7% |
| `project/conventions` | 241 | 13.5% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 24 | 1.3% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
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

2,213 sessions.

**Ran to an end without a report:** 537 of 2,036 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 122 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,808,711,773 tokens** over 2,371 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,347 of 2,371 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 662,110 | 3,663,305 | 12,553,063 | 73,718,100 | 3,808,711,773 |
| messages per session | 79 | 234 | 400 | 731 | 234,008 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 788 | 35.6% |
| `reviewer` | 766 | 34.6% |
| `atomaton` | 576 | 26% |
| `architect` | 74 | 3.3% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,062 | 1,031 | 633 | 2.5% |
| `read` | 26,337 | 261 | 19 | 1% |
| `grep` | 15,197 | 369 | 45 | 2.4% |
| `edit` | 7,991 | 176 | 1 | 2.2% |
| `fetch` | 2,464 | 198 | 1 | 8% |
| `load_skill` | 1,574 | 16 | 3 | 1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,534 | 8 | 13 | 0.5% |
| `get_pr` | 1,521 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,480 | 20 | 1 | 1.4% |
| `get_check_runs` | 1,455 | 53 | 0 | 3.6% |
| `get_issue` | 1,386 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,347 | 91 | 2 | 6.8% |
| `create_pr` | 1,111 | 241 | 3 | 21.7% |
| `list` | 1,000 | 11 | 0 | 1.1% |
| `write` | 966 | 15 | 0 | 1.6% |
| `glob` | 913 | 3 | 2 | 0.3% |
| `get_branch` | 874 | 7 | 0 | 0.8% |
| `get_pr_diff` | 767 | 5 | 0 | 0.7% |
| `request_close_issue` | 696 | 7 | 0 | 1% |
| `merge_pr` | 582 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 551 | 1 | 0 | 0.2% |
| `search_issues` | 518 | 1 | 3 | 0.2% |
| `search_code` | 450 | 0 | 2 | 0% |
| `create_sub_issue` | 328 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 314 | 0 | 0 | 0% |
| `update_pr` | 285 | 22 | 0 | 7.7% |
| `merge_base_into_branch` | 239 | 48 | 9 | 20.1% |
| `launch_sub_agent` | 216 | 17 | 1 | 7.9% |
| `delegate` | 214 | 3 | 0 | 1.4% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 208 | 0 | 4 | 0% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `get_job_log` | 126 | 7 | 1 | 5.6% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_workflow_run` | 118 | 1 | 3 | 0.8% |
| `list_workflow_runs` | 109 | 1 | 0 | 0.9% |
| `create_root_issue` | 108 | 2 | 0 | 1.9% |
| `delegate_large` | 96 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 82 | 0 | 3 | 0% |
| `sync_branch` | 72 | 28 | 0 | 38.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 53 | 2 | 0 | 3.8% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 23 | 1 | 0 | 4.3% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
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
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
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
| `other` | 31,176 | 74.1% |
| `edit` | 4,444 | 10.6% |
| `search` | 3,317 | 7.9% |
| `open` | 1,743 | 4.1% |
| `verify` | 1,382 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 775 | 43.4% |
| `japanese` | 637 | 35.7% |
| `project/conventions` | 241 | 13.5% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 24 | 1.3% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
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
| 2026-12-22 | `github` | 3 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-22 | `github` | 3 | 2 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-22 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-22 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-22 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-22 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push d2ff9a3f12a9 to refs/heads/atomaton- |
| 2026-12-22 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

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
| **Atomaton Runner** | (all) | 8047 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 5637 |
| Atomaton Runner | `api graphql` | 1315 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 202 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 200 |
| Atomaton Runner | `run list` | 175 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 72 |
| Atomaton Runner | `pr view` | 70 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 38 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 29 |
| Atomaton Runner | `api rate_limit` | 28 |
| Atomaton Runner | `label create` | 27 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 23 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 20 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 18 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 14 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 13 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 13 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 13 |
| Atomaton Runner | `api repos/:repo/collaborators` | 12 |
| Atomaton Runner | `pr list` | 12 |
| Atomaton Runner | `workflow run` | 11 |
| Atomaton Runner | `api repos/:repo/pulls` | 8 |
| Atomaton Runner | `api repos/:repo/commits/569e5a1c6f2a6e11ed96a0383a44418b28c58ea1/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/6de34de01179a0e22c1e861440712eee85971999/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 6 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2076` | 6 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 5 |
| Atomaton Runner | `api repos/:repo/commits/3191b49e6616b579407f9a427840dac9d8d9f5d1/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/ebebb66fa90d50217804b61b1d4fa7559eb57b95/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 4 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-1991` | 4 |
| Atomaton Runner | `issue comment` | 4 |
| Atomaton Runner | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/7cb400f430b7f9d0d375807b7e008a1143b2db9f/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...569e5a1c6f2a6e11ed96a0383a44418b28c58ea1` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Runner | `api repos/:repo/merges` | 3 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1991...7cb400f430b7f9d0d375807b7e008a1143b2db9f` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2076...6de34de01179a0e22c1e861440712eee85971999` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...3191b49e6616b579407f9a427840dac9d8d9f5d1` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...7aa093603daea54004382dcb017376a434b2d0b7` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ebebb66fa90d50217804b61b1d4fa7559eb57b95` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2071` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2085` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2093` | 2 |
| Atomaton Runner | `api repos/:repo/commits/6fad205d11aa0f865101ffd66c06bd13a996c45a/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/83d2d861ebcc89bc1ba977a1d864a9b045edeb6b/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/86de8e883de478a8c3dbe034f11786da4d14789f/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/8b97217210e2c50f6fd6ca356a4e04a4444a92d2/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2072` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2082` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2087` | 1 |
| **Atomaton Check** | (all) | 2033 |
| Atomaton Check | `run list` | 732 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 531 |
| Atomaton Check | `api graphql` | 162 |
| Atomaton Check | `issue list` | 126 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 108 |
| Atomaton Check | `api repos/:repo/issues/:n` | 108 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 48 |
| Atomaton Check | `pr list` | 48 |
| Atomaton Check | `api repos/:repo/collaborators` | 42 |
| Atomaton Check | `issue create` | 42 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 12 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 12 |
| Atomaton Check | `workflow run` | 12 |
| Atomaton Check | `api repos/:repo/releases/latest` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 6 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 6 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 6 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 6 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Check | `issue close` | 6 |
| Atomaton Check | `issue comment` | 6 |
| **Atomaton Validate PR** | (all) | 786 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 614 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 35 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 24 |
| Atomaton Validate PR | `pr view` | 19 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 15 |
| Atomaton Validate PR | `workflow run` | 15 |
| Atomaton Validate PR | `api graphql` | 14 |
| Atomaton Validate PR | `run list` | 12 |
| Atomaton Validate PR | `workflow view` | 11 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 9 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/3191b49e6616b579407f9a427840dac9d8d9f5d1/check-runs` | 2 |
| Atomaton Validate PR | `issue comment` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/6de34de01179a0e22c1e861440712eee85971999/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/7cb400f430b7f9d0d375807b7e008a1143b2db9f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/c565157536ec2030f34175f63ccb425a8c5274cf/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2071` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2076` | 1 |
| **Atomaton Manual Comment** | (all) | 663 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts/:n/zip` | 494 |
| Atomaton Manual Comment | `api graphql` | 97 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 14 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 14 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 13 |
| Atomaton Manual Comment | `run list` | 12 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2054` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| **Atomaton Entry** | (all) | 657 |
| Atomaton Entry | `api repos/:repo/actions/artifacts/:n/zip` | 499 |
| Atomaton Entry | `api graphql` | 97 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 16 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 13 |
| Atomaton Entry | `run list` | 8 |
| Atomaton Entry | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 4 |
| Atomaton Entry | `api rate_limit` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Entry | `label create` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2095` | 1 |
| Atomaton Entry | `api repos/:repo/issues/comments` | 1 |
| Atomaton Entry | `pr list` | 1 |
| **Atomaton Run Watch** | (all) | 214 |
| Atomaton Run Watch | `run list` | 64 |
| Atomaton Run Watch | `api graphql` | 43 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 39 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 28 |
| Atomaton Run Watch | `api rate_limit` | 24 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Run Watch | `label create` | 4 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Run Watch | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 195 |
| Atomaton Sub-Issue Closed | `api graphql` | 143 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 21 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 16 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 6 |
| Atomaton Sub-Issue Closed | `pr list` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2046` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2089` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2099` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2100` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Patrol** | (all) | 11 |
| Atomaton Patrol | `api rate_limit` | 5 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 1 |
| **Atomaton PR Closed** | (all) | 5 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 2 |
| Atomaton PR Closed | `api graphql` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 12613 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 14:00 | 63 | 10362 | Atomaton Runner: 5178, Atomaton Validate PR: 830, Atomaton Check: 2375, Atomaton Run Watch: 141, Atomaton Manual Comment: 691, Atomaton Patrol: 6, Atomaton Entry: 1139, Atomaton New Release: 2 |
| 2026-12-22 15:00 | 65 | 11198 | Atomaton Check: 1014, Atomaton Run Watch: 448, Atomaton Entry: 441, Atomaton Manual Comment: 3113, Atomaton Runner: 4915, Atomaton Validate PR: 453, Atomaton Sub-Issue Closed: 146, Atomaton Patrol: 663, Atomaton Deploy: 3, Atomaton New Release: 2 |
| 2026-12-22 16:00 | 41 | 5076 | Atomaton Run Watch: 117, Atomaton Manual Comment: 75, Atomaton Entry: 1663, Atomaton Check: 1691, Atomaton Runner: 1370, Atomaton Validate PR: 142, Atomaton Patrol: 11, Atomaton Deploy Entry: 0, Atomaton PR Entry: 5, Atomaton New Release: 2 |
| 2026-12-22 17:00 | 88 | 11736 | Atomaton Runner: 6732, Atomaton Run Watch: 222, Atomaton Entry: 1258, Atomaton Validate PR: 1140, Atomaton Manual Comment: 1921, Atomaton Patrol: 6, Atomaton Check: 343, Atomaton Sub-Issue Closed: 112, Atomaton New Release: 2 |
| 2026-12-22 18:00 | 70 | 10996 | Atomaton Check: 1693, Atomaton Sub-Issue Closed: 195, Atomaton Manual Comment: 699, Atomaton Run Watch: 264, Atomaton PR Closed: 5, Atomaton Runner: 6963, Atomaton Validate PR: 507, Atomaton Entry: 657, Atomaton Patrol: 11, Atomaton New Release: 2 |
| 2026-12-22 19:00 | 29 | 3622 | Atomaton Check: 679, Atomaton Runner: 2442, Atomaton Validate PR: 458, Atomaton Manual Comment: 11, Atomaton Patrol: 11, Atomaton Entry: 3, Atomaton New Release: 2, Atomaton Run Watch: 16 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51076803841#1** |  |  | 0 |  |
| **51079839722#1** |  |  | 45 |  |
| 51079839722 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 13 |  |
| 51079839722 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |
| 51079839722 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51079839722 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51079839722 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51079839722 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51079839722 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51079839722 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51079839722 | Atomaton Validate PR / validate | `api repos/:repo/commits/b61229151e585e6a5db96c91602bb011ed24f0d5/check-runs` | 1 |  |
| 51079839722 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51079839722 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51079839722 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51082592780#1** |  |  | 8 | 9 |
| 51082592780 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51082592780 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51082592780 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 2 |  |
| 51082592780 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| **51077976192#1** |  |  | 399 | 1010 |
| 51077976192 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 182 |  |
| 51077976192 | Atomaton Runner / run | `api graphql` | 108 |  |
| 51077976192 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |
| 51077976192 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |
| 51077976192 | Atomaton Runner / run | `run list` | 12 |  |
| 51077976192 | Atomaton Runner / run | `pr view` | 11 |  |
| 51077976192 | Atomaton Runner / run | `api repos/:repo/commits/7c01b1e00c423953345badd065a75287421449d7/check-runs` | 5 |  |
| 51077976192 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51077976192 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 3 |  |
| 51077976192 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51077976192 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51077976192 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51077976192 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51077976192 | Atomaton Runner / run | `api repos/:repo/compare/main...7c01b1e00c423953345badd065a75287421449d7` | 2 |  |
| 51077976192 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51077976192 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51077976192 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51077976192 | Atomaton Runner / run | `label create` | 2 |  |
| 51077976192 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51077976192 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51077976192 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |  |
| 51077976192 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51077976192 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51077976192 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51077976192 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51077976192 | Atomaton Runner / run | `pr list` | 1 |  |
| 51077976192 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51077028860#1** |  |  | 32 |  |
| 51077028860 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 12 |  |
| 51077028860 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51077028860 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51077028860 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51077028860 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51077028860 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51077028860 | Atomaton Validate PR / validate | `api repos/:repo/commits/7c01b1e00c423953345badd065a75287421449d7/check-runs` | 1 |  |
| 51077028860 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51077028860 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51078111884#1** |  |  | 48 |  |
| 51078111884 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 17 |  |
| 51078111884 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |
| 51078111884 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51078111884 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51078111884 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51078111884 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51078111884 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51078111884 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51078111884 | Atomaton Validate PR / validate | `api repos/:repo/commits/b61229151e585e6a5db96c91602bb011ed24f0d5/check-runs` | 1 |  |
| 51078111884 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51078111884 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51078111884 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51075941266#1** |  |  | 365 | -2107 |
| 51075941266 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 156 |  |
| 51075941266 | Atomaton Runner / run | `api graphql` | 105 |  |
| 51075941266 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51075941266 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51075941266 | Atomaton Runner / run | `run list` | 15 |  |
| 51075941266 | Atomaton Runner / run | `pr view` | 11 |  |
| 51075941266 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51075941266 | Atomaton Runner / run | `api repos/:repo/commits/e4f2d97420dedc85e02f858a93ccc1ea0ad1d30f/check-runs` | 4 |  |
| 51075941266 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |
| 51075941266 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51075941266 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51075941266 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51075941266 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51075941266 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51075941266 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51075941266 | Atomaton Runner / run | `api repos/:repo/compare/main...e4f2d97420dedc85e02f858a93ccc1ea0ad1d30f` | 2 |  |
| 51075941266 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51075941266 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51075941266 | Atomaton Runner / run | `label create` | 2 |  |
| 51075941266 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51075941266 | Atomaton Runner / run | `api repos/:repo/commits/8b2b7c439eb82ac2468540924612b64bbd3277fc/check-runs` | 1 |  |
| 51075941266 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |  |
| 51075941266 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51075941266 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51075941266 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51075941266 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51075941266 | Atomaton Runner / run | `pr list` | 1 |  |
| 51075941266 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51082671171#1** |  |  | 4 | 5 |
| 51082671171 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51082671171 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51082671171 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51075490735#1** |  |  | 358 | -2026 |
| 51075490735 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 146 |  |
| 51075490735 | Atomaton Runner / run | `api graphql` | 105 |  |
| 51075490735 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |
| 51075490735 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51075490735 | Atomaton Runner / run | `run list` | 15 |  |
| 51075490735 | Atomaton Runner / run | `pr view` | 11 |  |
| 51075490735 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51075490735 | Atomaton Runner / run | `api repos/:repo/commits/b61229151e585e6a5db96c91602bb011ed24f0d5/check-runs` | 4 |  |
| 51075490735 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51075490735 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |
| 51075490735 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51075490735 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51075490735 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51075490735 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51075490735 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51075490735 | Atomaton Runner / run | `api repos/:repo/compare/main...b61229151e585e6a5db96c91602bb011ed24f0d5` | 2 |  |
| 51075490735 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51075490735 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51075490735 | Atomaton Runner / run | `label create` | 2 |  |
| 51075490735 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51075490735 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51075490735 | Atomaton Runner / run | `api repos/:repo/commits/cb95d442d6ea5828af4cb8181ad421147a72bb0a/check-runs` | 1 |  |
| 51075490735 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |  |
| 51075490735 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51075490735 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51075490735 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51075490735 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51075490735 | Atomaton Runner / run | `pr list` | 1 |  |
| 51075490735 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51071238652#1** |  |  | 303 | 1316 |
| 51071238652 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 137 |  |
| 51071238652 | Atomaton Runner / run | `api graphql` | 109 |  |
| 51071238652 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51071238652 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 12 |  |
| 51071238652 | Atomaton Runner / run | `run list` | 8 |  |
| 51071238652 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51071238652 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51071238652 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51071238652 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51071238652 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 2 |  |
| 51071238652 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51071238652 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51071238652 | Atomaton Runner / run | `label create` | 2 |  |
| 51071238652 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51071238652 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2047` | 1 |  |
| 51071238652 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51071238652 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51071238652 | Atomaton Runner / run | `pr list` | 1 |  |
| **51076913718#1** |  |  | 100 |  |
| 51076913718 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 82 |  |
| 51076913718 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51076913718 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51076913718 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51076913718 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51076913718 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51076913718 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51076913718 | Atomaton Validate PR / validate | `api repos/:repo/commits/981711e07f4ed1f9cfe5874f9c6fcfc679a7abf2/check-runs` | 1 |  |
| 51076913718 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51076913718 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51077415765#1** |  |  | 0 |  |
| **51075879111#1** |  |  | 337 |  |
| 51075879111 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 51075879111 | Atomaton Check / checks-w1 | `issue list` | 20 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51075879111 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51075879111 | Atomaton Check / checks-w1 | `issue create` | 6 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51075879111 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51075879111 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51075879111 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51075879111 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| 51075879111 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51076921301#1** |  |  | 46 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 9 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 7 |  |
| 51076921301 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51076921301 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51076921301 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/commits/b61229151e585e6a5db96c91602bb011ed24f0d5/check-runs` | 1 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51076921301 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| **51073026232#1** |  |  | 291 | -1568 |
| 51073026232 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 144 |  |
| 51073026232 | Atomaton Runner / run | `api graphql` | 97 |  |
| 51073026232 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |
| 51073026232 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 11 |  |
| 51073026232 | Atomaton Runner / run | `run list` | 8 |  |
| 51073026232 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51073026232 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51073026232 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51073026232 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51073026232 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51073026232 | Atomaton Runner / run | `label create` | 2 |  |
| 51073026232 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51073026232 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2046` | 1 |  |
| 51073026232 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51073026232 | Atomaton Runner / run | `pr list` | 1 |  |
| **51074484749#1** |  |  | 103 |  |
| 51074484749 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 79 |  |
| 51074484749 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51074484749 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51074484749 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51074484749 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51074484749 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51074484749 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51074484749 | Atomaton Validate PR / validate | `api repos/:repo/commits/8e5e42faf590a8b872777e17cb02f39fcf081416/check-runs` | 1 |  |
| 51074484749 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |  |
| 51074484749 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51074484749 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51070374374#1** |  |  | 336 |  |
| 51070374374 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 51070374374 | Atomaton Check / checks-w1 | `issue list` | 20 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51070374374 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51070374374 | Atomaton Check / checks-w1 | `issue create` | 6 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51070374374 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51070374374 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51070374374 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51070374374 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| **51070432062#1** |  |  | 95 |  |
| 51070432062 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 75 |  |
| 51070432062 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51070432062 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51070432062 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51070432062 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51070432062 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51070432062 | Atomaton Validate PR / validate | `api repos/:repo/commits/8b2b7c439eb82ac2468540924612b64bbd3277fc/check-runs` | 1 |  |
| 51070432062 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51070432062 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51078256596#1** |  |  | 2 |  |
| 51078256596 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51078256596 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51076866846#1** |  |  | 2 | -2342 |
| 51076866846 | Atomaton Patrol / patrol | `api rate_limit` | 2 |  |
