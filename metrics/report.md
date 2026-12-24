# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,528 | 2.9% | 53 | 4,724 | 7 | 8.5 |
| Last 30 days | 5,184 | 3.6% | 96 | 5,108 | 9 | 10.0 |
| Last year | 6,018 | 4.3% | 114 | 10,246 | 9 | 11.0 |
| All time | 6,018 | 4.3% | 114 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,760 |
| `failed` | 183 |
| `stopped` | 39 |
| `context_limit` | 36 |

## Last 7 days

865 sessions.

**Ran to an end without a report:** 213 of 849 sessions whose last run the core recorded as `completed` — 25.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**805,447,948 tokens** over 1,319 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 1,296 of 1,319 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 371,851 | 1,338,740 | 3,525,719 | 9,592,390 | 805,447,948 |
| messages per session | 55 | 150 | 283 | 345 | 62,751 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 299 | 34.6% |
| `reviewer` | 295 | 34.1% |
| `atomaton` | 203 | 23.5% |
| `architect` | 68 | 7.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,248 | 366 | 132 | 4.4% |
| `read` | 4,594 | 100 | 3 | 2.2% |
| `grep` | 2,904 | 235 | 7 | 8.1% |
| `check_merge_readiness` | 1,010 | 41 | 2 | 4.1% |
| `edit` | 705 | 16 | 0 | 2.3% |
| `get_issue_comments` | 638 | 16 | 2 | 2.5% |
| `commit_and_push` | 614 | 65 | 4 | 10.6% |
| `load_skill` | 608 | 13 | 1 | 2.1% |
| `create_pr` | 478 | 128 | 2 | 26.8% |
| `merge_base_into_branch` | 467 | 61 | 9 | 13.1% |
| `get_issue` | 439 | 4 | 0 | 0.9% |
| `list_workflow_runs` | 409 | 20 | 1 | 4.9% |
| `get_pr` | 391 | 9 | 1 | 2.3% |
| `get_pr_diff` | 371 | 2 | 0 | 0.5% |
| `search_issues` | 279 | 0 | 0 | 0% |
| `get_workflow_run` | 272 | 9 | 3 | 3.3% |
| `request_close_issue` | 257 | 4 | 0 | 1.6% |
| `get_job_log` | 247 | 7 | 1 | 2.8% |
| `delegate` | 238 | 1 | 0 | 0.4% |
| `get_check_runs` | 212 | 13 | 0 | 6.1% |
| `merge_pr` | 195 | 2 | 0 | 1% |
| `get_branch` | 187 | 5 | 1 | 2.7% |
| `fetch` | 174 | 9 | 0 | 5.2% |
| `update_pr` | 164 | 6 | 0 | 3.7% |
| `write` | 152 | 3 | 0 | 2% |
| `create_sub_issue` | 146 | 7 | 1 | 4.8% |
| `search_code` | 142 | 0 | 0 | 0% |
| `glob` | 118 | 3 | 0 | 2.5% |
| `launch_sub_agent` | 100 | 15 | 1 | 15% |
| `delegate_large` | 95 | 0 | 0 | 0% |
| `create_root_issue` | 86 | 0 | 0 | 0% |
| `delegate_readonly_large` | 78 | 0 | 0 | 0% |
| `list_prs` | 73 | 0 | 1 | 0% |
| `list` | 66 | 2 | 0 | 3% |
| `get_pr_reviews` | 52 | 0 | 0 | 0% |
| `delegate_readonly` | 47 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 28 | 4 | 0 | 14.3% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `get_issue_family` | 15 | 0 | 0 | 0% |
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
| `other` | 5,605 | 68% |
| `edit` | 1,402 | 17% |
| `open` | 630 | 7.6% |
| `search` | 398 | 4.8% |
| `verify` | 213 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 384 | 63.2% |
| `conventions` | 191 | 31.4% |
| `invariant-shape` | 23 | 3.8% |
| `reference-repos` | 4 | 0.7% |
| `screenshot` | 3 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,036 sessions.

**Ran to an end without a report:** 542 of 1,981 sessions whose last run the core recorded as `completed` — 27.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,072,760,506 tokens** over 2,506 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.6% of that prompt was served from cache**, over the 2,481 of 2,506 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 568,999 | 2,790,441 | 9,217,315 | 35,882,108 | 3,072,760,506 |
| messages per session | 83 | 222 | 338 | 598 | 209,890 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 724 | 35.6% |
| `engineer` | 693 | 34% |
| `atomaton` | 525 | 25.8% |
| `architect` | 86 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,033 | 1,019 | 565 | 2.8% |
| `read` | 22,303 | 250 | 20 | 1.1% |
| `grep` | 11,617 | 347 | 26 | 3% |
| `edit` | 5,853 | 141 | 1 | 2.4% |
| `check_merge_readiness` | 1,885 | 51 | 2 | 2.7% |
| `load_skill` | 1,871 | 14 | 3 | 0.7% |
| `get_issue_comments` | 1,658 | 17 | 4 | 1% |
| `fetch` | 1,501 | 106 | 1 | 7.1% |
| `commit_and_push` | 1,409 | 122 | 5 | 8.7% |
| `get_pr` | 1,398 | 15 | 4 | 1.1% |
| `get_issue` | 1,287 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,242 | 52 | 0 | 4.2% |
| `create_pr` | 1,045 | 197 | 3 | 18.9% |
| `get_pr_diff` | 888 | 3 | 0 | 0.3% |
| `write` | 818 | 13 | 0 | 1.6% |
| `get_branch` | 762 | 9 | 1 | 1.2% |
| `request_close_issue` | 651 | 8 | 0 | 1.2% |
| `glob` | 631 | 3 | 1 | 0.5% |
| `list` | 628 | 6 | 0 | 1% |
| `merge_base_into_branch` | 561 | 73 | 9 | 13% |
| `search_issues` | 553 | 1 | 0 | 0.2% |
| `merge_pr` | 545 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 501 | 1 | 0 | 0.2% |
| `search_code` | 419 | 0 | 2 | 0% |
| `list_workflow_runs` | 412 | 20 | 1 | 4.9% |
| `update_pr` | 391 | 26 | 0 | 6.6% |
| `create_sub_issue` | 321 | 12 | 2 | 3.7% |
| `delegate` | 303 | 3 | 0 | 1% |
| `get_workflow_run` | 278 | 9 | 3 | 3.2% |
| `get_job_log` | 251 | 9 | 1 | 3.6% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 206 | 17 | 1 | 8.3% |
| `list_prs` | 193 | 0 | 5 | 0% |
| `create_root_issue` | 134 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 131 | 3 | 0 | 2.3% |
| `search_remote_code` | 119 | 34 | 0 | 28.6% |
| `delegate_readonly` | 108 | 0 | 0 | 0% |
| `delegate_readonly_large` | 108 | 0 | 0 | 0% |
| `sync_branch` | 72 | 23 | 0 | 31.9% |
| `list_issues` | 52 | 2 | 0 | 3.8% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `get_issue_family` | 15 | 0 | 0 | 0% |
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
| `other` | 26,603 | 71.8% |
| `edit` | 4,421 | 11.9% |
| `search` | 2,959 | 8% |
| `open` | 1,818 | 4.9% |
| `verify` | 1,232 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 914 | 48.9% |
| `conventions` | 876 | 46.8% |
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

2,359 sessions.

**Ran to an end without a report:** 604 of 2,291 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,207,205,598 tokens** over 2,915 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,888 of 2,915 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 629,744 | 3,190,299 | 11,424,370 | 73,718,100 | 4,207,205,598 |
| messages per session | 88 | 235 | 398 | 731 | 263,451 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 859 | 36.4% |
| `engineer` | 800 | 33.9% |
| `atomaton` | 605 | 25.6% |
| `architect` | 87 | 3.7% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,610 | 1,191 | 688 | 2.6% |
| `read` | 28,795 | 284 | 20 | 1% |
| `grep` | 16,598 | 459 | 46 | 2.8% |
| `edit` | 8,086 | 179 | 1 | 2.2% |
| `fetch` | 2,562 | 204 | 1 | 8% |
| `check_merge_readiness` | 2,107 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,020 | 17 | 14 | 0.8% |
| `load_skill` | 1,972 | 23 | 3 | 1.2% |
| `get_pr` | 1,763 | 24 | 4 | 1.4% |
| `get_issue` | 1,654 | 19 | 7 | 1.1% |
| `commit_and_push` | 1,617 | 132 | 5 | 8.2% |
| `get_check_runs` | 1,597 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,227 | 255 | 3 | 20.8% |
| `get_pr_diff` | 1,031 | 6 | 0 | 0.6% |
| `write` | 1,023 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_branch` | 975 | 9 | 1 | 0.9% |
| `glob` | 963 | 4 | 2 | 0.4% |
| `request_close_issue` | 763 | 9 | 0 | 1.2% |
| `search_issues` | 687 | 1 | 3 | 0.1% |
| `merge_pr` | 616 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 593 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 566 | 73 | 9 | 12.9% |
| `search_code` | 471 | 0 | 2 | 0% |
| `list_workflow_runs` | 412 | 20 | 1 | 4.9% |
| `update_pr` | 391 | 26 | 0 | 6.6% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 278 | 9 | 3 | 3.2% |
| `list_prs` | 261 | 0 | 5 | 0% |
| `get_job_log` | 251 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 139 | 3 | 0 | 2.2% |
| `delegate_readonly` | 137 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 115 | 0 | 3 | 0% |
| `sync_branch` | 88 | 30 | 0 | 34.1% |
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
| `get_issue_family` | 15 | 0 | 0 | 0% |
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
| `other` | 33,450 | 73.3% |
| `edit` | 5,094 | 11.2% |
| `search` | 3,496 | 7.7% |
| `open` | 2,091 | 4.6% |
| `verify` | 1,479 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 914 | 41.9% |
| `conventions` | 876 | 40.1% |
| `project/conventions` | 241 | 11% |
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

2,489 sessions.

**Ran to an end without a report:** 604 of 2,291 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 130 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,207,205,598 tokens** over 2,915 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,888 of 2,915 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 629,744 | 3,190,299 | 11,424,370 | 73,718,100 | 4,207,205,598 |
| messages per session | 83 | 232 | 397 | 731 | 264,044 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 893 | 35.9% |
| `reviewer` | 871 | 35% |
| `atomaton` | 629 | 25.3% |
| `architect` | 87 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,610 | 1,191 | 688 | 2.6% |
| `read` | 28,795 | 284 | 20 | 1% |
| `grep` | 16,598 | 459 | 46 | 2.8% |
| `edit` | 8,086 | 179 | 1 | 2.2% |
| `fetch` | 2,562 | 204 | 1 | 8% |
| `check_merge_readiness` | 2,107 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,020 | 17 | 14 | 0.8% |
| `load_skill` | 1,972 | 23 | 3 | 1.2% |
| `get_pr` | 1,763 | 24 | 4 | 1.4% |
| `get_issue` | 1,654 | 19 | 7 | 1.1% |
| `commit_and_push` | 1,617 | 132 | 5 | 8.2% |
| `get_check_runs` | 1,597 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,227 | 255 | 3 | 20.8% |
| `get_pr_diff` | 1,031 | 6 | 0 | 0.6% |
| `write` | 1,023 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_branch` | 975 | 9 | 1 | 0.9% |
| `glob` | 963 | 4 | 2 | 0.4% |
| `request_close_issue` | 763 | 9 | 0 | 1.2% |
| `search_issues` | 687 | 1 | 3 | 0.1% |
| `merge_pr` | 616 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 593 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 566 | 73 | 9 | 12.9% |
| `search_code` | 471 | 0 | 2 | 0% |
| `list_workflow_runs` | 412 | 20 | 1 | 4.9% |
| `update_pr` | 391 | 26 | 0 | 6.6% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 278 | 9 | 3 | 3.2% |
| `list_prs` | 261 | 0 | 5 | 0% |
| `get_job_log` | 251 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 139 | 3 | 0 | 2.2% |
| `delegate_readonly` | 137 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 115 | 0 | 3 | 0% |
| `sync_branch` | 88 | 30 | 0 | 34.1% |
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
| `get_issue_family` | 15 | 0 | 0 | 0% |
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
| `other` | 33,450 | 73.3% |
| `edit` | 5,094 | 11.2% |
| `search` | 3,496 | 7.7% |
| `open` | 2,091 | 4.6% |
| `verify` | 1,479 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 914 | 41.9% |
| `conventions` | 876 | 40.1% |
| `project/conventions` | 241 | 11% |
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
| **Atomaton Check** | (all) | 1286 |
| Atomaton Check | `run list` | 475 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 327 |
| Atomaton Check | `api graphql` | 105 |
| Atomaton Check | `api repos/:repo/issues/:n` | 78 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 66 |
| Atomaton Check | `issue list` | 63 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 24 |
| Atomaton Check | `pr list` | 24 |
| Atomaton Check | `api repos/:repo/collaborators` | 21 |
| Atomaton Check | `issue create` | 21 |
| Atomaton Check | `workflow run` | 10 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 9 |
| Atomaton Check | `pr view` | 7 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 6 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 6 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Check | `api rate_limit` | 3 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 3 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 3 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 3 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 3 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 3 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Check | `api user` | 3 |
| Atomaton Check | `issue close` | 3 |
| Atomaton Check | `issue comment` | 3 |
| Atomaton Check | `release download` | 3 |
| Atomaton Check | `api repos/:repo/commits/3a4d94efe58e2308b02a7fcaba7fcaec7867e07c/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/5083df38a108ea1675bca6ea843febbae853b332/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/7903b928cc22a8a37a81679dc21c7bba4e7f806c/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/7e0a9614d131a5bf526b69b3c65deee8699bb2ff/check-runs` | 1 |
| **Atomaton Runner** | (all) | 1124 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 283 |
| Atomaton Runner | `api graphql` | 188 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 135 |
| Atomaton Runner | `run list` | 120 |
| Atomaton Runner | `pr view` | 76 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 31 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 29 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 27 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 25 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 19 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 19 |
| Atomaton Runner | `api rate_limit` | 18 |
| Atomaton Runner | `pr list` | 14 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 12 |
| Atomaton Runner | `api repos/:repo/collaborators` | 10 |
| Atomaton Runner | `api repos/:repo/commits/3a4d94efe58e2308b02a7fcaba7fcaec7867e07c/check-runs` | 9 |
| Atomaton Runner | `workflow run` | 9 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 7 |
| Atomaton Runner | `label create` | 7 |
| Atomaton Runner | `api repos/:repo/commits/167b9cab5c32283c0505438fbda3a9294b0db938/check-runs` | 6 |
| Atomaton Runner | `issue view` | 6 |
| Atomaton Runner | `api repos/:repo/commits/7e0a9614d131a5bf526b69b3c65deee8699bb2ff/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...3a4d94efe58e2308b02a7fcaba7fcaec7867e07c` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...7e0a9614d131a5bf526b69b3c65deee8699bb2ff` | 4 |
| Atomaton Runner | `api repos/:repo/commits/7903b928cc22a8a37a81679dc21c7bba4e7f806c/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/7dcd56c299ad4ae4bab26a64afdfe4dbfde48d09/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/a52bea5150b0a502969f8c856e7f2cb22fa16a3e/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...167b9cab5c32283c0505438fbda3a9294b0db938` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...a52bea5150b0a502969f8c856e7f2cb22fa16a3e` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...7903b928cc22a8a37a81679dc21c7bba4e7f806c` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...7dcd56c299ad4ae4bab26a64afdfe4dbfde48d09` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2267` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/1f112180cb1caa1a825cb24354452ba26d670e8e/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/bd3480c3668f1153cdabc0232a1403be77453e7e/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1937` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2247` | 1 |
| Atomaton Runner | `api repos/:repo/pulls` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| **Atomaton Patrol** | (all) | 591 |
| Atomaton Patrol | `api graphql` | 205 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 174 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 91 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 36 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 23 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 8 |
| Atomaton Patrol | `pr view` | 6 |
| Atomaton Patrol | `run list` | 6 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/3a4d94efe58e2308b02a7fcaba7fcaec7867e07c/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/7903b928cc22a8a37a81679dc21c7bba4e7f806c/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Patrol | `label create` | 1 |
| Atomaton Patrol | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 359 |
| Atomaton Manual Comment | `api graphql` | 123 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 73 |
| Atomaton Manual Comment | `run list` | 38 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 33 |
| Atomaton Manual Comment | `pr list` | 29 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 21 |
| Atomaton Manual Comment | `issue comment` | 13 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 11 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 6 |
| Atomaton Manual Comment | `workflow run` | 4 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1946` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1947` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1961` | 1 |
| **Atomaton Validate PR** | (all) | 319 |
| Atomaton Validate PR | `pr view` | 42 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 35 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 23 |
| Atomaton Validate PR | `run list` | 20 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 16 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 16 |
| Atomaton Validate PR | `api graphql` | 15 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 15 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 14 |
| Atomaton Validate PR | `release download` | 13 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 12 |
| Atomaton Validate PR | `workflow run` | 11 |
| Atomaton Validate PR | `api repos/:repo/commits/7903b928cc22a8a37a81679dc21c7bba4e7f806c/check-runs` | 10 |
| Atomaton Validate PR | `api repos/:repo/commits/3a4d94efe58e2308b02a7fcaba7fcaec7867e07c/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/7dcd56c299ad4ae4bab26a64afdfe4dbfde48d09/check-runs` | 8 |
| Atomaton Validate PR | `workflow view` | 8 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/faeb4b9a8eda4f33befb92df1e165bae25ab1c08/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/5083df38a108ea1675bca6ea843febbae853b332/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/a13ba93950311b77808554a18f3f116b36e46b3e/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/compare/8cd03f7269d8c3bb9e639eb64d6d69737a89f959...5083df38a108ea1675bca6ea843febbae853b332` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/dafb989e095171cdf585e75b35df25ebb25648b4...7903b928cc22a8a37a81679dc21c7bba4e7f806c` | 4 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 4 |
| Atomaton Validate PR | `issue comment` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/7e0a9614d131a5bf526b69b3c65deee8699bb2ff/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/a13ba93950311b77808554a18f3f116b36e46b3e/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `pr merge` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/5083df38a108ea1675bca6ea843febbae853b332/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...5083df38a108ea1675bca6ea843febbae853b332` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...a13ba93950311b77808554a18f3f116b36e46b3e` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 289 |
| Atomaton Sub-Issue Closed | `api graphql` | 125 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 100 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 35 |
| Atomaton Sub-Issue Closed | `pr list` | 13 |
| Atomaton Sub-Issue Closed | `issue comment` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-10` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1792` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1935` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1937` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1946` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1947` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1961` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-390` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-430` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton Sub-Issue Closed | `issue close` | 1 |
| Atomaton Sub-Issue Closed | `workflow run` | 1 |
| **Atomaton PR Closed** | (all) | 34 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 9 |
| Atomaton PR Closed | `api graphql` | 6 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 6 |
| Atomaton PR Closed | `pr view` | 5 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/5083df38a108ea1675bca6ea843febbae853b332/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/7e0a9614d131a5bf526b69b3c65deee8699bb2ff/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Update** | (all) | 18 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/5083df38a108ea1675bca6ea843febbae853b332` | 1 |
| Atomaton Update | `issue comment` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 8 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 4 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/8cd03f7269d8c3bb9e639eb64d6d69737a89f959...40db3fbda9dbc9010f3f4f04aa854cbb8d7534d0` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/dafb989e095171cdf585e75b35df25ebb25648b4...8cd03f7269d8c3bb9e639eb64d6d69737a89f959` | 1 |
| **Atomaton New Release** | (all) | 3 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 2 |
| Atomaton Deploy Entry | `workflow run` | 2 |

Total: 4033 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 03:00 | 95 | 10618 | 1158 | Atomaton Validate PR: 622, Atomaton Manual Comment: 191, Atomaton PR Closed: 59, Atomaton Check: 5269, Atomaton Deploy: 12, Atomaton Deploy Entry: 3, Atomaton Runner: 2631, Atomaton Patrol: 1806, Atomaton Entry: 1, Atomaton New Release: 3, Atomaton Update: 17, Atomaton PR Entry: 4 |
| 2026-12-24 04:00 | 104 | 9789 | 1316 | Atomaton Validate PR: 385, Atomaton Manual Comment: 1163, Atomaton PR Closed: 29, Atomaton Sub-Issue Closed: 112, Atomaton Entry: 101, Atomaton Check: 3348, Atomaton Runner: 3267, Atomaton Deploy: 15, Atomaton Deploy Entry: 2, Atomaton Patrol: 1353, Atomaton Run Watch: 8, Atomaton New Release: 2, Atomaton PR Entry: 4 |
| 2026-12-24 05:00 | 98 | 11289 | 978 | Atomaton Validate PR: 595, Atomaton Manual Comment: 487, Atomaton Entry: 124, Atomaton PR Closed: 75, Atomaton Check: 6637, Atomaton Deploy Entry: 4, Atomaton Deploy: 16, Atomaton Patrol: 1321, Atomaton Runner: 2005, Atomaton Update: 18, Atomaton New Release: 3, Atomaton PR Entry: 4 |
| 2026-12-24 06:00 | 108 | 12159 | 1260 | Atomaton Manual Comment: 122, Atomaton Validate PR: 641, Atomaton Runner: 3461, Atomaton Check: 6239, Atomaton Entry: 102, Atomaton Patrol: 1509, Atomaton PR Closed: 67, Atomaton Deploy: 14, Atomaton Deploy Entry: 2, Atomaton New Release: 2 |
| 2026-12-24 07:00 | 81 | 8553 | 901 | Atomaton Validate PR: 445, Atomaton Runner: 2036, Atomaton Check: 4631, Atomaton Patrol: 1256, Atomaton PR Closed: 93, Atomaton Deploy: 24, Atomaton Deploy Entry: 5, Atomaton New Release: 2, Atomaton Manual Comment: 15, Atomaton Sub-Issue Closed: 46 |
| 2026-12-24 08:00 | 76 | 3769 | 381 | Atomaton PR Closed: 34, Atomaton Validate PR: 301, Atomaton Patrol: 591, Atomaton Deploy: 8, Atomaton Runner: 931, Atomaton Check: 1281, Atomaton Deploy Entry: 2, Atomaton Manual Comment: 357, Atomaton Sub-Issue Closed: 243, Atomaton Update: 18, Atomaton New Release: 3 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51546609452#1** |  |  | 7 | 1 |  |  |
| 51546609452 | Atomaton Validate PR / validate | `api repos/:repo/commits/7dcd56c299ad4ae4bab26a64afdfe4dbfde48d09/check-runs` | 2 |  |  |  |
| 51546609452 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51546609452 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51546609452 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51546609452 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51546609452 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51546727545#1** |  |  | 36 | 7 |  |  |
| 51546727545 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 12 |  |  |  |
| 51546727545 | Atomaton Manual Comment / parse | `api graphql` | 6 |  |  |  |
| 51546727545 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51546727545 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51546727545 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51546727545 | Atomaton Manual Comment / parse | `issue comment` | 3 |  |  |  |
| 51546727545 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51546727545 | Atomaton Manual Comment / parse | `pr list` | 1 |  |  |  |
| **51546660066#1** |  |  | 9 | 1 |  |  |
| 51546660066 | Atomaton Validate PR / validate | `api repos/:repo/commits/a13ba93950311b77808554a18f3f116b36e46b3e/check-runs` | 2 |  |  |  |
| 51546660066 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51546660066 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51546660066 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51546660066 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51546660066 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51546660066 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51546660066 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51546850231#1** |  |  | 129 | 0 | 44 | 28 |
| 51546850231 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51546850231 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 38 |  |  |  |
| 51546850231 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |  |  |
| 51546850231 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51546850231 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51546850231 | Atomaton Patrol / dashboard | `api graphql` | 81 |  |  |  |
| 51546850231 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51546709765#1** |  |  | 14 | 1 |  |  |
| 51546709765 | Atomaton Validate PR / machinery | `api repos/:repo/compare/dafb989e095171cdf585e75b35df25ebb25648b4...7903b928cc22a8a37a81679dc21c7bba4e7f806c` | 1 |  |  |  |
| 51546709765 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51546709765 | Atomaton Validate PR / validate | `api repos/:repo/commits/7903b928cc22a8a37a81679dc21c7bba4e7f806c/check-runs` | 2 |  |  |  |
| 51546709765 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51546709765 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51546709765 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51546709765 | Atomaton Validate PR / validate | `api repos/:repo/compare/dafb989e095171cdf585e75b35df25ebb25648b4...7903b928cc22a8a37a81679dc21c7bba4e7f806c` | 1 |  |  |  |
| 51546709765 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51546709765 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51546709765 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51546709765 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51546709765 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51547163395#1** |  |  | 12 | 1 |  |  |
| 51547163395 | Atomaton Manual Comment / parse | `api graphql` | 4 |  |  |  |
| 51547163395 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51547163395 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51547163395 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51547163395 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51547163395 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |  |
| 51547163395 | Atomaton Manual Comment / parse | `pr list` | 1 |  |  |  |
| **51547074339#1** |  |  | 7 | 1 |  |  |
| 51547074339 | Atomaton Validate PR / validate | `api repos/:repo/commits/7dcd56c299ad4ae4bab26a64afdfe4dbfde48d09/check-runs` | 2 |  |  |  |
| 51547074339 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51547074339 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51547074339 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51547074339 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51547074339 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51547141731#1** |  |  | 10 | 1 |  |  |
| 51547141731 | Atomaton Validate PR / validate | `api repos/:repo/commits/7903b928cc22a8a37a81679dc21c7bba4e7f806c/check-runs` | 2 |  |  |  |
| 51547141731 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51547141731 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51547141731 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51547141731 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51547141731 | Atomaton Validate PR / validate | `api repos/:repo/compare/dafb989e095171cdf585e75b35df25ebb25648b4...7903b928cc22a8a37a81679dc21c7bba4e7f806c` | 1 |  |  |  |
| 51547141731 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51547141731 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51547899477#1** |  |  | 2 | 0 |  |  |
| 51547899477 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51547899477 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51547899466#1** |  |  | 21 | 0 |  |  |
| 51547899466 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-390` | 1 |  |  |  |
| 51547899466 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51547899466 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51547899466 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51547899466 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51547899466 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51547899466 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51547899466 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51547899466 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51547899466 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51547899466 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51547899466 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51547981204#1** |  |  | 21 | 0 |  |  |
| 51547981204 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-430` | 1 |  |  |  |
| 51547981204 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51547981204 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51547981204 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51547981204 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51547981204 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51547981204 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51547981204 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51547981204 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51547981204 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51547981204 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51547981204 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51547982217#1** |  |  | 2 | 0 |  |  |
| 51547982217 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51547982217 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51548136313#1** |  |  | 46 | 1 |  |  |
| 51548136313 | Atomaton Manual Comment / parse | `api graphql` | 24 |  |  |  |
| 51548136313 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51548136313 | Atomaton Manual Comment / parse | `pr list` | 7 |  |  |  |
| 51548136313 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51548136313 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51548136313 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51548136313 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |  |
| **51548364050#1** |  |  | 9 | 1 |  |  |
| 51548364050 | Atomaton Validate PR / validate | `api repos/:repo/commits/faeb4b9a8eda4f33befb92df1e165bae25ab1c08/check-runs` | 2 |  |  |  |
| 51548364050 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51548364050 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51548364050 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51548364050 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51548364050 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51548364050 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51548364050 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51548635540#1** |  |  | 7 | 1 |  |  |
| 51548635540 | Atomaton Validate PR / validate | `api repos/:repo/commits/faeb4b9a8eda4f33befb92df1e165bae25ab1c08/check-runs` | 2 |  |  |  |
| 51548635540 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51548635540 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51548635540 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51548635540 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51548635540 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51548653359#1** |  |  | 38 | 9 |  |  |
| 51548653359 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 51548653359 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51548653359 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51548653359 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51548653359 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51548653359 | Atomaton Validate PR / validate | `api repos/:repo/commits/7dcd56c299ad4ae4bab26a64afdfe4dbfde48d09/check-runs` | 2 |  |  |  |
| 51548653359 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51548653359 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51548653359 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51548653359 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51548653359 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51549041824#1** |  |  | 13 | 1 |  |  |
| 51549041824 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51549041824 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51549041824 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51549041824 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51549041824 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51549041824 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51549041824 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51549041824 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51548862836#1** |  |  | 26 | 2 |  |  |
| 51548862836 | Atomaton Validate PR / validate | `api repos/:repo/commits/a13ba93950311b77808554a18f3f116b36e46b3e/check-runs` | 2 |  |  |  |
| 51548862836 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51548862836 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51548862836 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51548862836 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51548862836 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51548862836 | Atomaton Validate PR / validate | `api repos/:repo/commits/a13ba93950311b77808554a18f3f116b36e46b3e/statuses` | 1 |  |  |  |
| 51548862836 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51548862836 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51548862836 | Atomaton Validate PR / auto-merge | `pr view` | 3 |  |  |  |
| 51548862836 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51548862836 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51548862836 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/a13ba93950311b77808554a18f3f116b36e46b3e/check-runs` | 1 |  |  |  |
| 51548862836 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/a13ba93950311b77808554a18f3f116b36e46b3e/statuses` | 1 |  |  |  |
| 51548862836 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...a13ba93950311b77808554a18f3f116b36e46b3e` | 1 |  |  |  |
| 51548862836 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51548862836 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51548862836 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51548862836 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| 51548862836 | Atomaton Validate PR / auto-merge | `workflow run` | 1 |  |  |  |
| 51548862836 | Atomaton Validate PR / auto-merge | `workflow view` | 1 |  |  |  |
| **51548986895#1** |  |  | 25 | 6 |  |  |
| 51548986895 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51548986895 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51548986895 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51548986895 | Atomaton Validate PR / validate | `api repos/:repo/commits/7903b928cc22a8a37a81679dc21c7bba4e7f806c/check-runs` | 2 |  |  |  |
| 51548986895 | Atomaton Validate PR / validate | `api graphql` | 1 |  |  |  |
| 51548986895 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51548986895 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51548986895 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51548986895 | Atomaton Validate PR / validate | `api repos/:repo/compare/dafb989e095171cdf585e75b35df25ebb25648b4...7903b928cc22a8a37a81679dc21c7bba4e7f806c` | 1 |  |  |  |
| 51548986895 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51548986895 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51548986895 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51548986895 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51549100582#1** |  |  | 7 | 1 |  |  |
| 51549100582 | Atomaton Validate PR / validate | `api repos/:repo/commits/faeb4b9a8eda4f33befb92df1e165bae25ab1c08/check-runs` | 2 |  |  |  |
| 51549100582 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51549100582 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51549100582 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51549100582 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51549100582 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
