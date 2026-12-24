# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,657 | 4% | 59 | 4,724 | 7 | 8.7 |
| Last 30 days | 5,340 | 4.1% | 96 | 5,108 | 9 | 10.1 |
| Last year | 6,174 | 4.7% | 115 | 10,246 | 9 | 11.1 |
| All time | 6,174 | 4.7% | 115 | 10,246 | 9 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,884 |
| `failed` | 185 |
| `context_limit` | 64 |
| `stopped` | 41 |

## Last 7 days

878 sessions.

**Ran to an end without a report:** 216 of 861 sessions whose last run the core recorded as `completed` — 25.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**826,260,905 tokens** over 1,320 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.5% of that prompt was served from cache**, over the 1,297 of 1,320 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 380,848 | 1,377,127 | 3,909,043 | 9,592,390 | 826,260,905 |
| messages per session | 57 | 150 | 283 | 345 | 64,537 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 304 | 34.6% |
| `reviewer` | 303 | 34.5% |
| `atomaton` | 205 | 23.3% |
| `architect` | 66 | 7.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,474 | 379 | 135 | 4.5% |
| `read` | 4,777 | 100 | 3 | 2.1% |
| `grep` | 2,988 | 238 | 7 | 8% |
| `check_merge_readiness` | 1,024 | 41 | 2 | 4% |
| `edit` | 708 | 16 | 0 | 2.3% |
| `get_issue_comments` | 646 | 16 | 2 | 2.5% |
| `commit_and_push` | 630 | 65 | 4 | 10.3% |
| `load_skill` | 622 | 13 | 1 | 2.1% |
| `create_pr` | 476 | 124 | 2 | 26.1% |
| `merge_base_into_branch` | 472 | 61 | 9 | 12.9% |
| `get_issue` | 444 | 4 | 0 | 0.9% |
| `list_workflow_runs` | 418 | 20 | 1 | 4.8% |
| `get_pr` | 399 | 9 | 1 | 2.3% |
| `get_pr_diff` | 374 | 2 | 0 | 0.5% |
| `get_workflow_run` | 281 | 9 | 3 | 3.2% |
| `search_issues` | 280 | 0 | 0 | 0% |
| `request_close_issue` | 257 | 4 | 0 | 1.6% |
| `get_job_log` | 246 | 7 | 1 | 2.8% |
| `delegate` | 238 | 1 | 0 | 0.4% |
| `get_check_runs` | 215 | 13 | 0 | 6% |
| `merge_pr` | 191 | 2 | 0 | 1% |
| `get_branch` | 187 | 5 | 1 | 2.7% |
| `update_pr` | 177 | 6 | 0 | 3.4% |
| `fetch` | 175 | 9 | 0 | 5.1% |
| `create_sub_issue` | 146 | 7 | 1 | 4.8% |
| `search_code` | 140 | 0 | 0 | 0% |
| `write` | 140 | 3 | 0 | 2.1% |
| `glob` | 117 | 3 | 0 | 2.6% |
| `delegate_large` | 100 | 0 | 0 | 0% |
| `launch_sub_agent` | 100 | 15 | 1 | 15% |
| `delegate_readonly_large` | 92 | 0 | 0 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `list_prs` | 76 | 0 | 1 | 0% |
| `list` | 56 | 2 | 0 | 3.6% |
| `get_pr_reviews` | 53 | 0 | 0 | 0% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 29 | 4 | 0 | 13.8% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `get_issue_family` | 18 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 4 | 0 | 33.3% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,772 | 68.1% |
| `edit` | 1,461 | 17.2% |
| `open` | 631 | 7.4% |
| `search` | 396 | 4.7% |
| `verify` | 214 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 391 | 62.9% |
| `conventions` | 196 | 31.5% |
| `invariant-shape` | 26 | 4.2% |
| `reference-repos` | 4 | 0.6% |
| `screenshot` | 3 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,063 sessions.

**Ran to an end without a report:** 546 of 2,007 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,096,792,567 tokens** over 2,519 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.5% of that prompt was served from cache**, over the 2,494 of 2,519 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 568,999 | 2,805,932 | 9,217,315 | 35,882,108 | 3,096,792,567 |
| messages per session | 83 | 221 | 338 | 598 | 212,332 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 736 | 35.7% |
| `engineer` | 702 | 34% |
| `atomaton` | 530 | 25.7% |
| `architect` | 87 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,345 | 1,032 | 568 | 2.8% |
| `read` | 22,545 | 250 | 20 | 1.1% |
| `grep` | 11,746 | 354 | 26 | 3% |
| `edit` | 5,862 | 141 | 1 | 2.4% |
| `check_merge_readiness` | 1,903 | 51 | 2 | 2.7% |
| `load_skill` | 1,892 | 14 | 3 | 0.7% |
| `get_issue_comments` | 1,668 | 17 | 4 | 1% |
| `fetch` | 1,502 | 106 | 1 | 7.1% |
| `commit_and_push` | 1,429 | 122 | 5 | 8.5% |
| `get_pr` | 1,406 | 15 | 4 | 1.1% |
| `get_issue` | 1,293 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,246 | 52 | 0 | 4.2% |
| `create_pr` | 1,051 | 197 | 3 | 18.7% |
| `get_pr_diff` | 893 | 3 | 0 | 0.3% |
| `write` | 820 | 13 | 0 | 1.6% |
| `get_branch` | 762 | 9 | 1 | 1.2% |
| `request_close_issue` | 654 | 8 | 0 | 1.2% |
| `glob` | 636 | 3 | 1 | 0.5% |
| `list` | 628 | 6 | 0 | 1% |
| `merge_base_into_branch` | 566 | 73 | 9 | 12.9% |
| `search_issues` | 560 | 1 | 0 | 0.2% |
| `merge_pr` | 545 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 502 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 422 | 20 | 1 | 4.7% |
| `search_code` | 420 | 0 | 2 | 0% |
| `update_pr` | 404 | 26 | 0 | 6.4% |
| `create_sub_issue` | 321 | 12 | 2 | 3.7% |
| `delegate` | 303 | 3 | 0 | 1% |
| `get_workflow_run` | 288 | 9 | 3 | 3.1% |
| `get_job_log` | 252 | 9 | 1 | 3.6% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 206 | 17 | 1 | 8.3% |
| `list_prs` | 196 | 0 | 5 | 0% |
| `delegate_large` | 136 | 3 | 0 | 2.2% |
| `create_root_issue` | 135 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 123 | 0 | 0 | 0% |
| `search_remote_code` | 119 | 34 | 0 | 28.6% |
| `delegate_readonly` | 108 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 52 | 2 | 0 | 3.8% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `get_issue_family` | 18 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `read_public_thread` | 10 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 26,841 | 71.9% |
| `edit` | 4,487 | 12% |
| `search` | 2,961 | 7.9% |
| `open` | 1,821 | 4.9% |
| `verify` | 1,235 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 924 | 48.8% |
| `conventions` | 884 | 46.7% |
| `invariant-shape` | 42 | 2.2% |
| `web-search` | 16 | 0.8% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `screenshot` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,386 sessions.

**Ran to an end without a report:** 608 of 2,317 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,231,237,659 tokens** over 2,928 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 2,901 of 2,928 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,149 | 3,206,288 | 11,424,370 | 73,718,100 | 4,231,237,659 |
| messages per session | 88 | 234 | 398 | 731 | 265,893 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 871 | 36.5% |
| `engineer` | 809 | 33.9% |
| `atomaton` | 610 | 25.6% |
| `architect` | 88 | 3.7% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,922 | 1,204 | 691 | 2.6% |
| `read` | 29,037 | 284 | 20 | 1% |
| `grep` | 16,727 | 466 | 46 | 2.8% |
| `edit` | 8,095 | 179 | 1 | 2.2% |
| `fetch` | 2,563 | 204 | 1 | 8% |
| `check_merge_readiness` | 2,125 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,030 | 17 | 14 | 0.8% |
| `load_skill` | 1,993 | 23 | 3 | 1.2% |
| `get_pr` | 1,771 | 24 | 4 | 1.4% |
| `get_issue` | 1,660 | 19 | 7 | 1.1% |
| `commit_and_push` | 1,637 | 132 | 5 | 8.1% |
| `get_check_runs` | 1,601 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,233 | 255 | 3 | 20.7% |
| `get_pr_diff` | 1,036 | 6 | 0 | 0.6% |
| `write` | 1,025 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_branch` | 975 | 9 | 1 | 0.9% |
| `glob` | 968 | 4 | 2 | 0.4% |
| `request_close_issue` | 766 | 9 | 0 | 1.2% |
| `search_issues` | 694 | 1 | 3 | 0.1% |
| `merge_pr` | 616 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 571 | 73 | 9 | 12.8% |
| `search_code` | 472 | 0 | 2 | 0% |
| `list_workflow_runs` | 422 | 20 | 1 | 4.7% |
| `update_pr` | 404 | 26 | 0 | 6.4% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 288 | 9 | 3 | 3.1% |
| `list_prs` | 264 | 0 | 5 | 0% |
| `get_job_log` | 252 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 144 | 3 | 0 | 2.1% |
| `delegate_readonly` | 137 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 130 | 0 | 3 | 0% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `get_issue_family` | 18 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `read_public_thread` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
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
| `other` | 33,688 | 73.4% |
| `edit` | 5,160 | 11.2% |
| `search` | 3,498 | 7.6% |
| `open` | 2,094 | 4.6% |
| `verify` | 1,482 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 924 | 41.9% |
| `conventions` | 884 | 40.1% |
| `project/conventions` | 241 | 10.9% |
| `invariant-shape` | 42 | 1.9% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,516 sessions.

**Ran to an end without a report:** 608 of 2,317 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 130 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,231,237,659 tokens** over 2,928 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 2,901 of 2,928 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,149 | 3,206,288 | 11,424,370 | 73,718,100 | 4,231,237,659 |
| messages per session | 84 | 232 | 396 | 731 | 266,486 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 902 | 35.9% |
| `reviewer` | 883 | 35.1% |
| `atomaton` | 634 | 25.2% |
| `architect` | 88 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,922 | 1,204 | 691 | 2.6% |
| `read` | 29,037 | 284 | 20 | 1% |
| `grep` | 16,727 | 466 | 46 | 2.8% |
| `edit` | 8,095 | 179 | 1 | 2.2% |
| `fetch` | 2,563 | 204 | 1 | 8% |
| `check_merge_readiness` | 2,125 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,030 | 17 | 14 | 0.8% |
| `load_skill` | 1,993 | 23 | 3 | 1.2% |
| `get_pr` | 1,771 | 24 | 4 | 1.4% |
| `get_issue` | 1,660 | 19 | 7 | 1.1% |
| `commit_and_push` | 1,637 | 132 | 5 | 8.1% |
| `get_check_runs` | 1,601 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,233 | 255 | 3 | 20.7% |
| `get_pr_diff` | 1,036 | 6 | 0 | 0.6% |
| `write` | 1,025 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_branch` | 975 | 9 | 1 | 0.9% |
| `glob` | 968 | 4 | 2 | 0.4% |
| `request_close_issue` | 766 | 9 | 0 | 1.2% |
| `search_issues` | 694 | 1 | 3 | 0.1% |
| `merge_pr` | 616 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 571 | 73 | 9 | 12.8% |
| `search_code` | 472 | 0 | 2 | 0% |
| `list_workflow_runs` | 422 | 20 | 1 | 4.7% |
| `update_pr` | 404 | 26 | 0 | 6.4% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 288 | 9 | 3 | 3.1% |
| `list_prs` | 264 | 0 | 5 | 0% |
| `get_job_log` | 252 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 144 | 3 | 0 | 2.1% |
| `delegate_readonly` | 137 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 130 | 0 | 3 | 0% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `get_issue_family` | 18 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `read_public_thread` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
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
| `other` | 33,688 | 73.4% |
| `edit` | 5,160 | 11.2% |
| `search` | 3,498 | 7.6% |
| `open` | 2,094 | 4.6% |
| `verify` | 1,482 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 924 | 41.9% |
| `conventions` | 884 | 40.1% |
| `project/conventions` | 241 | 10.9% |
| `invariant-shape` | 42 | 1.9% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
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
| **Atomaton Check** | (all) | 3408 |
| Atomaton Check | `run list` | 1252 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 867 |
| Atomaton Check | `api graphql` | 287 |
| Atomaton Check | `api repos/:repo/issues/:n` | 208 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 176 |
| Atomaton Check | `issue list` | 168 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 67 |
| Atomaton Check | `pr list` | 64 |
| Atomaton Check | `api repos/:repo/collaborators` | 56 |
| Atomaton Check | `issue create` | 56 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 24 |
| Atomaton Check | `workflow run` | 24 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 16 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 16 |
| Atomaton Check | `pr view` | 16 |
| Atomaton Check | `api rate_limit` | 8 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 8 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 8 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 8 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 8 |
| Atomaton Check | `issue close` | 8 |
| Atomaton Check | `issue comment` | 8 |
| Atomaton Check | `release download` | 8 |
| Atomaton Check | `api user` | 7 |
| Atomaton Check | `api repos/:repo/commits/5e1f5c2c7dbc31998da86cda3dbc988bdf6be4d5/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/6d8e3b42120df9c61997ad4011526be0628bc015/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/8019f2fef0a1a76eaf3c07c139fd25484a2f3a53/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/999ee46efdcd16497f595197dd7629000b2c8f91/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/b552551c81792a5008f2fe954c7f376fb0213b8d/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/e96c6f3bfcbffddb812e8edc24d7dda40c120ac0/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/f150e6b4c491c5334da386d46cf7ee10eab56c4c/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/f25d9afe1c1e6a9a7bdc1ab4531acd16bfefef43/check-runs` | 1 |
| **Atomaton Runner** | (all) | 983 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 272 |
| Atomaton Runner | `api graphql` | 155 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 114 |
| Atomaton Runner | `run list` | 104 |
| Atomaton Runner | `pr view` | 66 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 25 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 23 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 23 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 18 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 15 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 15 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 15 |
| Atomaton Runner | `api rate_limit` | 14 |
| Atomaton Runner | `pr list` | 11 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 10 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 10 |
| Atomaton Runner | `workflow run` | 10 |
| Atomaton Runner | `api repos/:repo/collaborators` | 9 |
| Atomaton Runner | `api repos/:repo/commits/f25d9afe1c1e6a9a7bdc1ab4531acd16bfefef43/check-runs` | 8 |
| Atomaton Runner | `issue view` | 8 |
| Atomaton Runner | `api repos/:repo/commits/999ee46efdcd16497f595197dd7629000b2c8f91/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/6d8e3b42120df9c61997ad4011526be0628bc015/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...f25d9afe1c1e6a9a7bdc1ab4531acd16bfefef43` | 5 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2055` | 5 |
| Atomaton Runner | `api repos/:repo/commits/8019f2fef0a1a76eaf3c07c139fd25484a2f3a53/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2183` | 4 |
| Atomaton Runner | `api repos/:repo/commits/5e1f5c2c7dbc31998da86cda3dbc988bdf6be4d5/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2055...6d8e3b42120df9c61997ad4011526be0628bc015` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...999ee46efdcd16497f595197dd7629000b2c8f91` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Runner | `label create` | 3 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...8019f2fef0a1a76eaf3c07c139fd25484a2f3a53` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...5e1f5c2c7dbc31998da86cda3dbc988bdf6be4d5` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2274` | 2 |
| Atomaton Runner | `api repos/:repo/commits/84ae4c8ee52c443971f2265d1e6fe352657a36b8/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/atomaton/issue-2285/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| **Atomaton Patrol** | (all) | 644 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 212 |
| Atomaton Patrol | `api graphql` | 207 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 102 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 38 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 27 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 7 |
| Atomaton Patrol | `run list` | 6 |
| Atomaton Patrol | `pr view` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/8019f2fef0a1a76eaf3c07c139fd25484a2f3a53/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/f25d9afe1c1e6a9a7bdc1ab4531acd16bfefef43/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `label create` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/999ee46efdcd16497f595197dd7629000b2c8f91/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Patrol | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 636 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 207 |
| Atomaton Manual Comment | `api graphql` | 153 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 64 |
| Atomaton Manual Comment | `run list` | 59 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 19 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 16 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 13 |
| Atomaton Manual Comment | `pr list` | 10 |
| Atomaton Manual Comment | `api rate_limit` | 8 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 8 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 8 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 7 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 6 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 5 |
| Atomaton Manual Comment | `label create` | 5 |
| Atomaton Manual Comment | `workflow run` | 5 |
| Atomaton Manual Comment | `issue view` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Manual Comment | `issue comment` | 3 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2057` | 2 |
| Atomaton Manual Comment | `issue list` | 2 |
| Atomaton Manual Comment | `pr create` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/actions/workflows/atomaton-deploy.yml/runs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/actions/workflows/atomaton-update.yml/runs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2190` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2274` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/refs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `issue create` | 1 |
| **Atomaton Validate PR** | (all) | 473 |
| Atomaton Validate PR | `pr view` | 68 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 46 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 36 |
| Atomaton Validate PR | `api graphql` | 34 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 25 |
| Atomaton Validate PR | `release download` | 23 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 20 |
| Atomaton Validate PR | `run list` | 20 |
| Atomaton Validate PR | `workflow run` | 20 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 15 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 15 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 15 |
| Atomaton Validate PR | `workflow view` | 14 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 13 |
| Atomaton Validate PR | `api repos/:repo/commits/f25d9afe1c1e6a9a7bdc1ab4531acd16bfefef43/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/5e1f5c2c7dbc31998da86cda3dbc988bdf6be4d5/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/ef40a3ab357ddd4b29efa0bc520aca8dfdeec924/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/49b12d57af78091459db39017ac06ed2660842bb/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/f150e6b4c491c5334da386d46cf7ee10eab56c4c/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/4874da22db6381b3b6595966f18c991bfe221c7b/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/6d8e3b42120df9c61997ad4011526be0628bc015/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/8019f2fef0a1a76eaf3c07c139fd25484a2f3a53/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/16a165fc6712a685e7ea32f7b54feb3365ce544a...ef40a3ab357ddd4b29efa0bc520aca8dfdeec924` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...f150e6b4c491c5334da386d46cf7ee10eab56c4c` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/38e705207e8ff857fa4f0a4ce252f960b9a79fea...8019f2fef0a1a76eaf3c07c139fd25484a2f3a53` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/e96c6f3bfcbffddb812e8edc24d7dda40c120ac0/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...49b12d57af78091459db39017ac06ed2660842bb` | 3 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2055` | 3 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2183` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/4cdf881780d7b7c23821162873586ee74321d600/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/52d3bd7bca9595fadbfc674d1b64f3fc34558d67/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/999ee46efdcd16497f595197dd7629000b2c8f91/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/a8ad208f29db261ec1017ed7957cdae5f4ca2a40/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/b0df72d5af7b8805625c4378cc240300df62b4fd/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/b552551c81792a5008f2fe954c7f376fb0213b8d/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/bae58bfcb0d7fca84c613df4246720e1d51c3c82/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/e96c6f3bfcbffddb812e8edc24d7dda40c120ac0/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/f150e6b4c491c5334da386d46cf7ee10eab56c4c/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...5e1f5c2c7dbc31998da86cda3dbc988bdf6be4d5` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/553170b55a4b54bb759160f328af054a810fe1e6...999ee46efdcd16497f595197dd7629000b2c8f91` | 2 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Validate PR | `issue comment` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `pr merge` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/16a165fc6712a685e7ea32f7b54feb3365ce544a...a8ad208f29db261ec1017ed7957cdae5f4ca2a40` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...6d8e3b42120df9c61997ad4011526be0628bc015` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...b0df72d5af7b8805625c4378cc240300df62b4fd` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/38e705207e8ff857fa4f0a4ce252f960b9a79fea...52d3bd7bca9595fadbfc674d1b64f3fc34558d67` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...e96c6f3bfcbffddb812e8edc24d7dda40c120ac0` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...f150e6b4c491c5334da386d46cf7ee10eab56c4c` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 137 |
| Atomaton Sub-Issue Closed | `api graphql` | 57 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 54 |
| Atomaton Sub-Issue Closed | `pr list` | 16 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 7 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Sub-Issue Closed | `issue comment` | 1 |
| **Atomaton Update** | (all) | 15 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/f150e6b4c491c5334da386d46cf7ee10eab56c4c` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 11 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 5 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Deploy | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...16a165fc6712a685e7ea32f7b54feb3365ce544a` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/main...218f337c1f96ad028e39814cb8a802fe826dbd3f` | 1 |
| Atomaton Deploy | `workflow run` | 1 |
| **Atomaton PR Entry** | (all) | 9 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton PR Entry | `pr view` | 2 |
| Atomaton PR Entry | `run list` | 2 |
| Atomaton PR Entry | `workflow run` | 2 |
| Atomaton PR Entry | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| **Atomaton PR Closed** | (all) | 7 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/f150e6b4c491c5334da386d46cf7ee10eab56c4c/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton New Release** | (all) | 3 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 6327 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 05:00 | 98 | 11289 | 978 | Atomaton Validate PR: 595, Atomaton Manual Comment: 487, Atomaton Entry: 124, Atomaton PR Closed: 75, Atomaton Check: 6637, Atomaton Deploy Entry: 4, Atomaton Deploy: 16, Atomaton Patrol: 1321, Atomaton Runner: 2005, Atomaton Update: 18, Atomaton New Release: 3, Atomaton PR Entry: 4 |
| 2026-12-24 06:00 | 108 | 12159 | 1260 | Atomaton Manual Comment: 122, Atomaton Validate PR: 641, Atomaton Runner: 3461, Atomaton Check: 6239, Atomaton Entry: 102, Atomaton Patrol: 1509, Atomaton PR Closed: 67, Atomaton Deploy: 14, Atomaton Deploy Entry: 2, Atomaton New Release: 2 |
| 2026-12-24 07:00 | 81 | 8553 | 901 | Atomaton Validate PR: 445, Atomaton Runner: 2036, Atomaton Check: 4631, Atomaton Patrol: 1256, Atomaton PR Closed: 93, Atomaton Deploy: 24, Atomaton Deploy Entry: 5, Atomaton New Release: 2, Atomaton Manual Comment: 15, Atomaton Sub-Issue Closed: 46 |
| 2026-12-24 08:00 | 92 | 6057 | 595 | Atomaton PR Closed: 57, Atomaton Validate PR: 318, Atomaton Patrol: 1006, Atomaton Deploy: 19, Atomaton Runner: 1044, Atomaton Check: 2981, Atomaton Deploy Entry: 3, Atomaton Manual Comment: 357, Atomaton Sub-Issue Closed: 243, Atomaton Update: 18, Atomaton New Release: 3, Atomaton PR Entry: 8 |
| 2026-12-24 09:00 | 61 | 4713 | 656 | Atomaton Validate PR: 221, Atomaton PR Closed: 16, Atomaton Patrol: 931, Atomaton Check: 2141, Atomaton Deploy: 10, Atomaton Deploy Entry: 2, Atomaton Runner: 725, Atomaton Entry: 174, Atomaton Manual Comment: 146, Atomaton Sub-Issue Closed: 327, Atomaton Update: 17, Atomaton New Release: 3 |
| 2026-12-24 10:00 | 64 | 5446 | 572 | Atomaton Validate PR: 445, Atomaton Manual Comment: 627, Atomaton Check: 2566, Atomaton Deploy: 9, Atomaton Runner: 983, Atomaton Patrol: 644, Atomaton Sub-Issue Closed: 137, Atomaton PR Closed: 7, Atomaton PR Entry: 9, Atomaton Deploy Entry: 1, Atomaton New Release: 3, Atomaton Update: 15 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51565672656#1** |  |  | 14 | 1 |  |  |
| 51565672656 | Atomaton Validate PR / machinery | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...49b12d57af78091459db39017ac06ed2660842bb` | 1 |  |  |  |
| 51565672656 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51565672656 | Atomaton Validate PR / validate | `api repos/:repo/commits/49b12d57af78091459db39017ac06ed2660842bb/check-runs` | 2 |  |  |  |
| 51565672656 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51565672656 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51565672656 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51565672656 | Atomaton Validate PR / validate | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...49b12d57af78091459db39017ac06ed2660842bb` | 1 |  |  |  |
| 51565672656 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51565672656 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51565672656 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51565672656 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51565672656 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51565850818#1** |  |  | 43 | 9 |  |  |
| 51565850818 | Atomaton Validate PR / machinery | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...5e1f5c2c7dbc31998da86cda3dbc988bdf6be4d5` | 1 |  |  |  |
| 51565850818 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51565850818 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 51565850818 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51565850818 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51565850818 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51565850818 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51565850818 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51565850818 | Atomaton Validate PR / validate | `api repos/:repo/commits/5e1f5c2c7dbc31998da86cda3dbc988bdf6be4d5/check-runs` | 2 |  |  |  |
| 51565850818 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51565850818 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51565850818 | Atomaton Validate PR / validate | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...5e1f5c2c7dbc31998da86cda3dbc988bdf6be4d5` | 1 |  |  |  |
| 51565850818 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51565850818 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51565850818 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51566005349#1** |  |  | 0 | 0 |  |  |
| **51564751624#1** |  |  | 145 | 33 | 139 | 94 |
| 51564751624 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 36 |  |  |  |
| 51564751624 | Atomaton Runner / run | `api graphql` | 26 |  |  |  |
| 51564751624 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51564751624 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51564751624 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 9 |  |  |  |
| 51564751624 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51564751624 | Atomaton Runner / run | `api repos/:repo/commits/8019f2fef0a1a76eaf3c07c139fd25484a2f3a53/check-runs` | 4 |  |  |  |
| 51564751624 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 4 |  |  |  |
| 51564751624 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 4 |  |  |  |
| 51564751624 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2183` | 4 |  |  |  |
| 51564751624 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51564751624 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51564751624 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51564751624 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51564751624 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2183...8019f2fef0a1a76eaf3c07c139fd25484a2f3a53` | 2 |  |  |  |
| 51564751624 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 51564751624 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51564751624 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51564751624 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51564751624 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51564751624 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51566284989#1** |  |  | 13 | 1 |  |  |
| 51566284989 | Atomaton Validate PR / machinery | `api repos/:repo/compare/16a165fc6712a685e7ea32f7b54feb3365ce544a...ef40a3ab357ddd4b29efa0bc520aca8dfdeec924` | 1 |  |  |  |
| 51566284989 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51566284989 | Atomaton Validate PR / validate | `api repos/:repo/commits/ef40a3ab357ddd4b29efa0bc520aca8dfdeec924/check-runs` | 2 |  |  |  |
| 51566284989 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51566284989 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51566284989 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51566284989 | Atomaton Validate PR / validate | `api repos/:repo/compare/16a165fc6712a685e7ea32f7b54feb3365ce544a...ef40a3ab357ddd4b29efa0bc520aca8dfdeec924` | 1 |  |  |  |
| 51566284989 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51566284989 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51566284989 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51566284989 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51562392529#1** |  |  | 124 | 18 | -258 | -136 |
| 51562392529 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 56 |  |  |  |
| 51562392529 | Atomaton Runner / run | `api graphql` | 18 |  |  |  |
| 51562392529 | Atomaton Runner / run | `run list` | 13 |  |  |  |
| 51562392529 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 12 |  |  |  |
| 51562392529 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 6 |  |  |  |
| 51562392529 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51562392529 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51562392529 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51562392529 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2274` | 2 |  |  |  |
| 51562392529 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51562392529 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51562392529 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51562392529 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51562392529 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51562392529 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51562392529 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51562392529 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51566585148#1** |  |  | 0 | 0 |  |  |
| **51564725276#1** |  |  | 187 | 37 | 174 | 106 |
| 51564725276 | Atomaton Runner / run | `api graphql` | 48 |  |  |  |
| 51564725276 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 39 |  |  |  |
| 51564725276 | Atomaton Runner / run | `run list` | 20 |  |  |  |
| 51564725276 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51564725276 | Atomaton Runner / run | `pr view` | 13 |  |  |  |
| 51564725276 | Atomaton Runner / run | `issue view` | 7 |  |  |  |
| 51564725276 | Atomaton Runner / run | `api repos/:repo/commits/f25d9afe1c1e6a9a7bdc1ab4531acd16bfefef43/check-runs` | 5 |  |  |  |
| 51564725276 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51564725276 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51564725276 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51564725276 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51564725276 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51564725276 | Atomaton Runner / run | `api repos/:repo/compare/main...f25d9afe1c1e6a9a7bdc1ab4531acd16bfefef43` | 3 |  |  |  |
| 51564725276 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51564725276 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51564725276 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51564725276 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51564725276 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51564725276 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51564725276 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51564725276 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51564725276 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51564725276 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51564725276 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51565751079#1** |  |  | 138 | 32 | 90 | 53 |
| 51565751079 | Atomaton Runner / run | `api graphql` | 29 |  |  |  |
| 51565751079 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 28 |  |  |  |
| 51565751079 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 20 |  |  |  |
| 51565751079 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51565751079 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51565751079 | Atomaton Runner / run | `api repos/:repo/commits/6d8e3b42120df9c61997ad4011526be0628bc015/check-runs` | 5 |  |  |  |
| 51565751079 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2055` | 5 |  |  |  |
| 51565751079 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51565751079 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51565751079 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2055...6d8e3b42120df9c61997ad4011526be0628bc015` | 3 |  |  |  |
| 51565751079 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51565751079 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51565751079 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51565751079 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51565751079 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51565751079 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51565751079 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51565751079 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51565751079 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51565751079 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51565751079 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51565751079 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51566946876#1** |  |  | 161 | 0 | 106 | 33 |
| 51566946876 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51566946876 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 63 |  |  |  |
| 51566946876 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |  |  |
| 51566946876 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51566946876 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51566946876 | Atomaton Patrol / dashboard | `api graphql` | 88 |  |  |  |
| 51566946876 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51567459688#1** |  |  | 10 | 1 |  |  |
| 51567459688 | Atomaton Validate PR / validate | `api repos/:repo/commits/ef40a3ab357ddd4b29efa0bc520aca8dfdeec924/check-runs` | 2 |  |  |  |
| 51567459688 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51567459688 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51567459688 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51567459688 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51567459688 | Atomaton Validate PR / validate | `api repos/:repo/compare/16a165fc6712a685e7ea32f7b54feb3365ce544a...ef40a3ab357ddd4b29efa0bc520aca8dfdeec924` | 1 |  |  |  |
| 51567459688 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51567459688 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51567639404#1** |  |  | 8 | 1 |  |  |
| 51567639404 | Atomaton Validate PR / validate | `api repos/:repo/commits/4cdf881780d7b7c23821162873586ee74321d600/check-runs` | 2 |  |  |  |
| 51567639404 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51567639404 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51567639404 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51567639404 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51567639404 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51567639404 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51567806766#1** |  |  | 21 | 3 |  |  |
| 51567806766 | Atomaton Validate PR / validate | `pr view` | 4 |  |  |  |
| 51567806766 | Atomaton Validate PR / validate | `api repos/:repo/commits/49b12d57af78091459db39017ac06ed2660842bb/check-runs` | 3 |  |  |  |
| 51567806766 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51567806766 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51567806766 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |  |  |
| 51567806766 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51567806766 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51567806766 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51567806766 | Atomaton Validate PR / validate | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...49b12d57af78091459db39017ac06ed2660842bb` | 1 |  |  |  |
| 51567806766 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51567806766 | Atomaton Validate PR / validate | `label create` | 1 |  |  |  |
| 51567806766 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51568150970#1** |  |  | 8 | 1 |  |  |
| 51568150970 | Atomaton Validate PR / validate | `api repos/:repo/commits/4874da22db6381b3b6595966f18c991bfe221c7b/check-runs` | 2 |  |  |  |
| 51568150970 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51568150970 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51568150970 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51568150970 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51568150970 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51568150970 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51568432268#1** |  |  | 11 | 1 |  |  |
| 51568432268 | Atomaton Validate PR / validate | `api repos/:repo/commits/a8ad208f29db261ec1017ed7957cdae5f4ca2a40/check-runs` | 2 |  |  |  |
| 51568432268 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51568432268 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51568432268 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51568432268 | Atomaton Validate PR / validate | `api repos/:repo/compare/16a165fc6712a685e7ea32f7b54feb3365ce544a...a8ad208f29db261ec1017ed7957cdae5f4ca2a40` | 1 |  |  |  |
| 51568432268 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51568432268 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51568432268 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51568432268 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51568520838#1** |  |  | 7 | 1 |  |  |
| 51568520838 | Atomaton Validate PR / validate | `api repos/:repo/commits/4874da22db6381b3b6595966f18c991bfe221c7b/check-runs` | 2 |  |  |  |
| 51568520838 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51568520838 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51568520838 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51568520838 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51568520838 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51568549293#1** |  |  | 24 | 5 |  |  |
| 51568549293 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51568549293 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51568549293 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51568549293 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51568549293 | Atomaton Validate PR / validate | `api repos/:repo/commits/ef40a3ab357ddd4b29efa0bc520aca8dfdeec924/check-runs` | 2 |  |  |  |
| 51568549293 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51568549293 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51568549293 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51568549293 | Atomaton Validate PR / validate | `api repos/:repo/compare/16a165fc6712a685e7ea32f7b54feb3365ce544a...ef40a3ab357ddd4b29efa0bc520aca8dfdeec924` | 1 |  |  |  |
| 51568549293 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51568549293 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51568549293 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51568690997#1** |  |  | 11 | 1 |  |  |
| 51568690997 | Atomaton Validate PR / validate | `api repos/:repo/commits/52d3bd7bca9595fadbfc674d1b64f3fc34558d67/check-runs` | 2 |  |  |  |
| 51568690997 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51568690997 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51568690997 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51568690997 | Atomaton Validate PR / validate | `api repos/:repo/compare/38e705207e8ff857fa4f0a4ce252f960b9a79fea...52d3bd7bca9595fadbfc674d1b64f3fc34558d67` | 1 |  |  |  |
| 51568690997 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |  |  |  |
| 51568690997 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51568690997 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51568690997 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51568925155#1** |  |  | 11 | 1 |  |  |
| 51568925155 | Atomaton Validate PR / validate | `api repos/:repo/commits/b0df72d5af7b8805625c4378cc240300df62b4fd/check-runs` | 2 |  |  |  |
| 51568925155 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51568925155 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51568925155 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51568925155 | Atomaton Validate PR / validate | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...b0df72d5af7b8805625c4378cc240300df62b4fd` | 1 |  |  |  |
| 51568925155 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2055` | 1 |  |  |  |
| 51568925155 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51568925155 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51568925155 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51569558952#1** |  |  | 13 | 1 |  |  |
| 51569558952 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51569558952 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51569558952 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51569558952 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51569558952 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51569558952 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51569558952 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51569558952 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
