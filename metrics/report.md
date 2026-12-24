# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,587 | 3.6% | 57 | 4,724 | 7 | 8.7 |
| Last 30 days | 5,254 | 3.9% | 96 | 5,108 | 9 | 10.1 |
| Last year | 6,088 | 4.5% | 115 | 10,246 | 9 | 11.1 |
| All time | 6,088 | 4.5% | 115 | 10,246 | 9 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,811 |
| `failed` | 184 |
| `context_limit` | 53 |
| `stopped` | 40 |

## Last 7 days

872 sessions.

**Ran to an end without a report:** 215 of 855 sessions whose last run the core recorded as `completed` — 25.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**809,344,011 tokens** over 1,320 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 1,297 of 1,320 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 374,625 | 1,356,440 | 3,525,719 | 9,592,390 | 809,344,011 |
| messages per session | 56 | 149 | 283 | 345 | 63,646 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 302 | 34.6% |
| `reviewer` | 296 | 33.9% |
| `atomaton` | 205 | 23.5% |
| `architect` | 69 | 7.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,423 | 381 | 132 | 4.5% |
| `read` | 4,660 | 101 | 3 | 2.2% |
| `grep` | 2,919 | 236 | 7 | 8.1% |
| `check_merge_readiness` | 1,016 | 41 | 2 | 4% |
| `edit` | 713 | 16 | 0 | 2.2% |
| `get_issue_comments` | 641 | 16 | 2 | 2.5% |
| `commit_and_push` | 626 | 65 | 4 | 10.4% |
| `load_skill` | 618 | 13 | 1 | 2.1% |
| `create_pr` | 474 | 125 | 2 | 26.4% |
| `merge_base_into_branch` | 471 | 61 | 9 | 13% |
| `get_issue` | 440 | 4 | 0 | 0.9% |
| `list_workflow_runs` | 414 | 20 | 1 | 4.8% |
| `get_pr` | 394 | 9 | 1 | 2.3% |
| `get_pr_diff` | 371 | 2 | 0 | 0.5% |
| `search_issues` | 285 | 0 | 0 | 0% |
| `get_workflow_run` | 275 | 9 | 3 | 3.3% |
| `request_close_issue` | 257 | 4 | 0 | 1.6% |
| `get_job_log` | 246 | 7 | 1 | 2.8% |
| `delegate` | 238 | 1 | 0 | 0.4% |
| `get_check_runs` | 214 | 13 | 0 | 6.1% |
| `merge_pr` | 193 | 2 | 0 | 1% |
| `get_branch` | 187 | 5 | 1 | 2.7% |
| `update_pr` | 176 | 6 | 0 | 3.4% |
| `fetch` | 174 | 9 | 0 | 5.2% |
| `create_sub_issue` | 146 | 7 | 1 | 4.8% |
| `search_code` | 143 | 0 | 0 | 0% |
| `write` | 143 | 3 | 0 | 2.1% |
| `glob` | 122 | 3 | 0 | 2.5% |
| `launch_sub_agent` | 100 | 15 | 1 | 15% |
| `delegate_large` | 99 | 0 | 0 | 0% |
| `create_root_issue` | 86 | 0 | 0 | 0% |
| `delegate_readonly_large` | 81 | 0 | 0 | 0% |
| `list_prs` | 75 | 0 | 1 | 0% |
| `list` | 65 | 2 | 0 | 3.1% |
| `get_pr_reviews` | 52 | 0 | 0 | 0% |
| `delegate_readonly` | 47 | 0 | 0 | 0% |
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
| `other` | 5,733 | 68.1% |
| `edit` | 1,448 | 17.2% |
| `open` | 632 | 7.5% |
| `search` | 397 | 4.7% |
| `verify` | 213 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 388 | 62.8% |
| `conventions` | 196 | 31.7% |
| `invariant-shape` | 24 | 3.9% |
| `reference-repos` | 4 | 0.6% |
| `screenshot` | 3 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,048 sessions.

**Ran to an end without a report:** 545 of 1,992 sessions whose last run the core recorded as `completed` — 27.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,078,048,744 tokens** over 2,511 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.6% of that prompt was served from cache**, over the 2,486 of 2,511 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 568,952 | 2,790,441 | 9,217,315 | 35,882,108 | 3,078,048,744 |
| messages per session | 83 | 222 | 338 | 598 | 211,155 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 727 | 35.5% |
| `engineer` | 699 | 34.1% |
| `atomaton` | 527 | 25.7% |
| `architect` | 87 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,289 | 1,034 | 565 | 2.8% |
| `read` | 22,398 | 251 | 20 | 1.1% |
| `grep` | 11,652 | 351 | 26 | 3% |
| `edit` | 5,861 | 141 | 1 | 2.4% |
| `check_merge_readiness` | 1,893 | 51 | 2 | 2.7% |
| `load_skill` | 1,882 | 14 | 3 | 0.7% |
| `get_issue_comments` | 1,662 | 17 | 4 | 1% |
| `fetch` | 1,501 | 106 | 1 | 7.1% |
| `commit_and_push` | 1,424 | 122 | 5 | 8.6% |
| `get_pr` | 1,401 | 15 | 4 | 1.1% |
| `get_issue` | 1,289 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,245 | 52 | 0 | 4.2% |
| `create_pr` | 1,047 | 197 | 3 | 18.8% |
| `get_pr_diff` | 889 | 3 | 0 | 0.3% |
| `write` | 819 | 13 | 0 | 1.6% |
| `get_branch` | 762 | 9 | 1 | 1.2% |
| `request_close_issue` | 653 | 8 | 0 | 1.2% |
| `glob` | 635 | 3 | 1 | 0.5% |
| `list` | 628 | 6 | 0 | 1% |
| `merge_base_into_branch` | 565 | 73 | 9 | 12.9% |
| `search_issues` | 559 | 1 | 0 | 0.2% |
| `merge_pr` | 545 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 501 | 1 | 0 | 0.2% |
| `search_code` | 420 | 0 | 2 | 0% |
| `list_workflow_runs` | 418 | 20 | 1 | 4.8% |
| `update_pr` | 403 | 26 | 0 | 6.5% |
| `create_sub_issue` | 321 | 12 | 2 | 3.7% |
| `delegate` | 303 | 3 | 0 | 1% |
| `get_workflow_run` | 282 | 9 | 3 | 3.2% |
| `get_job_log` | 252 | 9 | 1 | 3.6% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 206 | 17 | 1 | 8.3% |
| `list_prs` | 195 | 0 | 5 | 0% |
| `delegate_large` | 135 | 3 | 0 | 2.2% |
| `create_root_issue` | 134 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 119 | 34 | 0 | 28.6% |
| `delegate_readonly_large` | 111 | 0 | 0 | 0% |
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
| `other` | 26,802 | 71.9% |
| `edit` | 4,474 | 12% |
| `search` | 2,960 | 7.9% |
| `open` | 1,820 | 4.9% |
| `verify` | 1,233 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 918 | 48.8% |
| `conventions` | 882 | 46.9% |
| `invariant-shape` | 40 | 2.1% |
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

2,371 sessions.

**Ran to an end without a report:** 607 of 2,302 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,212,493,836 tokens** over 2,920 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,893 of 2,920 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 629,744 | 3,202,052 | 11,424,370 | 73,718,100 | 4,212,493,836 |
| messages per session | 88 | 235 | 398 | 731 | 264,716 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 862 | 36.4% |
| `engineer` | 806 | 34% |
| `atomaton` | 607 | 25.6% |
| `architect` | 88 | 3.7% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,866 | 1,206 | 688 | 2.6% |
| `read` | 28,890 | 285 | 20 | 1% |
| `grep` | 16,633 | 463 | 46 | 2.8% |
| `edit` | 8,094 | 179 | 1 | 2.2% |
| `fetch` | 2,562 | 204 | 1 | 8% |
| `check_merge_readiness` | 2,115 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,024 | 17 | 14 | 0.8% |
| `load_skill` | 1,983 | 23 | 3 | 1.2% |
| `get_pr` | 1,766 | 24 | 4 | 1.4% |
| `get_issue` | 1,656 | 19 | 7 | 1.1% |
| `commit_and_push` | 1,632 | 132 | 5 | 8.1% |
| `get_check_runs` | 1,600 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,229 | 255 | 3 | 20.7% |
| `get_pr_diff` | 1,032 | 6 | 0 | 0.6% |
| `write` | 1,024 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_branch` | 975 | 9 | 1 | 0.9% |
| `glob` | 967 | 4 | 2 | 0.4% |
| `request_close_issue` | 765 | 9 | 0 | 1.2% |
| `search_issues` | 693 | 1 | 3 | 0.1% |
| `merge_pr` | 616 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 593 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 570 | 73 | 9 | 12.8% |
| `search_code` | 472 | 0 | 2 | 0% |
| `list_workflow_runs` | 418 | 20 | 1 | 4.8% |
| `update_pr` | 403 | 26 | 0 | 6.5% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 282 | 9 | 3 | 3.2% |
| `list_prs` | 263 | 0 | 5 | 0% |
| `get_job_log` | 252 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 143 | 3 | 0 | 2.1% |
| `delegate_readonly` | 137 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 118 | 0 | 3 | 0% |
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
| `other` | 33,649 | 73.4% |
| `edit` | 5,147 | 11.2% |
| `search` | 3,497 | 7.6% |
| `open` | 2,093 | 4.6% |
| `verify` | 1,480 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 918 | 41.9% |
| `conventions` | 882 | 40.2% |
| `project/conventions` | 241 | 11% |
| `invariant-shape` | 40 | 1.8% |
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

2,501 sessions.

**Ran to an end without a report:** 607 of 2,302 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 130 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,212,493,836 tokens** over 2,920 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,893 of 2,920 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 629,744 | 3,202,052 | 11,424,370 | 73,718,100 | 4,212,493,836 |
| messages per session | 84 | 232 | 396 | 731 | 265,309 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 899 | 35.9% |
| `reviewer` | 874 | 34.9% |
| `atomaton` | 631 | 25.2% |
| `architect` | 88 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,866 | 1,206 | 688 | 2.6% |
| `read` | 28,890 | 285 | 20 | 1% |
| `grep` | 16,633 | 463 | 46 | 2.8% |
| `edit` | 8,094 | 179 | 1 | 2.2% |
| `fetch` | 2,562 | 204 | 1 | 8% |
| `check_merge_readiness` | 2,115 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,024 | 17 | 14 | 0.8% |
| `load_skill` | 1,983 | 23 | 3 | 1.2% |
| `get_pr` | 1,766 | 24 | 4 | 1.4% |
| `get_issue` | 1,656 | 19 | 7 | 1.1% |
| `commit_and_push` | 1,632 | 132 | 5 | 8.1% |
| `get_check_runs` | 1,600 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,229 | 255 | 3 | 20.7% |
| `get_pr_diff` | 1,032 | 6 | 0 | 0.6% |
| `write` | 1,024 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_branch` | 975 | 9 | 1 | 0.9% |
| `glob` | 967 | 4 | 2 | 0.4% |
| `request_close_issue` | 765 | 9 | 0 | 1.2% |
| `search_issues` | 693 | 1 | 3 | 0.1% |
| `merge_pr` | 616 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 593 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 570 | 73 | 9 | 12.8% |
| `search_code` | 472 | 0 | 2 | 0% |
| `list_workflow_runs` | 418 | 20 | 1 | 4.8% |
| `update_pr` | 403 | 26 | 0 | 6.5% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 282 | 9 | 3 | 3.2% |
| `list_prs` | 263 | 0 | 5 | 0% |
| `get_job_log` | 252 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 143 | 3 | 0 | 2.1% |
| `delegate_readonly` | 137 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 118 | 0 | 3 | 0% |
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
| `other` | 33,649 | 73.4% |
| `edit` | 5,147 | 11.2% |
| `search` | 3,497 | 7.6% |
| `open` | 2,093 | 4.6% |
| `verify` | 1,480 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 918 | 41.9% |
| `conventions` | 882 | 40.2% |
| `project/conventions` | 241 | 11% |
| `invariant-shape` | 40 | 1.8% |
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
| **Atomaton Check** | (all) | 1299 |
| Atomaton Check | `run list` | 495 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 324 |
| Atomaton Check | `api graphql` | 105 |
| Atomaton Check | `api repos/:repo/issues/:n` | 78 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 66 |
| Atomaton Check | `issue list` | 63 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 24 |
| Atomaton Check | `pr list` | 24 |
| Atomaton Check | `api repos/:repo/collaborators` | 21 |
| Atomaton Check | `issue create` | 21 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 9 |
| Atomaton Check | `workflow run` | 9 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 6 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 6 |
| Atomaton Check | `pr view` | 6 |
| Atomaton Check | `api rate_limit` | 3 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 3 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 3 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 3 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 3 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 3 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Check | `api user` | 3 |
| Atomaton Check | `issue close` | 3 |
| Atomaton Check | `issue comment` | 3 |
| Atomaton Check | `release download` | 3 |
| Atomaton Check | `api repos/:repo/commits/1aedc52a2e6e1ead960988ca88b0877e606f43b6/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/7903b928cc22a8a37a81679dc21c7bba4e7f806c/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/84ae4c8ee52c443971f2265d1e6fe352657a36b8/check-runs` | 1 |
| **Atomaton Patrol** | (all) | 552 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 193 |
| Atomaton Patrol | `api graphql` | 188 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 85 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 34 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 14 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 7 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/7903b928cc22a8a37a81679dc21c7bba4e7f806c/check-runs` | 1 |
| Atomaton Patrol | `pr view` | 1 |
| **Atomaton Runner** | (all) | 384 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 129 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 45 |
| Atomaton Runner | `run list` | 43 |
| Atomaton Runner | `api graphql` | 39 |
| Atomaton Runner | `pr view` | 27 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 11 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 10 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 7 |
| Atomaton Runner | `api rate_limit` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 6 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 6 |
| Atomaton Runner | `workflow run` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Runner | `api repos/:repo/collaborators` | 5 |
| Atomaton Runner | `api repos/:repo/commits/faeb4b9a8eda4f33befb92df1e165bae25ab1c08/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 4 |
| Atomaton Runner | `pr list` | 4 |
| Atomaton Runner | `api repos/:repo/commits/84ae4c8ee52c443971f2265d1e6fe352657a36b8/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...faeb4b9a8eda4f33befb92df1e165bae25ab1c08` | 3 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...84ae4c8ee52c443971f2265d1e6fe352657a36b8` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 2 |
| Atomaton Runner | `label create` | 2 |
| Atomaton Runner | `pr edit` | 2 |
| Atomaton Runner | `api repos/:repo/commits/053f68ac10f73164e414ec3422a2bac3d110c1e1/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/7903b928cc22a8a37a81679dc21c7bba4e7f806c/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...053f68ac10f73164e414ec3422a2bac3d110c1e1` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2285` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Runner | `issue view` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 327 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 174 |
| Atomaton Sub-Issue Closed | `api graphql` | 93 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 27 |
| Atomaton Sub-Issue Closed | `pr list` | 22 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Sub-Issue Closed | `issue comment` | 3 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2109` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2265` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2267` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2274` | 1 |
| **Atomaton Validate PR** | (all) | 244 |
| Atomaton Validate PR | `pr view` | 38 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 27 |
| Atomaton Validate PR | `run list` | 16 |
| Atomaton Validate PR | `release download` | 15 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 14 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 13 |
| Atomaton Validate PR | `api graphql` | 11 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 10 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 9 |
| Atomaton Validate PR | `workflow run` | 8 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 7 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/84ae4c8ee52c443971f2265d1e6fe352657a36b8/check-runs` | 6 |
| Atomaton Validate PR | `workflow view` | 6 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/1aedc52a2e6e1ead960988ca88b0877e606f43b6/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/e96c6f3bfcbffddb812e8edc24d7dda40c120ac0/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/999ee46efdcd16497f595197dd7629000b2c8f91/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/b552551c81792a5008f2fe954c7f376fb0213b8d/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/39b7a01dcb1cfdc329409191309cb3433b34e37b...1aedc52a2e6e1ead960988ca88b0877e606f43b6` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/39b7a01dcb1cfdc329409191309cb3433b34e37b...84ae4c8ee52c443971f2265d1e6fe352657a36b8` | 4 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/1aedc52a2e6e1ead960988ca88b0877e606f43b6/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/7903b928cc22a8a37a81679dc21c7bba4e7f806c/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/e96c6f3bfcbffddb812e8edc24d7dda40c120ac0/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/553170b55a4b54bb759160f328af054a810fe1e6...999ee46efdcd16497f595197dd7629000b2c8f91` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/dafb989e095171cdf585e75b35df25ebb25648b4...7903b928cc22a8a37a81679dc21c7bba4e7f806c` | 2 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `pr merge` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/39b7a01dcb1cfdc329409191309cb3433b34e37b...053f68ac10f73164e414ec3422a2bac3d110c1e1` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/dafb989e095171cdf585e75b35df25ebb25648b4...053f68ac10f73164e414ec3422a2bac3d110c1e1` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...1aedc52a2e6e1ead960988ca88b0877e606f43b6` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...e96c6f3bfcbffddb812e8edc24d7dda40c120ac0` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| **Atomaton Entry** | (all) | 174 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 78 |
| Atomaton Entry | `api repos/:repo/issues` | 29 |
| Atomaton Entry | `api graphql` | 22 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 19 |
| Atomaton Entry | `run list` | 12 |
| Atomaton Entry | `api rate_limit` | 3 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2285` | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Entry | `label create` | 1 |
| Atomaton Entry | `pr list` | 1 |
| Atomaton Entry | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 69 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 22 |
| Atomaton Manual Comment | `run list` | 20 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 17 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 5 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 5 |
| **Atomaton Update** | (all) | 17 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/1aedc52a2e6e1ead960988ca88b0877e606f43b6` | 1 |
| Atomaton Update | `issue comment` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton PR Closed** | (all) | 14 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 3 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton PR Closed | `pr view` | 3 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/1aedc52a2e6e1ead960988ca88b0877e606f43b6/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/faeb4b9a8eda4f33befb92df1e165bae25ab1c08/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Deploy** | (all) | 8 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 4 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/39b7a01dcb1cfdc329409191309cb3433b34e37b...553170b55a4b54bb759160f328af054a810fe1e6` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/c315fa5ec8025a8ecc1fcfc193cb74a7910abc32...39b7a01dcb1cfdc329409191309cb3433b34e37b` | 1 |
| **Atomaton New Release** | (all) | 3 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 2 |
| Atomaton Deploy Entry | `workflow run` | 2 |

Total: 3093 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 05:00 | 98 | 11289 | 978 | Atomaton Validate PR: 595, Atomaton Manual Comment: 487, Atomaton Entry: 124, Atomaton PR Closed: 75, Atomaton Check: 6637, Atomaton Deploy Entry: 4, Atomaton Deploy: 16, Atomaton Patrol: 1321, Atomaton Runner: 2005, Atomaton Update: 18, Atomaton New Release: 3, Atomaton PR Entry: 4 |
| 2026-12-24 06:00 | 108 | 12159 | 1260 | Atomaton Manual Comment: 122, Atomaton Validate PR: 641, Atomaton Runner: 3461, Atomaton Check: 6239, Atomaton Entry: 102, Atomaton Patrol: 1509, Atomaton PR Closed: 67, Atomaton Deploy: 14, Atomaton Deploy Entry: 2, Atomaton New Release: 2 |
| 2026-12-24 07:00 | 81 | 8553 | 901 | Atomaton Validate PR: 445, Atomaton Runner: 2036, Atomaton Check: 4631, Atomaton Patrol: 1256, Atomaton PR Closed: 93, Atomaton Deploy: 24, Atomaton Deploy Entry: 5, Atomaton New Release: 2, Atomaton Manual Comment: 15, Atomaton Sub-Issue Closed: 46 |
| 2026-12-24 08:00 | 92 | 6057 | 595 | Atomaton PR Closed: 57, Atomaton Validate PR: 318, Atomaton Patrol: 1006, Atomaton Deploy: 19, Atomaton Runner: 1044, Atomaton Check: 2981, Atomaton Deploy Entry: 3, Atomaton Manual Comment: 357, Atomaton Sub-Issue Closed: 243, Atomaton Update: 18, Atomaton New Release: 3, Atomaton PR Entry: 8 |
| 2026-12-24 09:00 | 54 | 3154 | 415 | Atomaton Validate PR: 217, Atomaton PR Closed: 16, Atomaton Patrol: 552, Atomaton Check: 1299, Atomaton Deploy: 8, Atomaton Deploy Entry: 2, Atomaton Runner: 479, Atomaton Entry: 174, Atomaton Manual Comment: 60, Atomaton Sub-Issue Closed: 327, Atomaton Update: 17, Atomaton New Release: 3 |
| 2026-12-24 10:00 | 3 | 53 | 9 | Atomaton Validate PR: 44, Atomaton Manual Comment: 9 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51557338706#1** |  |  | 2 | 0 |  |  |
| 51557338706 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51557338706 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51557345983#1** |  |  | 37 | 4 |  |  |
| 51557345983 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2274` | 1 |  |  |  |
| 51557345983 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51557345983 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51557345983 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51557345983 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 7 |  |  |  |
| 51557345983 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51557345983 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51557345983 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 2 |  |  |  |
| 51557345983 | Atomaton Sub-Issue Closed / stop-run | `issue comment` | 1 |  |  |  |
| 51557345983 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51557345983 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51557345983 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51557345983 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51557344656#1** |  |  | 2 | 0 |  |  |
| 51557344656 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51557344656 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51557338243#1** |  |  | 41 | 16 |  |  |
| 51557338243 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2265` | 1 |  |  |  |
| 51557338243 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51557338243 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51557338243 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51557338243 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51557338243 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51557338243 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51557338243 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51557338243 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51557338243 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51557338243 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51557338243 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51558400494#1** |  |  | 2 | 0 |  |  |
| 51558400494 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51558400494 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51558146164#1** |  |  | 9 | 1 |  |  |
| 51558146164 | Atomaton Validate PR / validate | `api repos/:repo/commits/e96c6f3bfcbffddb812e8edc24d7dda40c120ac0/check-runs` | 2 |  |  |  |
| 51558146164 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51558146164 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51558146164 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51558146164 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51558146164 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51558146164 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51558146164 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51558517749#1** |  |  | 2 | 0 |  |  |
| 51558517749 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51558517749 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51558638475#1** |  |  | 2 | 0 |  |  |
| 51558638475 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51558638475 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51558753095#1** |  |  | 2 | 0 |  |  |
| 51558753095 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51558753095 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51558869575#1** |  |  | 2 | 0 |  |  |
| 51558869575 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51558869575 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51558681483#1** |  |  | 11 | 1 |  |  |
| 51558681483 | Atomaton Validate PR / validate | `api repos/:repo/commits/999ee46efdcd16497f595197dd7629000b2c8f91/check-runs` | 2 |  |  |  |
| 51558681483 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51558681483 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51558681483 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51558681483 | Atomaton Validate PR / validate | `api repos/:repo/compare/553170b55a4b54bb759160f328af054a810fe1e6...999ee46efdcd16497f595197dd7629000b2c8f91` | 1 |  |  |  |
| 51558681483 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51558681483 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51558681483 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51558681483 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51559049473#1** |  |  | 2 | 0 |  |  |
| 51559049473 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51559049473 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51559179734#1** |  |  | 9 | 1 |  |  |
| 51559179734 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51559179734 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51559179734 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51559179734 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51559179734 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51559145520#1** |  |  | 8 | 1 |  |  |
| 51559145520 | Atomaton Validate PR / validate | `api repos/:repo/commits/b552551c81792a5008f2fe954c7f376fb0213b8d/check-runs` | 2 |  |  |  |
| 51559145520 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51559145520 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51559145520 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51559145520 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51559145520 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51559145520 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51559687899#1** |  |  | 9 | 1 |  |  |
| 51559687899 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51559687899 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51559687899 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51559687899 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51559687899 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51560641127#1** |  |  | 9 | 1 |  |  |
| 51560641127 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51560641127 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51560641127 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51560641127 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51560641127 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51560351095#1** |  |  | 26 | 2 |  |  |
| 51560351095 | Atomaton Validate PR / validate | `api repos/:repo/commits/e96c6f3bfcbffddb812e8edc24d7dda40c120ac0/check-runs` | 2 |  |  |  |
| 51560351095 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51560351095 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51560351095 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51560351095 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51560351095 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51560351095 | Atomaton Validate PR / validate | `api repos/:repo/commits/e96c6f3bfcbffddb812e8edc24d7dda40c120ac0/statuses` | 1 |  |  |  |
| 51560351095 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51560351095 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51560351095 | Atomaton Validate PR / auto-merge | `pr view` | 3 |  |  |  |
| 51560351095 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51560351095 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51560351095 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/e96c6f3bfcbffddb812e8edc24d7dda40c120ac0/check-runs` | 1 |  |  |  |
| 51560351095 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/e96c6f3bfcbffddb812e8edc24d7dda40c120ac0/statuses` | 1 |  |  |  |
| 51560351095 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...e96c6f3bfcbffddb812e8edc24d7dda40c120ac0` | 1 |  |  |  |
| 51560351095 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51560351095 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51560351095 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51560351095 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| 51560351095 | Atomaton Validate PR / auto-merge | `workflow run` | 1 |  |  |  |
| 51560351095 | Atomaton Validate PR / auto-merge | `workflow view` | 1 |  |  |  |
| **51560758923#1** |  |  | 24 | 5 |  |  |
| 51560758923 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51560758923 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51560758923 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51560758923 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51560758923 | Atomaton Validate PR / validate | `api repos/:repo/commits/999ee46efdcd16497f595197dd7629000b2c8f91/check-runs` | 2 |  |  |  |
| 51560758923 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51560758923 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51560758923 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51560758923 | Atomaton Validate PR / validate | `api repos/:repo/compare/553170b55a4b54bb759160f328af054a810fe1e6...999ee46efdcd16497f595197dd7629000b2c8f91` | 1 |  |  |  |
| 51560758923 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51560758923 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51560758923 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51561473075#1** |  |  | 9 | 1 |  |  |
| 51561473075 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51561473075 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51561473075 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51561473075 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51561473075 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51561455118#1** |  |  | 20 | 3 |  |  |
| 51561455118 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51561455118 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51561455118 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51561455118 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51561455118 | Atomaton Validate PR / validate | `api repos/:repo/commits/b552551c81792a5008f2fe954c7f376fb0213b8d/check-runs` | 2 |  |  |  |
| 51561455118 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51561455118 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51561455118 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51561455118 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51561455118 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
