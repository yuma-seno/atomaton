# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,729 | 4.4% | 63 | 4,724 | 7 | 8.8 |
| Last 30 days | 5,455 | 4.3% | 96 | 5,108 | 9 | 10.1 |
| Last year | 6,289 | 4.8% | 116 | 10,246 | 9 | 11.1 |
| All time | 6,289 | 4.8% | 116 | 10,246 | 9 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,984 |
| `failed` | 185 |
| `context_limit` | 79 |
| `stopped` | 41 |

## Last 7 days

882 sessions.

**Ran to an end without a report:** 216 of 865 sessions whose last run the core recorded as `completed` — 25%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**846,192,668 tokens** over 1,319 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.4% of that prompt was served from cache**, over the 1,297 of 1,319 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 385,190 | 1,404,598 | 4,028,637 | 9,592,390 | 846,192,668 |
| messages per session | 59 | 149 | 283 | 345 | 66,178 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 313 | 35.5% |
| `engineer` | 305 | 34.6% |
| `atomaton` | 201 | 22.8% |
| `architect` | 63 | 7.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,571 | 380 | 135 | 4.4% |
| `read` | 5,031 | 100 | 3 | 2% |
| `grep` | 3,103 | 244 | 7 | 7.9% |
| `check_merge_readiness` | 1,044 | 41 | 2 | 3.9% |
| `edit` | 706 | 16 | 0 | 2.3% |
| `get_issue_comments` | 675 | 16 | 2 | 2.4% |
| `commit_and_push` | 633 | 65 | 4 | 10.3% |
| `load_skill` | 626 | 13 | 1 | 2.1% |
| `merge_base_into_branch` | 482 | 61 | 9 | 12.7% |
| `create_pr` | 474 | 124 | 2 | 26.2% |
| `get_issue` | 458 | 4 | 0 | 0.9% |
| `list_workflow_runs` | 423 | 20 | 1 | 4.7% |
| `get_pr` | 419 | 9 | 1 | 2.1% |
| `get_pr_diff` | 384 | 2 | 0 | 0.5% |
| `get_workflow_run` | 285 | 9 | 3 | 3.2% |
| `search_issues` | 278 | 0 | 0 | 0% |
| `request_close_issue` | 255 | 4 | 0 | 1.6% |
| `get_job_log` | 247 | 7 | 1 | 2.8% |
| `delegate` | 238 | 1 | 0 | 0.4% |
| `get_check_runs` | 217 | 13 | 0 | 6% |
| `get_branch` | 192 | 5 | 1 | 2.6% |
| `merge_pr` | 191 | 2 | 0 | 1% |
| `update_pr` | 182 | 6 | 0 | 3.3% |
| `fetch` | 178 | 10 | 0 | 5.6% |
| `create_sub_issue` | 140 | 7 | 1 | 5% |
| `write` | 140 | 3 | 0 | 2.1% |
| `search_code` | 133 | 0 | 0 | 0% |
| `glob` | 118 | 3 | 0 | 2.5% |
| `delegate_large` | 99 | 0 | 0 | 0% |
| `launch_sub_agent` | 95 | 15 | 1 | 15.8% |
| `delegate_readonly_large` | 89 | 0 | 0 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `list_prs` | 78 | 0 | 1 | 0% |
| `list` | 59 | 2 | 0 | 3.4% |
| `get_pr_reviews` | 53 | 0 | 0 | 0% |
| `delegate_readonly` | 44 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 29 | 4 | 0 | 13.8% |
| `list_issues` | 24 | 0 | 0 | 0% |
| `get_issue_family` | 19 | 0 | 0 | 0% |
| `search_remote_code` | 13 | 3 | 0 | 23.1% |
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
| `other` | 5,837 | 68.1% |
| `edit` | 1,499 | 17.5% |
| `open` | 628 | 7.3% |
| `search` | 393 | 4.6% |
| `verify` | 214 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 395 | 63.1% |
| `conventions` | 196 | 31.3% |
| `invariant-shape` | 26 | 4.2% |
| `reference-repos` | 4 | 0.6% |
| `screenshot` | 3 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,083 sessions.

**Ran to an end without a report:** 548 of 2,027 sessions whose last run the core recorded as `completed` — 27%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,127,853,803 tokens** over 2,546 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.5% of that prompt was served from cache**, over the 2,521 of 2,546 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 570,388 | 2,803,923 | 9,217,315 | 35,882,108 | 3,127,853,803 |
| messages per session | 84 | 221 | 338 | 598 | 214,421 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 750 | 36% |
| `engineer` | 707 | 33.9% |
| `atomaton` | 531 | 25.5% |
| `architect` | 87 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,460 | 1,034 | 569 | 2.8% |
| `read` | 22,825 | 250 | 20 | 1.1% |
| `grep` | 11,894 | 364 | 26 | 3.1% |
| `edit` | 5,862 | 141 | 1 | 2.4% |
| `check_merge_readiness` | 1,928 | 51 | 2 | 2.6% |
| `load_skill` | 1,900 | 14 | 3 | 0.7% |
| `get_issue_comments` | 1,698 | 17 | 4 | 1% |
| `fetch` | 1,505 | 107 | 1 | 7.1% |
| `commit_and_push` | 1,436 | 122 | 5 | 8.5% |
| `get_pr` | 1,426 | 15 | 4 | 1.1% |
| `get_issue` | 1,309 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,248 | 52 | 0 | 4.2% |
| `create_pr` | 1,055 | 197 | 3 | 18.7% |
| `get_pr_diff` | 903 | 3 | 0 | 0.3% |
| `write` | 820 | 13 | 0 | 1.6% |
| `get_branch` | 767 | 9 | 1 | 1.2% |
| `request_close_issue` | 658 | 8 | 0 | 1.2% |
| `glob` | 640 | 3 | 1 | 0.5% |
| `list` | 631 | 6 | 0 | 1% |
| `merge_base_into_branch` | 576 | 73 | 9 | 12.7% |
| `search_issues` | 566 | 1 | 0 | 0.2% |
| `merge_pr` | 549 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 502 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 427 | 20 | 1 | 4.7% |
| `search_code` | 420 | 0 | 2 | 0% |
| `update_pr` | 409 | 26 | 0 | 6.4% |
| `create_sub_issue` | 321 | 12 | 2 | 3.7% |
| `delegate` | 303 | 3 | 0 | 1% |
| `get_workflow_run` | 293 | 9 | 3 | 3.1% |
| `get_job_log` | 254 | 9 | 1 | 3.5% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 206 | 17 | 1 | 8.3% |
| `list_prs` | 198 | 0 | 5 | 0% |
| `delegate_large` | 136 | 3 | 0 | 2.2% |
| `create_root_issue` | 135 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 123 | 0 | 0 | 0% |
| `search_remote_code` | 121 | 34 | 0 | 28.1% |
| `delegate_readonly` | 110 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `get_issue_family` | 19 | 0 | 0 | 0% |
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
| `other` | 26,915 | 71.8% |
| `edit` | 4,528 | 12.1% |
| `search` | 2,961 | 7.9% |
| `open` | 1,821 | 4.9% |
| `verify` | 1,235 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 931 | 49% |
| `conventions` | 885 | 46.6% |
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

2,406 sessions.

**Ran to an end without a report:** 610 of 2,337 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,262,298,895 tokens** over 2,955 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 2,928 of 2,955 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 629,744 | 3,202,052 | 11,424,370 | 73,718,100 | 4,262,298,895 |
| messages per session | 89 | 234 | 397 | 731 | 267,982 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 885 | 36.8% |
| `engineer` | 814 | 33.8% |
| `atomaton` | 611 | 25.4% |
| `architect` | 88 | 3.7% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,037 | 1,206 | 692 | 2.6% |
| `read` | 29,317 | 284 | 20 | 1% |
| `grep` | 16,875 | 476 | 46 | 2.8% |
| `edit` | 8,095 | 179 | 1 | 2.2% |
| `fetch` | 2,566 | 205 | 1 | 8% |
| `check_merge_readiness` | 2,150 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,060 | 17 | 14 | 0.8% |
| `load_skill` | 2,001 | 23 | 3 | 1.1% |
| `get_pr` | 1,791 | 24 | 4 | 1.3% |
| `get_issue` | 1,676 | 19 | 7 | 1.1% |
| `commit_and_push` | 1,644 | 132 | 5 | 8% |
| `get_check_runs` | 1,603 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,237 | 255 | 3 | 20.6% |
| `get_pr_diff` | 1,046 | 6 | 0 | 0.6% |
| `write` | 1,025 | 15 | 0 | 1.5% |
| `list` | 1,023 | 11 | 0 | 1.1% |
| `get_branch` | 980 | 9 | 1 | 0.9% |
| `glob` | 972 | 4 | 2 | 0.4% |
| `request_close_issue` | 770 | 9 | 0 | 1.2% |
| `search_issues` | 700 | 1 | 3 | 0.1% |
| `merge_pr` | 620 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 581 | 73 | 9 | 12.6% |
| `search_code` | 472 | 0 | 2 | 0% |
| `list_workflow_runs` | 427 | 20 | 1 | 4.7% |
| `update_pr` | 409 | 26 | 0 | 6.4% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 293 | 9 | 3 | 3.1% |
| `list_prs` | 266 | 0 | 5 | 0% |
| `get_job_log` | 254 | 9 | 1 | 3.5% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `search_remote_code` | 169 | 51 | 0 | 30.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 144 | 3 | 0 | 2.1% |
| `delegate_readonly` | 139 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 130 | 0 | 3 | 0% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 72 | 2 | 0 | 2.8% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_issue_family` | 19 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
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
| `other` | 33,762 | 73.3% |
| `edit` | 5,201 | 11.3% |
| `search` | 3,498 | 7.6% |
| `open` | 2,094 | 4.5% |
| `verify` | 1,482 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 931 | 42.1% |
| `conventions` | 885 | 40% |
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

2,538 sessions.

**Ran to an end without a report:** 610 of 2,337 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 132 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,262,298,895 tokens** over 2,955 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 2,928 of 2,955 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 629,744 | 3,202,052 | 11,424,370 | 73,718,100 | 4,262,298,895 |
| messages per session | 84 | 231 | 396 | 731 | 268,597 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 908 | 35.8% |
| `reviewer` | 898 | 35.4% |
| `atomaton` | 635 | 25% |
| `architect` | 88 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,037 | 1,206 | 692 | 2.6% |
| `read` | 29,317 | 284 | 20 | 1% |
| `grep` | 16,875 | 476 | 46 | 2.8% |
| `edit` | 8,095 | 179 | 1 | 2.2% |
| `fetch` | 2,566 | 205 | 1 | 8% |
| `check_merge_readiness` | 2,150 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,060 | 17 | 14 | 0.8% |
| `load_skill` | 2,001 | 23 | 3 | 1.1% |
| `get_pr` | 1,791 | 24 | 4 | 1.3% |
| `get_issue` | 1,676 | 19 | 7 | 1.1% |
| `commit_and_push` | 1,644 | 132 | 5 | 8% |
| `get_check_runs` | 1,603 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,237 | 255 | 3 | 20.6% |
| `get_pr_diff` | 1,046 | 6 | 0 | 0.6% |
| `write` | 1,025 | 15 | 0 | 1.5% |
| `list` | 1,023 | 11 | 0 | 1.1% |
| `get_branch` | 980 | 9 | 1 | 0.9% |
| `glob` | 972 | 4 | 2 | 0.4% |
| `request_close_issue` | 770 | 9 | 0 | 1.2% |
| `search_issues` | 700 | 1 | 3 | 0.1% |
| `merge_pr` | 620 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 581 | 73 | 9 | 12.6% |
| `search_code` | 472 | 0 | 2 | 0% |
| `list_workflow_runs` | 427 | 20 | 1 | 4.7% |
| `update_pr` | 409 | 26 | 0 | 6.4% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 293 | 9 | 3 | 3.1% |
| `list_prs` | 266 | 0 | 5 | 0% |
| `get_job_log` | 254 | 9 | 1 | 3.5% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `search_remote_code` | 169 | 51 | 0 | 30.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 144 | 3 | 0 | 2.1% |
| `delegate_readonly` | 139 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 130 | 0 | 3 | 0% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 72 | 2 | 0 | 2.8% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_issue_family` | 19 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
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
| `other` | 33,762 | 73.3% |
| `edit` | 5,201 | 11.3% |
| `search` | 3,498 | 7.6% |
| `open` | 2,094 | 4.5% |
| `verify` | 1,482 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 931 | 42.1% |
| `conventions` | 885 | 40% |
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
- `object-design`
- `project-bootstrap`
- `secrets-in-a-check`
- `testing`

## GitHub API calls

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Check** | (all) | 1724 |
| Atomaton Check | `run list` | 646 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 433 |
| Atomaton Check | `api graphql` | 140 |
| Atomaton Check | `api repos/:repo/issues/:n` | 105 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 88 |
| Atomaton Check | `issue list` | 84 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 32 |
| Atomaton Check | `pr list` | 32 |
| Atomaton Check | `api repos/:repo/collaborators` | 28 |
| Atomaton Check | `issue create` | 28 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 12 |
| Atomaton Check | `workflow run` | 12 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 10 |
| Atomaton Check | `pr view` | 9 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 8 |
| Atomaton Check | `api rate_limit` | 4 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 4 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 4 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 4 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Check | `api user` | 4 |
| Atomaton Check | `issue close` | 4 |
| Atomaton Check | `issue comment` | 4 |
| Atomaton Check | `release download` | 4 |
| Atomaton Check | `api repos/:repo/commits/46089d5695827b855da06b320d8185246e837fa9/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/46100d9018903315d9908db1a61529b698b7229c/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/4b59b4ea61cd1d7cc44e42240b0ef8a7a02bcbef/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/8d68dd305053ba7d07b808a22815fb64f5de422e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/cb7a17fd13147edfdfad175c1a7d38ebea3792ee/check-runs` | 1 |
| **Atomaton Runner** | (all) | 562 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 177 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 60 |
| Atomaton Runner | `run list` | 60 |
| Atomaton Runner | `api graphql` | 52 |
| Atomaton Runner | `pr view` | 48 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 18 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 18 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 11 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 10 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 10 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 10 |
| Atomaton Runner | `api rate_limit` | 8 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Runner | `pr list` | 7 |
| Atomaton Runner | `workflow run` | 7 |
| Atomaton Runner | `api repos/:repo/collaborators` | 6 |
| Atomaton Runner | `api repos/:repo/commits/8d68dd305053ba7d07b808a22815fb64f5de422e/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/b47d3f677984881978fb13520ab642c1c599f9fd/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 4 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 4 |
| Atomaton Runner | `issue view` | 4 |
| Atomaton Runner | `api repos/:repo/commits/4fa26be3beab1f64d734e44ff6096099d04bdba4/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...8d68dd305053ba7d07b808a22815fb64f5de422e` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...b47d3f677984881978fb13520ab642c1c599f9fd` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Runner | `label create` | 3 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...4fa26be3beab1f64d734e44ff6096099d04bdba4` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0` | 2 |
| Atomaton Runner | `pr edit` | 2 |
| Atomaton Runner | `api repos/:repo/commits/857e50ce3970a8f1dc8c44f77ef80f4142c66b24/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Patrol** | (all) | 551 |
| Atomaton Patrol | `api graphql` | 184 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 184 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 85 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 32 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 20 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 8 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `pr view` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/46089d5695827b855da06b320d8185246e837fa9/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/46100d9018903315d9908db1a61529b698b7229c/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/8d68dd305053ba7d07b808a22815fb64f5de422e/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 311 |
| Atomaton Sub-Issue Closed | `api graphql` | 172 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 88 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 25 |
| Atomaton Sub-Issue Closed | `pr list` | 18 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Sub-Issue Closed | `issue comment` | 3 |
| Atomaton Sub-Issue Closed | `workflow run` | 2 |
| **Atomaton Validate PR** | (all) | 273 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 39 |
| Atomaton Validate PR | `pr view` | 32 |
| Atomaton Validate PR | `run list` | 24 |
| Atomaton Validate PR | `api graphql` | 23 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 22 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 15 |
| Atomaton Validate PR | `release download` | 13 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 12 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 8 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 8 |
| Atomaton Validate PR | `workflow run` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/4fa26be3beab1f64d734e44ff6096099d04bdba4/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/cb7a17fd13147edfdfad175c1a7d38ebea3792ee/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/27fde70cf3a809941e90883648ab1af5cd55db4f...cb7a17fd13147edfdfad175c1a7d38ebea3792ee` | 4 |
| Atomaton Validate PR | `workflow view` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/46089d5695827b855da06b320d8185246e837fa9/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/46100d9018903315d9908db1a61529b698b7229c/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/4b59b4ea61cd1d7cc44e42240b0ef8a7a02bcbef/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/8d68dd305053ba7d07b808a22815fb64f5de422e/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/b47d3f677984881978fb13520ab642c1c599f9fd/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/cb7a17fd13147edfdfad175c1a7d38ebea3792ee/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...b47d3f677984881978fb13520ab642c1c599f9fd` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/27fde70cf3a809941e90883648ab1af5cd55db4f...e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/eeb4f514ddd3801cc67ccb54429bea145deed0ef...4fa26be3beab1f64d734e44ff6096099d04bdba4` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...cb7a17fd13147edfdfad175c1a7d38ebea3792ee` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Manual Comment** | (all) | 103 |
| Atomaton Manual Comment | `api graphql` | 31 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 19 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 10 |
| Atomaton Manual Comment | `pr list` | 9 |
| Atomaton Manual Comment | `run list` | 5 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 4 |
| Atomaton Manual Comment | `workflow run` | 4 |
| Atomaton Manual Comment | `issue comment` | 3 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1937` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1943` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1944` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1945` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1946` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1947` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1961` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2037` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2054` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/refs/heads/atomaton/issue-1937` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/refs/heads/atomaton/issue-2037` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/refs/heads/atomaton/issue-2054` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| **Atomaton PR Closed** | (all) | 16 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton PR Closed | `pr view` | 4 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 3 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/b47d3f677984881978fb13520ab642c1c599f9fd/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/cb7a17fd13147edfdfad175c1a7d38ebea3792ee/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Update** | (all) | 15 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/cb7a17fd13147edfdfad175c1a7d38ebea3792ee` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 8 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 4 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/27fde70cf3a809941e90883648ab1af5cd55db4f...bbd87d96094142bdba6b07b74b929eb822f06b69` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/eeb4f514ddd3801cc67ccb54429bea145deed0ef...27fde70cf3a809941e90883648ab1af5cd55db4f` | 1 |
| **Atomaton New Release** | (all) | 3 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 2 |
| Atomaton Deploy Entry | `workflow run` | 2 |

Total: 3568 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 07:00 | 81 | 8553 | 901 | Atomaton Validate PR: 445, Atomaton Runner: 2036, Atomaton Check: 4631, Atomaton Patrol: 1256, Atomaton PR Closed: 93, Atomaton Deploy: 24, Atomaton Deploy Entry: 5, Atomaton New Release: 2, Atomaton Manual Comment: 15, Atomaton Sub-Issue Closed: 46 |
| 2026-12-24 08:00 | 92 | 6057 | 595 | Atomaton PR Closed: 57, Atomaton Validate PR: 318, Atomaton Patrol: 1006, Atomaton Deploy: 19, Atomaton Runner: 1044, Atomaton Check: 2981, Atomaton Deploy Entry: 3, Atomaton Manual Comment: 357, Atomaton Sub-Issue Closed: 243, Atomaton Update: 18, Atomaton New Release: 3, Atomaton PR Entry: 8 |
| 2026-12-24 09:00 | 61 | 4713 | 656 | Atomaton Validate PR: 221, Atomaton PR Closed: 16, Atomaton Patrol: 931, Atomaton Check: 2141, Atomaton Deploy: 10, Atomaton Deploy Entry: 2, Atomaton Runner: 725, Atomaton Entry: 174, Atomaton Manual Comment: 146, Atomaton Sub-Issue Closed: 327, Atomaton Update: 17, Atomaton New Release: 3 |
| 2026-12-24 10:00 | 82 | 9605 | 1027 | Atomaton Validate PR: 558, Atomaton Manual Comment: 627, Atomaton Check: 5103, Atomaton Deploy: 9, Atomaton Runner: 2029, Atomaton Patrol: 1107, Atomaton Sub-Issue Closed: 137, Atomaton PR Closed: 7, Atomaton PR Entry: 9, Atomaton Deploy Entry: 1, Atomaton New Release: 3, Atomaton Update: 15 |
| 2026-12-24 11:00 | 72 | 7239 | 967 | Atomaton Validate PR: 506, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 29, Atomaton Runner: 2638, Atomaton Check: 2984, Atomaton Deploy: 13, Atomaton Patrol: 1061, Atomaton PR Entry: 4, Atomaton New Release: 2, Atomaton Deploy Entry: 0 |
| 2026-12-24 12:00 | 41 | 3563 | 367 | Atomaton Validate PR: 273, Atomaton Manual Comment: 103, Atomaton PR Closed: 16, Atomaton Patrol: 551, Atomaton Deploy: 8, Atomaton Check: 1719, Atomaton Runner: 562, Atomaton Deploy Entry: 2, Atomaton Update: 15, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 311 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51577652186#1** |  |  | 181 | 28 | -230 | -113 |
| 51577652186 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 84 |  |  |  |
| 51577652186 | Atomaton Runner / run | `run list` | 18 |  |  |  |
| 51577652186 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51577652186 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51577652186 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51577652186 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 6 |  |  |  |
| 51577652186 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51577652186 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51577652186 | Atomaton Runner / run | `api repos/:repo/commits/4fa26be3beab1f64d734e44ff6096099d04bdba4/check-runs` | 3 |  |  |  |
| 51577652186 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51577652186 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51577652186 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51577652186 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51577652186 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51577652186 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51577652186 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51577652186 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51577652186 | Atomaton Runner / run | `api repos/:repo/compare/main...4fa26be3beab1f64d734e44ff6096099d04bdba4` | 2 |  |  |  |
| 51577652186 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51577652186 | Atomaton Runner / run | `api repos/:repo/commits/857e50ce3970a8f1dc8c44f77ef80f4142c66b24/check-runs` | 1 |  |  |  |
| 51577652186 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51577652186 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51577652186 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51584654862#1** |  |  | 436 | 0 |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `run list` | 171 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 107 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `api graphql` | 35 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 27 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `issue list` | 21 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `pr list` | 8 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `issue create` | 7 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 4 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `api user` | 1 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `issue close` | 1 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `pr view` | 1 |  |  |  |
| 51584654862 | Atomaton Check / checks-w1 | `release download` | 1 |  |  |  |
| **51584593683#1** |  |  | 7 | 1 |  |  |
| 51584593683 | Atomaton Validate PR / validate | `api repos/:repo/commits/4fa26be3beab1f64d734e44ff6096099d04bdba4/check-runs` | 2 |  |  |  |
| 51584593683 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51584593683 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51584593683 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51584593683 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51584593683 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51584679172#1** |  |  | 8 | 1 |  |  |
| 51584679172 | Atomaton Validate PR / validate | `api repos/:repo/commits/e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0/check-runs` | 2 |  |  |  |
| 51584679172 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51584679172 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51584679172 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51584679172 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51584679172 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51584679172 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51585009080#1** |  |  | 0 | 0 |  |  |
| **51581913502#1** |  |  | 143 | 27 | -401 | -195 |
| 51581913502 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 48 |  |  |  |
| 51581913502 | Atomaton Runner / run | `run list` | 18 |  |  |  |
| 51581913502 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51581913502 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51581913502 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51581913502 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 6 |  |  |  |
| 51581913502 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51581913502 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51581913502 | Atomaton Runner / run | `api repos/:repo/commits/e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0/check-runs` | 3 |  |  |  |
| 51581913502 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51581913502 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51581913502 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51581913502 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51581913502 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51581913502 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51581913502 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51581913502 | Atomaton Runner / run | `api repos/:repo/compare/main...e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0` | 2 |  |  |  |
| 51581913502 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51581913502 | Atomaton Runner / run | `api repos/:repo/commits/8d68dd305053ba7d07b808a22815fb64f5de422e/check-runs` | 1 |  |  |  |
| 51581913502 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51581913502 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51581913502 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51584919526#1** |  |  | 35 | 3 |  |  |
| 51584919526 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51584919526 | Atomaton Validate PR / machinery | `api repos/:repo/compare/27fde70cf3a809941e90883648ab1af5cd55db4f...cb7a17fd13147edfdfad175c1a7d38ebea3792ee` | 1 |  |  |  |
| 51584919526 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51584919526 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51584919526 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51584919526 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51584919526 | Atomaton Validate PR / validate | `api repos/:repo/commits/cb7a17fd13147edfdfad175c1a7d38ebea3792ee/check-runs` | 2 |  |  |  |
| 51584919526 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51584919526 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51584919526 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51584919526 | Atomaton Validate PR / validate | `api repos/:repo/commits/cb7a17fd13147edfdfad175c1a7d38ebea3792ee/statuses` | 1 |  |  |  |
| 51584919526 | Atomaton Validate PR / validate | `api repos/:repo/compare/27fde70cf3a809941e90883648ab1af5cd55db4f...cb7a17fd13147edfdfad175c1a7d38ebea3792ee` | 1 |  |  |  |
| 51584919526 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51584919526 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51584919526 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51584919526 | Atomaton Validate PR / auto-merge | `pr view` | 3 |  |  |  |
| 51584919526 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51584919526 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51584919526 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/cb7a17fd13147edfdfad175c1a7d38ebea3792ee/check-runs` | 1 |  |  |  |
| 51584919526 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/cb7a17fd13147edfdfad175c1a7d38ebea3792ee/statuses` | 1 |  |  |  |
| 51584919526 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...cb7a17fd13147edfdfad175c1a7d38ebea3792ee` | 1 |  |  |  |
| 51584919526 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51584919526 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51584919526 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51584919526 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| **51584963387#1** |  |  | 7 | 1 |  |  |
| 51584963387 | Atomaton Validate PR / validate | `api repos/:repo/commits/e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0/check-runs` | 2 |  |  |  |
| 51584963387 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51584963387 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51584963387 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51584963387 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51584963387 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51585510381#1** |  |  | 7 | 0 |  |  |
| 51585510381 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/cb7a17fd13147edfdfad175c1a7d38ebea3792ee/check-runs` | 1 |  |  |  |
| 51585510381 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51585510381 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51585510381 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51585510381 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51585510381 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51585510381 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| **51585510551#1** |  |  | 1 | 0 |  |  |
| 51585510551 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51585550411#1** |  |  | 4 | 0 |  |  |
| 51585550411 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/27fde70cf3a809941e90883648ab1af5cd55db4f...bbd87d96094142bdba6b07b74b929eb822f06b69` | 1 |  |  |  |
| 51585550411 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51585550411 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51585550411 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51586529245#1** |  |  | 132 | 0 | 52 | 37 |
| 51586529245 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51586529245 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 34 |  |  |  |
| 51586529245 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |  |  |
| 51586529245 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51586529245 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51586529245 | Atomaton Patrol / dashboard | `api graphql` | 88 |  |  |  |
| 51586529245 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51586677018#1** |  |  | 42 | 9 |  |  |
| 51586677018 | Atomaton Validate PR / validate | `api graphql` | 8 |  |  |  |
| 51586677018 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 51586677018 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51586677018 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51586677018 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51586677018 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51586677018 | Atomaton Validate PR / validate | `api repos/:repo/commits/4fa26be3beab1f64d734e44ff6096099d04bdba4/check-runs` | 2 |  |  |  |
| 51586677018 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51586677018 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51586677018 | Atomaton Validate PR / validate | `api repos/:repo/compare/eeb4f514ddd3801cc67ccb54429bea145deed0ef...4fa26be3beab1f64d734e44ff6096099d04bdba4` | 1 |  |  |  |
| 51586677018 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51586677018 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51586677018 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51587040378#1** |  |  | 42 | 9 |  |  |
| 51587040378 | Atomaton Validate PR / validate | `api graphql` | 8 |  |  |  |
| 51587040378 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 51587040378 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51587040378 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51587040378 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51587040378 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51587040378 | Atomaton Validate PR / validate | `api repos/:repo/commits/e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0/check-runs` | 2 |  |  |  |
| 51587040378 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51587040378 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51587040378 | Atomaton Validate PR / validate | `api repos/:repo/compare/27fde70cf3a809941e90883648ab1af5cd55db4f...e1478c3ec3937a27e3d33f92a4c9ddfba66ac3f0` | 1 |  |  |  |
| 51587040378 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51587040378 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51587040378 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51587706774#1** |  |  | 16 | 2 |  |  |
| 51587706774 | Atomaton Manual Comment / parse | `api graphql` | 3 |  |  |  |
| 51587706774 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51587706774 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51587706774 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51587706774 | Atomaton Manual Comment / parse | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2054` | 1 |  |  |  |
| 51587706774 | Atomaton Manual Comment / parse | `api repos/:repo/git/refs/heads/atomaton/issue-2054` | 1 |  |  |  |
| 51587706774 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51587706774 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |  |
| 51587706774 | Atomaton Manual Comment / parse | `pr list` | 1 |  |  |  |
| 51587706774 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51587801395#1** |  |  | 50 | 17 |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 7 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 2 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / stop-run | `issue comment` | 1 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 22 |  |  |  |
| 51587801395 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51588255279#1** |  |  | 17 | 2 |  |  |
| 51588255279 | Atomaton Manual Comment / parse | `api graphql` | 4 |  |  |  |
| 51588255279 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51588255279 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51588255279 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51588255279 | Atomaton Manual Comment / parse | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2037` | 1 |  |  |  |
| 51588255279 | Atomaton Manual Comment / parse | `api repos/:repo/git/refs/heads/atomaton/issue-2037` | 1 |  |  |  |
| 51588255279 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51588255279 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |  |
| 51588255279 | Atomaton Manual Comment / parse | `pr list` | 1 |  |  |  |
| 51588255279 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51588312050#1** |  |  | 99 | 8 |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / check | `api graphql` | 2 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 10 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 2 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / stop-run | `issue comment` | 1 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 4 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / aggregate | `api graphql` | 46 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / aggregate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / aggregate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51588312050 | Atomaton Sub-Issue Closed / aggregate | `workflow run` | 1 |  |  |  |
| **51588798375#1** |  |  | 57 | 2 |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api graphql` | 24 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 11 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `pr list` | 7 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1937` | 1 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1943` | 1 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1944` | 1 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1945` | 1 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1946` | 1 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1947` | 1 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1961` | 1 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/git/refs/heads/atomaton/issue-1937` | 1 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |  |
| 51588798375 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51588900686#1** |  |  | 162 | 17 |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / check | `api graphql` | 2 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 3 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 52 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 21 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 14 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / stop-run | `issue comment` | 1 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / aggregate | `api graphql` | 40 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / aggregate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / aggregate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51588900686 | Atomaton Sub-Issue Closed / aggregate | `workflow run` | 1 |  |  |  |
