# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,422 | 2.6% | 48 | 4,724 | 7 | 8.2 |
| Last 30 days | 5,020 | 3.5% | 95 | 5,108 | 9 | 10.0 |
| Last year | 5,854 | 4.2% | 114 | 10,246 | 9 | 11.0 |
| All time | 5,854 | 4.2% | 114 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,608 |
| `failed` | 180 |
| `stopped` | 38 |
| `context_limit` | 28 |

## Last 7 days

859 sessions.

**Ran to an end without a report:** 204 of 845 sessions whose last run the core recorded as `completed` — 24.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**781,458,603 tokens** over 1,296 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 1,273 of 1,296 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 363,863 | 1,338,740 | 3,600,761 | 9,592,390 | 781,458,603 |
| messages per session | 54 | 147 | 283 | 345 | 61,036 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 295 | 34.3% |
| `reviewer` | 291 | 33.9% |
| `atomaton` | 204 | 23.7% |
| `architect` | 69 | 8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,092 | 363 | 128 | 4.5% |
| `read` | 4,433 | 99 | 3 | 2.2% |
| `grep` | 2,859 | 235 | 7 | 8.2% |
| `check_merge_readiness` | 959 | 41 | 2 | 4.3% |
| `edit` | 725 | 17 | 0 | 2.3% |
| `get_issue_comments` | 618 | 16 | 2 | 2.6% |
| `commit_and_push` | 599 | 64 | 4 | 10.7% |
| `load_skill` | 584 | 14 | 1 | 2.4% |
| `create_pr` | 479 | 133 | 2 | 27.8% |
| `merge_base_into_branch` | 426 | 62 | 9 | 14.6% |
| `get_issue` | 425 | 4 | 0 | 0.9% |
| `list_workflow_runs` | 393 | 19 | 0 | 4.8% |
| `get_pr` | 365 | 8 | 1 | 2.2% |
| `get_pr_diff` | 348 | 2 | 0 | 0.6% |
| `search_issues` | 280 | 0 | 0 | 0% |
| `get_workflow_run` | 262 | 9 | 3 | 3.4% |
| `request_close_issue` | 254 | 4 | 0 | 1.6% |
| `get_job_log` | 243 | 7 | 1 | 2.9% |
| `delegate` | 241 | 1 | 0 | 0.4% |
| `get_check_runs` | 205 | 12 | 0 | 5.9% |
| `merge_pr` | 198 | 2 | 0 | 1% |
| `fetch` | 183 | 9 | 0 | 4.9% |
| `get_branch` | 180 | 5 | 1 | 2.8% |
| `update_pr` | 159 | 6 | 0 | 3.8% |
| `write` | 153 | 3 | 0 | 2% |
| `search_code` | 149 | 0 | 0 | 0% |
| `create_sub_issue` | 148 | 7 | 1 | 4.7% |
| `glob` | 116 | 3 | 0 | 2.6% |
| `launch_sub_agent` | 102 | 15 | 1 | 14.7% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `delegate_large` | 87 | 0 | 0 | 0% |
| `delegate_readonly_large` | 77 | 0 | 0 | 0% |
| `list_prs` | 68 | 0 | 0 | 0% |
| `list` | 66 | 2 | 0 | 3% |
| `get_pr_reviews` | 50 | 0 | 0 | 0% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 26 | 4 | 0 | 15.4% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 4 | 0 | 33.3% |
| `get_issue_family` | 11 | 0 | 0 | 0% |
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
| `other` | 5,484 | 67.8% |
| `edit` | 1,361 | 16.8% |
| `open` | 628 | 7.8% |
| `search` | 410 | 5.1% |
| `verify` | 209 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 368 | 63% |
| `conventions` | 184 | 31.5% |
| `invariant-shape` | 23 | 3.9% |
| `reference-repos` | 4 | 0.7% |
| `screenshot` | 2 | 0.3% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,009 sessions.

**Ran to an end without a report:** 532 of 1,956 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,036,987,917 tokens** over 2,445 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.6% of that prompt was served from cache**, over the 2,420 of 2,445 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,200 | 2,823,411 | 9,293,897 | 35,882,108 | 3,036,987,917 |
| messages per session | 83 | 223 | 338 | 598 | 207,047 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 712 | 35.4% |
| `engineer` | 681 | 33.9% |
| `atomaton` | 522 | 26% |
| `architect` | 86 | 4.3% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,718 | 1,013 | 560 | 2.8% |
| `read` | 22,063 | 248 | 20 | 1.1% |
| `grep` | 11,520 | 343 | 26 | 3% |
| `edit` | 5,848 | 141 | 1 | 2.4% |
| `load_skill` | 1,844 | 15 | 3 | 0.8% |
| `check_merge_readiness` | 1,817 | 51 | 2 | 2.8% |
| `get_issue_comments` | 1,635 | 17 | 4 | 1% |
| `fetch` | 1,498 | 105 | 1 | 7% |
| `commit_and_push` | 1,382 | 121 | 5 | 8.8% |
| `get_pr` | 1,368 | 14 | 4 | 1% |
| `get_issue` | 1,268 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,233 | 51 | 0 | 4.1% |
| `create_pr` | 1,032 | 197 | 3 | 19.1% |
| `get_pr_diff` | 862 | 3 | 0 | 0.3% |
| `write` | 817 | 13 | 0 | 1.6% |
| `get_branch` | 754 | 9 | 1 | 1.2% |
| `request_close_issue` | 641 | 8 | 0 | 1.2% |
| `glob` | 629 | 3 | 1 | 0.5% |
| `list` | 628 | 6 | 0 | 1% |
| `search_issues` | 550 | 1 | 0 | 0.2% |
| `merge_pr` | 541 | 4 | 0 | 0.7% |
| `merge_base_into_branch` | 519 | 74 | 9 | 14.3% |
| `get_pr_reviews` | 499 | 1 | 0 | 0.2% |
| `search_code` | 417 | 0 | 2 | 0% |
| `list_workflow_runs` | 393 | 19 | 0 | 4.8% |
| `update_pr` | 385 | 26 | 0 | 6.8% |
| `create_sub_issue` | 321 | 12 | 2 | 3.7% |
| `delegate` | 304 | 3 | 0 | 1% |
| `get_workflow_run` | 264 | 9 | 3 | 3.4% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `get_job_log` | 245 | 9 | 1 | 3.7% |
| `launch_sub_agent` | 206 | 17 | 1 | 8.3% |
| `list_prs` | 187 | 0 | 4 | 0% |
| `create_root_issue` | 134 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 121 | 3 | 0 | 2.5% |
| `search_remote_code` | 119 | 34 | 0 | 28.6% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate_readonly_large` | 106 | 0 | 0 | 0% |
| `sync_branch` | 70 | 23 | 0 | 32.9% |
| `list_issues` | 52 | 2 | 0 | 3.8% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `get_issue_family` | 11 | 0 | 0 | 0% |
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
| `other` | 26,384 | 71.9% |
| `edit` | 4,354 | 11.9% |
| `search` | 2,954 | 8% |
| `open` | 1,802 | 4.9% |
| `verify` | 1,224 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 897 | 48.6% |
| `conventions` | 867 | 47% |
| `invariant-shape` | 39 | 2.1% |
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

2,332 sessions.

**Ran to an end without a report:** 594 of 2,266 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,171,433,009 tokens** over 2,854 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,827 of 2,854 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 636,598 | 3,242,947 | 11,486,057 | 73,718,100 | 4,171,433,009 |
| messages per session | 88 | 235 | 398 | 731 | 260,608 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 847 | 36.3% |
| `engineer` | 788 | 33.8% |
| `atomaton` | 602 | 25.8% |
| `architect` | 87 | 3.7% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,295 | 1,185 | 683 | 2.6% |
| `read` | 28,555 | 282 | 20 | 1% |
| `grep` | 16,501 | 455 | 46 | 2.8% |
| `edit` | 8,081 | 179 | 1 | 2.2% |
| `fetch` | 2,559 | 203 | 1 | 7.9% |
| `check_merge_readiness` | 2,039 | 51 | 2 | 2.5% |
| `get_issue_comments` | 1,997 | 17 | 14 | 0.9% |
| `load_skill` | 1,945 | 24 | 3 | 1.2% |
| `get_pr` | 1,733 | 23 | 4 | 1.3% |
| `get_issue` | 1,635 | 19 | 7 | 1.2% |
| `commit_and_push` | 1,590 | 131 | 5 | 8.2% |
| `get_check_runs` | 1,588 | 64 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,214 | 255 | 3 | 21% |
| `write` | 1,022 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_pr_diff` | 1,005 | 6 | 0 | 0.6% |
| `get_branch` | 967 | 9 | 1 | 0.9% |
| `glob` | 961 | 4 | 2 | 0.4% |
| `request_close_issue` | 753 | 9 | 0 | 1.2% |
| `search_issues` | 684 | 1 | 3 | 0.1% |
| `merge_pr` | 612 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 524 | 74 | 9 | 14.1% |
| `search_code` | 469 | 0 | 2 | 0% |
| `list_workflow_runs` | 393 | 19 | 0 | 4.8% |
| `update_pr` | 385 | 26 | 0 | 6.8% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 333 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 264 | 9 | 3 | 3.4% |
| `list_prs` | 255 | 0 | 4 | 0% |
| `get_job_log` | 245 | 9 | 1 | 3.7% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 129 | 3 | 0 | 2.3% |
| `delegate_readonly_large` | 113 | 0 | 3 | 0% |
| `sync_branch` | 86 | 30 | 0 | 34.9% |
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
| `get_issue_family` | 11 | 0 | 0 | 0% |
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
| `other` | 33,231 | 73.4% |
| `edit` | 5,027 | 11.1% |
| `search` | 3,491 | 7.7% |
| `open` | 2,075 | 4.6% |
| `verify` | 1,471 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 897 | 41.6% |
| `conventions` | 867 | 40.2% |
| `project/conventions` | 241 | 11.2% |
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
| `visual-design` | 3 | 0.1% |
| `screenshot` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,461 sessions.

**Ran to an end without a report:** 594 of 2,266 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 129 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,171,433,009 tokens** over 2,854 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,827 of 2,854 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 636,598 | 3,242,947 | 11,486,057 | 73,718,100 | 4,171,433,009 |
| messages per session | 83 | 232 | 397 | 731 | 261,175 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 881 | 35.8% |
| `reviewer` | 858 | 34.9% |
| `atomaton` | 626 | 25.4% |
| `architect` | 87 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,295 | 1,185 | 683 | 2.6% |
| `read` | 28,555 | 282 | 20 | 1% |
| `grep` | 16,501 | 455 | 46 | 2.8% |
| `edit` | 8,081 | 179 | 1 | 2.2% |
| `fetch` | 2,559 | 203 | 1 | 7.9% |
| `check_merge_readiness` | 2,039 | 51 | 2 | 2.5% |
| `get_issue_comments` | 1,997 | 17 | 14 | 0.9% |
| `load_skill` | 1,945 | 24 | 3 | 1.2% |
| `get_pr` | 1,733 | 23 | 4 | 1.3% |
| `get_issue` | 1,635 | 19 | 7 | 1.2% |
| `commit_and_push` | 1,590 | 131 | 5 | 8.2% |
| `get_check_runs` | 1,588 | 64 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,214 | 255 | 3 | 21% |
| `write` | 1,022 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_pr_diff` | 1,005 | 6 | 0 | 0.6% |
| `get_branch` | 967 | 9 | 1 | 0.9% |
| `glob` | 961 | 4 | 2 | 0.4% |
| `request_close_issue` | 753 | 9 | 0 | 1.2% |
| `search_issues` | 684 | 1 | 3 | 0.1% |
| `merge_pr` | 612 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 524 | 74 | 9 | 14.1% |
| `search_code` | 469 | 0 | 2 | 0% |
| `list_workflow_runs` | 393 | 19 | 0 | 4.8% |
| `update_pr` | 385 | 26 | 0 | 6.8% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 333 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 264 | 9 | 3 | 3.4% |
| `list_prs` | 255 | 0 | 4 | 0% |
| `get_job_log` | 245 | 9 | 1 | 3.7% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 129 | 3 | 0 | 2.3% |
| `delegate_readonly_large` | 113 | 0 | 3 | 0% |
| `sync_branch` | 86 | 30 | 0 | 34.9% |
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
| `get_issue_family` | 11 | 0 | 0 | 0% |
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
| `other` | 33,231 | 73.4% |
| `edit` | 5,027 | 11.1% |
| `search` | 3,491 | 7.7% |
| `open` | 2,075 | 4.6% |
| `verify` | 1,471 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 897 | 41.6% |
| `conventions` | 867 | 40.2% |
| `project/conventions` | 241 | 11.2% |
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
| **Atomaton Check** | (all) | 5303 |
| Atomaton Check | `run list` | 1927 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1314 |
| Atomaton Check | `api graphql` | 462 |
| Atomaton Check | `api repos/:repo/issues/:n` | 327 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 281 |
| Atomaton Check | `issue list` | 273 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 104 |
| Atomaton Check | `pr list` | 104 |
| Atomaton Check | `api repos/:repo/collaborators` | 91 |
| Atomaton Check | `issue create` | 91 |
| Atomaton Check | `workflow run` | 40 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 33 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 26 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 26 |
| Atomaton Check | `pr view` | 24 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 14 |
| Atomaton Check | `issue comment` | 14 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 13 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 13 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 13 |
| Atomaton Check | `issue close` | 13 |
| Atomaton Check | `api rate_limit` | 11 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 11 |
| Atomaton Check | `release download` | 11 |
| Atomaton Check | `api user` | 10 |
| Atomaton Check | `api repos/:repo/commits/0abf6e571d64826a152cd9cb9152391af58b35eb/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/24074f420e1136bbe3d725d223cb0b4b27777964/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/4df50baae334038f5d9649dfba5c246a92762db5/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/5dc55f9c824a810a5109884695d754c03b286e2b/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/68724cdb17cd46051a33b9bfd41c78dbcbbd4c8a/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/7cc8f406f8b6e79808e36b53f641188b5ce2509c/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/9144146b27f2a59cbdaf0452fe81bf700dec226f/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/a378745129143a49d8d97452c09cea3d2303d038/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/adc05be1e7d8800bc67e62df8e758685b52be1f7/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/b67622fb46f83dfbaf8048c77a2059cc014fefec/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/cac599aa269d00f57f5fd138aa1b7859ce42dd40/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/d04b06dc7f5851dbf797f3793865ca79cc136af5/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/git/ref/heads/atomaton/issue-2076` | 1 |
| Atomaton Check | `api repos/:repo/releases/latest` | 1 |
| Atomaton Check | `issue edit` | 1 |
| Atomaton Check | `label create` | 1 |
| **Atomaton Runner** | (all) | 3685 |
| Atomaton Runner | `api graphql` | 945 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 732 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 415 |
| Atomaton Runner | `run list` | 415 |
| Atomaton Runner | `pr view` | 207 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 102 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 71 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 68 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 60 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 57 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 56 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 55 |
| Atomaton Runner | `api rate_limit` | 54 |
| Atomaton Runner | `pr list` | 41 |
| Atomaton Runner | `api repos/:repo/collaborators` | 30 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 30 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 30 |
| Atomaton Runner | `workflow run` | 28 |
| Atomaton Runner | `issue comment` | 13 |
| Atomaton Runner | `api repos/:repo/commits/24074f420e1136bbe3d725d223cb0b4b27777964/check-runs` | 12 |
| Atomaton Runner | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 12 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2076` | 12 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2183` | 12 |
| Atomaton Runner | `label create` | 12 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 11 |
| Atomaton Runner | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 10 |
| Atomaton Runner | `api repos/:repo/commits/7cc8f406f8b6e79808e36b53f641188b5ce2509c/check-runs` | 9 |
| Atomaton Runner | `issue view` | 9 |
| Atomaton Runner | `api repos/:repo/pulls` | 8 |
| Atomaton Runner | `api repos/:repo/commits/44280eccf7d4e1693d326c997d18f3850e3b0476/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2076...dc87fea52640f19f4de15360909d24808ff949f3` | 7 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...24074f420e1136bbe3d725d223cb0b4b27777964` | 7 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-1872` | 7 |
| Atomaton Runner | `api repos/:repo/commits/4df50baae334038f5d9649dfba5c246a92762db5/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/adc05be1e7d8800bc67e62df8e758685b52be1f7/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/5dc55f9c824a810a5109884695d754c03b286e2b/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/c58a8b04c7fe7fcaed794595eda762d5df28da4e/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...7cc8f406f8b6e79808e36b53f641188b5ce2509c` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...84f6c6eb53ee689a9d7b3023546208e01bf802f9` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 5 |
| Atomaton Runner | `api repos/:repo/commits/d04b06dc7f5851dbf797f3793865ca79cc136af5/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1872...44280eccf7d4e1693d326c997d18f3850e3b0476` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...5dc55f9c824a810a5109884695d754c03b286e2b` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/0abf6e571d64826a152cd9cb9152391af58b35eb/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/5f25b82d4caddc648ecd9939dcac063784fafb10/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/cac599aa269d00f57f5fd138aa1b7859ce42dd40/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...4df50baae334038f5d9649dfba5c246a92762db5` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...adc05be1e7d8800bc67e62df8e758685b52be1f7` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...c58a8b04c7fe7fcaed794595eda762d5df28da4e` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...cac599aa269d00f57f5fd138aa1b7859ce42dd40` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...d04b06dc7f5851dbf797f3793865ca79cc136af5` | 3 |
| Atomaton Runner | `issue close` | 3 |
| Atomaton Runner | `pr merge` | 3 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2255` | 2 |
| Atomaton Runner | `api repos/:repo/commits/release/v0.45.33/check-runs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...0abf6e571d64826a152cd9cb9152391af58b35eb` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...5f25b82d4caddc648ecd9939dcac063784fafb10` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1898` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1999` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2084` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2202` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2259` | 2 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` | 1 |
| Atomaton Runner | `api repos/:repo/actions/workflows/release.yml/runs` | 1 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-1872` | 1 |
| Atomaton Runner | `api repos/:repo/commits/68724cdb17cd46051a33b9bfd41c78dbcbbd4c8a/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/7cc8f40/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/81e695ccb21625905d06802a54dddf0d8d7a584b/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/8f705791/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/a378745129143a49d8d97452c09cea3d2303d038/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/adc05be/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...68724cdb17cd46051a33b9bfd41c78dbcbbd4c8a` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...a378745129143a49d8d97452c09cea3d2303d038` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2190` | 1 |
| Atomaton Runner | `api repos/:repo/git/ref/heads/atomaton/issue-2076` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-1898` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2084` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2190` | 1 |
| Atomaton Runner | `api repos/:repo/issues` | 1 |
| Atomaton Runner | `issue create` | 1 |
| Atomaton Runner | `issue list` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| Atomaton Runner | `workflow view` | 1 |
| **Atomaton Patrol** | (all) | 1537 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 482 |
| Atomaton Patrol | `api graphql` | 462 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 149 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 124 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 119 |
| Atomaton Patrol | `pr view` | 26 |
| Atomaton Patrol | `run list` | 21 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 18 |
| Atomaton Patrol | `label create` | 18 |
| Atomaton Patrol | `api rate_limit` | 14 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 13 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 8 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 6 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 6 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 5 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 4 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 3 |
| Atomaton Patrol | `workflow run` | 3 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/44280eccf7d4e1693d326c997d18f3850e3b0476/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/81cdbe3c1b651b4743a47cc528901a6d24982200/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/adc05be1e7d8800bc67e62df8e758685b52be1f7/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/c58a8b04c7fe7fcaed794595eda762d5df28da4e/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2076` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-pr-entry.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/24074f420e1136bbe3d725d223cb0b4b27777964/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/4df50baae334038f5d9649dfba5c246a92762db5/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/5dc55f9c824a810a5109884695d754c03b286e2b/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/7cc8f406f8b6e79808e36b53f641188b5ce2509c/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/cac599aa269d00f57f5fd138aa1b7859ce42dd40/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-2076...dc87fea52640f19f4de15360909d24808ff949f3` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1872` | 1 |
| Atomaton Patrol | `issue comment` | 1 |
| **Atomaton Manual Comment** | (all) | 669 |
| Atomaton Manual Comment | `api graphql` | 221 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 134 |
| Atomaton Manual Comment | `run list` | 83 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 75 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 25 |
| Atomaton Manual Comment | `issue view` | 24 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 10 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 10 |
| Atomaton Manual Comment | `api rate_limit` | 8 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Manual Comment | `pr list` | 8 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 7 |
| Atomaton Manual Comment | `label create` | 7 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 6 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 5 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 5 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Manual Comment | `issue comment` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Manual Comment | `workflow run` | 3 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1888` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2060` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/jobs/:n/logs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/actions/workflows/atomaton-patrol.yml/runs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2190` | 1 |
| Atomaton Manual Comment | `issue list` | 1 |
| Atomaton Manual Comment | `pr create` | 1 |
| **Atomaton Validate PR** | (all) | 610 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 78 |
| Atomaton Validate PR | `run list` | 72 |
| Atomaton Validate PR | `api graphql` | 69 |
| Atomaton Validate PR | `pr view` | 66 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 55 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 32 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 28 |
| Atomaton Validate PR | `workflow run` | 22 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 19 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 19 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 17 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 11 |
| Atomaton Validate PR | `workflow view` | 11 |
| Atomaton Validate PR | `release download` | 9 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/7cc8f406f8b6e79808e36b53f641188b5ce2509c/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/d04b06dc7f5851dbf797f3793865ca79cc136af5/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/5dc55f9c824a810a5109884695d754c03b286e2b/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/compare/c31136cf770ebee216c1f6228b4a121662af1390...dc87fea52640f19f4de15360909d24808ff949f3` | 5 |
| Atomaton Validate PR | `issue comment` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/0abf6e571d64826a152cd9cb9152391af58b35eb/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/24074f420e1136bbe3d725d223cb0b4b27777964/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/4df50baae334038f5d9649dfba5c246a92762db5/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/5f25b82d4caddc648ecd9939dcac063784fafb10/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/68724cdb17cd46051a33b9bfd41c78dbcbbd4c8a/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/9144146b27f2a59cbdaf0452fe81bf700dec226f/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/a378745129143a49d8d97452c09cea3d2303d038/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/adc05be1e7d8800bc67e62df8e758685b52be1f7/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/cac599aa269d00f57f5fd138aa1b7859ce42dd40/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/cfc827d856fba2c758d8702badec7cb8aa5bf7e8...adc05be1e7d8800bc67e62df8e758685b52be1f7` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/d651686535df894fe5416a984036792705877091...84f6c6eb53ee689a9d7b3023546208e01bf802f9` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/f8103acae497644a25514552ade947053d424347...24074f420e1136bbe3d725d223cb0b4b27777964` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/c58a8b04c7fe7fcaed794595eda762d5df28da4e/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/cfc827d856fba2c758d8702badec7cb8aa5bf7e8...c58a8b04c7fe7fcaed794595eda762d5df28da4e` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2076` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2183` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 112 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 75 |
| Atomaton Sub-Issue Closed | `api graphql` | 18 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 11 |
| Atomaton Sub-Issue Closed | `pr list` | 3 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2060` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2202` | 1 |
| Atomaton Sub-Issue Closed | `issue comment` | 1 |
| **Atomaton PR Closed** | (all) | 52 |
| Atomaton PR Closed | `api graphql` | 17 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 13 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 9 |
| Atomaton PR Closed | `pr view` | 4 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton PR Closed | `workflow run` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/5dc55f9c824a810a5109884695d754c03b286e2b/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/9144146b27f2a59cbdaf0452fe81bf700dec226f/check-runs` | 1 |
| Atomaton PR Closed | `issue comment` | 1 |
| **Atomaton Deploy** | (all) | 8 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 4 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/8f705791c5439adfa848f03207bbb14e9ccde3ca...8f13394c0ce381720ec92f62a67bfde58ab2c27f` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/b0ce1026df54bb7f29f53d1fed53cc53ee013178...8f705791c5439adfa848f03207bbb14e9ccde3ca` | 1 |
| **Atomaton Run Watch** | (all) | 8 |
| Atomaton Run Watch | `api graphql` | 3 |
| Atomaton Run Watch | `api rate_limit` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 1 |
| **Atomaton PR Entry** | (all) | 4 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton PR Entry | `pr view` | 1 |
| Atomaton PR Entry | `run list` | 1 |
| Atomaton PR Entry | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 2 |
| Atomaton Deploy Entry | `workflow run` | 2 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Entry** | (all) | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 1 |

Total: 11993 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-23 23:00 | 157 | 16871 | 1874 | Atomaton Validate PR: 955, Atomaton PR Closed: 140, Atomaton Manual Comment: 529, Atomaton Check: 7565, Atomaton Deploy: 45, Atomaton Runner: 5231, Atomaton Deploy Entry: 9, Atomaton Patrol: 2376, Atomaton New Release: 3, Atomaton Update: 18 |
| 2026-12-24 00:00 | 118 | 13954 | 4231 | Atomaton Manual Comment: 404, Atomaton Sub-Issue Closed: 3720, Atomaton PR Closed: 73, Atomaton Validate PR: 469, Atomaton Check: 4994, Atomaton Runner: 2151, Atomaton Deploy: 16, Atomaton PR Entry: 5, Atomaton Deploy Entry: 4, Atomaton Patrol: 2099, Atomaton New Release: 3, Atomaton Update: 16 |
| 2026-12-24 01:00 | 69 | 9697 | 1141 | Atomaton Validate PR: 402, Atomaton PR Closed: 112, Atomaton Check: 4459, Atomaton Deploy: 12, Atomaton Runner: 2619, Atomaton Deploy Entry: 3, Atomaton Patrol: 1910, Atomaton Manual Comment: 178, Atomaton New Release: 2 |
| 2026-12-24 02:00 | 79 | 8509 | 1103 | Atomaton Validate PR: 481, Atomaton Manual Comment: 26, Atomaton PR Closed: 53, Atomaton Deploy: 16, Atomaton Runner: 2295, Atomaton New Release: 2, Atomaton Check: 3671, Atomaton Deploy Entry: 3, Atomaton Patrol: 1947, Atomaton PR Entry: 15 |
| 2026-12-24 03:00 | 95 | 10618 | 1158 | Atomaton Validate PR: 622, Atomaton Manual Comment: 191, Atomaton PR Closed: 59, Atomaton Check: 5269, Atomaton Deploy: 12, Atomaton Deploy Entry: 3, Atomaton Runner: 2631, Atomaton Patrol: 1806, Atomaton Entry: 1, Atomaton New Release: 3, Atomaton Update: 17, Atomaton PR Entry: 4 |
| 2026-12-24 04:00 | 66 | 6894 | 782 | Atomaton Validate PR: 301, Atomaton Manual Comment: 632, Atomaton PR Closed: 22, Atomaton Sub-Issue Closed: 112, Atomaton Entry: 1, Atomaton Check: 2930, Atomaton Runner: 2152, Atomaton Deploy: 4, Atomaton Deploy Entry: 1, Atomaton Patrol: 729, Atomaton Run Watch: 8, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51508264697#1** |  |  | 22 | 4 |  |  |
| 51508264697 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51508264697 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51508264697 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51508264697 | Atomaton Validate PR / validate | `api repos/:repo/commits/68724cdb17cd46051a33b9bfd41c78dbcbbd4c8a/check-runs` | 2 |  |  |  |
| 51508264697 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51508264697 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51508264697 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51508264697 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51508264697 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51508264697 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51508264697 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| **51507188283#1** |  |  | 136 | 34 | 131 | 94 |
| 51507188283 | Atomaton Runner / run | `run list` | 33 |  |  |  |
| 51507188283 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51507188283 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51507188283 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51507188283 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51507188283 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 7 |  |  |  |
| 51507188283 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 7 |  |  |  |
| 51507188283 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51507188283 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51507188283 | Atomaton Runner / run | `api repos/:repo/commits/0abf6e571d64826a152cd9cb9152391af58b35eb/check-runs` | 3 |  |  |  |
| 51507188283 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51507188283 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51507188283 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51507188283 | Atomaton Runner / run | `api repos/:repo/compare/main...0abf6e571d64826a152cd9cb9152391af58b35eb` | 2 |  |  |  |
| 51507188283 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51507188283 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51507188283 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51507188283 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51507188283 | Atomaton Runner / run | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 1 |  |  |  |
| 51507188283 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51507188283 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| **51508459515#1** |  |  | 439 | 2 |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `run list` | 150 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 101 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `api graphql` | 35 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 26 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `issue list` | 21 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `pr list` | 8 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `issue create` | 7 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `api user` | 1 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `issue close` | 1 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `pr view` | 1 |  |  |  |
| 51508459515 | Atomaton Check / checks-w1 | `release download` | 1 |  |  |  |
| 51508459515 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51508459515 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51508459515 | Atomaton Check / signal-validation | `api repos/:repo/commits/b67622fb46f83dfbaf8048c77a2059cc014fefec/check-runs` | 1 |  |  |  |
| 51508459515 | Atomaton Check / launch-gate | `api graphql` | 12 |  |  |  |
| 51508459515 | Atomaton Check / launch-gate | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 51508459515 | Atomaton Check / launch-gate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51508459515 | Atomaton Check / launch-gate | `api repos/:repo/git/ref/heads/atomaton/issue-2076` | 1 |  |  |  |
| 51508459515 | Atomaton Check / launch-gate | `issue comment` | 1 |  |  |  |
| 51508459515 | Atomaton Check / launch-gate | `issue edit` | 1 |  |  |  |
| 51508459515 | Atomaton Check / launch-gate | `label create` | 1 |  |  |  |
| 51508459515 | Atomaton Check / launch-gate | `workflow run` | 1 |  |  |  |
| **51508369806#1** |  |  | 8 | 1 |  |  |
| 51508369806 | Atomaton Validate PR / validate | `api repos/:repo/commits/0abf6e571d64826a152cd9cb9152391af58b35eb/check-runs` | 2 |  |  |  |
| 51508369806 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51508369806 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51508369806 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51508369806 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51508369806 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51508369806 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51508574945#1** |  |  | 121 | 13 | 58 | 35 |
| 51508574945 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51508574945 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51508574945 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51508574945 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51508574945 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51508574945 | Atomaton Manual Comment / run | `api graphql` | 58 |  |  |  |
| 51508574945 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51508574945 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 13 |  |  |  |
| 51508574945 | Atomaton Manual Comment / run | `run list` | 12 |  |  |  |
| 51508574945 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51508574945 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51508574945 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |  |
| 51508574945 | Atomaton Manual Comment / run | `label create` | 2 |  |  |  |
| 51508574945 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51508574945 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51508574945 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 1 |  |  |  |
| 51508574945 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51508574945 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51508574945 | Atomaton Manual Comment / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51508574945 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| **51507395950#1** |  |  | 124 | 14 | 130 | 89 |
| 51507395950 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 44 |  |  |  |
| 51507395950 | Atomaton Runner / run | `api graphql` | 33 |  |  |  |
| 51507395950 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51507395950 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51507395950 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51507395950 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51507395950 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51507395950 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51507395950 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51507395950 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51507395950 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 51507395950 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 1 |  |  |  |
| 51507395950 | Atomaton Runner / run | `api repos/:repo/git/ref/heads/atomaton/issue-2076` | 1 |  |  |  |
| 51507395950 | Atomaton Runner / run | `api repos/:repo/issues` | 1 |  |  |  |
| 51507395950 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51507395950 | Atomaton Runner / run | `issue create` | 1 |  |  |  |
| 51507395950 | Atomaton Runner / run | `issue list` | 1 |  |  |  |
| 51507395950 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51507395950 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| 51507395950 | Atomaton Runner / run | `workflow view` | 1 |  |  |  |
| **51508634958#1** |  |  | 9 | 1 |  |  |
| 51508634958 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51508634958 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51508634958 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51508634958 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51508634958 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51508677474#1** |  |  | 413 | 0 |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `run list` | 150 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 101 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `api graphql` | 35 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 26 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `issue list` | 21 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `pr list` | 8 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `issue create` | 7 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `api user` | 1 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `issue close` | 1 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `pr view` | 1 |  |  |  |
| 51508677474 | Atomaton Check / checks-w1 | `release download` | 1 |  |  |  |
| 51508677474 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51508677474 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51508677474 | Atomaton Check / signal-validation | `api repos/:repo/commits/0abf6e571d64826a152cd9cb9152391af58b35eb/check-runs` | 1 |  |  |  |
| 51508677474 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51508677474 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51508677474 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51508677474 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51508723201#1** |  |  | 8 | 1 |  |  |
| 51508723201 | Atomaton Validate PR / validate | `api repos/:repo/commits/5f25b82d4caddc648ecd9939dcac063784fafb10/check-runs` | 2 |  |  |  |
| 51508723201 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51508723201 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51508723201 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51508723201 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51508723201 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51508723201 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51506622358#1** |  |  | 135 | 27 | -832 | -603 |
| 51506622358 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 41 |  |  |  |
| 51506622358 | Atomaton Runner / run | `run list` | 18 |  |  |  |
| 51506622358 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51506622358 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51506622358 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51506622358 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 6 |  |  |  |
| 51506622358 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51506622358 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51506622358 | Atomaton Runner / run | `api repos/:repo/commits/5f25b82d4caddc648ecd9939dcac063784fafb10/check-runs` | 3 |  |  |  |
| 51506622358 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51506622358 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51506622358 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51506622358 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51506622358 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51506622358 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51506622358 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51506622358 | Atomaton Runner / run | `api repos/:repo/compare/main...5f25b82d4caddc648ecd9939dcac063784fafb10` | 2 |  |  |  |
| 51506622358 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51506622358 | Atomaton Runner / run | `api repos/:repo/commits/4df50baae334038f5d9649dfba5c246a92762db5/check-runs` | 1 |  |  |  |
| 51506622358 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51506622358 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51506622358 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51509022322#1** |  |  | 408 | 0 |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `run list` | 150 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 101 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `api graphql` | 35 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 26 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `issue list` | 21 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `pr list` | 8 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `issue create` | 7 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `api user` | 1 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `issue close` | 1 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `pr view` | 1 |  |  |  |
| 51509022322 | Atomaton Check / checks-w1 | `release download` | 1 |  |  |  |
| 51509022322 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51509022322 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| **51508904746#1** |  |  | 7 | 1 |  |  |
| 51508904746 | Atomaton Validate PR / validate | `api repos/:repo/commits/5f25b82d4caddc648ecd9939dcac063784fafb10/check-runs` | 2 |  |  |  |
| 51508904746 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51508904746 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51508904746 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51508904746 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51508904746 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51509400484#1** |  |  | 8 | 1 | 1 | 0 |
| 51509400484 | Atomaton Run Watch / watch | `api graphql` | 3 |  |  |  |
| 51509400484 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |  |  |
| 51509400484 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51509400484 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| **51509345925#1** |  |  | 21 | 5 |  |  |
| 51509345925 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51509345925 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51509345925 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51509345925 | Atomaton Validate PR / validate | `api repos/:repo/commits/a378745129143a49d8d97452c09cea3d2303d038/check-runs` | 2 |  |  |  |
| 51509345925 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51509345925 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51509345925 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51509345925 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51509345925 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51509345925 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51509581820#1** |  |  | 36 | 7 |  |  |
| 51509581820 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51509581820 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51509581820 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51509581820 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51509581820 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51509581820 | Atomaton Validate PR / validate | `api repos/:repo/commits/d04b06dc7f5851dbf797f3793865ca79cc136af5/check-runs` | 2 |  |  |  |
| 51509581820 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51509581820 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51509581820 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51509581820 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51509581820 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51509709200#1** |  |  | 9 | 1 |  |  |
| 51509709200 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51509709200 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51509709200 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51509709200 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51509709200 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51510308724#1** |  |  | 26 | 1 |  |  |
| 51510308724 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2202` | 1 |  |  |  |
| 51510308724 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51510308724 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51510308724 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51510308724 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51510308724 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51510308724 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51510308724 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51510308724 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51510308724 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51510308724 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51510308724 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51510308724 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51510307383#1** |  |  | 2 | 0 |  |  |
| 51510307383 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51510307383 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51510332807#1** |  |  | 67 | 0 | 69 | 11 |
| 51510332807 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 60 |  |  |  |
| 51510332807 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |  |  |
| 51510332807 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51510332807 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| **51510356548#1** |  |  | 36 | 7 |  |  |
| 51510356548 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51510356548 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51510356548 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51510356548 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51510356548 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51510356548 | Atomaton Validate PR / validate | `api repos/:repo/commits/0abf6e571d64826a152cd9cb9152391af58b35eb/check-runs` | 2 |  |  |  |
| 51510356548 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51510356548 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51510356548 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51510356548 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51510356548 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
