# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-22.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,617 | 0.8% | 35 | 4,323 | 6 | 7.0 |
| Last 30 days | 4,053 | 3.3% | 90 | 5,108 | 9 | 10.0 |
| Last year | 4,858 | 4.1% | 118 | 10,246 | 10 | 11.1 |
| All time | 4,858 | 4.1% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,661 |
| `failed` | 146 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

703 sessions.

**Ran to an end without a report:** 159 of 700 sessions whose last run the core recorded as `completed` — 22.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**468,535,019 tokens** over 916 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.9% of that prompt was served from cache**, over the 895 of 916 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 272,284 | 1,133,537 | 3,600,761 | 9,592,390 | 468,535,019 |
| messages per session | 42 | 117 | 237 | 345 | 38,700 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 233 | 33.1% |
| `engineer` | 232 | 33% |
| `atomaton` | 175 | 24.9% |
| `architect` | 62 | 8.8% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,613 | 252 | 102 | 4.5% |
| `read` | 2,482 | 90 | 5 | 3.6% |
| `grep` | 1,684 | 158 | 6 | 9.4% |
| `edit` | 721 | 19 | 1 | 2.6% |
| `check_merge_readiness` | 448 | 10 | 1 | 2.2% |
| `create_pr` | 425 | 130 | 3 | 30.6% |
| `commit_and_push` | 405 | 28 | 2 | 6.9% |
| `load_skill` | 244 | 7 | 3 | 2.9% |
| `request_close_issue` | 229 | 2 | 0 | 0.9% |
| `get_issue` | 190 | 2 | 0 | 1.1% |
| `merge_pr` | 190 | 1 | 0 | 0.5% |
| `get_issue_comments` | 185 | 7 | 2 | 3.8% |
| `get_pr` | 184 | 7 | 2 | 3.8% |
| `write` | 158 | 3 | 0 | 1.9% |
| `create_sub_issue` | 156 | 7 | 2 | 4.5% |
| `merge_base_into_branch` | 153 | 43 | 9 | 28.1% |
| `search_code` | 142 | 0 | 0 | 0% |
| `fetch` | 131 | 4 | 0 | 3.1% |
| `get_pr_diff` | 131 | 1 | 0 | 0.8% |
| `delegate` | 130 | 1 | 0 | 0.8% |
| `get_job_log` | 128 | 7 | 1 | 5.5% |
| `search_issues` | 123 | 1 | 0 | 0.8% |
| `get_workflow_run` | 120 | 1 | 3 | 0.8% |
| `get_branch` | 118 | 3 | 0 | 2.5% |
| `list_workflow_runs` | 111 | 1 | 0 | 0.9% |
| `launch_sub_agent` | 104 | 13 | 1 | 12.5% |
| `get_check_runs` | 102 | 3 | 0 | 2.9% |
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
| `japanese` | 118 | 48.4% |
| `conventions` | 109 | 44.7% |
| `invariant-shape` | 9 | 3.7% |
| `reference-repos` | 3 | 1.2% |
| `web-search` | 2 | 0.8% |
| `agent-prompt-surface` | 1 | 0.4% |
| `environment` | 1 | 0.4% |
| `vector-design` | 1 | 0.4% |

## Last 30 days

1,783 sessions.

**Ran to an end without a report:** 481 of 1,741 sessions whose last run the core recorded as `completed` — 27.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,680,504,142 tokens** over 1,973 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 1,951 of 1,973 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,883 | 3,181,471 | 10,378,153 | 35,882,108 | 2,680,504,142 |
| messages per session | 77 | 223 | 342 | 598 | 181,059 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 630 | 35.3% |
| `engineer` | 599 | 33.6% |
| `atomaton` | 473 | 26.5% |
| `architect` | 73 | 4.1% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 33,652 | 860 | 511 | 2.6% |
| `read` | 20,000 | 227 | 19 | 1.1% |
| `grep` | 10,301 | 257 | 25 | 2.5% |
| `edit` | 5,796 | 141 | 1 | 2.4% |
| `load_skill` | 1,486 | 7 | 3 | 0.5% |
| `fetch` | 1,410 | 100 | 1 | 7.1% |
| `check_merge_readiness` | 1,268 | 20 | 1 | 1.6% |
| `get_issue_comments` | 1,177 | 8 | 3 | 0.7% |
| `get_pr` | 1,165 | 12 | 4 | 1% |
| `commit_and_push` | 1,147 | 81 | 2 | 7.1% |
| `get_check_runs` | 1,108 | 40 | 0 | 3.6% |
| `get_issue` | 1,021 | 3 | 2 | 0.3% |
| `create_pr` | 937 | 185 | 3 | 19.7% |
| `write` | 766 | 13 | 0 | 1.7% |
| `get_branch` | 664 | 7 | 0 | 1.1% |
| `get_pr_diff` | 629 | 2 | 0 | 0.3% |
| `list` | 613 | 6 | 0 | 1% |
| `request_close_issue` | 590 | 6 | 0 | 1% |
| `glob` | 589 | 2 | 1 | 0.3% |
| `merge_pr` | 515 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 466 | 1 | 0 | 0.2% |
| `search_code` | 398 | 0 | 2 | 0% |
| `search_issues` | 387 | 1 | 0 | 0.3% |
| `create_sub_issue` | 306 | 12 | 2 | 3.9% |
| `update_pr` | 285 | 22 | 0 | 7.7% |
| `list_pr_review_comments` | 249 | 0 | 0 | 0% |
| `merge_base_into_branch` | 235 | 48 | 9 | 20.4% |
| `launch_sub_agent` | 190 | 15 | 1 | 7.9% |
| `delegate` | 185 | 3 | 0 | 1.6% |
| `list_prs` | 141 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `get_job_log` | 128 | 7 | 1 | 5.5% |
| `get_workflow_run` | 120 | 1 | 3 | 0.8% |
| `search_remote_code` | 117 | 34 | 0 | 29.1% |
| `list_workflow_runs` | 111 | 1 | 0 | 0.9% |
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
| `conventions` | 775 | 52.2% |
| `japanese` | 640 | 43.1% |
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

2,094 sessions.

**Ran to an end without a report:** 537 of 2,039 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,809,347,019 tokens** over 2,372 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,348 of 2,372 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 662,110 | 3,663,305 | 12,553,063 | 73,718,100 | 3,809,347,019 |
| messages per session | 85 | 239 | 402 | 731 | 233,628 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 759 | 36.2% |
| `engineer` | 700 | 33.4% |
| `atomaton` | 553 | 26.4% |
| `architect` | 74 | 3.5% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,062 | 1,031 | 633 | 2.5% |
| `read` | 26,360 | 261 | 19 | 1% |
| `grep` | 15,210 | 369 | 45 | 2.4% |
| `edit` | 7,991 | 176 | 1 | 2.2% |
| `fetch` | 2,464 | 198 | 1 | 8% |
| `load_skill` | 1,577 | 16 | 3 | 1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,535 | 8 | 13 | 0.5% |
| `get_pr` | 1,521 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,481 | 20 | 1 | 1.4% |
| `get_check_runs` | 1,456 | 53 | 0 | 3.6% |
| `get_issue` | 1,386 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,347 | 91 | 2 | 6.8% |
| `create_pr` | 1,111 | 241 | 3 | 21.7% |
| `list` | 1,000 | 11 | 0 | 1.1% |
| `write` | 966 | 15 | 0 | 1.6% |
| `glob` | 913 | 3 | 2 | 0.3% |
| `get_branch` | 874 | 7 | 0 | 0.8% |
| `get_pr_diff` | 769 | 5 | 0 | 0.7% |
| `request_close_issue` | 696 | 7 | 0 | 1% |
| `merge_pr` | 583 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 551 | 1 | 0 | 0.2% |
| `search_issues` | 519 | 1 | 3 | 0.2% |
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
| `get_job_log` | 128 | 7 | 1 | 5.5% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_workflow_run` | 120 | 1 | 3 | 0.8% |
| `list_workflow_runs` | 111 | 1 | 0 | 0.9% |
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
| `japanese` | 640 | 35.8% |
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

2,216 sessions.

**Ran to an end without a report:** 537 of 2,039 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 122 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,809,347,019 tokens** over 2,372 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,348 of 2,372 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 662,110 | 3,663,305 | 12,553,063 | 73,718,100 | 3,809,347,019 |
| messages per session | 79 | 234 | 400 | 731 | 234,137 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 788 | 35.6% |
| `reviewer` | 768 | 34.7% |
| `atomaton` | 577 | 26% |
| `architect` | 74 | 3.3% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,062 | 1,031 | 633 | 2.5% |
| `read` | 26,360 | 261 | 19 | 1% |
| `grep` | 15,210 | 369 | 45 | 2.4% |
| `edit` | 7,991 | 176 | 1 | 2.2% |
| `fetch` | 2,464 | 198 | 1 | 8% |
| `load_skill` | 1,577 | 16 | 3 | 1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,535 | 8 | 13 | 0.5% |
| `get_pr` | 1,521 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,481 | 20 | 1 | 1.4% |
| `get_check_runs` | 1,456 | 53 | 0 | 3.6% |
| `get_issue` | 1,386 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,347 | 91 | 2 | 6.8% |
| `create_pr` | 1,111 | 241 | 3 | 21.7% |
| `list` | 1,000 | 11 | 0 | 1.1% |
| `write` | 966 | 15 | 0 | 1.6% |
| `glob` | 913 | 3 | 2 | 0.3% |
| `get_branch` | 874 | 7 | 0 | 0.8% |
| `get_pr_diff` | 769 | 5 | 0 | 0.7% |
| `request_close_issue` | 696 | 7 | 0 | 1% |
| `merge_pr` | 583 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 551 | 1 | 0 | 0.2% |
| `search_issues` | 519 | 1 | 3 | 0.2% |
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
| `get_job_log` | 128 | 7 | 1 | 5.5% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_workflow_run` | 120 | 1 | 3 | 0.8% |
| `list_workflow_runs` | 111 | 1 | 0 | 0.9% |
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
| `japanese` | 640 | 35.8% |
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
| 2026-12-22 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-22 | `github` | 3 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-22 | `github` | 3 | 2 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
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

No `gh` call records yet; jobs write them from the release that added `GhCallRecord`.
