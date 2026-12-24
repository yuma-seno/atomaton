# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,483 | 2.8% | 51 | 4,724 | 7 | 8.5 |
| Last 30 days | 5,113 | 3.6% | 95 | 5,108 | 9 | 10.0 |
| Last year | 5,947 | 4.3% | 114 | 10,246 | 9 | 11.1 |
| All time | 5,947 | 4.3% | 114 | 10,246 | 9 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,693 |
| `failed` | 182 |
| `stopped` | 39 |
| `context_limit` | 33 |

## Last 7 days

868 sessions.

**Ran to an end without a report:** 210 of 853 sessions whose last run the core recorded as `completed` — 24.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**791,825,310 tokens** over 1,304 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 1,281 of 1,304 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 368,241 | 1,338,740 | 3,525,719 | 9,592,390 | 791,825,310 |
| messages per session | 54 | 148 | 283 | 345 | 62,211 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 299 | 34.4% |
| `reviewer` | 295 | 34% |
| `atomaton` | 205 | 23.6% |
| `architect` | 69 | 7.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,201 | 366 | 133 | 4.5% |
| `read` | 4,566 | 100 | 3 | 2.2% |
| `grep` | 2,893 | 233 | 7 | 8.1% |
| `check_merge_readiness` | 990 | 41 | 2 | 4.1% |
| `edit` | 707 | 16 | 0 | 2.3% |
| `get_issue_comments` | 633 | 16 | 2 | 2.5% |
| `commit_and_push` | 611 | 65 | 4 | 10.6% |
| `load_skill` | 603 | 13 | 1 | 2.2% |
| `create_pr` | 480 | 129 | 2 | 26.9% |
| `merge_base_into_branch` | 452 | 61 | 9 | 13.5% |
| `get_issue` | 433 | 4 | 0 | 0.9% |
| `list_workflow_runs` | 410 | 19 | 1 | 4.6% |
| `get_pr` | 377 | 8 | 1 | 2.1% |
| `get_pr_diff` | 359 | 2 | 0 | 0.6% |
| `search_issues` | 279 | 0 | 0 | 0% |
| `get_workflow_run` | 274 | 9 | 3 | 3.3% |
| `request_close_issue` | 253 | 4 | 0 | 1.6% |
| `get_job_log` | 249 | 7 | 1 | 2.8% |
| `delegate` | 238 | 1 | 0 | 0.4% |
| `get_check_runs` | 208 | 12 | 0 | 5.8% |
| `merge_pr` | 196 | 2 | 0 | 1% |
| `get_branch` | 182 | 5 | 1 | 2.7% |
| `fetch` | 181 | 9 | 0 | 5% |
| `update_pr` | 163 | 6 | 0 | 3.7% |
| `write` | 154 | 3 | 0 | 1.9% |
| `create_sub_issue` | 148 | 7 | 1 | 4.7% |
| `search_code` | 147 | 0 | 0 | 0% |
| `glob` | 118 | 3 | 0 | 2.5% |
| `launch_sub_agent` | 102 | 15 | 1 | 14.7% |
| `delegate_large` | 94 | 0 | 0 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `delegate_readonly_large` | 77 | 0 | 0 | 0% |
| `list_prs` | 72 | 0 | 1 | 0% |
| `list` | 66 | 2 | 0 | 3% |
| `get_pr_reviews` | 52 | 0 | 0 | 0% |
| `delegate_readonly` | 47 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 27 | 4 | 0 | 14.8% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `get_issue_family` | 14 | 0 | 0 | 0% |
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
| `other` | 5,571 | 67.9% |
| `edit` | 1,386 | 16.9% |
| `open` | 625 | 7.6% |
| `search` | 405 | 4.9% |
| `verify` | 214 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 381 | 63.2% |
| `conventions` | 189 | 31.3% |
| `invariant-shape` | 23 | 3.8% |
| `reference-repos` | 4 | 0.7% |
| `screenshot` | 3 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,030 sessions.

**Ran to an end without a report:** 538 of 1,976 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,053,120,975 tokens** over 2,471 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.6% of that prompt was served from cache**, over the 2,446 of 2,471 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 572,441 | 2,805,932 | 9,293,897 | 35,882,108 | 3,053,120,975 |
| messages per session | 83 | 222 | 338 | 598 | 208,890 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 721 | 35.5% |
| `engineer` | 690 | 34% |
| `atomaton` | 525 | 25.9% |
| `architect` | 86 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,925 | 1,018 | 566 | 2.8% |
| `read` | 22,242 | 249 | 20 | 1.1% |
| `grep` | 11,590 | 345 | 26 | 3% |
| `edit` | 5,855 | 141 | 1 | 2.4% |
| `load_skill` | 1,865 | 14 | 3 | 0.8% |
| `check_merge_readiness` | 1,857 | 51 | 2 | 2.7% |
| `get_issue_comments` | 1,652 | 17 | 4 | 1% |
| `fetch` | 1,498 | 105 | 1 | 7% |
| `commit_and_push` | 1,402 | 122 | 5 | 8.7% |
| `get_pr` | 1,382 | 14 | 4 | 1% |
| `get_issue` | 1,278 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,237 | 51 | 0 | 4.1% |
| `create_pr` | 1,042 | 197 | 3 | 18.9% |
| `get_pr_diff` | 874 | 3 | 0 | 0.3% |
| `write` | 818 | 13 | 0 | 1.6% |
| `get_branch` | 756 | 9 | 1 | 1.2% |
| `request_close_issue` | 645 | 8 | 0 | 1.2% |
| `glob` | 631 | 3 | 1 | 0.5% |
| `list` | 628 | 6 | 0 | 1% |
| `search_issues` | 552 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 545 | 73 | 9 | 13.4% |
| `merge_pr` | 543 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 501 | 1 | 0 | 0.2% |
| `search_code` | 418 | 0 | 2 | 0% |
| `list_workflow_runs` | 412 | 19 | 1 | 4.6% |
| `update_pr` | 390 | 26 | 0 | 6.7% |
| `create_sub_issue` | 321 | 12 | 2 | 3.7% |
| `delegate` | 303 | 3 | 0 | 1% |
| `get_workflow_run` | 279 | 9 | 3 | 3.2% |
| `get_job_log` | 252 | 9 | 1 | 3.6% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 206 | 17 | 1 | 8.3% |
| `list_prs` | 191 | 0 | 5 | 0% |
| `create_root_issue` | 134 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 129 | 3 | 0 | 2.3% |
| `search_remote_code` | 119 | 34 | 0 | 28.6% |
| `delegate_readonly` | 108 | 0 | 0 | 0% |
| `delegate_readonly_large` | 106 | 0 | 0 | 0% |
| `sync_branch` | 71 | 23 | 0 | 32.4% |
| `list_issues` | 52 | 2 | 0 | 3.8% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `get_issue_family` | 14 | 0 | 0 | 0% |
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
| `other` | 26,527 | 71.8% |
| `edit` | 4,399 | 11.9% |
| `search` | 2,957 | 8% |
| `open` | 1,812 | 4.9% |
| `verify` | 1,230 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 910 | 48.8% |
| `conventions` | 874 | 46.9% |
| `invariant-shape` | 39 | 2.1% |
| `web-search` | 16 | 0.9% |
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

2,353 sessions.

**Ran to an end without a report:** 600 of 2,286 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,187,566,067 tokens** over 2,880 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,853 of 2,880 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 633,266 | 3,239,698 | 11,486,057 | 73,718,100 | 4,187,566,067 |
| messages per session | 88 | 235 | 398 | 731 | 262,451 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 856 | 36.4% |
| `engineer` | 797 | 33.9% |
| `atomaton` | 605 | 25.7% |
| `architect` | 87 | 3.7% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,502 | 1,190 | 689 | 2.6% |
| `read` | 28,734 | 283 | 20 | 1% |
| `grep` | 16,571 | 457 | 46 | 2.8% |
| `edit` | 8,088 | 179 | 1 | 2.2% |
| `fetch` | 2,559 | 203 | 1 | 7.9% |
| `check_merge_readiness` | 2,079 | 51 | 2 | 2.5% |
| `get_issue_comments` | 2,014 | 17 | 14 | 0.8% |
| `load_skill` | 1,966 | 23 | 3 | 1.2% |
| `get_pr` | 1,747 | 23 | 4 | 1.3% |
| `get_issue` | 1,645 | 19 | 7 | 1.2% |
| `commit_and_push` | 1,610 | 132 | 5 | 8.2% |
| `get_check_runs` | 1,592 | 64 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,224 | 255 | 3 | 20.8% |
| `write` | 1,023 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_pr_diff` | 1,017 | 6 | 0 | 0.6% |
| `get_branch` | 969 | 9 | 1 | 0.9% |
| `glob` | 963 | 4 | 2 | 0.4% |
| `request_close_issue` | 757 | 9 | 0 | 1.2% |
| `search_issues` | 686 | 1 | 3 | 0.1% |
| `merge_pr` | 614 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 593 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 550 | 73 | 9 | 13.3% |
| `search_code` | 470 | 0 | 2 | 0% |
| `list_workflow_runs` | 412 | 19 | 1 | 4.6% |
| `update_pr` | 390 | 26 | 0 | 6.7% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 279 | 9 | 3 | 3.2% |
| `list_prs` | 259 | 0 | 5 | 0% |
| `get_job_log` | 252 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 137 | 3 | 0 | 2.2% |
| `delegate_readonly` | 137 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 113 | 0 | 3 | 0% |
| `sync_branch` | 87 | 30 | 0 | 34.5% |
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
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `get_issue_family` | 14 | 0 | 0 | 0% |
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
| `other` | 33,374 | 73.3% |
| `edit` | 5,072 | 11.1% |
| `search` | 3,494 | 7.7% |
| `open` | 2,085 | 4.6% |
| `verify` | 1,477 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 910 | 41.8% |
| `conventions` | 874 | 40.2% |
| `project/conventions` | 241 | 11.1% |
| `invariant-shape` | 39 | 1.8% |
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

2,483 sessions.

**Ran to an end without a report:** 600 of 2,286 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 130 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,187,566,067 tokens** over 2,880 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,853 of 2,880 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 633,266 | 3,239,698 | 11,486,057 | 73,718,100 | 4,187,566,067 |
| messages per session | 83 | 232 | 397 | 731 | 263,044 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 890 | 35.8% |
| `reviewer` | 868 | 35% |
| `atomaton` | 629 | 25.3% |
| `architect` | 87 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,502 | 1,190 | 689 | 2.6% |
| `read` | 28,734 | 283 | 20 | 1% |
| `grep` | 16,571 | 457 | 46 | 2.8% |
| `edit` | 8,088 | 179 | 1 | 2.2% |
| `fetch` | 2,559 | 203 | 1 | 7.9% |
| `check_merge_readiness` | 2,079 | 51 | 2 | 2.5% |
| `get_issue_comments` | 2,014 | 17 | 14 | 0.8% |
| `load_skill` | 1,966 | 23 | 3 | 1.2% |
| `get_pr` | 1,747 | 23 | 4 | 1.3% |
| `get_issue` | 1,645 | 19 | 7 | 1.2% |
| `commit_and_push` | 1,610 | 132 | 5 | 8.2% |
| `get_check_runs` | 1,592 | 64 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,224 | 255 | 3 | 20.8% |
| `write` | 1,023 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_pr_diff` | 1,017 | 6 | 0 | 0.6% |
| `get_branch` | 969 | 9 | 1 | 0.9% |
| `glob` | 963 | 4 | 2 | 0.4% |
| `request_close_issue` | 757 | 9 | 0 | 1.2% |
| `search_issues` | 686 | 1 | 3 | 0.1% |
| `merge_pr` | 614 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 593 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 550 | 73 | 9 | 13.3% |
| `search_code` | 470 | 0 | 2 | 0% |
| `list_workflow_runs` | 412 | 19 | 1 | 4.6% |
| `update_pr` | 390 | 26 | 0 | 6.7% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 279 | 9 | 3 | 3.2% |
| `list_prs` | 259 | 0 | 5 | 0% |
| `get_job_log` | 252 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 137 | 3 | 0 | 2.2% |
| `delegate_readonly` | 137 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 113 | 0 | 3 | 0% |
| `sync_branch` | 87 | 30 | 0 | 34.5% |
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
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `get_issue_family` | 14 | 0 | 0 | 0% |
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
| `other` | 33,374 | 73.3% |
| `edit` | 5,072 | 11.1% |
| `search` | 3,494 | 7.7% |
| `open` | 2,085 | 4.6% |
| `verify` | 1,477 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 910 | 41.8% |
| `conventions` | 874 | 40.2% |
| `project/conventions` | 241 | 11.1% |
| `invariant-shape` | 39 | 1.8% |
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
| **Atomaton Check** | (all) | 4985 |
| Atomaton Check | `run list` | 1830 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1240 |
| Atomaton Check | `api graphql` | 420 |
| Atomaton Check | `api repos/:repo/issues/:n` | 312 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 264 |
| Atomaton Check | `issue list` | 252 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 97 |
| Atomaton Check | `pr list` | 96 |
| Atomaton Check | `api repos/:repo/collaborators` | 84 |
| Atomaton Check | `issue create` | 84 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 36 |
| Atomaton Check | `workflow run` | 33 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 24 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 24 |
| Atomaton Check | `pr view` | 24 |
| Atomaton Check | `api rate_limit` | 12 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 12 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 12 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 12 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 12 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 12 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 12 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 12 |
| Atomaton Check | `api user` | 12 |
| Atomaton Check | `issue close` | 12 |
| Atomaton Check | `issue comment` | 12 |
| Atomaton Check | `release download` | 12 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 9 |
| Atomaton Check | `api repos/:repo/commits/bd4d5af383d65ab4c1e101dc64c147ce5be09888/check-runs` | 2 |
| Atomaton Check | `api repos/:repo/commits/196ab363df28cfc087fead001cd1b5f799a9ad25/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/30bdc046f7706991e89aa4a37477610d9c524808/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/484e13b17d5b7036eaf4f726ad555336dcde3784/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/5d2385c2d6cf4ca00e426c0ae551dd6948296b3d/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/65edbd6545a613a0c34f2d052e572724e765deb9/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/772e016802c205db893f861c7a66baeeeeac144d/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/a9d0e766b9e6621dc5134ec209ec924c64749a45/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/b8a8916a77d31ae48bea5c057093e1c526cee914/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/bd3480c3668f1153cdabc0232a1403be77453e7e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ca831f537311a9350cf58e3f04e28066553577d0/check-runs` | 1 |
| **Atomaton Runner** | (all) | 2028 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 472 |
| Atomaton Runner | `api graphql` | 258 |
| Atomaton Runner | `run list` | 258 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 235 |
| Atomaton Runner | `pr view` | 158 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 66 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 65 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 60 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 43 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 42 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 41 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 39 |
| Atomaton Runner | `api rate_limit` | 32 |
| Atomaton Runner | `pr list` | 30 |
| Atomaton Runner | `workflow run` | 25 |
| Atomaton Runner | `api repos/:repo/collaborators` | 21 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 17 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 17 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 12 |
| Atomaton Runner | `api repos/:repo/commits/ca831f537311a9350cf58e3f04e28066553577d0/check-runs` | 11 |
| Atomaton Runner | `api repos/:repo/commits/65edbd6545a613a0c34f2d052e572724e765deb9/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/compare/main...ca831f537311a9350cf58e3f04e28066553577d0` | 7 |
| Atomaton Runner | `api repos/:repo/commits/30bdc046f7706991e89aa4a37477610d9c524808/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/484e13b17d5b7036eaf4f726ad555336dcde3784/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/4bc0f9086d71a4a6ff74aad58a29cd8245084403/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/772e016802c205db893f861c7a66baeeeeac144d/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/196ab363df28cfc087fead001cd1b5f799a9ad25/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/3389cbec3384c434b2fac588858b043e34905f01/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...65edbd6545a613a0c34f2d052e572724e765deb9` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Runner | `label create` | 5 |
| Atomaton Runner | `api repos/:repo/commits/bd3480c3668f1153cdabc0232a1403be77453e7e/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/fbffa0f87da8579af5ef40695c2dfb9ab6090ed8/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...3389cbec3384c434b2fac588858b043e34905f01` | 4 |
| Atomaton Runner | `api repos/:repo/commits/1f112180cb1caa1a825cb24354452ba26d670e8e/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/c27862b5c6b88caf70bba4e831017ed7f5817e62/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...196ab363df28cfc087fead001cd1b5f799a9ad25` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...30bdc046f7706991e89aa4a37477610d9c524808` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...484e13b17d5b7036eaf4f726ad555336dcde3784` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...4bc0f9086d71a4a6ff74aad58a29cd8245084403` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...772e016802c205db893f861c7a66baeeeeac144d` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...fbffa0f87da8579af5ef40695c2dfb9ab6090ed8` | 3 |
| Atomaton Runner | `issue comment` | 3 |
| Atomaton Runner | `pr create` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...1f112180cb1caa1a825cb24354452ba26d670e8e` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...bd3480c3668f1153cdabc0232a1403be77453e7e` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...c27862b5c6b88caf70bba4e831017ed7f5817e62` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2259` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Runner | `pr edit` | 2 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 1 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/bd4d5af383d65ab4c1e101dc64c147ce5be09888/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Runner | `api repos/:repo/pulls` | 1 |
| Atomaton Runner | `issue view` | 1 |
| **Atomaton Patrol** | (all) | 827 |
| Atomaton Patrol | `api graphql` | 240 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 218 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 179 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 51 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 43 |
| Atomaton Patrol | `pr view` | 15 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 9 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Patrol | `label create` | 5 |
| Atomaton Patrol | `run list` | 5 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/196ab363df28cfc087fead001cd1b5f799a9ad25/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/30bdc046f7706991e89aa4a37477610d9c524808/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/484e13b17d5b7036eaf4f726ad555336dcde3784/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/bd3480c3668f1153cdabc0232a1403be77453e7e/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/bd4d5af383d65ab4c1e101dc64c147ce5be09888/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/4bc0f9086d71a4a6ff74aad58a29cd8245084403/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/772e016802c205db893f861c7a66baeeeeac144d/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |
| Atomaton Patrol | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 735 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 90 |
| Atomaton Validate PR | `api graphql` | 80 |
| Atomaton Validate PR | `pr view` | 80 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 74 |
| Atomaton Validate PR | `run list` | 64 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 45 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 33 |
| Atomaton Validate PR | `workflow run` | 31 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 27 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 27 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 25 |
| Atomaton Validate PR | `workflow view` | 16 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 14 |
| Atomaton Validate PR | `release download` | 10 |
| Atomaton Validate PR | `api repos/:repo/commits/1f112180cb1caa1a825cb24354452ba26d670e8e/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/bd4d5af383d65ab4c1e101dc64c147ce5be09888/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/65edbd6545a613a0c34f2d052e572724e765deb9/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/3389cbec3384c434b2fac588858b043e34905f01/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/413b403022851dd86d6d140b33871d3b4ba1ac66/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/c27862b5c6b88caf70bba4e831017ed7f5817e62/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/ca831f537311a9350cf58e3f04e28066553577d0/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/dcea7ebb5914d68c65bac1fd6a438809e62e40d5/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/fbffa0f87da8579af5ef40695c2dfb9ab6090ed8/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/b0ce1026df54bb7f29f53d1fed53cc53ee013178...bd4d5af383d65ab4c1e101dc64c147ce5be09888` | 6 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/32702ba9ff6b5da544d38d6887a754353f25ebef/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/484e13b17d5b7036eaf4f726ad555336dcde3784/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/772e016802c205db893f861c7a66baeeeeac144d/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/b8a8916a77d31ae48bea5c057093e1c526cee914/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/091e24ee0948b616b7fb574a5adebbd0759f31f5/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/196ab363df28cfc087fead001cd1b5f799a9ad25/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/30bdc046f7706991e89aa4a37477610d9c524808/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/5d2385c2d6cf4ca00e426c0ae551dd6948296b3d/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/a9d0e766b9e6621dc5134ec209ec924c64749a45/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/bd3480c3668f1153cdabc0232a1403be77453e7e/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...30bdc046f7706991e89aa4a37477610d9c524808` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...484e13b17d5b7036eaf4f726ad555336dcde3784` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...bd3480c3668f1153cdabc0232a1403be77453e7e` | 2 |
| Atomaton Validate PR | `issue comment` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/091e24ee0948b616b7fb574a5adebbd0759f31f5/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...091e24ee0948b616b7fb574a5adebbd0759f31f5` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...196ab363df28cfc087fead001cd1b5f799a9ad25` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...091e24ee0948b616b7fb574a5adebbd0759f31f5` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Manual Comment** | (all) | 208 |
| Atomaton Manual Comment | `api graphql` | 73 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 34 |
| Atomaton Manual Comment | `run list` | 33 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 19 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 8 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 7 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 3 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` | 2 |
| Atomaton Manual Comment | `pr list` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/jobs/:n/logs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `issue view` | 1 |
| Atomaton Manual Comment | `label create` | 1 |
| **Atomaton Entry** | (all) | 105 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 35 |
| Atomaton Entry | `api graphql` | 21 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 15 |
| Atomaton Entry | `run list` | 9 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Entry | `pr list` | 3 |
| Atomaton Entry | `api rate_limit` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators` | 2 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2274` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Entry | `api repos/:repo/pulls/:n` | 1 |
| Atomaton Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Entry | `issue comment` | 1 |
| Atomaton Entry | `issue view` | 1 |
| Atomaton Entry | `label create` | 1 |
| Atomaton Entry | `pr create` | 1 |
| Atomaton Entry | `workflow run` | 1 |
| **Atomaton PR Closed** | (all) | 51 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 14 |
| Atomaton PR Closed | `api graphql` | 12 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 9 |
| Atomaton PR Closed | `pr view` | 6 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton PR Closed | `workflow run` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/091e24ee0948b616b7fb574a5adebbd0759f31f5/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/b8a8916a77d31ae48bea5c057093e1c526cee914/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/c27862b5c6b88caf70bba4e831017ed7f5817e62/check-runs` | 1 |
| **Atomaton Deploy** | (all) | 8 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 4 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/aee3133b4087e3432101339d65dad54d9b02b620...bdf9c1e151c21c2fb1d0670699cd91f854b745ef` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/bdf9c1e151c21c2fb1d0670699cd91f854b745ef...39fe20796595d3bc91a8ff739c79c41a1dd7dfed` | 1 |
| **Atomaton PR Entry** | (all) | 4 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton PR Entry | `pr view` | 1 |
| Atomaton PR Entry | `run list` | 1 |
| Atomaton PR Entry | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 2 |
| Atomaton Deploy Entry | `workflow run` | 2 |

Total: 8953 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 01:00 | 69 | 9697 | 1141 | Atomaton Validate PR: 402, Atomaton PR Closed: 112, Atomaton Check: 4459, Atomaton Deploy: 12, Atomaton Runner: 2619, Atomaton Deploy Entry: 3, Atomaton Patrol: 1910, Atomaton Manual Comment: 178, Atomaton New Release: 2 |
| 2026-12-24 02:00 | 79 | 8509 | 1103 | Atomaton Validate PR: 481, Atomaton Manual Comment: 26, Atomaton PR Closed: 53, Atomaton Deploy: 16, Atomaton Runner: 2295, Atomaton New Release: 2, Atomaton Check: 3671, Atomaton Deploy Entry: 3, Atomaton Patrol: 1947, Atomaton PR Entry: 15 |
| 2026-12-24 03:00 | 95 | 10618 | 1158 | Atomaton Validate PR: 622, Atomaton Manual Comment: 191, Atomaton PR Closed: 59, Atomaton Check: 5269, Atomaton Deploy: 12, Atomaton Deploy Entry: 3, Atomaton Runner: 2631, Atomaton Patrol: 1806, Atomaton Entry: 1, Atomaton New Release: 3, Atomaton Update: 17, Atomaton PR Entry: 4 |
| 2026-12-24 04:00 | 104 | 9789 | 1316 | Atomaton Validate PR: 385, Atomaton Manual Comment: 1163, Atomaton PR Closed: 29, Atomaton Sub-Issue Closed: 112, Atomaton Entry: 101, Atomaton Check: 3348, Atomaton Runner: 3267, Atomaton Deploy: 15, Atomaton Deploy Entry: 2, Atomaton Patrol: 1353, Atomaton Run Watch: 8, Atomaton New Release: 2, Atomaton PR Entry: 4 |
| 2026-12-24 05:00 | 98 | 11289 | 978 | Atomaton Validate PR: 595, Atomaton Manual Comment: 487, Atomaton Entry: 124, Atomaton PR Closed: 75, Atomaton Check: 6637, Atomaton Deploy Entry: 4, Atomaton Deploy: 16, Atomaton Patrol: 1321, Atomaton Runner: 2005, Atomaton Update: 18, Atomaton New Release: 3, Atomaton PR Entry: 4 |
| 2026-12-24 06:00 | 47 | 2447 | 261 | Atomaton Manual Comment: 9, Atomaton Validate PR: 383, Atomaton Runner: 975, Atomaton Check: 835, Atomaton Entry: 102, Atomaton Patrol: 121, Atomaton PR Closed: 22 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51523682368#1** |  |  | 8 | 1 |  |  |
| 51523682368 | Atomaton Validate PR / validate | `api repos/:repo/commits/c27862b5c6b88caf70bba4e831017ed7f5817e62/check-runs` | 2 |  |  |  |
| 51523682368 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51523682368 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51523682368 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51523682368 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51523682368 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51523682368 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51523642334#1** |  |  | 7 | 1 |  |  |
| 51523642334 | Atomaton Validate PR / validate | `api repos/:repo/commits/3389cbec3384c434b2fac588858b043e34905f01/check-runs` | 2 |  |  |  |
| 51523642334 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51523642334 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51523642334 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51523642334 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51523642334 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51523783058#1** |  |  | 0 | 0 |  |  |
| **51524024099#1** |  |  | 0 | 0 |  |  |
| **51523972076#1** |  |  | 8 | 1 |  |  |
| 51523972076 | Atomaton Validate PR / validate | `api repos/:repo/commits/dcea7ebb5914d68c65bac1fd6a438809e62e40d5/check-runs` | 2 |  |  |  |
| 51523972076 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51523972076 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51523972076 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51523972076 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51523972076 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51523972076 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51524110408#1** |  |  | 0 | 0 |  |  |
| **51524269731#1** |  |  | 0 | 0 |  |  |
| **51524783391#1** |  |  | 121 | 0 | 130 | 16 |
| 51524783391 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51524783391 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 110 |  |  |  |
| 51524783391 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 5 |  |  |  |
| 51524783391 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51524783391 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51524783391 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51524978531#1** |  |  | 36 | 7 |  |  |
| 51524978531 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51524978531 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51524978531 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51524978531 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51524978531 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51524978531 | Atomaton Validate PR / validate | `api repos/:repo/commits/3389cbec3384c434b2fac588858b043e34905f01/check-runs` | 2 |  |  |  |
| 51524978531 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51524978531 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51524978531 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51524978531 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51524978531 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51525106473#1** |  |  | 7 | 1 |  |  |
| 51525106473 | Atomaton Validate PR / validate | `api repos/:repo/commits/dcea7ebb5914d68c65bac1fd6a438809e62e40d5/check-runs` | 2 |  |  |  |
| 51525106473 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51525106473 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51525106473 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51525106473 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51525106473 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51525165081#1** |  |  | 7 | 1 |  |  |
| 51525165081 | Atomaton Validate PR / validate | `api repos/:repo/commits/413b403022851dd86d6d140b33871d3b4ba1ac66/check-runs` | 2 |  |  |  |
| 51525165081 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51525165081 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51525165081 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51525165081 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51525165081 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51525219908#1** |  |  | 37 | 7 |  |  |
| 51525219908 | Atomaton Validate PR / validate | `api graphql` | 8 |  |  |  |
| 51525219908 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51525219908 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51525219908 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51525219908 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51525219908 | Atomaton Validate PR / validate | `api repos/:repo/commits/fbffa0f87da8579af5ef40695c2dfb9ab6090ed8/check-runs` | 2 |  |  |  |
| 51525219908 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51525219908 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51525219908 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51525219908 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51525219908 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51525340555#1** |  |  | 17 | 2 |  |  |
| 51525340555 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51525340555 | Atomaton Validate PR / validate | `api graphql` | 2 |  |  |  |
| 51525340555 | Atomaton Validate PR / validate | `api repos/:repo/commits/1f112180cb1caa1a825cb24354452ba26d670e8e/check-runs` | 2 |  |  |  |
| 51525340555 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51525340555 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51525340555 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51525340555 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51525340555 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51525340555 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51525340555 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51525373516#1** |  |  | 22 | 5 |  |  |
| 51525373516 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51525373516 | Atomaton Validate PR / validate | `api graphql` | 4 |  |  |  |
| 51525373516 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51525373516 | Atomaton Validate PR / validate | `api repos/:repo/commits/32702ba9ff6b5da544d38d6887a754353f25ebef/check-runs` | 2 |  |  |  |
| 51525373516 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51525373516 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51525373516 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51525373516 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51525373516 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51525373516 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51525381722#1** |  |  | 35 | 7 |  |  |
| 51525381722 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51525381722 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51525381722 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51525381722 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51525381722 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51525381722 | Atomaton Validate PR / validate | `api repos/:repo/commits/1f112180cb1caa1a825cb24354452ba26d670e8e/check-runs` | 2 |  |  |  |
| 51525381722 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51525381722 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51525381722 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51525381722 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51525427689#1** |  |  | 35 | 7 |  |  |
| 51525427689 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51525427689 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51525427689 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51525427689 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51525427689 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51525427689 | Atomaton Validate PR / validate | `api repos/:repo/commits/c27862b5c6b88caf70bba4e831017ed7f5817e62/check-runs` | 2 |  |  |  |
| 51525427689 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51525427689 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51525427689 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51525427689 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51525427689 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51525734084#1** |  |  | 35 | 7 |  |  |
| 51525734084 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51525734084 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51525734084 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51525734084 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51525734084 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51525734084 | Atomaton Validate PR / validate | `api repos/:repo/commits/c27862b5c6b88caf70bba4e831017ed7f5817e62/check-runs` | 2 |  |  |  |
| 51525734084 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51525734084 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51525734084 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51525734084 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51525836644#1** |  |  | 21 | 5 |  |  |
| 51525836644 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51525836644 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51525836644 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51525836644 | Atomaton Validate PR / validate | `api repos/:repo/commits/413b403022851dd86d6d140b33871d3b4ba1ac66/check-runs` | 2 |  |  |  |
| 51525836644 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51525836644 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51525836644 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51525836644 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51525836644 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51525836644 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51525937596#1** |  |  | 21 | 5 |  |  |
| 51525937596 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51525937596 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51525937596 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51525937596 | Atomaton Validate PR / validate | `api repos/:repo/commits/dcea7ebb5914d68c65bac1fd6a438809e62e40d5/check-runs` | 2 |  |  |  |
| 51525937596 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51525937596 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51525937596 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51525937596 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51525937596 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51525937596 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51526855019#1** |  |  | 22 | 2 |  |  |
| 51526855019 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51526855019 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51526855019 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/c27862b5c6b88caf70bba4e831017ed7f5817e62/check-runs` | 1 |  |  |  |
| 51526855019 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51526855019 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51526855019 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51526855019 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 5 |  |  |  |
| 51526855019 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51526855019 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51526855019 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51526855019 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| 51526855019 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |
