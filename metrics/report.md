# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-26.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 3,165 | 4.6% | 100 | 7,497 | 9 | 9.0 |
| Last 30 days | 6,294 | 4.1% | 104 | 7,497 | 10 | 9.8 |
| Last year | 7,161 | 4.7% | 118 | 10,246 | 10 | 10.7 |
| All time | 7,161 | 4.7% | 118 | 10,246 | 10 | 10.7 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,826 |
| `failed` | 185 |
| `context_limit` | 105 |
| `stopped` | 45 |

## Last 7 days

915 sessions.

**Ran to an end without a report:** 249 of 897 sessions whose last run the core recorded as `completed` — 27.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,028,469,661 tokens** over 1,304 runs that reported them, **99.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.5% of that prompt was served from cache**, over the 1,294 of 1,304 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 469,595 | 1,609,006 | 5,269,218 | 13,898,236 | 1,028,469,661 |
| messages per session | 82 | 144 | 283 | 592 | 78,037 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 372 | 40.7% |
| `engineer` | 310 | 33.9% |
| `atomaton` | 189 | 20.7% |
| `architect` | 44 | 4.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,126 | 358 | 130 | 3.9% |
| `read` | 7,454 | 109 | 3 | 1.5% |
| `grep` | 3,518 | 241 | 4 | 6.9% |
| `check_merge_readiness` | 1,146 | 42 | 2 | 3.7% |
| `load_skill` | 977 | 13 | 2 | 1.3% |
| `get_issue_comments` | 893 | 17 | 2 | 1.9% |
| `get_job_log` | 785 | 5 | 0 | 0.6% |
| `edit` | 761 | 8 | 0 | 1.1% |
| `commit_and_push` | 655 | 60 | 3 | 9.2% |
| `get_pr` | 541 | 9 | 0 | 1.7% |
| `get_issue` | 536 | 5 | 0 | 0.9% |
| `merge_base_into_branch` | 506 | 62 | 6 | 12.3% |
| `get_pr_diff` | 455 | 2 | 0 | 0.4% |
| `list_workflow_runs` | 453 | 21 | 1 | 4.6% |
| `create_pr` | 409 | 89 | 1 | 21.8% |
| `get_workflow_run` | 365 | 9 | 1 | 2.5% |
| `search_issues` | 283 | 0 | 0 | 0% |
| `get_check_runs` | 261 | 13 | 0 | 5% |
| `update_pr` | 239 | 6 | 0 | 2.5% |
| `request_close_issue` | 218 | 4 | 0 | 1.8% |
| `delegate` | 214 | 0 | 0 | 0% |
| `fetch` | 209 | 12 | 0 | 5.7% |
| `get_branch` | 187 | 4 | 1 | 2.1% |
| `merge_pr` | 151 | 2 | 0 | 1.3% |
| `write` | 148 | 3 | 0 | 2% |
| `create_sub_issue` | 139 | 6 | 1 | 4.3% |
| `search_code` | 129 | 0 | 0 | 0% |
| `glob` | 125 | 2 | 0 | 1.6% |
| `delegate_large` | 106 | 0 | 0 | 0% |
| `get_pr_reviews` | 102 | 0 | 0 | 0% |
| `launch_sub_agent` | 90 | 13 | 1 | 14.4% |
| `list_prs` | 90 | 0 | 1 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `delegate_readonly_large` | 86 | 0 | 0 | 0% |
| `read_public_thread` | 76 | 0 | 0 | 0% |
| `list` | 53 | 2 | 0 | 3.8% |
| `get_issue_family` | 48 | 0 | 0 | 0% |
| `list_pr_review_comments` | 42 | 0 | 1 | 0% |
| `delegate_readonly` | 38 | 0 | 0 | 0% |
| `list_issues` | 31 | 0 | 0 | 0% |
| `search_public_issues` | 28 | 0 | 0 | 0% |
| `reload_environment` | 26 | 7 | 0 | 26.9% |
| `sync_branch` | 26 | 4 | 0 | 15.4% |
| `search_remote_code` | 14 | 3 | 0 | 21.4% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `publish_draft` | 4 | 1 | 0 | 25% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,180 | 67.7% |
| `edit` | 1,640 | 18% |
| `open` | 675 | 7.4% |
| `search` | 387 | 4.2% |
| `verify` | 244 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 520 | 53.2% |
| `conventions` | 254 | 26% |
| `testing` | 81 | 8.3% |
| `object-design` | 61 | 6.2% |
| `invariant-shape` | 53 | 5.4% |
| `reference-repos` | 3 | 0.3% |
| `screenshot` | 3 | 0.3% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |

## Last 30 days

2,303 sessions.

**Ran to an end without a report:** 595 of 2,245 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,382,072,901 tokens** over 2,744 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.1% of that prompt was served from cache**, over the 2,719 of 2,744 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 585,872 | 2,761,734 | 9,592,390 | 35,882,108 | 3,382,072,901 |
| messages per session | 87 | 214 | 337 | 598 | 234,641 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 872 | 37.9% |
| `engineer` | 772 | 33.5% |
| `atomaton` | 556 | 24.1% |
| `architect` | 95 | 4.1% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 39,045 | 1,074 | 588 | 2.8% |
| `read` | 25,686 | 286 | 20 | 1.1% |
| `grep` | 12,708 | 408 | 26 | 3.2% |
| `edit` | 6,001 | 134 | 1 | 2.2% |
| `load_skill` | 2,301 | 14 | 4 | 0.6% |
| `check_merge_readiness` | 2,130 | 52 | 2 | 2.4% |
| `get_issue_comments` | 1,938 | 19 | 4 | 1% |
| `get_pr` | 1,584 | 15 | 4 | 0.9% |
| `commit_and_push` | 1,548 | 122 | 5 | 7.9% |
| `fetch` | 1,532 | 108 | 1 | 7% |
| `get_issue` | 1,424 | 6 | 2 | 0.4% |
| `get_check_runs` | 1,309 | 52 | 0 | 4% |
| `create_pr` | 1,102 | 197 | 3 | 17.9% |
| `get_pr_diff` | 994 | 3 | 0 | 0.3% |
| `write` | 839 | 13 | 0 | 1.5% |
| `get_job_log` | 836 | 9 | 1 | 1.1% |
| `get_branch` | 792 | 9 | 1 | 1.1% |
| `request_close_issue` | 683 | 8 | 0 | 1.2% |
| `glob` | 673 | 3 | 1 | 0.4% |
| `list` | 635 | 6 | 0 | 0.9% |
| `merge_base_into_branch` | 618 | 75 | 9 | 12.1% |
| `search_issues` | 617 | 1 | 0 | 0.2% |
| `merge_pr` | 570 | 5 | 0 | 0.9% |
| `get_pr_reviews` | 551 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 499 | 21 | 1 | 4.2% |
| `update_pr` | 474 | 26 | 0 | 5.5% |
| `search_code` | 462 | 0 | 2 | 0% |
| `get_workflow_run` | 407 | 9 | 3 | 2.2% |
| `create_sub_issue` | 354 | 14 | 2 | 4% |
| `delegate` | 313 | 3 | 0 | 1% |
| `list_pr_review_comments` | 284 | 0 | 1 | 0% |
| `launch_sub_agent` | 221 | 17 | 1 | 7.7% |
| `list_prs` | 214 | 0 | 5 | 0% |
| `delegate_large` | 162 | 3 | 0 | 1.9% |
| `create_root_issue` | 136 | 1 | 0 | 0.7% |
| `delegate_readonly_large` | 135 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 123 | 35 | 0 | 28.5% |
| `delegate_readonly` | 119 | 0 | 0 | 0% |
| `read_public_thread` | 82 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 63 | 2 | 0 | 3.2% |
| `get_issue_family` | 48 | 0 | 0 | 0% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 30 | 6 | 0 | 20% |
| `search_public_issues` | 29 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,875 | 71.4% |
| `edit` | 4,858 | 12.4% |
| `search` | 3,037 | 7.8% |
| `open` | 1,962 | 5% |
| `verify` | 1,313 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,084 | 47.1% |
| `conventions` | 961 | 41.8% |
| `testing` | 81 | 3.5% |
| `invariant-shape` | 70 | 3% |
| `object-design` | 61 | 2.7% |
| `web-search` | 16 | 0.7% |
| `reference-repos` | 7 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `atomaton-surface` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Last year

2,634 sessions.

**Ran to an end without a report:** 661 of 2,563 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,543,142,717 tokens** over 3,166 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the 3,139 of 3,166 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 635,777 | 3,168,414 | 11,546,188 | 73,718,100 | 4,543,142,717 |
| messages per session | 91 | 229 | 397 | 731 | 289,628 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 1,010 | 38.3% |
| `engineer` | 884 | 33.6% |
| `atomaton` | 636 | 24.1% |
| `architect` | 96 | 3.6% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 47,962 | 1,256 | 711 | 2.6% |
| `read` | 32,300 | 320 | 20 | 1% |
| `grep` | 17,771 | 520 | 46 | 2.9% |
| `edit` | 8,314 | 179 | 1 | 2.2% |
| `fetch` | 2,611 | 207 | 1 | 7.9% |
| `load_skill` | 2,406 | 23 | 4 | 1% |
| `check_merge_readiness` | 2,358 | 52 | 2 | 2.2% |
| `get_issue_comments` | 2,302 | 19 | 14 | 0.8% |
| `get_pr` | 1,955 | 24 | 4 | 1.2% |
| `get_issue` | 1,791 | 20 | 7 | 1.1% |
| `commit_and_push` | 1,766 | 132 | 5 | 7.5% |
| `get_check_runs` | 1,672 | 65 | 0 | 3.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,294 | 258 | 3 | 19.9% |
| `get_pr_diff` | 1,140 | 6 | 0 | 0.5% |
| `write` | 1,058 | 15 | 0 | 1.4% |
| `list` | 1,028 | 11 | 0 | 1.1% |
| `glob` | 1,008 | 4 | 2 | 0.4% |
| `get_branch` | 1,005 | 9 | 1 | 0.9% |
| `get_job_log` | 836 | 9 | 1 | 1.1% |
| `request_close_issue` | 800 | 9 | 0 | 1.1% |
| `search_issues` | 751 | 1 | 3 | 0.1% |
| `get_pr_reviews` | 646 | 1 | 0 | 0.2% |
| `merge_pr` | 645 | 5 | 0 | 0.8% |
| `merge_base_into_branch` | 623 | 75 | 9 | 12% |
| `search_code` | 514 | 0 | 2 | 0% |
| `list_workflow_runs` | 499 | 21 | 1 | 4.2% |
| `update_pr` | 474 | 26 | 0 | 5.5% |
| `get_workflow_run` | 407 | 9 | 3 | 2.2% |
| `create_sub_issue` | 376 | 14 | 2 | 3.7% |
| `list_pr_review_comments` | 355 | 0 | 1 | 0% |
| `delegate` | 342 | 3 | 0 | 0.9% |
| `list_prs` | 282 | 0 | 5 | 0% |
| `launch_sub_agent` | 247 | 19 | 1 | 7.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_large` | 170 | 3 | 0 | 1.8% |
| `delegate_readonly` | 150 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly_large` | 143 | 0 | 3 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `read_public_thread` | 82 | 0 | 0 | 0% |
| `list_issues` | 80 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `get_issue_family` | 48 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 39 | 6 | 0 | 15.4% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `search_public_issues` | 29 | 0 | 0 | 0% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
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
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 35,006 | 73% |
| `edit` | 5,587 | 11.6% |
| `search` | 3,574 | 7.5% |
| `open` | 2,235 | 4.7% |
| `verify` | 1,560 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,084 | 41.4% |
| `conventions` | 965 | 36.9% |
| `project/conventions` | 241 | 9.2% |
| `testing` | 81 | 3.1% |
| `invariant-shape` | 70 | 2.7% |
| `object-design` | 61 | 2.3% |
| `writing/japanese` | 33 | 1.3% |
| `web-search` | 16 | 0.6% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `engineering/environment` | 7 | 0.3% |
| `reference-repos` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.2% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `atomaton-surface` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,805 sessions.

**Ran to an end without a report:** 661 of 2,563 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 171 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,543,142,717 tokens** over 3,166 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the 3,139 of 3,166 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 635,777 | 3,168,414 | 11,546,188 | 73,718,100 | 4,543,142,717 |
| messages per session | 85 | 224 | 394 | 731 | 290,392 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 1,034 | 36.9% |
| `engineer` | 1,002 | 35.7% |
| `atomaton` | 661 | 23.6% |
| `architect` | 99 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 47,962 | 1,256 | 711 | 2.6% |
| `read` | 32,300 | 320 | 20 | 1% |
| `grep` | 17,771 | 520 | 46 | 2.9% |
| `edit` | 8,314 | 179 | 1 | 2.2% |
| `fetch` | 2,611 | 207 | 1 | 7.9% |
| `load_skill` | 2,406 | 23 | 4 | 1% |
| `check_merge_readiness` | 2,358 | 52 | 2 | 2.2% |
| `get_issue_comments` | 2,302 | 19 | 14 | 0.8% |
| `get_pr` | 1,955 | 24 | 4 | 1.2% |
| `get_issue` | 1,791 | 20 | 7 | 1.1% |
| `commit_and_push` | 1,766 | 132 | 5 | 7.5% |
| `get_check_runs` | 1,672 | 65 | 0 | 3.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,294 | 258 | 3 | 19.9% |
| `get_pr_diff` | 1,140 | 6 | 0 | 0.5% |
| `write` | 1,058 | 15 | 0 | 1.4% |
| `list` | 1,028 | 11 | 0 | 1.1% |
| `glob` | 1,008 | 4 | 2 | 0.4% |
| `get_branch` | 1,005 | 9 | 1 | 0.9% |
| `get_job_log` | 836 | 9 | 1 | 1.1% |
| `request_close_issue` | 800 | 9 | 0 | 1.1% |
| `search_issues` | 751 | 1 | 3 | 0.1% |
| `get_pr_reviews` | 646 | 1 | 0 | 0.2% |
| `merge_pr` | 645 | 5 | 0 | 0.8% |
| `merge_base_into_branch` | 623 | 75 | 9 | 12% |
| `search_code` | 514 | 0 | 2 | 0% |
| `list_workflow_runs` | 499 | 21 | 1 | 4.2% |
| `update_pr` | 474 | 26 | 0 | 5.5% |
| `get_workflow_run` | 407 | 9 | 3 | 2.2% |
| `create_sub_issue` | 376 | 14 | 2 | 3.7% |
| `list_pr_review_comments` | 355 | 0 | 1 | 0% |
| `delegate` | 342 | 3 | 0 | 0.9% |
| `list_prs` | 282 | 0 | 5 | 0% |
| `launch_sub_agent` | 247 | 19 | 1 | 7.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_large` | 170 | 3 | 0 | 1.8% |
| `delegate_readonly` | 150 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly_large` | 143 | 0 | 3 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `read_public_thread` | 82 | 0 | 0 | 0% |
| `list_issues` | 80 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `get_issue_family` | 48 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 39 | 6 | 0 | 15.4% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `search_public_issues` | 29 | 0 | 0 | 0% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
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
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 35,006 | 73% |
| `edit` | 5,587 | 11.6% |
| `search` | 3,574 | 7.5% |
| `open` | 2,235 | 4.7% |
| `verify` | 1,560 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,084 | 41.4% |
| `conventions` | 965 | 36.9% |
| `project/conventions` | 241 | 9.2% |
| `testing` | 81 | 3.1% |
| `invariant-shape` | 70 | 2.7% |
| `object-design` | 61 | 2.3% |
| `writing/japanese` | 33 | 1.3% |
| `web-search` | 16 | 0.6% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
| `engineering/environment` | 7 | 0.3% |
| `reference-repos` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.2% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `atomaton-surface` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-26 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-26 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-26 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-26 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-26 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-26 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-26 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `customer-doc`
- `diagram`
- `explainer-video`
- `gh-actions-surface`
- `project-bootstrap`
- `secrets-in-a-check`

## GitHub API calls

### By MCP tool, all records

A `@untrusted` row is counted from a file the run's shell commands can write.

| tool | times called | API calls | per call | by endpoint |
| --- | --- | --- | --- | --- |
| `atomaton-github-mcp/check_merge_readiness` | 114 | 1161 | 10.2 | `api graphql` 196, `pr view` 148, `api repos/:repo/issues/:n/comments` 115, `api repos/:repo/actions/runs` 114, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 114, `api repos/:repo/pulls/:n/files` 114, `api repos/:repo/rules/branches/main` 48, `api repos/:repo/rules/branches/atomaton/issue-2350` 33, `api repos/:repo/collaborators/yuma-seno/permission` 17, `api repos/:repo/rules/branches/atomaton/issue-2374` 11, `api repos/:repo/rules/branches/atomaton/issue-2381` 11, `api repos/:repo/rules/branches/atomaton/issue-2380` 6, `api repos/:repo/commits/6188e1fe3139bf1a2e96c65ad8fc38231ea250f0/check-runs` 4, `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` 4, `api repos/:repo/commits/d91aacbffb7ccd490378521ad318f5f50a6539a1/check-runs` 4, `api repos/:repo/compare/atomaton/issue-2350...6188e1fe3139bf1a2e96c65ad8fc38231ea250f0` 4, `api repos/:repo/compare/atomaton/issue-2374...b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1` 4, `api repos/:repo/compare/atomaton/issue-2381...d91aacbffb7ccd490378521ad318f5f50a6539a1` 4, `api repos/:repo/rules/branches/atomaton/issue-1974` 4, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 3, `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` 3, `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` 3, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 3, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 3, `api repos/:repo/commits/59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a/check-runs` 3, `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` 3, `api repos/:repo/commits/65aba0830b4232494936720c105184787fb79e05/check-runs` 3, `api repos/:repo/commits/65f27bc8e4cdccc10822858843573292c62a50b3/check-runs` 3, `api repos/:repo/commits/a2ce0ec49083e515c363ef9f95d61c35985f826c/check-runs` 3, `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` 3, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 3, `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` 3, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 3, `api repos/:repo/compare/atomaton/issue-2350...1852c54fbb3acee5df27ba79e37d25f8412367f3` 3, `api repos/:repo/compare/atomaton/issue-2350...391b0d7331661ce0a08c1c7c3ca3817342169359` 3, `api repos/:repo/compare/atomaton/issue-2350...59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a` 3, `api repos/:repo/compare/atomaton/issue-2350...5b95492c1e494a74cbc3d2dca2b02824bfbb210b` 3, `api repos/:repo/compare/atomaton/issue-2350...65f27bc8e4cdccc10822858843573292c62a50b3` 3, `api repos/:repo/compare/atomaton/issue-2350...a2ce0ec49083e515c363ef9f95d61c35985f826c` 3, `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` 3, `api repos/:repo/compare/atomaton/issue-2380...65aba0830b4232494936720c105184787fb79e05` 3, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 3, `api repos/:repo/compare/main...08983a4eddc77f81a941755850dfd0b51e9018bb` 3, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 3, `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` 3, `api repos/:repo/commits/0404447a70644bdf2d5021a82bd6ec080009ff7e/check-runs` 2, `api repos/:repo/commits/0bad95b69aab698be1add1ff0ebe49166a99b61a/check-runs` 2, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 2, `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` 2, `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` 2, `api repos/:repo/commits/4d8c50c9a0f7431778be17ecf1ae49efc8bc675b/check-runs` 2, `api repos/:repo/commits/8a171d812477d1edbe05faba88d94c103c8964ec/check-runs` 2, `api repos/:repo/commits/996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89/check-runs` 2, `api repos/:repo/commits/aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69/check-runs` 2, `api repos/:repo/commits/bab9a524463fa6a451feceed94a2ce0f35beacb0/check-runs` 2, `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` 2, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 2, `api repos/:repo/commits/dd6f15297165f86017e568b1654262e6ff7b2392/check-runs` 2, `api repos/:repo/commits/e53d9dad01a690ee4b87f3c59dcf332e15593178/check-runs` 2, `api repos/:repo/commits/e64667b860639edf3c192fb5dd0a58ae1e1089f4/check-runs` 2, `api repos/:repo/commits/fc56e5f1baef9fd56d468397b14b9857f3e67691/check-runs` 2, `api repos/:repo/compare/atomaton/issue-2350...4d8c50c9a0f7431778be17ecf1ae49efc8bc675b` 2, `api repos/:repo/compare/atomaton/issue-2350...e53d9dad01a690ee4b87f3c59dcf332e15593178` 2, `api repos/:repo/compare/atomaton/issue-2350...fc56e5f1baef9fd56d468397b14b9857f3e67691` 2, `api repos/:repo/compare/atomaton/issue-2374...dd6f15297165f86017e568b1654262e6ff7b2392` 2, `api repos/:repo/compare/atomaton/issue-2380...996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89` 2, `api repos/:repo/compare/atomaton/issue-2381...0bad95b69aab698be1add1ff0ebe49166a99b61a` 2, `api repos/:repo/compare/atomaton/issue-2381...8a171d812477d1edbe05faba88d94c103c8964ec` 2, `api repos/:repo/compare/atomaton/issue-2381...bab9a524463fa6a451feceed94a2ce0f35beacb0` 2, `api repos/:repo/compare/main...0404447a70644bdf2d5021a82bd6ec080009ff7e` 2, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 2, `api repos/:repo/compare/main...3846ecf828f5f2eb79566e835b4c4882035b051c` 2, `api repos/:repo/compare/main...38a49189dfaf8319abd04633cc9d68e2841b982c` 2, `api repos/:repo/compare/main...aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69` 2, `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` 2, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 2, `api repos/:repo/compare/main...e64667b860639edf3c192fb5dd0a58ae1e1089f4` 2, `api repos/:repo/commits/06c746ecefa8a1d471cd68a5c905d4344fc93745/check-runs` 1, `api repos/:repo/commits/0d39f765a65daa8396d53fa9daa2a2ab049e2cbb/check-runs` 1, `api repos/:repo/commits/13b98c5e9796a214a4878bb253f4c8c217527a0a/check-runs` 1, `api repos/:repo/commits/26dc5b711a1c564476c81d30cef566131c17d256/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2c744521231e47f7ed1cab15aa0f58675d84d513/check-runs` 1, `api repos/:repo/commits/3aef8386971b8876ac46a72c2e05297899e57710/check-runs` 1, `api repos/:repo/commits/3cfa0355feef751093c7da13aaa930c889483513/check-runs` 1, `api repos/:repo/commits/3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6/check-runs` 1, `api repos/:repo/commits/45cb6c82bb47f1e52775bb98350f35ef05d111b8/check-runs` 1, `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` 1, `api repos/:repo/commits/4dc655565d929931ccaeab55269c870ff786384a/check-runs` 1, `api repos/:repo/commits/4fb13ddf38a74e77a9ed05b435411f432779301c/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` 1, `api repos/:repo/commits/69e5a3e942034ead1c8ffde02ccda3329311ba06/check-runs` 1, `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` 1, `api repos/:repo/commits/7d43b2facbc6b0ff563a2cdd143801ae0fac9524/check-runs` 1, `api repos/:repo/commits/9209f920297efc6cf47269684ddbe92b362054e7/check-runs` 1, `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` 1, `api repos/:repo/commits/97f3ff9e7a74277420a05fc74b096025f5e7e45b/check-runs` 1, `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/bad521ac1a68028322ef2c943485ef21ad809dbc/check-runs` 1, `api repos/:repo/commits/d6d0b9dceda25f60a30f914924284ffdf8dcd9df/check-runs` 1, `api repos/:repo/commits/dfeab2d671adef920a1146d1646f1a3e194a0f90/check-runs` 1, `api repos/:repo/commits/e0b6b1d19f1060a427485d1c072ffb03cf773841/check-runs` 1, `api repos/:repo/commits/f3d72e83d391eace6c1b38c386fc9ac6a43dfe04/check-runs` 1, `api repos/:repo/commits/f3f00909a3ae76f83da802b8d198b1b3f862bb33/check-runs` 1, `api repos/:repo/commits/fdda9bb4cedc3656cfdedc490d1517ac047bcd92/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1915...0d39f765a65daa8396d53fa9daa2a2ab049e2cbb` 1, `api repos/:repo/compare/atomaton/issue-1974...bad521ac1a68028322ef2c943485ef21ad809dbc` 1, `api repos/:repo/compare/atomaton/issue-2350...13b98c5e9796a214a4878bb253f4c8c217527a0a` 1, `api repos/:repo/compare/atomaton/issue-2350...26dc5b711a1c564476c81d30cef566131c17d256` 1, `api repos/:repo/compare/atomaton/issue-2350...69e5a3e942034ead1c8ffde02ccda3329311ba06` 1, `api repos/:repo/compare/atomaton/issue-2350...97f3ff9e7a74277420a05fc74b096025f5e7e45b` 1, `api repos/:repo/compare/atomaton/issue-2350...e0b6b1d19f1060a427485d1c072ffb03cf773841` 1, `api repos/:repo/compare/atomaton/issue-2374...3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6` 1, `api repos/:repo/compare/atomaton/issue-2374...fdda9bb4cedc3656cfdedc490d1517ac047bcd92` 1, `api repos/:repo/compare/atomaton/issue-2380...3cfa0355feef751093c7da13aaa930c889483513` 1, `api repos/:repo/compare/atomaton/issue-2381...4dc655565d929931ccaeab55269c870ff786384a` 1, `api repos/:repo/compare/main...06c746ecefa8a1d471cd68a5c905d4344fc93745` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2c744521231e47f7ed1cab15aa0f58675d84d513` 1, `api repos/:repo/compare/main...3aef8386971b8876ac46a72c2e05297899e57710` 1, `api repos/:repo/compare/main...45cb6c82bb47f1e52775bb98350f35ef05d111b8` 1, `api repos/:repo/compare/main...463388edb1cfe35929c337a3bac23d755715ba47` 1, `api repos/:repo/compare/main...4fb13ddf38a74e77a9ed05b435411f432779301c` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...5f47c4fea2e757c4c09fa81e111be2245be1c5eb` 1, `api repos/:repo/compare/main...70c7022cf4eac1eeca450403a3fda5417f2c304e` 1, `api repos/:repo/compare/main...7d43b2facbc6b0ff563a2cdd143801ae0fac9524` 1, `api repos/:repo/compare/main...9209f920297efc6cf47269684ddbe92b362054e7` 1, `api repos/:repo/compare/main...950f3dc2a9771519550abc32c763aa6651bab0b2` 1, `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...d6d0b9dceda25f60a30f914924284ffdf8dcd9df` 1, `api repos/:repo/compare/main...dfeab2d671adef920a1146d1646f1a3e194a0f90` 1, `api repos/:repo/compare/main...f3d72e83d391eace6c1b38c386fc9ac6a43dfe04` 1, `api repos/:repo/compare/main...f3f00909a3ae76f83da802b8d198b1b3f862bb33` 1, `api repos/:repo/rules/branches/atomaton/issue-1915` 1, `run list` 1 |
| `atomaton-github-mcp/get_issue_comments` | 257 | 1123 | 4.4 | `api graphql` 866, `issue view` 257 |
| `atomaton-github-mcp/get_issue` | 134 | 686 | 5.1 | `api graphql` 552, `issue view` 134 |
| `atomaton-github-mcp/request_close_issue` | 19 | 437 | 23.0 | `api graphql` 231, `api repos/:repo/issues/:n/comments` 76, `api repos/:repo/issues/:n` 37, `issue comment` 29, `issue view` 19, `issue close` 11, `api repos/:repo/collaborators/yuma-seno/permission` 6, `workflow run` 5, `run list` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1603` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2376` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2385` 1 |
| `atomaton-github-mcp/get_job_log` | 420 | 420 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 420 |
| `atomaton-github-mcp/merge_pr` | 19 | 395 | 20.8 | `api graphql` 90, `api repos/:repo/issues/:n/comments` 78, `api repos/:repo/issues/:n` 28, `pr view` 26, `workflow run` 20, `api repos/:repo/actions/runs` 18, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 18, `api repos/:repo/pulls/:n/files` 18, `api repos/:repo/pulls` 9, `api repos/:repo/rules/branches/main` 9, `issue comment` 9, `pr merge` 9, `api repos/:repo/collaborators/yuma-seno/permission` 7, `api repos/:repo/rules/branches/atomaton/issue-2350` 2, `api repos/:repo/rules/branches/atomaton/issue-2374` 2, `api repos/:repo/rules/branches/atomaton/issue-2380` 2, `api repos/:repo/rules/branches/atomaton/issue-2381` 2, `workflow view` 2, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 1, `api repos/:repo/commits/0bad95b69aab698be1add1ff0ebe49166a99b61a/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a/check-runs` 1, `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` 1, `api repos/:repo/commits/65aba0830b4232494936720c105184787fb79e05/check-runs` 1, `api repos/:repo/commits/65f27bc8e4cdccc10822858843573292c62a50b3/check-runs` 1, `api repos/:repo/commits/996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` 1, `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/d91aacbffb7ccd490378521ad318f5f50a6539a1/check-runs` 1, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 1, `api repos/:repo/compare/atomaton/issue-2350...59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a` 1, `api repos/:repo/compare/atomaton/issue-2350...65f27bc8e4cdccc10822858843573292c62a50b3` 1, `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` 1, `api repos/:repo/compare/atomaton/issue-2374...b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1` 1, `api repos/:repo/compare/atomaton/issue-2380...65aba0830b4232494936720c105184787fb79e05` 1, `api repos/:repo/compare/atomaton/issue-2380...996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89` 1, `api repos/:repo/compare/atomaton/issue-2381...0bad95b69aab698be1add1ff0ebe49166a99b61a` 1, `api repos/:repo/compare/atomaton/issue-2381...d91aacbffb7ccd490378521ad318f5f50a6539a1` 1, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 1, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...5f47c4fea2e757c4c09fa81e111be2245be1c5eb` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2370` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2385` 1, `api repos/:repo/rules/branches/atomaton/issue-1974` 1 |
| `atomaton-github-mcp/create_pr` | 28 | 381 | 13.6 | `api repos/:repo/issues/:n/comments` 81, `api graphql` 44, `api repos/:repo/collaborators` 27, `api repos/:repo/issues/:n` 27, `api repos/:repo/issues/comments/:n` 27, `api repos/:repo/pulls/:n/files` 27, `issue comment` 27, `pr create` 27, `run list` 27, `workflow run` 27, `api repos/:repo/pulls` 17, `api repos/:repo/actions/runs/:n/jobs` 6, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 6, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 11 | 331 | 30.1 | `api graphql` 126, `api repos/:repo/issues/:n/comments` 81, `api repos/:repo/issues/:n` 39, `workflow run` 16, `issue comment` 13, `issue edit` 13, `label create` 13, `api repos/:repo/collaborators/yuma-seno/permission` 11, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 6, `workflow view` 3, `api repos/:repo/git/ref/heads/atomaton/issue-1974` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2350` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2374` 2, `api repos/:repo/git/ref/heads/atomaton/issue-1915` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2055` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2380` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2381` 1 |
| `atomaton-github-mcp/commit_and_push` | 57 | 298 | 5.2 | `pr list` 57, `api graphql` 50, `api repos/:repo/issues/:n/comments` 29, `api repos/:repo/pulls/:n/files` 29, `run list` 29, `workflow run` 29, `api repos/:repo/pulls` 18, `api repos/:repo/actions/runs/:n/jobs` 7, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 6, `api repos/:repo/git/refs` 6, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2319` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2352` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2370` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2376` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2384` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2396` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2398` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2401` 1 |
| `atomaton-search-mcp/search_issues` | 51 | 276 | 5.4 | `api repos/:repo/issues/:n/comments` 175, `api repos/:repo/issues` 99, `api rate_limit` 2 |
| `atomaton-github-public-mcp/read_public_thread` | 89 | 217 | 2.4 | `api repos/:repo/issues/:n` 89, `api repos/:repo/issues/:n/comments` 89, `api repos/:repo/pulls/:n/reviews` 39 |
| `atomaton-github-mcp/create_sub_issue` | 24 | 216 | 9.0 | `api graphql` 72, `api repos/:repo/collaborators` 24, `api repos/:repo/issues/:n` 24, `api repos/:repo/issues/:n/comments` 24, `issue create` 24, `issue list` 24, `label create` 24 |
| `atomaton-github-mcp/update_pr` | 26 | 130 | 5.0 | `api repos/:repo/collaborators` 26, `api repos/:repo/issues/:n` 26, `api repos/:repo/issues/:n/comments` 26, `pr edit` 26, `pr view` 26 |
| `atomaton-github-mcp/get_pr` | 100 | 100 | 1.0 | `pr view` 100 |
| `atomaton-github-mcp/get_workflow_run` | 47 | 94 | 2.0 | `api repos/:repo/actions/runs/:n` 47, `api repos/:repo/actions/runs/:n/jobs` 47 |
| `atomaton-github-public-mcp/search_public_issues` | 35 | 70 | 2.0 | `api rate_limit` 35, `api search/issues` 35 |
| `atomaton-github-mcp/merge_base_into_branch` | 11 | 64 | 5.8 | `pr list` 9, `pr view` 9, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/pulls/:n/files` 8, `run list` 8, `workflow run` 8, `api graphql` 6, `api repos/:repo/actions/runs/:n/jobs` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2, `api repos/:repo/pulls` 2 |
| `atomaton-github-mcp/get_pr_diff` | 63 | 63 | 1.0 | `api repos/:repo/pulls/:n` 63 |
| `atomaton-github-mcp/get_pr_reviews` | 45 | 45 | 1.0 | `pr view` 45 |
| `atomaton-github-mcp/list_workflow_runs` | 33 | 33 | 1.0 | `api repos/:repo/actions/runs` 18, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 10, `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` 3, `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` 2 |
| `atomaton-github-mcp/close_sub_issue` | 4 | 32 | 8.0 | `api graphql` 8, `api repos/:repo/issues/:n` 8, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/collaborators` 4, `issue close` 4 |
| `atomaton-github-mcp/get_check_runs` | 28 | 28 | 1.0 | `api repos/:repo/commits/atomaton/issue-2352/check-runs` 4, `api repos/:repo/commits/atomaton/issue-2370/check-runs` 3, `api repos/:repo/commits/13b98c5/check-runs` 1, `api repos/:repo/commits/1696ef4f96d8c0160d11e5273c2ca692b0633e26/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 1, `api repos/:repo/commits/59f5d430d/check-runs` 1, `api repos/:repo/commits/5b95492/check-runs` 1, `api repos/:repo/commits/6188e1fe/check-runs` 1, `api repos/:repo/commits/65f27bc8e/check-runs` 1, `api repos/:repo/commits/af5cb668329237a66393c581151ac5bd7215be71/check-runs` 1, `api repos/:repo/commits/atomaton/issue-1974/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2320/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2345/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2350/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2375/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2382/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2383/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/e382388d0095796dad5ee0c46b43e867b376d7fe/check-runs` 1, `api repos/:repo/commits/ebe3e343/check-runs` 1, `api repos/:repo/commits/ee514c09ac4ab723deddefa636085742d0211251/check-runs` 1, `api repos/:repo/commits/HEAD/check-runs` 1 |
| `atomaton-github-mcp/get_branch` | 17 | 17 | 1.0 | `api repos/:repo/branches/atomaton/issue-2055` 3, `api repos/:repo/branches/atomaton/issue-1974` 2, `api repos/:repo/branches/atomaton/issue-2320` 2, `api repos/:repo/branches/atomaton/issue-2372` 2, `api repos/:repo/branches/atomaton/issue-2380` 2, `api repos/:repo/branches/atomaton/issue-2332` 1, `api repos/:repo/branches/atomaton/issue-2350` 1, `api repos/:repo/branches/atomaton/issue-2374` 1, `api repos/:repo/branches/atomaton/issue-2375` 1, `api repos/:repo/branches/feat/shipped-models-antigravity` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/create_root_issue` | 1 | 17 | 17.0 | `api graphql` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues/:n` 2, `issue list` 2, `api repos/:repo/collaborators` 1, `issue create` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_pr_review_comments` | 16 | 16 | 1.0 | `api repos/:repo/pulls/:n/comments` 16 |
| `atomaton-github-mcp/list_prs` | 6 | 9 | 1.5 | `pr list` 6, `api graphql` 3 |
| `atomaton-github-mcp/open_base_edit_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/pulls/:n/files` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-files-mcp/read` | 2347 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 1477 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 568 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 541 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 445 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 120 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 40 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 34 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 25 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 25 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 22 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 21 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 18 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 11 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly_large` | 11 | 0 | 0.0 |  |
| `atomaton-files-mcp/list@untrusted` | 9 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 7 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 4 | 0 | 0.0 |  |
| `atomaton-files-mcp/write@untrusted` | 3 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 3296 |
| Atomaton Runner | `api graphql` | 828 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 761 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 381 |
| Atomaton Runner | `run list` | 277 |
| Atomaton Runner | `pr view` | 120 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 81 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 61 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 56 |
| Atomaton Runner | `api rate_limit` | 51 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 50 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 41 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 40 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 40 |
| Atomaton Runner | `issue view` | 40 |
| Atomaton Runner | `pr list` | 35 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 34 |
| Atomaton Runner | `api repos/:repo/collaborators` | 33 |
| Atomaton Runner | `workflow run` | 31 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 19 |
| Atomaton Runner | `api repos/:repo/pulls` | 18 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2380` | 17 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 16 |
| Atomaton Runner | `api repos/:repo/commits/65aba0830b4232494936720c105184787fb79e05/check-runs` | 16 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2381` | 16 |
| Atomaton Runner | `api repos/:repo/commits/d91aacbffb7ccd490378521ad318f5f50a6539a1/check-runs` | 15 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 14 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 14 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` | 11 |
| Atomaton Runner | `label create` | 11 |
| Atomaton Runner | `api repos/:repo/commits/e64667b860639edf3c192fb5dd0a58ae1e1089f4/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2380...65aba0830b4232494936720c105184787fb79e05` | 10 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2381...d91aacbffb7ccd490378521ad318f5f50a6539a1` | 10 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2350` | 10 |
| Atomaton Runner | `issue comment` | 10 |
| Atomaton Runner | `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 7 |
| Atomaton Runner | `api repos/:repo/compare/main...e64667b860639edf3c192fb5dd0a58ae1e1089f4` | 6 |
| Atomaton Runner | `api repos/:repo/commits/0d39f765a65daa8396d53fa9daa2a2ab049e2cbb/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/69e5a3e942034ead1c8ffde02ccda3329311ba06/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/e0b6b1d19f1060a427485d1c072ffb03cf773841/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...5f47c4fea2e757c4c09fa81e111be2245be1c5eb` | 5 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` | 5 |
| Atomaton Runner | `api repos/:repo/issues` | 5 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-1915` | 5 |
| Atomaton Runner | `api search/issues` | 5 |
| Atomaton Runner | `pr create` | 5 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2398` | 4 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton/business-docs/issues/:n/fonts-chrome.png` | 3 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton/business-docs/issues/:n/fonts-resvg.png` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1915...0d39f765a65daa8396d53fa9daa2a2ab049e2cbb` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2350...69e5a3e942034ead1c8ffde02ccda3329311ba06` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2350...e0b6b1d19f1060a427485d1c072ffb03cf773841` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Runner | `pr edit` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2383` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2396` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2401` | 2 |
| Atomaton Runner | `issue create` | 2 |
| Atomaton Runner | `issue edit` | 2 |
| Atomaton Runner | `issue list` | 2 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2380` | 1 |
| Atomaton Runner | `api repos/:repo/commits/2c744521231e47f7ed1cab15aa0f58675d84d513/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/3cfa0355feef751093c7da13aaa930c889483513/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/atomaton/issue-2383/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/bab9a524463fa6a451feceed94a2ce0f35beacb0/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2402` | 1 |
| Atomaton Runner | `api repos/:repo/git/ref/heads/atomaton/issue-1915` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2383` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Runner | `issue close` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| **Atomaton Patrol** | (all) | 1463 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 586 |
| Atomaton Patrol | `api graphql` | 461 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 139 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 92 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 59 |
| Atomaton Patrol | `pr view` | 20 |
| Atomaton Patrol | `api rate_limit` | 14 |
| Atomaton Patrol | `run list` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 9 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 6 |
| Atomaton Patrol | `label create` | 6 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-pr-entry.yml/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/0d39f765a65daa8396d53fa9daa2a2ab049e2cbb/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/69e5a3e942034ead1c8ffde02ccda3329311ba06/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/dd6f15297165f86017e568b1654262e6ff7b2392/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/e0b6b1d19f1060a427485d1c072ffb03cf773841/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/f85325db49c157b72efa4e4ea641b19ba2a80b3c/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/fef507eef3835c3731a60a498b30d3f4aee3f1ac/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2350` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Patrol | `issue comment` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/29ae6ecf7c321306576387180976015ee086a655/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/95851e355ead10d78f915c6f95c3914ce56e4dbe/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/9e5b6270419f2cf3c92c08c412c7a4f1980c23a8/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/bab9a524463fa6a451feceed94a2ce0f35beacb0/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/e64667b860639edf3c192fb5dd0a58ae1e1089f4/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/f538f29f44d0ebdb5a40d186d51a295e357124ee/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1915` | 1 |
| Atomaton Patrol | `issue create` | 1 |
| **Atomaton Validate PR** | (all) | 571 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 87 |
| Atomaton Validate PR | `pr view` | 67 |
| Atomaton Validate PR | `api graphql` | 66 |
| Atomaton Validate PR | `run list` | 56 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 40 |
| Atomaton Validate PR | `workflow run` | 23 |
| Atomaton Validate PR | `release download` | 19 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 17 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 16 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 14 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 13 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 13 |
| Atomaton Validate PR | `workflow view` | 13 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 11 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/d91aacbffb7ccd490378521ad318f5f50a6539a1/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/e64667b860639edf3c192fb5dd0a58ae1e1089f4/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2350` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/65aba0830b4232494936720c105184787fb79e05/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2381` | 5 |
| Atomaton Validate PR | `issue comment` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/0d39f765a65daa8396d53fa9daa2a2ab049e2cbb/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/494ab34f12c5ee01d4977b595c0668946290e881/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/69e5a3e942034ead1c8ffde02ccda3329311ba06/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/9e5b6270419f2cf3c92c08c412c7a4f1980c23a8/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/e0b6b1d19f1060a427485d1c072ffb03cf773841/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/f85325db49c157b72efa4e4ea641b19ba2a80b3c/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/e382388d0095796dad5ee0c46b43e867b376d7fe...69e5a3e942034ead1c8ffde02ccda3329311ba06` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/e382388d0095796dad5ee0c46b43e867b376d7fe...e0b6b1d19f1060a427485d1c072ffb03cf773841` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/f5e9156430621f521abda7481548c97e88d1e914...9e5b6270419f2cf3c92c08c412c7a4f1980c23a8` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/f538f29f44d0ebdb5a40d186d51a295e357124ee/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/compare/e382388d0095796dad5ee0c46b43e867b376d7fe...494ab34f12c5ee01d4977b595c0668946290e881` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/2cdbde6a5858c4fc9cdddfcd6d7571fcd357c7d0/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/9251522a10367e3782d3cd427af8958ae06e208b/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/f07c26f82a5a14e6017426fd88a340b9c010a0e0/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/f538f29f44d0ebdb5a40d186d51a295e357124ee/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/fef507eef3835c3731a60a498b30d3f4aee3f1ac/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/30b59bc9a0d3231640b0193c29d43c5902246d9f...0d39f765a65daa8396d53fa9daa2a2ab049e2cbb` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/30b59bc9a0d3231640b0193c29d43c5902246d9f...5f47c4fea2e757c4c09fa81e111be2245be1c5eb` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/30b59bc9a0d3231640b0193c29d43c5902246d9f...e64667b860639edf3c192fb5dd0a58ae1e1089f4` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/30b59bc9a0d3231640b0193c29d43c5902246d9f...fef507eef3835c3731a60a498b30d3f4aee3f1ac` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/6566aa08c483d3a69a0d31e7b4e5bc6ff98fc8d2...65aba0830b4232494936720c105184787fb79e05` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b8a78e6965ded28b7636ba92e245455ca498e1e7...d91aacbffb7ccd490378521ad318f5f50a6539a1` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1915` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2380` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/1a722d64f2fe6e4c21b053d142a386d9c2a4f89a...9251522a10367e3782d3cd427af8958ae06e208b` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...f538f29f44d0ebdb5a40d186d51a295e357124ee` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2374` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| **Atomaton Check** | (all) | 179 |
| Atomaton Check | `api graphql` | 36 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 32 |
| Atomaton Check | `api repos/:repo/issues/:n` | 16 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 15 |
| Atomaton Check | `pr view` | 13 |
| Atomaton Check | `workflow run` | 13 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 10 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 10 |
| Atomaton Check | `run list` | 10 |
| Atomaton Check | `issue edit` | 3 |
| Atomaton Check | `label create` | 3 |
| Atomaton Check | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Check | `api repos/:repo/commits/0d39f765a65daa8396d53fa9daa2a2ab049e2cbb/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/29ae6ecf7c321306576387180976015ee086a655/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/494ab34f12c5ee01d4977b595c0668946290e881/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/65aba0830b4232494936720c105184787fb79e05/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/69e5a3e942034ead1c8ffde02ccda3329311ba06/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/95851e355ead10d78f915c6f95c3914ce56e4dbe/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/9e5b6270419f2cf3c92c08c412c7a4f1980c23a8/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/d91aacbffb7ccd490378521ad318f5f50a6539a1/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/e0b6b1d19f1060a427485d1c072ffb03cf773841/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/e382388d0095796dad5ee0c46b43e867b376d7fe/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/e64667b860639edf3c192fb5dd0a58ae1e1089f4/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/f538f29f44d0ebdb5a40d186d51a295e357124ee/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/f85325db49c157b72efa4e4ea641b19ba2a80b3c/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/fef507eef3835c3731a60a498b30d3f4aee3f1ac/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/git/ref/heads/atomaton/issue-2350` | 1 |
| Atomaton Check | `issue comment` | 1 |
| **Atomaton Merge Queue** | (all) | 152 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n/comments` | 30 |
| Atomaton Merge Queue | `pr view` | 18 |
| Atomaton Merge Queue | `api graphql` | 11 |
| Atomaton Merge Queue | `api repos/:repo/pulls/:n/files` | 10 |
| Atomaton Merge Queue | `api repos/:repo/pulls` | 9 |
| Atomaton Merge Queue | `api repos/:repo/actions/runs` | 7 |
| Atomaton Merge Queue | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 7 |
| Atomaton Merge Queue | `issue comment` | 6 |
| Atomaton Merge Queue | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Merge Queue | `workflow run` | 5 |
| Atomaton Merge Queue | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Merge Queue | `api repos/:repo/commits/fef507eef3835c3731a60a498b30d3f4aee3f1ac/statuses` | 3 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n` | 3 |
| Atomaton Merge Queue | `api repos/:repo/merges` | 3 |
| Atomaton Merge Queue | `pr merge` | 3 |
| Atomaton Merge Queue | `run list` | 3 |
| Atomaton Merge Queue | `api repos/:repo/commits/f538f29f44d0ebdb5a40d186d51a295e357124ee/statuses` | 2 |
| Atomaton Merge Queue | `api repos/:repo/commits/f85325db49c157b72efa4e4ea641b19ba2a80b3c/statuses` | 2 |
| Atomaton Merge Queue | `api repos/:repo/commits/fef507eef3835c3731a60a498b30d3f4aee3f1ac/check-runs` | 2 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...f85325db49c157b72efa4e4ea641b19ba2a80b3c` | 2 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...fef507eef3835c3731a60a498b30d3f4aee3f1ac` | 2 |
| Atomaton Merge Queue | `api repos/:repo/rules/branches/atomaton/issue-2381` | 2 |
| Atomaton Merge Queue | `api rate_limit` | 1 |
| Atomaton Merge Queue | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/9e5b6270419f2cf3c92c08c412c7a4f1980c23a8/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/d91aacbffb7ccd490378521ad318f5f50a6539a1/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/f538f29f44d0ebdb5a40d186d51a295e357124ee/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/f85325db49c157b72efa4e4ea641b19ba2a80b3c/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/atomaton/issue-2381...9e5b6270419f2cf3c92c08c412c7a4f1980c23a8` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/atomaton/issue-2381...d91aacbffb7ccd490378521ad318f5f50a6539a1` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...5f47c4fea2e757c4c09fa81e111be2245be1c5eb` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...f538f29f44d0ebdb5a40d186d51a295e357124ee` | 1 |
| Atomaton Merge Queue | `api repos/:repo/git/refs/heads/atomaton/issue-2384` | 1 |
| Atomaton Merge Queue | `api repos/:repo/statuses/f85325db49c157b72efa4e4ea641b19ba2a80b3c` | 1 |
| Atomaton Merge Queue | `workflow view` | 1 |
| **Atomaton Deploy** | (all) | 11 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 5 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Deploy | `api repos/:repo/compare/30b59bc9a0d3231640b0193c29d43c5902246d9f...88afb90f867cb36a709c8c7719051f4c49df73d6` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/main...9bfb41d61370f508693aec1dd60bef5339fcceff` | 1 |
| Atomaton Deploy | `workflow run` | 1 |
| **Atomaton PR Closed** | (all) | 9 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 2 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/fef507eef3835c3731a60a498b30d3f4aee3f1ac/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |
| **Atomaton Entry** | (all) | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 1 |

Total: 5685 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-26 11:00 | 6 | 641 | 163 | Atomaton Patrol: 403, Atomaton New Release: 2, Atomaton Manual Comment: 236 |
| 2026-12-26 12:00 | 26 | 1944 | 465 | Atomaton Manual Comment: 331, Atomaton Patrol: 565, Atomaton Validate PR: 198, Atomaton Entry: 2, Atomaton Check: 24, Atomaton New Release: 2, Atomaton Runner: 822 |
| 2026-12-26 13:00 | 31 | 2887 | 737 | Atomaton Validate PR: 184, Atomaton Runner: 1429, Atomaton Manual Comment: 355, Atomaton Check: 19, Atomaton Patrol: 875, Atomaton New Release: 2, Atomaton Merge Queue: 20, Atomaton Entry: 3 |
| 2026-12-26 14:00 | 58 | 4125 | 937 | Atomaton Run Watch: 13, Atomaton Manual Comment: 132, Atomaton Check: 76, Atomaton Entry: 123, Atomaton Runner: 2381, Atomaton Patrol: 1068, Atomaton Validate PR: 279, Atomaton Merge Queue: 35, Atomaton PR Entry: 9, Atomaton Deploy Entry: 0, Atomaton New Release: 2, Atomaton Deploy: 7 |
| 2026-12-26 15:00 | 105 | 6862 | 1544 | Atomaton Validate PR: 596, Atomaton Check: 194, Atomaton Runner: 3822, Atomaton Patrol: 1418, Atomaton Entry: 1, Atomaton Manual Comment: 669, Atomaton Sub-Issue Closed: 25, Atomaton PR Closed: 19, Atomaton Merge Queue: 82, Atomaton Deploy: 8, Atomaton PR Entry: 5, Atomaton Deploy Entry: 2, Atomaton Update: 17, Atomaton New Release: 4 |
| 2026-12-26 16:00 | 50 | 3313 | 731 | Atomaton Validate PR: 451, Atomaton Entry: 1, Atomaton Merge Queue: 95, Atomaton Patrol: 965, Atomaton New Release: 2, Atomaton Check: 61, Atomaton Runner: 1731, Atomaton Deploy: 7 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-26 11:00 | 4959 / 5000 | 4949 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 12:00 | 4757 / 5000 | 4770 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 13:00 | 4604 / 5000 | 4746 / 5000 | 25 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 14:00 | 4426 / 5000 | 4586 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 15:00 | 3988 / 5000 | 4421 / 5000 | 24 / 30 | 10 / 10 | 4739 / 5000 | 4903 / 5000 |
| 2026-12-26 16:00 | 4085 / 5000 | 4433 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51974015333#1** |  |  | 3 | 0 |  |  |
| 51974015333 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/main...9bfb41d61370f508693aec1dd60bef5339fcceff` | 1 |  |  |  |
| 51974015333 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51974015333 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51973949899#1** |  |  | 13 | 1 |  |  |
| 51973949899 | Atomaton Validate PR / machinery | `api repos/:repo/compare/e382388d0095796dad5ee0c46b43e867b376d7fe...494ab34f12c5ee01d4977b595c0668946290e881` | 1 |  |  |  |
| 51973949899 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51973949899 | Atomaton Validate PR / validate | `api repos/:repo/commits/494ab34f12c5ee01d4977b595c0668946290e881/check-runs` | 2 |  |  |  |
| 51973949899 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51973949899 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51973949899 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51973949899 | Atomaton Validate PR / validate | `api repos/:repo/compare/e382388d0095796dad5ee0c46b43e867b376d7fe...494ab34f12c5ee01d4977b595c0668946290e881` | 1 |  |  |  |
| 51973949899 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51973949899 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51973949899 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51973949899 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51973534164#1** |  |  | 169 | 35 | 118 | 111 |
| 51973534164 | Atomaton Runner / run | `api graphql` | 30 |  |  |  |
| 51973534164 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 29 |  |  |  |
| 51973534164 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 28 |  |  |  |
| 51973534164 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51973534164 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51973534164 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51973534164 | Atomaton Runner / run | `api repos/:repo/commits/0d39f765a65daa8396d53fa9daa2a2ab049e2cbb/check-runs` | 5 |  |  |  |
| 51973534164 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-1915` | 5 |  |  |  |
| 51973534164 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51973534164 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51973534164 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51973534164 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-1915...0d39f765a65daa8396d53fa9daa2a2ab049e2cbb` | 3 |  |  |  |
| 51973534164 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51973534164 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51973534164 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51973534164 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51973534164 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51973534164 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51973534164 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51973534164 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51973534164 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51973534164 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51973534164 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51973534164 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51974321662#1** |  |  | 19 | 1 |  |  |
| 51974321662 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51974321662 | Atomaton Merge Queue / advance | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 51974321662 | Atomaton Merge Queue / advance | `issue comment` | 2 |  |  |  |
| 51974321662 | Atomaton Merge Queue / advance | `pr view` | 2 |  |  |  |
| 51974321662 | Atomaton Merge Queue / advance | `api graphql` | 1 |  |  |  |
| 51974321662 | Atomaton Merge Queue / advance | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51974321662 | Atomaton Merge Queue / advance | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51974321662 | Atomaton Merge Queue / advance | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51974321662 | Atomaton Merge Queue / advance | `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` | 1 |  |  |  |
| 51974321662 | Atomaton Merge Queue / advance | `api repos/:repo/compare/main...5f47c4fea2e757c4c09fa81e111be2245be1c5eb` | 1 |  |  |  |
| 51974321662 | Atomaton Merge Queue / advance | `api repos/:repo/merges` | 1 |  |  |  |
| 51974321662 | Atomaton Merge Queue / advance | `api repos/:repo/pulls` | 1 |  |  |  |
| 51974321662 | Atomaton Merge Queue / advance | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51974321662 | Atomaton Merge Queue / advance | `run list` | 1 |  |  |  |
| 51974321662 | Atomaton Merge Queue / advance | `workflow run` | 1 |  |  |  |
| **51973639598#1** |  |  | 100 | 19 | 96 | 83 |
| 51973639598 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |  |  |
| 51973639598 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 12 |  |  |  |
| 51973639598 | Atomaton Runner / run | `api graphql` | 11 |  |  |  |
| 51973639598 | Atomaton Runner / run | `run list` | 9 |  |  |  |
| 51973639598 | Atomaton Runner / run | `pr view` | 8 |  |  |  |
| 51973639598 | Atomaton Runner / run | `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` | 5 |  |  |  |
| 51973639598 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51973639598 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51973639598 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51973639598 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51973639598 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51973639598 | Atomaton Runner / run | `api repos/:repo/compare/main...5f47c4fea2e757c4c09fa81e111be2245be1c5eb` | 3 |  |  |  |
| 51973639598 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51973639598 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51973639598 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51973639598 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51973639598 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51973639598 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51973639598 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51973639598 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51973639598 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51973639598 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51973639598 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51974452180#1** |  |  | 8 | 0 |  |  |
| 51974452180 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51974452180 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51974452180 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51974452180 | Atomaton Check / signal-validation | `api repos/:repo/commits/494ab34f12c5ee01d4977b595c0668946290e881/check-runs` | 1 |  |  |  |
| 51974452180 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51974452180 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51974452180 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51974452180 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51974408765#1** |  |  | 0 | 0 |  |  |
| **51973768110#1** |  |  | 151 | 36 | 93 | 80 |
| 51973768110 | Atomaton Runner / run | `api graphql` | 32 |  |  |  |
| 51973768110 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 28 |  |  |  |
| 51973768110 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |  |  |
| 51973768110 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 12 |  |  |  |
| 51973768110 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51973768110 | Atomaton Runner / run | `pr view` | 8 |  |  |  |
| 51973768110 | Atomaton Runner / run | `api repos/:repo/commits/69e5a3e942034ead1c8ffde02ccda3329311ba06/check-runs` | 5 |  |  |  |
| 51973768110 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2350` | 5 |  |  |  |
| 51973768110 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51973768110 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51973768110 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2350...69e5a3e942034ead1c8ffde02ccda3329311ba06` | 3 |  |  |  |
| 51973768110 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51973768110 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51973768110 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51973768110 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51973768110 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51973768110 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51973768110 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51973768110 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51973768110 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51973768110 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51973768110 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51973768110 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51974409715#1** |  |  | 8 | 1 |  |  |
| 51974409715 | Atomaton Validate PR / validate | `api repos/:repo/commits/f07c26f82a5a14e6017426fd88a340b9c010a0e0/check-runs` | 2 |  |  |  |
| 51974409715 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51974409715 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51974409715 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51974409715 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51974409715 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51974409715 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51974452111#1** |  |  | 54 | 8 |  |  |
| 51974452111 | Atomaton Validate PR / machinery | `api repos/:repo/compare/e382388d0095796dad5ee0c46b43e867b376d7fe...e0b6b1d19f1060a427485d1c072ffb03cf773841` | 1 |  |  |  |
| 51974452111 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51974452111 | Atomaton Validate PR / validate | `api graphql` | 12 |  |  |  |
| 51974452111 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 12 |  |  |  |
| 51974452111 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51974452111 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |  |  |
| 51974452111 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51974452111 | Atomaton Validate PR / validate | `api repos/:repo/commits/e0b6b1d19f1060a427485d1c072ffb03cf773841/check-runs` | 2 |  |  |  |
| 51974452111 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51974452111 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51974452111 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51974452111 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51974452111 | Atomaton Validate PR / validate | `api repos/:repo/compare/e382388d0095796dad5ee0c46b43e867b376d7fe...e0b6b1d19f1060a427485d1c072ffb03cf773841` | 1 |  |  |  |
| 51974452111 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51974452111 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51974452111 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51974452111 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51974814494#1** |  |  | 0 | 0 |  |  |
| **51975165451#1** |  |  | 23 | 3 |  |  |
| 51975165451 | Atomaton Validate PR / machinery | `api repos/:repo/compare/f5e9156430621f521abda7481548c97e88d1e914...9e5b6270419f2cf3c92c08c412c7a4f1980c23a8` | 1 |  |  |  |
| 51975165451 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51975165451 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51975165451 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51975165451 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51975165451 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51975165451 | Atomaton Validate PR / validate | `api repos/:repo/commits/9e5b6270419f2cf3c92c08c412c7a4f1980c23a8/check-runs` | 2 |  |  |  |
| 51975165451 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51975165451 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51975165451 | Atomaton Validate PR / validate | `api repos/:repo/compare/f5e9156430621f521abda7481548c97e88d1e914...9e5b6270419f2cf3c92c08c412c7a4f1980c23a8` | 1 |  |  |  |
| 51975165451 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51975165451 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2381` | 1 |  |  |  |
| 51975165451 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51975165451 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51975354322#1** |  |  | 8 | 1 |  |  |
| 51975354322 | Atomaton Validate PR / validate | `api repos/:repo/commits/2cdbde6a5858c4fc9cdddfcd6d7571fcd357c7d0/check-runs` | 2 |  |  |  |
| 51975354322 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51975354322 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51975354322 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51975354322 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51975354322 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51975354322 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51973550857#1** |  |  | 126 | 25 | 180 | 145 |
| 51973550857 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 39 |  |  |  |
| 51973550857 | Atomaton Runner / run | `api graphql` | 27 |  |  |  |
| 51973550857 | Atomaton Runner / run | `run list` | 17 |  |  |  |
| 51973550857 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 12 |  |  |  |
| 51973550857 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 7 |  |  |  |
| 51973550857 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |  |  |  |
| 51973550857 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 4 |  |  |  |
| 51973550857 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51973550857 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51973550857 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51973550857 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51973550857 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` | 1 |  |  |  |
| 51973550857 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51973550857 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51973550857 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51973550857 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51973550857 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51975516210#1** |  |  | 35 | 4 |  |  |
| 51975516210 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51975516210 | Atomaton Merge Queue / advance | `api graphql` | 8 |  |  |  |
| 51975516210 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51975516210 | Atomaton Merge Queue / advance | `pr view` | 3 |  |  |  |
| 51975516210 | Atomaton Merge Queue / advance | `api repos/:repo/pulls` | 2 |  |  |  |
| 51975516210 | Atomaton Merge Queue / advance | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51975516210 | Atomaton Merge Queue / advance | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51975516210 | Atomaton Merge Queue / advance | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51975516210 | Atomaton Merge Queue / advance | `api repos/:repo/commits/9e5b6270419f2cf3c92c08c412c7a4f1980c23a8/check-runs` | 1 |  |  |  |
| 51975516210 | Atomaton Merge Queue / advance | `api repos/:repo/compare/atomaton/issue-2381...9e5b6270419f2cf3c92c08c412c7a4f1980c23a8` | 1 |  |  |  |
| 51975516210 | Atomaton Merge Queue / advance | `api repos/:repo/git/refs/heads/atomaton/issue-2384` | 1 |  |  |  |
| 51975516210 | Atomaton Merge Queue / advance | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51975516210 | Atomaton Merge Queue / advance | `api repos/:repo/rules/branches/atomaton/issue-2381` | 1 |  |  |  |
| 51975516210 | Atomaton Merge Queue / advance | `pr merge` | 1 |  |  |  |
| 51975516210 | Atomaton Merge Queue / advance | `workflow run` | 1 |  |  |  |
| **51975667378#1** |  |  | 0 | 0 |  |  |
| **51974858467#1** |  |  | 195 | 37 | 66 | 50 |
| 51974858467 | Atomaton Runner / run | `api graphql` | 51 |  |  |  |
| 51974858467 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 38 |  |  |  |
| 51974858467 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 21 |  |  |  |
| 51974858467 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |  |  |
| 51974858467 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51974858467 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51974858467 | Atomaton Runner / run | `api repos/:repo/commits/e0b6b1d19f1060a427485d1c072ffb03cf773841/check-runs` | 5 |  |  |  |
| 51974858467 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2350` | 5 |  |  |  |
| 51974858467 | Atomaton Runner / run | `issue view` | 4 |  |  |  |
| 51974858467 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51974858467 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51974858467 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2350...e0b6b1d19f1060a427485d1c072ffb03cf773841` | 3 |  |  |  |
| 51974858467 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51974858467 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51974858467 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51974858467 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51974858467 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51974858467 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51974858467 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51974858467 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51974858467 | Atomaton Runner / run | `api repos/:repo/issues` | 1 |  |  |  |
| 51974858467 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51974858467 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51974858467 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51974858467 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51976218753#1** |  |  | 60 | 0 | 68 | 8 |
| 51976218753 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51976218753 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51976218753 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 50 |  |  |  |
| 51976218753 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |  |  |
| 51976218753 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51976218753 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| **51976165200#1** |  |  | 52 | 8 |  |  |
| 51976165200 | Atomaton Validate PR / validate | `api graphql` | 12 |  |  |  |
| 51976165200 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 12 |  |  |  |
| 51976165200 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51976165200 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |  |  |
| 51976165200 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51976165200 | Atomaton Validate PR / validate | `api repos/:repo/commits/494ab34f12c5ee01d4977b595c0668946290e881/check-runs` | 2 |  |  |  |
| 51976165200 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51976165200 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51976165200 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51976165200 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51976165200 | Atomaton Validate PR / validate | `api repos/:repo/compare/e382388d0095796dad5ee0c46b43e867b376d7fe...494ab34f12c5ee01d4977b595c0668946290e881` | 1 |  |  |  |
| 51976165200 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51976165200 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51976165200 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51976165200 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51976187217#1** |  |  | 11 | 1 |  |  |
| 51976187217 | Atomaton Validate PR / validate | `api repos/:repo/commits/9251522a10367e3782d3cd427af8958ae06e208b/check-runs` | 2 |  |  |  |
| 51976187217 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51976187217 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51976187217 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51976187217 | Atomaton Validate PR / validate | `api repos/:repo/compare/1a722d64f2fe6e4c21b053d142a386d9c2a4f89a...9251522a10367e3782d3cd427af8958ae06e208b` | 1 |  |  |  |
| 51976187217 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2374` | 1 |  |  |  |
| 51976187217 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51976187217 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51976187217 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
