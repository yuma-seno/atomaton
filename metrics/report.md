# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2027-01-02.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,257 | 4.6% | 163 | 8,304 | 13 | 11.4 |
| Last 30 days | 6,749 | 4% | 104 | 8,304 | 10 | 9.7 |
| Last year | 8,226 | 4.7% | 124 | 10,246 | 11 | 10.8 |
| All time | 8,226 | 4.7% | 124 | 10,246 | 11 | 10.8 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 7,837 |
| `failed` | 239 |
| `context_limit` | 105 |
| `stopped` | 45 |

## Last 7 days

493 sessions.

**Ran to an end without a report:** 137 of 473 sessions whose last run the core recorded as `completed` — 29%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**486,648,246 tokens** over 376 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**85% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 811,849 | 2,293,909 | 12,239,736 | 22,489,518 | 486,648,246 |
| messages per session | 89 | 117 | 185 | 297 | 43,572 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 228 | 46.2% |
| `engineer` | 194 | 39.4% |
| `atomaton` | 58 | 11.8% |
| `architect` | 13 | 2.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,254 | 213 | 74 | 4.1% |
| `read` | 5,029 | 29 | 1 | 0.6% |
| `grep` | 1,673 | 78 | 0 | 4.7% |
| `load_skill` | 1,253 | 3 | 1 | 0.2% |
| `get_job_log` | 1,052 | 12 | 0 | 1.1% |
| `check_merge_readiness` | 407 | 0 | 0 | 0% |
| `edit` | 398 | 6 | 0 | 1.5% |
| `get_issue_comments` | 384 | 4 | 0 | 1% |
| `get_pr` | 340 | 2 | 1 | 0.6% |
| `commit_and_push` | 314 | 4 | 0 | 1.3% |
| `get_issue` | 226 | 2 | 0 | 0.9% |
| `create_pr` | 165 | 0 | 0 | 0% |
| `fetch` | 156 | 7 | 2 | 4.5% |
| `get_pr_diff` | 146 | 0 | 0 | 0% |
| `update_pr` | 145 | 6 | 0 | 4.1% |
| `get_pr_reviews` | 141 | 0 | 0 | 0% |
| `get_check_runs` | 127 | 10 | 0 | 7.9% |
| `read_public_thread` | 119 | 0 | 0 | 0% |
| `get_branch` | 114 | 0 | 0 | 0% |
| `get_workflow_run` | 103 | 0 | 0 | 0% |
| `search_issues` | 99 | 0 | 0 | 0% |
| `merge_pr` | 97 | 3 | 0 | 3.1% |
| `list_workflow_runs` | 90 | 0 | 0 | 0% |
| `request_close_issue` | 79 | 2 | 0 | 2.5% |
| `get_issue_family` | 71 | 1 | 0 | 1.4% |
| `create_sub_issue` | 65 | 3 | 0 | 4.6% |
| `write` | 65 | 0 | 0 | 0% |
| `search_code` | 51 | 0 | 0 | 0% |
| `delegate_large` | 47 | 2 | 0 | 4.3% |
| `merge_base_into_branch` | 47 | 9 | 0 | 19.1% |
| `launch_sub_agent` | 43 | 2 | 0 | 4.7% |
| `search_public_issues` | 37 | 0 | 0 | 0% |
| `delegate_readonly_large` | 35 | 0 | 0 | 0% |
| `list_pr_review_comments` | 29 | 0 | 0 | 0% |
| `glob` | 28 | 0 | 0 | 0% |
| `list_prs` | 27 | 0 | 0 | 0% |
| `list` | 24 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 14 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 3 | 0 | 21.4% |
| `list_issues` | 13 | 0 | 0 | 0% |
| `delegate` | 12 | 0 | 0 | 0% |
| `delegate_readonly` | 11 | 0 | 0 | 0% |
| `sync_branch` | 11 | 2 | 0 | 18.2% |
| `close_sub_issue` | 8 | 1 | 0 | 12.5% |
| `hand_off_after_ci` | 7 | 0 | 0 | 0% |
| `publish_draft` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `wait_for_issue` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,508 | 66.8% |
| `edit` | 1,180 | 22.5% |
| `open` | 300 | 5.7% |
| `search` | 144 | 2.7% |
| `verify` | 122 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 388 | 31% |
| `conventions` | 323 | 25.8% |
| `testing` | 263 | 21% |
| `object-design` | 191 | 15.2% |
| `invariant-shape` | 82 | 6.5% |
| `on-demand-audit` | 2 | 0.2% |
| `reference-repos` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `diagram` | 1 | 0.1% |

## Last 30 days

2,411 sessions.

**Ran to an end without a report:** 630 of 2,340 sessions whose last run the core recorded as `completed` — 26.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,327,774,697 tokens** over 2,799 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.5% of that prompt was served from cache**, over the 2,774 of 2,799 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 568,607 | 2,626,519 | 9,909,951 | 35,882,108 | 3,327,774,697 |
| messages per session | 85 | 196 | 331 | 598 | 234,850 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 936 | 38.8% |
| `engineer` | 848 | 35.2% |
| `atomaton` | 520 | 21.6% |
| `architect` | 100 | 4.1% |
| `designer` | 7 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,148 | 1,123 | 543 | 3% |
| `read` | 24,958 | 270 | 20 | 1.1% |
| `grep` | 11,830 | 435 | 19 | 3.7% |
| `edit` | 5,046 | 113 | 1 | 2.2% |
| `load_skill` | 2,961 | 17 | 5 | 0.6% |
| `check_merge_readiness` | 2,293 | 52 | 2 | 2.3% |
| `get_issue_comments` | 1,959 | 21 | 4 | 1.1% |
| `commit_and_push` | 1,636 | 112 | 5 | 6.8% |
| `get_pr` | 1,606 | 16 | 5 | 1% |
| `get_job_log` | 1,499 | 21 | 1 | 1.4% |
| `get_issue` | 1,349 | 7 | 2 | 0.5% |
| `fetch` | 1,218 | 89 | 3 | 7.3% |
| `get_check_runs` | 1,169 | 50 | 0 | 4.3% |
| `create_pr` | 1,101 | 176 | 3 | 16% |
| `get_pr_diff` | 1,005 | 3 | 0 | 0.3% |
| `get_branch` | 754 | 9 | 1 | 1.2% |
| `write` | 733 | 9 | 0 | 1.2% |
| `request_close_issue` | 659 | 9 | 0 | 1.4% |
| `merge_base_into_branch` | 647 | 82 | 9 | 12.7% |
| `search_issues` | 598 | 1 | 0 | 0.2% |
| `update_pr` | 587 | 31 | 0 | 5.3% |
| `list_workflow_runs` | 580 | 21 | 1 | 3.6% |
| `merge_pr` | 573 | 7 | 0 | 1.2% |
| `get_pr_reviews` | 533 | 1 | 0 | 0.2% |
| `get_workflow_run` | 496 | 9 | 3 | 1.8% |
| `glob` | 496 | 3 | 1 | 0.6% |
| `search_code` | 390 | 0 | 2 | 0% |
| `list` | 368 | 3 | 0 | 0.8% |
| `create_sub_issue` | 366 | 16 | 2 | 4.4% |
| `delegate` | 313 | 3 | 0 | 1% |
| `launch_sub_agent` | 236 | 17 | 1 | 7.2% |
| `list_pr_review_comments` | 223 | 0 | 1 | 0% |
| `list_prs` | 201 | 0 | 4 | 0% |
| `delegate_large` | 195 | 5 | 0 | 2.6% |
| `delegate_readonly_large` | 148 | 0 | 0 | 0% |
| `read_public_thread` | 134 | 0 | 0 | 0% |
| `create_root_issue` | 118 | 1 | 0 | 0.8% |
| `render` | 112 | 1 | 0 | 0.9% |
| `get_issue_family` | 104 | 1 | 0 | 1% |
| `delegate_readonly` | 94 | 0 | 0 | 0% |
| `search_remote_code` | 86 | 18 | 0 | 20.9% |
| `sync_branch` | 76 | 23 | 0 | 30.3% |
| `list_issues` | 66 | 1 | 0 | 1.5% |
| `search_public_issues` | 40 | 0 | 0 | 0% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 26 | 1 | 0 | 3.8% |
| `edit_sub_issue_body` | 25 | 0 | 1 | 0% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `hand_off_after_ci` | 7 | 0 | 0 | 0% |
| `open_base_edit_pr` | 4 | 1 | 0 | 25% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `wait_for_issue` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 26,014 | 70% |
| `edit` | 5,306 | 14.3% |
| `search` | 2,603 | 7% |
| `open` | 1,980 | 5.3% |
| `verify` | 1,245 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,225 | 41.4% |
| `conventions` | 1,044 | 35.3% |
| `testing` | 308 | 10.4% |
| `object-design` | 222 | 7.5% |
| `invariant-shape` | 126 | 4.3% |
| `web-search` | 9 | 0.3% |
| `reference-repos` | 8 | 0.3% |
| `environment` | 3 | 0.1% |
| `on-demand-audit` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `vector-design` | 3 | 0.1% |
| `atomaton-surface` | 2 | 0.1% |
| `visual-design` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `diagram` | 1 | 0% |
| `pipeline-setup` | 1 | 0% |

## Last year

3,020 sessions.

**Ran to an end without a report:** 781 of 2,931 sessions whose last run the core recorded as `completed` — 26.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,941,360,853 tokens** over 3,472 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.2% of that prompt was served from cache**, over the 3,445 of 3,472 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 652,759 | 3,094,063 | 11,546,188 | 73,718,100 | 4,941,360,853 |
| messages per session | 89 | 219 | 384 | 731 | 324,149 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 1,182 | 39.1% |
| `engineer` | 1,047 | 34.7% |
| `atomaton` | 682 | 22.6% |
| `architect` | 101 | 3.3% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 52,432 | 1,450 | 776 | 2.8% |
| `read` | 35,877 | 341 | 21 | 1% |
| `grep` | 19,173 | 588 | 46 | 3.1% |
| `edit` | 8,688 | 185 | 1 | 2.1% |
| `load_skill` | 3,459 | 26 | 5 | 0.8% |
| `fetch` | 2,756 | 214 | 3 | 7.8% |
| `check_merge_readiness` | 2,697 | 52 | 2 | 1.9% |
| `get_issue_comments` | 2,591 | 21 | 14 | 0.8% |
| `get_pr` | 2,237 | 26 | 5 | 1.2% |
| `commit_and_push` | 2,032 | 136 | 5 | 6.7% |
| `get_issue` | 1,970 | 22 | 7 | 1.1% |
| `get_check_runs` | 1,785 | 75 | 0 | 4.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_job_log` | 1,499 | 21 | 1 | 1.4% |
| `create_pr` | 1,437 | 258 | 3 | 18% |
| `get_pr_diff` | 1,246 | 6 | 0 | 0.5% |
| `write` | 1,120 | 15 | 0 | 1.3% |
| `get_branch` | 1,109 | 9 | 1 | 0.8% |
| `list` | 1,050 | 11 | 0 | 1% |
| `glob` | 1,033 | 4 | 2 | 0.4% |
| `request_close_issue` | 872 | 11 | 0 | 1.3% |
| `search_issues` | 826 | 1 | 3 | 0.1% |
| `get_pr_reviews` | 750 | 1 | 0 | 0.1% |
| `merge_pr` | 732 | 7 | 0 | 1% |
| `merge_base_into_branch` | 666 | 84 | 9 | 12.6% |
| `update_pr` | 594 | 32 | 0 | 5.4% |
| `list_workflow_runs` | 580 | 21 | 1 | 3.6% |
| `search_code` | 528 | 0 | 2 | 0% |
| `get_workflow_run` | 496 | 9 | 3 | 1.8% |
| `create_sub_issue` | 418 | 16 | 2 | 3.8% |
| `list_pr_review_comments` | 361 | 0 | 1 | 0% |
| `delegate` | 353 | 3 | 0 | 0.8% |
| `list_prs` | 306 | 0 | 5 | 0% |
| `launch_sub_agent` | 281 | 19 | 1 | 6.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `delegate_large` | 210 | 5 | 0 | 2.4% |
| `search_remote_code` | 185 | 55 | 0 | 29.7% |
| `create_root_issue` | 176 | 2 | 0 | 1.1% |
| `delegate_readonly_large` | 168 | 0 | 3 | 0% |
| `delegate_readonly` | 156 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `read_public_thread` | 134 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `get_issue_family` | 104 | 1 | 0 | 1% |
| `sync_branch` | 100 | 32 | 0 | 32% |
| `list_issues` | 93 | 2 | 0 | 2.2% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `publish_draft` | 43 | 6 | 0 | 14% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `search_public_issues` | 40 | 0 | 0 | 0% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 25 | 0 | 1 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `hand_off_after_ci` | 7 | 0 | 0 | 0% |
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
| `wait_for_issue` | 2 | 0 | 0 | 0% |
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
| `other` | 37,929 | 72.3% |
| `edit` | 6,635 | 12.7% |
| `search` | 3,703 | 7.1% |
| `open` | 2,496 | 4.8% |
| `verify` | 1,669 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,406 | 38.3% |
| `conventions` | 1,248 | 34% |
| `testing` | 308 | 8.4% |
| `project/conventions` | 241 | 6.6% |
| `object-design` | 222 | 6.1% |
| `invariant-shape` | 126 | 3.4% |
| `writing/japanese` | 33 | 0.9% |
| `web-search` | 16 | 0.4% |
| `delivery/pipeline-setup` | 10 | 0.3% |
| `research/web-search` | 10 | 0.3% |
| `reference-repos` | 8 | 0.2% |
| `engineering/environment` | 7 | 0.2% |
| `engineering/secrets-in-a-check` | 6 | 0.2% |
| `environment` | 4 | 0.1% |
| `vector-design` | 4 | 0.1% |
| `docs/customer-doc` | 3 | 0.1% |
| `on-demand-audit` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `atomaton-surface` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `diagram` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |

## All time

3,332 sessions.

**Ran to an end without a report:** 781 of 2,931 sessions whose last run the core recorded as `completed` — 26.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 312 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,941,360,853 tokens** over 3,472 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.2% of that prompt was served from cache**, over the 3,445 of 3,472 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 652,759 | 3,094,063 | 11,546,188 | 73,718,100 | 4,941,360,853 |
| messages per session | 83 | 211 | 374 | 731 | 325,943 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 1,269 | 38.1% |
| `engineer` | 1,238 | 37.2% |
| `atomaton` | 710 | 21.3% |
| `architect` | 106 | 3.2% |
| `designer` | 8 | 0.2% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 52,432 | 1,450 | 776 | 2.8% |
| `read` | 35,877 | 341 | 21 | 1% |
| `grep` | 19,173 | 588 | 46 | 3.1% |
| `edit` | 8,688 | 185 | 1 | 2.1% |
| `load_skill` | 3,459 | 26 | 5 | 0.8% |
| `fetch` | 2,756 | 214 | 3 | 7.8% |
| `check_merge_readiness` | 2,697 | 52 | 2 | 1.9% |
| `get_issue_comments` | 2,591 | 21 | 14 | 0.8% |
| `get_pr` | 2,237 | 26 | 5 | 1.2% |
| `commit_and_push` | 2,032 | 136 | 5 | 6.7% |
| `get_issue` | 1,970 | 22 | 7 | 1.1% |
| `get_check_runs` | 1,785 | 75 | 0 | 4.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_job_log` | 1,499 | 21 | 1 | 1.4% |
| `create_pr` | 1,437 | 258 | 3 | 18% |
| `get_pr_diff` | 1,246 | 6 | 0 | 0.5% |
| `write` | 1,120 | 15 | 0 | 1.3% |
| `get_branch` | 1,109 | 9 | 1 | 0.8% |
| `list` | 1,050 | 11 | 0 | 1% |
| `glob` | 1,033 | 4 | 2 | 0.4% |
| `request_close_issue` | 872 | 11 | 0 | 1.3% |
| `search_issues` | 826 | 1 | 3 | 0.1% |
| `get_pr_reviews` | 750 | 1 | 0 | 0.1% |
| `merge_pr` | 732 | 7 | 0 | 1% |
| `merge_base_into_branch` | 666 | 84 | 9 | 12.6% |
| `update_pr` | 594 | 32 | 0 | 5.4% |
| `list_workflow_runs` | 580 | 21 | 1 | 3.6% |
| `search_code` | 528 | 0 | 2 | 0% |
| `get_workflow_run` | 496 | 9 | 3 | 1.8% |
| `create_sub_issue` | 418 | 16 | 2 | 3.8% |
| `list_pr_review_comments` | 361 | 0 | 1 | 0% |
| `delegate` | 353 | 3 | 0 | 0.8% |
| `list_prs` | 306 | 0 | 5 | 0% |
| `launch_sub_agent` | 281 | 19 | 1 | 6.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `delegate_large` | 210 | 5 | 0 | 2.4% |
| `search_remote_code` | 185 | 55 | 0 | 29.7% |
| `create_root_issue` | 176 | 2 | 0 | 1.1% |
| `delegate_readonly_large` | 168 | 0 | 3 | 0% |
| `delegate_readonly` | 156 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `read_public_thread` | 134 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `get_issue_family` | 104 | 1 | 0 | 1% |
| `sync_branch` | 100 | 32 | 0 | 32% |
| `list_issues` | 93 | 2 | 0 | 2.2% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `publish_draft` | 43 | 6 | 0 | 14% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `search_public_issues` | 40 | 0 | 0 | 0% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 25 | 0 | 1 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `hand_off_after_ci` | 7 | 0 | 0 | 0% |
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
| `wait_for_issue` | 2 | 0 | 0 | 0% |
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
| `other` | 37,929 | 72.3% |
| `edit` | 6,635 | 12.7% |
| `search` | 3,703 | 7.1% |
| `open` | 2,496 | 4.8% |
| `verify` | 1,669 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,406 | 38.3% |
| `conventions` | 1,248 | 34% |
| `testing` | 308 | 8.4% |
| `project/conventions` | 241 | 6.6% |
| `object-design` | 222 | 6.1% |
| `invariant-shape` | 126 | 3.4% |
| `writing/japanese` | 33 | 0.9% |
| `web-search` | 16 | 0.4% |
| `delivery/pipeline-setup` | 10 | 0.3% |
| `research/web-search` | 10 | 0.3% |
| `reference-repos` | 8 | 0.2% |
| `engineering/environment` | 7 | 0.2% |
| `engineering/secrets-in-a-check` | 6 | 0.2% |
| `environment` | 4 | 0.1% |
| `vector-design` | 4 | 0.1% |
| `docs/customer-doc` | 3 | 0.1% |
| `on-demand-audit` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `atomaton-surface` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `diagram` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-23 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-23 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |
| 2026-12-23 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-10 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-03 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-03 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `customer-doc`
- `explainer-video`
- `gh-actions-surface`
- `project-bootstrap`
- `secrets-in-a-check`

## GitHub API calls

### By MCP tool, all records

A `@untrusted` row is counted from a file the run's shell commands can write.

| tool | times called | API calls | per call | by endpoint |
| --- | --- | --- | --- | --- |
| `atomaton-github-mcp/check_merge_readiness` | 411 | 4080 | 9.9 | `api graphql` 698, `pr view` 451, `api repos/:repo/pulls/:n/files` 420, `api repos/:repo/issues/:n/comments` 412, `api repos/:repo/actions/runs` 411, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 411, `api repos/:repo/rules/branches/main` 131, `api repos/:repo/rules/branches/atomaton/issue-2350` 69, `api repos/:repo/collaborators/yuma-seno/permission` 42, `api repos/:repo/rules/branches/atomaton/issue-2148` 34, `api repos/:repo/rules/branches/atomaton/issue-2146` 33, `api repos/:repo/rules/branches/atomaton/issue-2475` 28, `api repos/:repo/rules/branches/atomaton/issue-2262` 24, `api repos/:repo/rules/branches/atomaton/issue-2286` 17, `api repos/:repo/rules/branches/atomaton/issue-1974` 14, `api repos/:repo/rules/branches/atomaton/issue-2374` 14, `api repos/:repo/rules/branches/atomaton/issue-2381` 11, `api repos/:repo/rules/branches/atomaton/issue-2217` 10, `api repos/:repo/rules/branches/atomaton/issue-1915` 8, `api repos/:repo/commits/ace620b425254e6bcbaeb7fbc1d15e5a345fef77/check-runs` 7, `api repos/:repo/compare/atomaton/issue-2350...ace620b425254e6bcbaeb7fbc1d15e5a345fef77` 7, `api repos/:repo/rules/branches/atomaton/issue-2493` 7, `api repos/:repo/commits/635e8c49966a6e794854de8297534ff255baedbd/check-runs` 6, `api repos/:repo/commits/fb80769d1fe91bfa1e796a33606f0e0e0ee0d970/check-runs` 6, `api repos/:repo/compare/atomaton/issue-2146...fb80769d1fe91bfa1e796a33606f0e0e0ee0d970` 6, `api repos/:repo/compare/atomaton/issue-2148...635e8c49966a6e794854de8297534ff255baedbd` 6, `api repos/:repo/rules/branches/atomaton/issue-2380` 6, `api repos/:repo/commits/2e3dc21268b582e6278d00d88d947b59605e7cde/check-runs` 5, `api repos/:repo/commits/99cd4d366f92c4250110aabffef4445a3725dd56/check-runs` 5, `api repos/:repo/commits/da2bd591c7d89747fbec01efe6537015060eb41b/check-runs` 5, `api repos/:repo/compare/atomaton/issue-1974...99cd4d366f92c4250110aabffef4445a3725dd56` 5, `api repos/:repo/compare/atomaton/issue-2475...2e3dc21268b582e6278d00d88d947b59605e7cde` 5, `api repos/:repo/compare/atomaton/issue-2475...da2bd591c7d89747fbec01efe6537015060eb41b` 5, `api repos/:repo/rules/branches/atomaton/issue-2479` 5, `api repos/:repo/commits/1d7360cc7b80c1347c5c98bb9f941efd960630e9/check-runs` 4, `api repos/:repo/commits/33a0353dbf28f9f0072a4da63d33d7d10728ac15/check-runs` 4, `api repos/:repo/commits/416e9a175a8b8e8edb40c4d4e26e73befdbef6fb/check-runs` 4, `api repos/:repo/commits/549d02f9960f69b8decfa61eeb7d18e67e8f7704/check-runs` 4, `api repos/:repo/commits/6188e1fe3139bf1a2e96c65ad8fc38231ea250f0/check-runs` 4, `api repos/:repo/commits/6870209cd6ba0420b437da05668345423f21ca2b/check-runs` 4, `api repos/:repo/commits/943d576c3cb5c4ee67da1eef23271a130db99826/check-runs` 4, `api repos/:repo/commits/9befb04efb0fcabfc03b688e1577aa7ec14e7ca5/check-runs` 4, `api repos/:repo/commits/ae026562aed33e64f6cfbdf9a9275de51471fea4/check-runs` 4, `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` 4, `api repos/:repo/commits/c0046e1cdb4f3cb3fbe0479b70b2979bfda46478/check-runs` 4, `api repos/:repo/commits/d91aacbffb7ccd490378521ad318f5f50a6539a1/check-runs` 4, `api repos/:repo/commits/f6dac289c1845840bc2fd54f31a1b8d34e154151/check-runs` 4, `api repos/:repo/commits/fe9183119ba102acc21c69f31d7c68ce19e71a43/check-runs` 4, `api repos/:repo/compare/atomaton/issue-2146...1d7360cc7b80c1347c5c98bb9f941efd960630e9` 4, `api repos/:repo/compare/atomaton/issue-2146...549d02f9960f69b8decfa61eeb7d18e67e8f7704` 4, `api repos/:repo/compare/atomaton/issue-2146...943d576c3cb5c4ee67da1eef23271a130db99826` 4, `api repos/:repo/compare/atomaton/issue-2148...416e9a175a8b8e8edb40c4d4e26e73befdbef6fb` 4, `api repos/:repo/compare/atomaton/issue-2148...9befb04efb0fcabfc03b688e1577aa7ec14e7ca5` 4, `api repos/:repo/compare/atomaton/issue-2148...c0046e1cdb4f3cb3fbe0479b70b2979bfda46478` 4, `api repos/:repo/compare/atomaton/issue-2286...6870209cd6ba0420b437da05668345423f21ca2b` 4, `api repos/:repo/compare/atomaton/issue-2350...6188e1fe3139bf1a2e96c65ad8fc38231ea250f0` 4, `api repos/:repo/compare/atomaton/issue-2350...ae026562aed33e64f6cfbdf9a9275de51471fea4` 4, `api repos/:repo/compare/atomaton/issue-2374...b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1` 4, `api repos/:repo/compare/atomaton/issue-2381...d91aacbffb7ccd490378521ad318f5f50a6539a1` 4, `api repos/:repo/compare/atomaton/issue-2475...33a0353dbf28f9f0072a4da63d33d7d10728ac15` 4, `api repos/:repo/compare/main...f6dac289c1845840bc2fd54f31a1b8d34e154151` 4, `api repos/:repo/compare/main...fe9183119ba102acc21c69f31d7c68ce19e71a43` 4, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 3, `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` 3, `api repos/:repo/commits/12fc6565c97a83443c064c3820699f688e872fbd/check-runs` 3, `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` 3, `api repos/:repo/commits/253d51b236b59e3b33bb45bbadfeea1d1e79f3f4/check-runs` 3, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 3, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 3, `api repos/:repo/commits/43dad389f8afaa406da29b87572c6f0a4adbd7fd/check-runs` 3, `api repos/:repo/commits/451438c24296970c5c977ee1180bc4b0898e6d0e/check-runs` 3, `api repos/:repo/commits/49726cff5fc8b5700062805b1f805687be150451/check-runs` 3, `api repos/:repo/commits/4addeb3f321277b9e91a604c869df4b6406f071b/check-runs` 3, `api repos/:repo/commits/59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a/check-runs` 3, `api repos/:repo/commits/5abdbf04b65c12fcedd9ce0173746444d13d795c/check-runs` 3, `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` 3, `api repos/:repo/commits/617d15b6fe148462efe38c54529dab48a279d975/check-runs` 3, `api repos/:repo/commits/65aba0830b4232494936720c105184787fb79e05/check-runs` 3, `api repos/:repo/commits/65f27bc8e4cdccc10822858843573292c62a50b3/check-runs` 3, `api repos/:repo/commits/6ca2788eca12dcd34d3006887827aaaa3e7fed28/check-runs` 3, `api repos/:repo/commits/740f21b8e0a35ef5bd48818265d684f6bfef0868/check-runs` 3, `api repos/:repo/commits/7f0075409aba9c19797ed1297b08877b3b899765/check-runs` 3, `api repos/:repo/commits/7f5dd517ee835293cb557b10b21433a9b848267e/check-runs` 3, `api repos/:repo/commits/82280c0f063841e9c98929bc13deda2bfbf7e2a3/check-runs` 3, `api repos/:repo/commits/8344526bc099dbd4fdbe2d1a048a8a63d40e969e/check-runs` 3, `api repos/:repo/commits/9251522a10367e3782d3cd427af8958ae06e208b/check-runs` 3, `api repos/:repo/commits/a2ce0ec49083e515c363ef9f95d61c35985f826c/check-runs` 3, `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` 3, `api repos/:repo/commits/c66e2cd854152bde1569d7603d5e27909794787b/check-runs` 3, `api repos/:repo/commits/c79687f06e5efdcb36ad6fa5991eab8a5c0ed0a3/check-runs` 3, `api repos/:repo/commits/c7f29709b54de0b44616e0602a276826c7951e3f/check-runs` 3, `api repos/:repo/commits/dd15af2d1dfa3e43866b49a0e270ee30f15d5576/check-runs` 3, `api repos/:repo/commits/e645fca0aac22e5204e75ac55510bf8973601c1a/check-runs` 3, `api repos/:repo/commits/e8a432051926ea255982a6ba28db68179c8f1206/check-runs` 3, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 3, `api repos/:repo/commits/f48fc626409e5d2bb184875ab7f25a7d1bfa78af/check-runs` 3, `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` 3, `api repos/:repo/compare/atomaton/issue-1915...f48fc626409e5d2bb184875ab7f25a7d1bfa78af` 3, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 3, `api repos/:repo/compare/atomaton/issue-2146...740f21b8e0a35ef5bd48818265d684f6bfef0868` 3, `api repos/:repo/compare/atomaton/issue-2146...c66e2cd854152bde1569d7603d5e27909794787b` 3, `api repos/:repo/compare/atomaton/issue-2148...49726cff5fc8b5700062805b1f805687be150451` 3, `api repos/:repo/compare/atomaton/issue-2148...617d15b6fe148462efe38c54529dab48a279d975` 3, `api repos/:repo/compare/atomaton/issue-2148...6ca2788eca12dcd34d3006887827aaaa3e7fed28` 3, `api repos/:repo/compare/atomaton/issue-2217...7f0075409aba9c19797ed1297b08877b3b899765` 3, `api repos/:repo/compare/atomaton/issue-2262...12fc6565c97a83443c064c3820699f688e872fbd` 3, `api repos/:repo/compare/atomaton/issue-2262...5abdbf04b65c12fcedd9ce0173746444d13d795c` 3, `api repos/:repo/compare/atomaton/issue-2286...451438c24296970c5c977ee1180bc4b0898e6d0e` 3, `api repos/:repo/compare/atomaton/issue-2286...7f5dd517ee835293cb557b10b21433a9b848267e` 3, `api repos/:repo/compare/atomaton/issue-2286...e645fca0aac22e5204e75ac55510bf8973601c1a` 3, `api repos/:repo/compare/atomaton/issue-2350...1852c54fbb3acee5df27ba79e37d25f8412367f3` 3, `api repos/:repo/compare/atomaton/issue-2350...391b0d7331661ce0a08c1c7c3ca3817342169359` 3, `api repos/:repo/compare/atomaton/issue-2350...4addeb3f321277b9e91a604c869df4b6406f071b` 3, `api repos/:repo/compare/atomaton/issue-2350...59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a` 3, `api repos/:repo/compare/atomaton/issue-2350...5b95492c1e494a74cbc3d2dca2b02824bfbb210b` 3, `api repos/:repo/compare/atomaton/issue-2350...65f27bc8e4cdccc10822858843573292c62a50b3` 3, `api repos/:repo/compare/atomaton/issue-2350...82280c0f063841e9c98929bc13deda2bfbf7e2a3` 3, `api repos/:repo/compare/atomaton/issue-2350...a2ce0ec49083e515c363ef9f95d61c35985f826c` 3, `api repos/:repo/compare/atomaton/issue-2350...c7f29709b54de0b44616e0602a276826c7951e3f` 3, `api repos/:repo/compare/atomaton/issue-2350...dd15af2d1dfa3e43866b49a0e270ee30f15d5576` 3, `api repos/:repo/compare/atomaton/issue-2374...9251522a10367e3782d3cd427af8958ae06e208b` 3, `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` 3, `api repos/:repo/compare/atomaton/issue-2380...65aba0830b4232494936720c105184787fb79e05` 3, `api repos/:repo/compare/atomaton/issue-2475...8344526bc099dbd4fdbe2d1a048a8a63d40e969e` 3, `api repos/:repo/compare/atomaton/issue-2479...253d51b236b59e3b33bb45bbadfeea1d1e79f3f4` 3, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 3, `api repos/:repo/compare/main...08983a4eddc77f81a941755850dfd0b51e9018bb` 3, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 3, `api repos/:repo/compare/main...43dad389f8afaa406da29b87572c6f0a4adbd7fd` 3, `api repos/:repo/compare/main...c79687f06e5efdcb36ad6fa5991eab8a5c0ed0a3` 3, `api repos/:repo/compare/main...e8a432051926ea255982a6ba28db68179c8f1206` 3, `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` 3, `api repos/:repo/commits/0404447a70644bdf2d5021a82bd6ec080009ff7e/check-runs` 2, `api repos/:repo/commits/0bad95b69aab698be1add1ff0ebe49166a99b61a/check-runs` 2, `api repos/:repo/commits/0d62e4d136de2b5ec122567f27a058a85c62d449/check-runs` 2, `api repos/:repo/commits/11bc9db099b06a0845363900e1b722b1497c10fe/check-runs` 2, `api repos/:repo/commits/18355397a94009c175d480d4b43cc09c3d345215/check-runs` 2, `api repos/:repo/commits/2b4ba1cb1e7d208bc9e34936b0e2478c6ca3b43b/check-runs` 2, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 2, `api repos/:repo/commits/2d5c96c1f9b70dc32a5ee8bb084dc801be9dd9a8/check-runs` 2, `api repos/:repo/commits/31fc65612ead2f5b6247a24ec0a19230bcae4d00/check-runs` 2, `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` 2, `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` 2, `api repos/:repo/commits/3fa8f42bd3498fa563a6031d12f6e85bc4cf6e71/check-runs` 2, `api repos/:repo/commits/45a49b647c6d905e3e289f79f79d45093b5c3187/check-runs` 2, `api repos/:repo/commits/474db72612ed7339fe0a28a0dbab01512d29dab8/check-runs` 2, `api repos/:repo/commits/4a6247270632503dab230bac80cac7de8b7ee9ac/check-runs` 2, `api repos/:repo/commits/4a6b76d7b979288aa32e6be16ef3fc6e51576816/check-runs` 2, `api repos/:repo/commits/4b86029206b9074a85896dd7929f45ea35385a9f/check-runs` 2, `api repos/:repo/commits/4d8c50c9a0f7431778be17ecf1ae49efc8bc675b/check-runs` 2, `api repos/:repo/commits/5abf7128c7941fafb961fc4a21381803b3b22d04/check-runs` 2, `api repos/:repo/commits/6135d2e036b8c858077ee7af34ea837c8c8e8e58/check-runs` 2, `api repos/:repo/commits/6186c8a92a9a76444aab4d8fd48616260edc23de/check-runs` 2, `api repos/:repo/commits/895d4c055817c1788348b75b687d7a72869c04c8/check-runs` 2, `api repos/:repo/commits/8a171d812477d1edbe05faba88d94c103c8964ec/check-runs` 2, `api repos/:repo/commits/99334aa4ad9284f9d8f6a546e31df5264060d946/check-runs` 2, `api repos/:repo/commits/996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89/check-runs` 2, `api repos/:repo/commits/9d0e715f9fbacf019dc549eaa6540e6e0a1e795e/check-runs` 2, `api repos/:repo/commits/9f6996d34c02f66fb7b9a7bafe8602e87eb0e657/check-runs` 2, `api repos/:repo/commits/aa7aedb1ec864c00aa3931b0622820ee34a5743d/check-runs` 2, `api repos/:repo/commits/ac57294d5eab436b520cba66e4fceeffee0d9c9d/check-runs` 2, `api repos/:repo/commits/aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69/check-runs` 2, `api repos/:repo/commits/b0b65a0ab3a15616658ec4f94ff0b556ad6f1090/check-runs` 2, `api repos/:repo/commits/b0fd28a5c702e55a8f59824b5adab02a2bde7084/check-runs` 2, `api repos/:repo/commits/b60b0dd09c0564b7b21d7c94c370f32d5fc42053/check-runs` 2, `api repos/:repo/commits/bab9a524463fa6a451feceed94a2ce0f35beacb0/check-runs` 2, `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` 2, `api repos/:repo/commits/c1229a5ec6dd0622cd4437ce514447d200ca9fad/check-runs` 2, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 2, `api repos/:repo/commits/ccda33044ccb2910a2457c6caf3e68fa72a51a5f/check-runs` 2, `api repos/:repo/commits/dd6f15297165f86017e568b1654262e6ff7b2392/check-runs` 2, `api repos/:repo/commits/df71d7d882c0a4dc0df1c554b152f0386cd8d4ad/check-runs` 2, `api repos/:repo/commits/e53d9dad01a690ee4b87f3c59dcf332e15593178/check-runs` 2, `api repos/:repo/commits/e64667b860639edf3c192fb5dd0a58ae1e1089f4/check-runs` 2, `api repos/:repo/commits/eeba17e50ce89026be74ce3d5ef2dad894db7406/check-runs` 2, `api repos/:repo/commits/f1064336fae0de8549b755046777ba48c5c3ffc5/check-runs` 2, `api repos/:repo/commits/f3f531982a8ef09020e1d2dff9b011d5f0467e70/check-runs` 2, `api repos/:repo/commits/f6501b369a1be4158bc4fa3c114fe19b3de909b3/check-runs` 2, `api repos/:repo/commits/f6e7b40de1f361c51df00f7d9f24dbb58700b0fc/check-runs` 2, `api repos/:repo/commits/fa97ec6929313c52662270628341fcd27afbcba2/check-runs` 2, `api repos/:repo/commits/fc56e5f1baef9fd56d468397b14b9857f3e67691/check-runs` 2, `api repos/:repo/compare/atomaton/issue-1915...99334aa4ad9284f9d8f6a546e31df5264060d946` 2, `api repos/:repo/compare/atomaton/issue-1915...f1064336fae0de8549b755046777ba48c5c3ffc5` 2, `api repos/:repo/compare/atomaton/issue-1974...6135d2e036b8c858077ee7af34ea837c8c8e8e58` 2, `api repos/:repo/compare/atomaton/issue-1974...fa97ec6929313c52662270628341fcd27afbcba2` 2, `api repos/:repo/compare/atomaton/issue-2146...895d4c055817c1788348b75b687d7a72869c04c8` 2, `api repos/:repo/compare/atomaton/issue-2146...ac57294d5eab436b520cba66e4fceeffee0d9c9d` 2, `api repos/:repo/compare/atomaton/issue-2146...ccda33044ccb2910a2457c6caf3e68fa72a51a5f` 2, `api repos/:repo/compare/atomaton/issue-2148...f3f531982a8ef09020e1d2dff9b011d5f0467e70` 2, `api repos/:repo/compare/atomaton/issue-2217...31fc65612ead2f5b6247a24ec0a19230bcae4d00` 2, `api repos/:repo/compare/atomaton/issue-2262...5abf7128c7941fafb961fc4a21381803b3b22d04` 2, `api repos/:repo/compare/atomaton/issue-2262...9d0e715f9fbacf019dc549eaa6540e6e0a1e795e` 2, `api repos/:repo/compare/atomaton/issue-2262...b60b0dd09c0564b7b21d7c94c370f32d5fc42053` 2, `api repos/:repo/compare/atomaton/issue-2262...df71d7d882c0a4dc0df1c554b152f0386cd8d4ad` 2, `api repos/:repo/compare/atomaton/issue-2286...4a6247270632503dab230bac80cac7de8b7ee9ac` 2, `api repos/:repo/compare/atomaton/issue-2350...18355397a94009c175d480d4b43cc09c3d345215` 2, `api repos/:repo/compare/atomaton/issue-2350...2b4ba1cb1e7d208bc9e34936b0e2478c6ca3b43b` 2, `api repos/:repo/compare/atomaton/issue-2350...3fa8f42bd3498fa563a6031d12f6e85bc4cf6e71` 2, `api repos/:repo/compare/atomaton/issue-2350...4b86029206b9074a85896dd7929f45ea35385a9f` 2, `api repos/:repo/compare/atomaton/issue-2350...4d8c50c9a0f7431778be17ecf1ae49efc8bc675b` 2, `api repos/:repo/compare/atomaton/issue-2350...c1229a5ec6dd0622cd4437ce514447d200ca9fad` 2, `api repos/:repo/compare/atomaton/issue-2350...e53d9dad01a690ee4b87f3c59dcf332e15593178` 2, `api repos/:repo/compare/atomaton/issue-2350...fc56e5f1baef9fd56d468397b14b9857f3e67691` 2, `api repos/:repo/compare/atomaton/issue-2374...dd6f15297165f86017e568b1654262e6ff7b2392` 2, `api repos/:repo/compare/atomaton/issue-2380...996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89` 2, `api repos/:repo/compare/atomaton/issue-2381...0bad95b69aab698be1add1ff0ebe49166a99b61a` 2, `api repos/:repo/compare/atomaton/issue-2381...8a171d812477d1edbe05faba88d94c103c8964ec` 2, `api repos/:repo/compare/atomaton/issue-2381...bab9a524463fa6a451feceed94a2ce0f35beacb0` 2, `api repos/:repo/compare/atomaton/issue-2475...45a49b647c6d905e3e289f79f79d45093b5c3187` 2, `api repos/:repo/compare/atomaton/issue-2475...4a6b76d7b979288aa32e6be16ef3fc6e51576816` 2, `api repos/:repo/compare/atomaton/issue-2475...f6501b369a1be4158bc4fa3c114fe19b3de909b3` 2, `api repos/:repo/compare/atomaton/issue-2475...f6e7b40de1f361c51df00f7d9f24dbb58700b0fc` 2, `api repos/:repo/compare/atomaton/issue-2493...11bc9db099b06a0845363900e1b722b1497c10fe` 2, `api repos/:repo/compare/main...0404447a70644bdf2d5021a82bd6ec080009ff7e` 2, `api repos/:repo/compare/main...0d62e4d136de2b5ec122567f27a058a85c62d449` 2, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 2, `api repos/:repo/compare/main...2d5c96c1f9b70dc32a5ee8bb084dc801be9dd9a8` 2, `api repos/:repo/compare/main...3846ecf828f5f2eb79566e835b4c4882035b051c` 2, `api repos/:repo/compare/main...38a49189dfaf8319abd04633cc9d68e2841b982c` 2, `api repos/:repo/compare/main...474db72612ed7339fe0a28a0dbab01512d29dab8` 2, `api repos/:repo/compare/main...6186c8a92a9a76444aab4d8fd48616260edc23de` 2, `api repos/:repo/compare/main...9f6996d34c02f66fb7b9a7bafe8602e87eb0e657` 2, `api repos/:repo/compare/main...aa7aedb1ec864c00aa3931b0622820ee34a5743d` 2, `api repos/:repo/compare/main...aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69` 2, `api repos/:repo/compare/main...b0b65a0ab3a15616658ec4f94ff0b556ad6f1090` 2, `api repos/:repo/compare/main...b0fd28a5c702e55a8f59824b5adab02a2bde7084` 2, `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` 2, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 2, `api repos/:repo/compare/main...e64667b860639edf3c192fb5dd0a58ae1e1089f4` 2, `api repos/:repo/compare/main...eeba17e50ce89026be74ce3d5ef2dad894db7406` 2, `run list` 2, `api repos/:repo/commits/0131c9ab6cad46ff46bfa7d008db79d38a16db4d/check-runs` 1, `api repos/:repo/commits/0215d75a02a99bb0314ad43356d5c6bf37b989f2/check-runs` 1, `api repos/:repo/commits/0560b2e9aa7f63a6806a5325e360ec828c2f453a/check-runs` 1, `api repos/:repo/commits/061f8cbd9d7f560ec9812a5c73700db2b8ed7079/check-runs` 1, `api repos/:repo/commits/06c746ecefa8a1d471cd68a5c905d4344fc93745/check-runs` 1, `api repos/:repo/commits/09c13e6e726f013d397f65bed66ae1123ee55472/check-runs` 1, `api repos/:repo/commits/0d0fbc72ae6fa43e8fcdf53d7bce22ab706cada7/check-runs` 1, `api repos/:repo/commits/0d1f0e4e8983aaba1aea50772bd29d81ea918a12/check-runs` 1, `api repos/:repo/commits/0d39f765a65daa8396d53fa9daa2a2ab049e2cbb/check-runs` 1, `api repos/:repo/commits/0e5b9a70fd0ec566ebd06f111d25b2d52b40a638/check-runs` 1, `api repos/:repo/commits/0f69b4ff76f26985b17169402cb58441d8b92931/check-runs` 1, `api repos/:repo/commits/117f41ab0eced390bba86c4d280cc9971534c8da/check-runs` 1, `api repos/:repo/commits/126df375ced14006204aed095b623431097f9051/check-runs` 1, `api repos/:repo/commits/13b98c5e9796a214a4878bb253f4c8c217527a0a/check-runs` 1, `api repos/:repo/commits/16005d0e09bf5749ab1d63a767d0b16db897555c/check-runs` 1, `api repos/:repo/commits/1adf26a8d2d65be253bfe804aa50144b6a4681be/check-runs` 1, `api repos/:repo/commits/1fb7ff73d77d23100e1b704272feafa56a982c93/check-runs` 1, `api repos/:repo/commits/26dc5b711a1c564476c81d30cef566131c17d256/check-runs` 1, `api repos/:repo/commits/29e0509281427170118b5e8b86b47c62c34cada4/check-runs` 1, `api repos/:repo/commits/2a1b08273fb386c76c45641c1a92ab979baac5ea/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2c744521231e47f7ed1cab15aa0f58675d84d513/check-runs` 1, `api repos/:repo/commits/2cdbde6a5858c4fc9cdddfcd6d7571fcd357c7d0/check-runs` 1, `api repos/:repo/commits/3112ebff3cad55619082bc36cdffb61258b4b35b/check-runs` 1, `api repos/:repo/commits/32a8d2d826731d53fa110320bae6b8963c31f270/check-runs` 1, `api repos/:repo/commits/33573058edec3e23a6152536e4829f24edb8a061/check-runs` 1, `api repos/:repo/commits/3aef8386971b8876ac46a72c2e05297899e57710/check-runs` 1, `api repos/:repo/commits/3cfa0355feef751093c7da13aaa930c889483513/check-runs` 1, `api repos/:repo/commits/3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6/check-runs` 1, `api repos/:repo/commits/3fc6bc666f79277223ac2b6e00dd50b967796e6a/check-runs` 1, `api repos/:repo/commits/45cb6c82bb47f1e52775bb98350f35ef05d111b8/check-runs` 1, `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` 1, `api repos/:repo/commits/46b885ebe6a0dd2c4ab38fcbce98f6a95c59d66a/check-runs` 1, `api repos/:repo/commits/494ab34f12c5ee01d4977b595c0668946290e881/check-runs` 1, `api repos/:repo/commits/4cb1f434f8c845de0e4d164ad2d7a7e181fe8f80/check-runs` 1, `api repos/:repo/commits/4d693c1a154d971b7e6cd0383917405129d50c21/check-runs` 1, `api repos/:repo/commits/4dc655565d929931ccaeab55269c870ff786384a/check-runs` 1, `api repos/:repo/commits/4e06e3fad3246d331df41b53040f03a15ed1256a/check-runs` 1, `api repos/:repo/commits/4fb13ddf38a74e77a9ed05b435411f432779301c/check-runs` 1, `api repos/:repo/commits/53d8260038ea00c978a192353dff9bb941dbd69f/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/5b14eb497839f024b22f64bedb5dca24ba8889c7/check-runs` 1, `api repos/:repo/commits/5b9b25d060132aeb6c61a4dc01bf34df3ac1382c/check-runs` 1, `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` 1, `api repos/:repo/commits/60be4b059dfaa0acaac1ba38494e2e681e1be5fe/check-runs` 1, `api repos/:repo/commits/60d4e2d971c25a79c6f4387bc2c328008a380e91/check-runs` 1, `api repos/:repo/commits/67cabc9ef62917a2eb56b920fcf53fb78fdc1e00/check-runs` 1, `api repos/:repo/commits/687afb6eb95a890b9c8a98075af24b048f3eb8cc/check-runs` 1, `api repos/:repo/commits/69e5a3e942034ead1c8ffde02ccda3329311ba06/check-runs` 1, `api repos/:repo/commits/6c02a7616751393d885bf32afd352c1fe57d75cb/check-runs` 1, `api repos/:repo/commits/6d1f183686bc1c702fb310a76a575e90c1b67fe8/check-runs` 1, `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` 1, `api repos/:repo/commits/7413b4a12a30eaaed8bb53d281f16b1567541144/check-runs` 1, `api repos/:repo/commits/75e3dc56b6faffcfe4d0bb93358864a9b5ced913/check-runs` 1, `api repos/:repo/commits/7a55f97b1d94c2ddcd50daedd2e68d4480544f06/check-runs` 1, `api repos/:repo/commits/7c5937971679eb8cba8a369c8efd34f1d791d9e7/check-runs` 1, `api repos/:repo/commits/7d43b2facbc6b0ff563a2cdd143801ae0fac9524/check-runs` 1, `api repos/:repo/commits/7ee30ab79d3e57202aab1e41ea47c4df0b9ce6cd/check-runs` 1, `api repos/:repo/commits/80ea27e0d7d9d0b8c5b933f3d09c79a9887a9579/check-runs` 1, `api repos/:repo/commits/82143bd5f0a555c7caec433d35b7a39f5238d3f5/check-runs` 1, `api repos/:repo/commits/83e1cd3f1f242e7854e18a661badfe142da1dc54/check-runs` 1, `api repos/:repo/commits/8459e8f20fa4a0132c8fb342c49db989892cf014/check-runs` 1, `api repos/:repo/commits/89e5402a21ea378eecfc0306216bca2a4ebd1e05/check-runs` 1, `api repos/:repo/commits/8c20237c90f0aeb019cfde3fa24e1c59c8d8131d/check-runs` 1, `api repos/:repo/commits/8cce24b982bb5faef6fd89e66f23f3658f975f18/check-runs` 1, `api repos/:repo/commits/8e5d74dbc918c45018b97a1695d65812c5e04b86/check-runs` 1, `api repos/:repo/commits/9209f920297efc6cf47269684ddbe92b362054e7/check-runs` 1, `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` 1, `api repos/:repo/commits/97f3ff9e7a74277420a05fc74b096025f5e7e45b/check-runs` 1, `api repos/:repo/commits/9b3b5e813c3631458faf72d7bd397f5e84b036ea/check-runs` 1, `api repos/:repo/commits/9bc7dd2f4a0c5ac0867bb95bdf5f919189c5ef0b/check-runs` 1, `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` 1, `api repos/:repo/commits/9e59397e3b39890061eb991e14fdc33f60433872/check-runs` 1, `api repos/:repo/commits/9eda6c1e55b397268e8a5751de64813a33a0b155/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/a8176daba1cbfdebc4758d6f18a5b8ce4a6d8ce4/check-runs` 1, `api repos/:repo/commits/a907b0d2a533fca37c426f70ebe946238181f156/check-runs` 1, `api repos/:repo/commits/a9e9704fd94f9e9df23fbce5eee3e28fa45bdded/check-runs` 1, `api repos/:repo/commits/aa87d91c0b32ae90d0442218b88a153ae9ffc254/check-runs` 1, `api repos/:repo/commits/ad4cce4c2a23d64ac21017163d052ca3b5db6c5d/check-runs` 1, `api repos/:repo/commits/b166a9d12251c44ecd34798321251fc9a007769b/check-runs` 1, `api repos/:repo/commits/b90854fc479654e5a2133cba731411ce265b4887/check-runs` 1, `api repos/:repo/commits/b94fee3c4dbf64cde62ccd4de52052528ba6b67d/check-runs` 1, `api repos/:repo/commits/bad521ac1a68028322ef2c943485ef21ad809dbc/check-runs` 1, `api repos/:repo/commits/bb648b28d18f5cbc00e31badc2bd49db133bd3fa/check-runs` 1, `api repos/:repo/commits/bbc9b998c39bba2ed7d17ebda4e0495a97b9a951/check-runs` 1, `api repos/:repo/commits/c00261a5401c9272b4107465f243d32cc315a3b0/check-runs` 1, `api repos/:repo/commits/c29d5489ac84385b4f5219e47bdc99927eb883aa/check-runs` 1, `api repos/:repo/commits/c663b4352e0e189e16cd49bc6bfcbaf9bf995322/check-runs` 1, `api repos/:repo/commits/ca8a9163f5a99109f6606d33148354a3e2cb9aac/check-runs` 1, `api repos/:repo/commits/cc3c5e48321a8cfbbf655f4396c0b11f947935e2/check-runs` 1, `api repos/:repo/commits/cda18413c94bdbbef4952103787c84ab0c3b782f/check-runs` 1, `api repos/:repo/commits/d05e6f30f2093ec8dd1c2b846e6d34830752e994/check-runs` 1, `api repos/:repo/commits/d42bcfc232d549e9bf128ee9a441e44ce9aa4abf/check-runs` 1, `api repos/:repo/commits/d6d0b9dceda25f60a30f914924284ffdf8dcd9df/check-runs` 1, `api repos/:repo/commits/d861dfc89dfc7176ed7f93f03ad26ef405da034d/check-runs` 1, `api repos/:repo/commits/da53486df8e4136094a406b9c892b268ea062276/check-runs` 1, `api repos/:repo/commits/dcd39bb5055e0da66f8ce67fb2e92d593f853842/check-runs` 1, `api repos/:repo/commits/dfe7244a27f5d91166ab91188f505f6cacf68a0a/check-runs` 1, `api repos/:repo/commits/dfeab2d671adef920a1146d1646f1a3e194a0f90/check-runs` 1, `api repos/:repo/commits/e0b6b1d19f1060a427485d1c072ffb03cf773841/check-runs` 1, `api repos/:repo/commits/e38bad3ca33c97fd4e08543c0c5da32de1bf6435/check-runs` 1, `api repos/:repo/commits/e5b247acc5c46ab86316db21d8d2f9b72ee0b019/check-runs` 1, `api repos/:repo/commits/e8d1611810ae4afa18d52bbb45ce65e54824e80c/check-runs` 1, `api repos/:repo/commits/eaa8fcd5a8856cbcb546933e36783a0e0c2041a1/check-runs` 1, `api repos/:repo/commits/ebab5c4f949f60f3c93ecc59e3a2281130fe37cf/check-runs` 1, `api repos/:repo/commits/ebbc888fd2a3d5030d7294e6d219f750833dd308/check-runs` 1, `api repos/:repo/commits/efcd669aa8ef98e28936d5b37a923e072b2cfb35/check-runs` 1, `api repos/:repo/commits/f03aea9c56feb399e8b8621ff6d7a60fa139591b/check-runs` 1, `api repos/:repo/commits/f19179524bc7705109372748ec0e0b405c7ae031/check-runs` 1, `api repos/:repo/commits/f3d72e83d391eace6c1b38c386fc9ac6a43dfe04/check-runs` 1, `api repos/:repo/commits/f3ee65c57632955f76819c323a1982ffc5f8efec/check-runs` 1, `api repos/:repo/commits/f3f00909a3ae76f83da802b8d198b1b3f862bb33/check-runs` 1, `api repos/:repo/commits/f9f8f94dce328df49b51e94b2854ad4725dcf0d3/check-runs` 1, `api repos/:repo/commits/fcd79b96baa44ce59b92b71de42af476c1c743d2/check-runs` 1, `api repos/:repo/commits/fdda9bb4cedc3656cfdedc490d1517ac047bcd92/check-runs` 1, `api repos/:repo/commits/ff800c1f0ebdd7141f6fe49115a4c33c544caad2/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1915...0d39f765a65daa8396d53fa9daa2a2ab049e2cbb` 1, `api repos/:repo/compare/atomaton/issue-1974...67cabc9ef62917a2eb56b920fcf53fb78fdc1e00` 1, `api repos/:repo/compare/atomaton/issue-1974...bad521ac1a68028322ef2c943485ef21ad809dbc` 1, `api repos/:repo/compare/atomaton/issue-2146...60d4e2d971c25a79c6f4387bc2c328008a380e91` 1, `api repos/:repo/compare/atomaton/issue-2146...9bc7dd2f4a0c5ac0867bb95bdf5f919189c5ef0b` 1, `api repos/:repo/compare/atomaton/issue-2146...f9f8f94dce328df49b51e94b2854ad4725dcf0d3` 1, `api repos/:repo/compare/atomaton/issue-2148...16005d0e09bf5749ab1d63a767d0b16db897555c` 1, `api repos/:repo/compare/atomaton/issue-2148...2a1b08273fb386c76c45641c1a92ab979baac5ea` 1, `api repos/:repo/compare/atomaton/issue-2148...8e5d74dbc918c45018b97a1695d65812c5e04b86` 1, `api repos/:repo/compare/atomaton/issue-2148...ebab5c4f949f60f3c93ecc59e3a2281130fe37cf` 1, `api repos/:repo/compare/atomaton/issue-2148...ebbc888fd2a3d5030d7294e6d219f750833dd308` 1, `api repos/:repo/compare/atomaton/issue-2217...0131c9ab6cad46ff46bfa7d008db79d38a16db4d` 1, `api repos/:repo/compare/atomaton/issue-2217...32a8d2d826731d53fa110320bae6b8963c31f270` 1, `api repos/:repo/compare/atomaton/issue-2217...4d693c1a154d971b7e6cd0383917405129d50c21` 1, `api repos/:repo/compare/atomaton/issue-2217...687afb6eb95a890b9c8a98075af24b048f3eb8cc` 1, `api repos/:repo/compare/atomaton/issue-2217...a8176daba1cbfdebc4758d6f18a5b8ce4a6d8ce4` 1, `api repos/:repo/compare/atomaton/issue-2262...0e5b9a70fd0ec566ebd06f111d25b2d52b40a638` 1, `api repos/:repo/compare/atomaton/issue-2262...4cb1f434f8c845de0e4d164ad2d7a7e181fe8f80` 1, `api repos/:repo/compare/atomaton/issue-2262...83e1cd3f1f242e7854e18a661badfe142da1dc54` 1, `api repos/:repo/compare/atomaton/issue-2262...8c20237c90f0aeb019cfde3fa24e1c59c8d8131d` 1, `api repos/:repo/compare/atomaton/issue-2262...a907b0d2a533fca37c426f70ebe946238181f156` 1, `api repos/:repo/compare/atomaton/issue-2262...b90854fc479654e5a2133cba731411ce265b4887` 1, `api repos/:repo/compare/atomaton/issue-2262...d42bcfc232d549e9bf128ee9a441e44ce9aa4abf` 1, `api repos/:repo/compare/atomaton/issue-2262...dcd39bb5055e0da66f8ce67fb2e92d593f853842` 1, `api repos/:repo/compare/atomaton/issue-2262...dfe7244a27f5d91166ab91188f505f6cacf68a0a` 1, `api repos/:repo/compare/atomaton/issue-2262...e38bad3ca33c97fd4e08543c0c5da32de1bf6435` 1, `api repos/:repo/compare/atomaton/issue-2286...60be4b059dfaa0acaac1ba38494e2e681e1be5fe` 1, `api repos/:repo/compare/atomaton/issue-2286...da53486df8e4136094a406b9c892b268ea062276` 1, `api repos/:repo/compare/atomaton/issue-2350...0560b2e9aa7f63a6806a5325e360ec828c2f453a` 1, `api repos/:repo/compare/atomaton/issue-2350...13b98c5e9796a214a4878bb253f4c8c217527a0a` 1, `api repos/:repo/compare/atomaton/issue-2350...26dc5b711a1c564476c81d30cef566131c17d256` 1, `api repos/:repo/compare/atomaton/issue-2350...494ab34f12c5ee01d4977b595c0668946290e881` 1, `api repos/:repo/compare/atomaton/issue-2350...69e5a3e942034ead1c8ffde02ccda3329311ba06` 1, `api repos/:repo/compare/atomaton/issue-2350...97f3ff9e7a74277420a05fc74b096025f5e7e45b` 1, `api repos/:repo/compare/atomaton/issue-2350...d861dfc89dfc7176ed7f93f03ad26ef405da034d` 1, `api repos/:repo/compare/atomaton/issue-2350...e0b6b1d19f1060a427485d1c072ffb03cf773841` 1, `api repos/:repo/compare/atomaton/issue-2374...3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6` 1, `api repos/:repo/compare/atomaton/issue-2374...fdda9bb4cedc3656cfdedc490d1517ac047bcd92` 1, `api repos/:repo/compare/atomaton/issue-2380...3cfa0355feef751093c7da13aaa930c889483513` 1, `api repos/:repo/compare/atomaton/issue-2381...4dc655565d929931ccaeab55269c870ff786384a` 1, `api repos/:repo/compare/atomaton/issue-2475...1adf26a8d2d65be253bfe804aa50144b6a4681be` 1, `api repos/:repo/compare/atomaton/issue-2475...b94fee3c4dbf64cde62ccd4de52052528ba6b67d` 1, `api repos/:repo/compare/atomaton/issue-2475...c663b4352e0e189e16cd49bc6bfcbaf9bf995322` 1, `api repos/:repo/compare/atomaton/issue-2479...29e0509281427170118b5e8b86b47c62c34cada4` 1, `api repos/:repo/compare/atomaton/issue-2479...e8d1611810ae4afa18d52bbb45ce65e54824e80c` 1, `api repos/:repo/compare/atomaton/issue-2493...3112ebff3cad55619082bc36cdffb61258b4b35b` 1, `api repos/:repo/compare/atomaton/issue-2493...7413b4a12a30eaaed8bb53d281f16b1567541144` 1, `api repos/:repo/compare/atomaton/issue-2493...89e5402a21ea378eecfc0306216bca2a4ebd1e05` 1, `api repos/:repo/compare/atomaton/issue-2493...a9e9704fd94f9e9df23fbce5eee3e28fa45bdded` 1, `api repos/:repo/compare/atomaton/issue-2493...efcd669aa8ef98e28936d5b37a923e072b2cfb35` 1, `api repos/:repo/compare/main...0215d75a02a99bb0314ad43356d5c6bf37b989f2` 1, `api repos/:repo/compare/main...061f8cbd9d7f560ec9812a5c73700db2b8ed7079` 1, `api repos/:repo/compare/main...06c746ecefa8a1d471cd68a5c905d4344fc93745` 1, `api repos/:repo/compare/main...09c13e6e726f013d397f65bed66ae1123ee55472` 1, `api repos/:repo/compare/main...0d0fbc72ae6fa43e8fcdf53d7bce22ab706cada7` 1, `api repos/:repo/compare/main...0d1f0e4e8983aaba1aea50772bd29d81ea918a12` 1, `api repos/:repo/compare/main...0f69b4ff76f26985b17169402cb58441d8b92931` 1, `api repos/:repo/compare/main...117f41ab0eced390bba86c4d280cc9971534c8da` 1, `api repos/:repo/compare/main...126df375ced14006204aed095b623431097f9051` 1, `api repos/:repo/compare/main...1fb7ff73d77d23100e1b704272feafa56a982c93` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2c744521231e47f7ed1cab15aa0f58675d84d513` 1, `api repos/:repo/compare/main...2cdbde6a5858c4fc9cdddfcd6d7571fcd357c7d0` 1, `api repos/:repo/compare/main...33573058edec3e23a6152536e4829f24edb8a061` 1, `api repos/:repo/compare/main...3aef8386971b8876ac46a72c2e05297899e57710` 1, `api repos/:repo/compare/main...3fc6bc666f79277223ac2b6e00dd50b967796e6a` 1, `api repos/:repo/compare/main...45cb6c82bb47f1e52775bb98350f35ef05d111b8` 1, `api repos/:repo/compare/main...463388edb1cfe35929c337a3bac23d755715ba47` 1, `api repos/:repo/compare/main...46b885ebe6a0dd2c4ab38fcbce98f6a95c59d66a` 1, `api repos/:repo/compare/main...4e06e3fad3246d331df41b53040f03a15ed1256a` 1, `api repos/:repo/compare/main...4fb13ddf38a74e77a9ed05b435411f432779301c` 1, `api repos/:repo/compare/main...53d8260038ea00c978a192353dff9bb941dbd69f` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...5b14eb497839f024b22f64bedb5dca24ba8889c7` 1, `api repos/:repo/compare/main...5b9b25d060132aeb6c61a4dc01bf34df3ac1382c` 1, `api repos/:repo/compare/main...5f47c4fea2e757c4c09fa81e111be2245be1c5eb` 1, `api repos/:repo/compare/main...6c02a7616751393d885bf32afd352c1fe57d75cb` 1, `api repos/:repo/compare/main...6d1f183686bc1c702fb310a76a575e90c1b67fe8` 1, `api repos/:repo/compare/main...70c7022cf4eac1eeca450403a3fda5417f2c304e` 1, `api repos/:repo/compare/main...75e3dc56b6faffcfe4d0bb93358864a9b5ced913` 1, `api repos/:repo/compare/main...7a55f97b1d94c2ddcd50daedd2e68d4480544f06` 1, `api repos/:repo/compare/main...7c5937971679eb8cba8a369c8efd34f1d791d9e7` 1, `api repos/:repo/compare/main...7d43b2facbc6b0ff563a2cdd143801ae0fac9524` 1, `api repos/:repo/compare/main...7ee30ab79d3e57202aab1e41ea47c4df0b9ce6cd` 1, `api repos/:repo/compare/main...80ea27e0d7d9d0b8c5b933f3d09c79a9887a9579` 1, `api repos/:repo/compare/main...82143bd5f0a555c7caec433d35b7a39f5238d3f5` 1, `api repos/:repo/compare/main...8459e8f20fa4a0132c8fb342c49db989892cf014` 1, `api repos/:repo/compare/main...8cce24b982bb5faef6fd89e66f23f3658f975f18` 1, `api repos/:repo/compare/main...9209f920297efc6cf47269684ddbe92b362054e7` 1, `api repos/:repo/compare/main...950f3dc2a9771519550abc32c763aa6651bab0b2` 1, `api repos/:repo/compare/main...9b3b5e813c3631458faf72d7bd397f5e84b036ea` 1, `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` 1, `api repos/:repo/compare/main...9e59397e3b39890061eb991e14fdc33f60433872` 1, `api repos/:repo/compare/main...9eda6c1e55b397268e8a5751de64813a33a0b155` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...aa87d91c0b32ae90d0442218b88a153ae9ffc254` 1, `api repos/:repo/compare/main...ad4cce4c2a23d64ac21017163d052ca3b5db6c5d` 1, `api repos/:repo/compare/main...b166a9d12251c44ecd34798321251fc9a007769b` 1, `api repos/:repo/compare/main...bb648b28d18f5cbc00e31badc2bd49db133bd3fa` 1, `api repos/:repo/compare/main...bbc9b998c39bba2ed7d17ebda4e0495a97b9a951` 1, `api repos/:repo/compare/main...c00261a5401c9272b4107465f243d32cc315a3b0` 1, `api repos/:repo/compare/main...c29d5489ac84385b4f5219e47bdc99927eb883aa` 1, `api repos/:repo/compare/main...ca8a9163f5a99109f6606d33148354a3e2cb9aac` 1, `api repos/:repo/compare/main...cc3c5e48321a8cfbbf655f4396c0b11f947935e2` 1, `api repos/:repo/compare/main...cda18413c94bdbbef4952103787c84ab0c3b782f` 1, `api repos/:repo/compare/main...d05e6f30f2093ec8dd1c2b846e6d34830752e994` 1, `api repos/:repo/compare/main...d6d0b9dceda25f60a30f914924284ffdf8dcd9df` 1, `api repos/:repo/compare/main...dfeab2d671adef920a1146d1646f1a3e194a0f90` 1, `api repos/:repo/compare/main...e5b247acc5c46ab86316db21d8d2f9b72ee0b019` 1, `api repos/:repo/compare/main...eaa8fcd5a8856cbcb546933e36783a0e0c2041a1` 1, `api repos/:repo/compare/main...f03aea9c56feb399e8b8621ff6d7a60fa139591b` 1, `api repos/:repo/compare/main...f19179524bc7705109372748ec0e0b405c7ae031` 1, `api repos/:repo/compare/main...f3d72e83d391eace6c1b38c386fc9ac6a43dfe04` 1, `api repos/:repo/compare/main...f3ee65c57632955f76819c323a1982ffc5f8efec` 1, `api repos/:repo/compare/main...f3f00909a3ae76f83da802b8d198b1b3f862bb33` 1, `api repos/:repo/compare/main...fcd79b96baa44ce59b92b71de42af476c1c743d2` 1, `api repos/:repo/compare/main...ff800c1f0ebdd7141f6fe49115a4c33c544caad2` 1 |
| `atomaton-github-mcp/merge_pr` | 100 | 3273 | 32.7 | `api graphql` 927, `api repos/:repo/issues/:n/comments` 736, `api repos/:repo/issues/:n` 519, `workflow run` 109, `pr view` 106, `api repos/:repo/pulls/:n/files` 101, `api repos/:repo/actions/runs` 98, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 98, `api repos/:repo/pulls` 62, `pr merge` 61, `api repos/:repo/collaborators/yuma-seno/permission` 52, `api repos/:repo/rules/branches/main` 39, `issue comment` 37, `workflow view` 13, `api repos/:repo/rules/branches/atomaton/issue-2350` 9, `api repos/:repo/rules/branches/atomaton/issue-2217` 7, `api repos/:repo/rules/branches/atomaton/issue-2148` 6, `api repos/:repo/rules/branches/atomaton/issue-2262` 6, `api repos/:repo/rules/branches/atomaton/issue-2146` 5, `api repos/:repo/rules/branches/atomaton/issue-2475` 5, `api repos/:repo/rules/branches/atomaton/issue-1974` 3, `api repos/:repo/rules/branches/atomaton/issue-2286` 3, `api repos/:repo/rules/branches/atomaton/issue-2374` 3, `api repos/:repo/rules/branches/atomaton/issue-2479` 3, `api repos/:repo/rules/branches/atomaton/issue-2493` 3, `api repos/:repo/commits/31fc65612ead2f5b6247a24ec0a19230bcae4d00/check-runs` 2, `api repos/:repo/compare/atomaton/issue-2217...31fc65612ead2f5b6247a24ec0a19230bcae4d00` 2, `api repos/:repo/git/refs/heads/atomaton/issue-2148` 2, `api repos/:repo/git/refs/heads/atomaton/issue-2286` 2, `api repos/:repo/git/refs/heads/atomaton/issue-2397` 2, `api repos/:repo/git/refs/heads/atomaton/issue-2397-2` 2, `api repos/:repo/git/refs/heads/atomaton/issue-2438` 2, `api repos/:repo/git/refs/heads/atomaton/issue-2441` 2, `api repos/:repo/git/refs/heads/atomaton/issue-2478` 2, `api repos/:repo/rules/branches/atomaton/issue-1915` 2, `api repos/:repo/rules/branches/atomaton/issue-2380` 2, `api repos/:repo/rules/branches/atomaton/issue-2381` 2, `api repos/:repo/commits/0131c9ab6cad46ff46bfa7d008db79d38a16db4d/check-runs` 1, `api repos/:repo/commits/0215d75a02a99bb0314ad43356d5c6bf37b989f2/check-runs` 1, `api repos/:repo/commits/0560b2e9aa7f63a6806a5325e360ec828c2f453a/check-runs` 1, `api repos/:repo/commits/061f8cbd9d7f560ec9812a5c73700db2b8ed7079/check-runs` 1, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 1, `api repos/:repo/commits/09c13e6e726f013d397f65bed66ae1123ee55472/check-runs` 1, `api repos/:repo/commits/0bad95b69aab698be1add1ff0ebe49166a99b61a/check-runs` 1, `api repos/:repo/commits/0d0fbc72ae6fa43e8fcdf53d7bce22ab706cada7/check-runs` 1, `api repos/:repo/commits/0d1f0e4e8983aaba1aea50772bd29d81ea918a12/check-runs` 1, `api repos/:repo/commits/117f41ab0eced390bba86c4d280cc9971534c8da/check-runs` 1, `api repos/:repo/commits/11bc9db099b06a0845363900e1b722b1497c10fe/check-runs` 1, `api repos/:repo/commits/126df375ced14006204aed095b623431097f9051/check-runs` 1, `api repos/:repo/commits/12fc6565c97a83443c064c3820699f688e872fbd/check-runs` 1, `api repos/:repo/commits/1d7360cc7b80c1347c5c98bb9f941efd960630e9/check-runs` 1, `api repos/:repo/commits/253d51b236b59e3b33bb45bbadfeea1d1e79f3f4/check-runs` 1, `api repos/:repo/commits/29e0509281427170118b5e8b86b47c62c34cada4/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2b4ba1cb1e7d208bc9e34936b0e2478c6ca3b43b/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/2d5c96c1f9b70dc32a5ee8bb084dc801be9dd9a8/check-runs` 1, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 1, `api repos/:repo/commits/2e3dc21268b582e6278d00d88d947b59605e7cde/check-runs` 1, `api repos/:repo/commits/32a8d2d826731d53fa110320bae6b8963c31f270/check-runs` 1, `api repos/:repo/commits/33573058edec3e23a6152536e4829f24edb8a061/check-runs` 1, `api repos/:repo/commits/3fc6bc666f79277223ac2b6e00dd50b967796e6a/check-runs` 1, `api repos/:repo/commits/451438c24296970c5c977ee1180bc4b0898e6d0e/check-runs` 1, `api repos/:repo/commits/45a49b647c6d905e3e289f79f79d45093b5c3187/check-runs` 1, `api repos/:repo/commits/49726cff5fc8b5700062805b1f805687be150451/check-runs` 1, `api repos/:repo/commits/4a6b76d7b979288aa32e6be16ef3fc6e51576816/check-runs` 1, `api repos/:repo/commits/4cb1f434f8c845de0e4d164ad2d7a7e181fe8f80/check-runs` 1, `api repos/:repo/commits/4d693c1a154d971b7e6cd0383917405129d50c21/check-runs` 1, `api repos/:repo/commits/4e06e3fad3246d331df41b53040f03a15ed1256a/check-runs` 1, `api repos/:repo/commits/53d8260038ea00c978a192353dff9bb941dbd69f/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a/check-runs` 1, `api repos/:repo/commits/5b9b25d060132aeb6c61a4dc01bf34df3ac1382c/check-runs` 1, `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` 1, `api repos/:repo/commits/617d15b6fe148462efe38c54529dab48a279d975/check-runs` 1, `api repos/:repo/commits/6186c8a92a9a76444aab4d8fd48616260edc23de/check-runs` 1, `api repos/:repo/commits/65aba0830b4232494936720c105184787fb79e05/check-runs` 1, `api repos/:repo/commits/65f27bc8e4cdccc10822858843573292c62a50b3/check-runs` 1, `api repos/:repo/commits/67cabc9ef62917a2eb56b920fcf53fb78fdc1e00/check-runs` 1, `api repos/:repo/commits/6870209cd6ba0420b437da05668345423f21ca2b/check-runs` 1, `api repos/:repo/commits/687afb6eb95a890b9c8a98075af24b048f3eb8cc/check-runs` 1, `api repos/:repo/commits/6ca2788eca12dcd34d3006887827aaaa3e7fed28/check-runs` 1, `api repos/:repo/commits/7413b4a12a30eaaed8bb53d281f16b1567541144/check-runs` 1, `api repos/:repo/commits/7c5937971679eb8cba8a369c8efd34f1d791d9e7/check-runs` 1, `api repos/:repo/commits/7f0075409aba9c19797ed1297b08877b3b899765/check-runs` 1, `api repos/:repo/commits/80ea27e0d7d9d0b8c5b933f3d09c79a9887a9579/check-runs` 1, `api repos/:repo/commits/8459e8f20fa4a0132c8fb342c49db989892cf014/check-runs` 1, `api repos/:repo/commits/8c20237c90f0aeb019cfde3fa24e1c59c8d8131d/check-runs` 1, `api repos/:repo/commits/9251522a10367e3782d3cd427af8958ae06e208b/check-runs` 1, `api repos/:repo/commits/943d576c3cb5c4ee67da1eef23271a130db99826/check-runs` 1, `api repos/:repo/commits/996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89/check-runs` 1, `api repos/:repo/commits/99cd4d366f92c4250110aabffef4445a3725dd56/check-runs` 1, `api repos/:repo/commits/9befb04efb0fcabfc03b688e1577aa7ec14e7ca5/check-runs` 1, `api repos/:repo/commits/9eda6c1e55b397268e8a5751de64813a33a0b155/check-runs` 1, `api repos/:repo/commits/9f6996d34c02f66fb7b9a7bafe8602e87eb0e657/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/a907b0d2a533fca37c426f70ebe946238181f156/check-runs` 1, `api repos/:repo/commits/aa87d91c0b32ae90d0442218b88a153ae9ffc254/check-runs` 1, `api repos/:repo/commits/ac57294d5eab436b520cba66e4fceeffee0d9c9d/check-runs` 1, `api repos/:repo/commits/ace620b425254e6bcbaeb7fbc1d15e5a345fef77/check-runs` 1, `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` 1, `api repos/:repo/commits/ae026562aed33e64f6cfbdf9a9275de51471fea4/check-runs` 1, `api repos/:repo/commits/b166a9d12251c44ecd34798321251fc9a007769b/check-runs` 1, `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` 1, `api repos/:repo/commits/b60b0dd09c0564b7b21d7c94c370f32d5fc42053/check-runs` 1, `api repos/:repo/commits/b94fee3c4dbf64cde62ccd4de52052528ba6b67d/check-runs` 1, `api repos/:repo/commits/bb648b28d18f5cbc00e31badc2bd49db133bd3fa/check-runs` 1, `api repos/:repo/commits/bbc9b998c39bba2ed7d17ebda4e0495a97b9a951/check-runs` 1, `api repos/:repo/commits/c1229a5ec6dd0622cd4437ce514447d200ca9fad/check-runs` 1, `api repos/:repo/commits/c663b4352e0e189e16cd49bc6bfcbaf9bf995322/check-runs` 1, `api repos/:repo/commits/c66e2cd854152bde1569d7603d5e27909794787b/check-runs` 1, `api repos/:repo/commits/c7f29709b54de0b44616e0602a276826c7951e3f/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/ca8a9163f5a99109f6606d33148354a3e2cb9aac/check-runs` 1, `api repos/:repo/commits/cc3c5e48321a8cfbbf655f4396c0b11f947935e2/check-runs` 1, `api repos/:repo/commits/d861dfc89dfc7176ed7f93f03ad26ef405da034d/check-runs` 1, `api repos/:repo/commits/d91aacbffb7ccd490378521ad318f5f50a6539a1/check-runs` 1, `api repos/:repo/commits/e38bad3ca33c97fd4e08543c0c5da32de1bf6435/check-runs` 1, `api repos/:repo/commits/e645fca0aac22e5204e75ac55510bf8973601c1a/check-runs` 1, `api repos/:repo/commits/e8d1611810ae4afa18d52bbb45ce65e54824e80c/check-runs` 1, `api repos/:repo/commits/eaa8fcd5a8856cbcb546933e36783a0e0c2041a1/check-runs` 1, `api repos/:repo/commits/ebab5c4f949f60f3c93ecc59e3a2281130fe37cf/check-runs` 1, `api repos/:repo/commits/ebbc888fd2a3d5030d7294e6d219f750833dd308/check-runs` 1, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 1, `api repos/:repo/commits/eeba17e50ce89026be74ce3d5ef2dad894db7406/check-runs` 1, `api repos/:repo/commits/efcd669aa8ef98e28936d5b37a923e072b2cfb35/check-runs` 1, `api repos/:repo/commits/f03aea9c56feb399e8b8621ff6d7a60fa139591b/check-runs` 1, `api repos/:repo/commits/f1064336fae0de8549b755046777ba48c5c3ffc5/check-runs` 1, `api repos/:repo/commits/f19179524bc7705109372748ec0e0b405c7ae031/check-runs` 1, `api repos/:repo/commits/f3ee65c57632955f76819c323a1982ffc5f8efec/check-runs` 1, `api repos/:repo/commits/f48fc626409e5d2bb184875ab7f25a7d1bfa78af/check-runs` 1, `api repos/:repo/commits/fb80769d1fe91bfa1e796a33606f0e0e0ee0d970/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1915...f1064336fae0de8549b755046777ba48c5c3ffc5` 1, `api repos/:repo/compare/atomaton/issue-1915...f48fc626409e5d2bb184875ab7f25a7d1bfa78af` 1, `api repos/:repo/compare/atomaton/issue-1974...67cabc9ef62917a2eb56b920fcf53fb78fdc1e00` 1, `api repos/:repo/compare/atomaton/issue-1974...99cd4d366f92c4250110aabffef4445a3725dd56` 1, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 1, `api repos/:repo/compare/atomaton/issue-2146...1d7360cc7b80c1347c5c98bb9f941efd960630e9` 1, `api repos/:repo/compare/atomaton/issue-2146...943d576c3cb5c4ee67da1eef23271a130db99826` 1, `api repos/:repo/compare/atomaton/issue-2146...ac57294d5eab436b520cba66e4fceeffee0d9c9d` 1, `api repos/:repo/compare/atomaton/issue-2146...c66e2cd854152bde1569d7603d5e27909794787b` 1, `api repos/:repo/compare/atomaton/issue-2146...fb80769d1fe91bfa1e796a33606f0e0e0ee0d970` 1, `api repos/:repo/compare/atomaton/issue-2148...49726cff5fc8b5700062805b1f805687be150451` 1, `api repos/:repo/compare/atomaton/issue-2148...617d15b6fe148462efe38c54529dab48a279d975` 1, `api repos/:repo/compare/atomaton/issue-2148...6ca2788eca12dcd34d3006887827aaaa3e7fed28` 1, `api repos/:repo/compare/atomaton/issue-2148...9befb04efb0fcabfc03b688e1577aa7ec14e7ca5` 1, `api repos/:repo/compare/atomaton/issue-2148...ebab5c4f949f60f3c93ecc59e3a2281130fe37cf` 1, `api repos/:repo/compare/atomaton/issue-2148...ebbc888fd2a3d5030d7294e6d219f750833dd308` 1, `api repos/:repo/compare/atomaton/issue-2217...0131c9ab6cad46ff46bfa7d008db79d38a16db4d` 1, `api repos/:repo/compare/atomaton/issue-2217...32a8d2d826731d53fa110320bae6b8963c31f270` 1, `api repos/:repo/compare/atomaton/issue-2217...4d693c1a154d971b7e6cd0383917405129d50c21` 1, `api repos/:repo/compare/atomaton/issue-2217...687afb6eb95a890b9c8a98075af24b048f3eb8cc` 1, `api repos/:repo/compare/atomaton/issue-2217...7f0075409aba9c19797ed1297b08877b3b899765` 1, `api repos/:repo/compare/atomaton/issue-2262...12fc6565c97a83443c064c3820699f688e872fbd` 1, `api repos/:repo/compare/atomaton/issue-2262...4cb1f434f8c845de0e4d164ad2d7a7e181fe8f80` 1, `api repos/:repo/compare/atomaton/issue-2262...8c20237c90f0aeb019cfde3fa24e1c59c8d8131d` 1, `api repos/:repo/compare/atomaton/issue-2262...a907b0d2a533fca37c426f70ebe946238181f156` 1, `api repos/:repo/compare/atomaton/issue-2262...b60b0dd09c0564b7b21d7c94c370f32d5fc42053` 1, `api repos/:repo/compare/atomaton/issue-2262...e38bad3ca33c97fd4e08543c0c5da32de1bf6435` 1, `api repos/:repo/compare/atomaton/issue-2286...451438c24296970c5c977ee1180bc4b0898e6d0e` 1, `api repos/:repo/compare/atomaton/issue-2286...6870209cd6ba0420b437da05668345423f21ca2b` 1, `api repos/:repo/compare/atomaton/issue-2286...e645fca0aac22e5204e75ac55510bf8973601c1a` 1, `api repos/:repo/compare/atomaton/issue-2350...0560b2e9aa7f63a6806a5325e360ec828c2f453a` 1, `api repos/:repo/compare/atomaton/issue-2350...2b4ba1cb1e7d208bc9e34936b0e2478c6ca3b43b` 1, `api repos/:repo/compare/atomaton/issue-2350...59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a` 1, `api repos/:repo/compare/atomaton/issue-2350...65f27bc8e4cdccc10822858843573292c62a50b3` 1, `api repos/:repo/compare/atomaton/issue-2350...ace620b425254e6bcbaeb7fbc1d15e5a345fef77` 1, `api repos/:repo/compare/atomaton/issue-2350...ae026562aed33e64f6cfbdf9a9275de51471fea4` 1, `api repos/:repo/compare/atomaton/issue-2350...c1229a5ec6dd0622cd4437ce514447d200ca9fad` 1, `api repos/:repo/compare/atomaton/issue-2350...c7f29709b54de0b44616e0602a276826c7951e3f` 1, `api repos/:repo/compare/atomaton/issue-2350...d861dfc89dfc7176ed7f93f03ad26ef405da034d` 1, `api repos/:repo/compare/atomaton/issue-2374...9251522a10367e3782d3cd427af8958ae06e208b` 1, `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` 1, `api repos/:repo/compare/atomaton/issue-2374...b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1` 1, `api repos/:repo/compare/atomaton/issue-2380...65aba0830b4232494936720c105184787fb79e05` 1, `api repos/:repo/compare/atomaton/issue-2380...996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89` 1, `api repos/:repo/compare/atomaton/issue-2381...0bad95b69aab698be1add1ff0ebe49166a99b61a` 1, `api repos/:repo/compare/atomaton/issue-2381...d91aacbffb7ccd490378521ad318f5f50a6539a1` 1, `api repos/:repo/compare/atomaton/issue-2475...2e3dc21268b582e6278d00d88d947b59605e7cde` 1, `api repos/:repo/compare/atomaton/issue-2475...45a49b647c6d905e3e289f79f79d45093b5c3187` 1, `api repos/:repo/compare/atomaton/issue-2475...4a6b76d7b979288aa32e6be16ef3fc6e51576816` 1, `api repos/:repo/compare/atomaton/issue-2475...b94fee3c4dbf64cde62ccd4de52052528ba6b67d` 1, `api repos/:repo/compare/atomaton/issue-2475...c663b4352e0e189e16cd49bc6bfcbaf9bf995322` 1, `api repos/:repo/compare/atomaton/issue-2479...253d51b236b59e3b33bb45bbadfeea1d1e79f3f4` 1, `api repos/:repo/compare/atomaton/issue-2479...29e0509281427170118b5e8b86b47c62c34cada4` 1, `api repos/:repo/compare/atomaton/issue-2479...e8d1611810ae4afa18d52bbb45ce65e54824e80c` 1, `api repos/:repo/compare/atomaton/issue-2493...11bc9db099b06a0845363900e1b722b1497c10fe` 1, `api repos/:repo/compare/atomaton/issue-2493...7413b4a12a30eaaed8bb53d281f16b1567541144` 1, `api repos/:repo/compare/atomaton/issue-2493...efcd669aa8ef98e28936d5b37a923e072b2cfb35` 1, `api repos/:repo/compare/main...0215d75a02a99bb0314ad43356d5c6bf37b989f2` 1, `api repos/:repo/compare/main...061f8cbd9d7f560ec9812a5c73700db2b8ed7079` 1, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 1, `api repos/:repo/compare/main...09c13e6e726f013d397f65bed66ae1123ee55472` 1, `api repos/:repo/compare/main...0d0fbc72ae6fa43e8fcdf53d7bce22ab706cada7` 1, `api repos/:repo/compare/main...0d1f0e4e8983aaba1aea50772bd29d81ea918a12` 1, `api repos/:repo/compare/main...117f41ab0eced390bba86c4d280cc9971534c8da` 1, `api repos/:repo/compare/main...126df375ced14006204aed095b623431097f9051` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 1, `api repos/:repo/compare/main...2d5c96c1f9b70dc32a5ee8bb084dc801be9dd9a8` 1, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 1, `api repos/:repo/compare/main...33573058edec3e23a6152536e4829f24edb8a061` 1, `api repos/:repo/compare/main...3fc6bc666f79277223ac2b6e00dd50b967796e6a` 1, `api repos/:repo/compare/main...4e06e3fad3246d331df41b53040f03a15ed1256a` 1, `api repos/:repo/compare/main...53d8260038ea00c978a192353dff9bb941dbd69f` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...5b9b25d060132aeb6c61a4dc01bf34df3ac1382c` 1, `api repos/:repo/compare/main...5f47c4fea2e757c4c09fa81e111be2245be1c5eb` 1, `api repos/:repo/compare/main...6186c8a92a9a76444aab4d8fd48616260edc23de` 1, `api repos/:repo/compare/main...7c5937971679eb8cba8a369c8efd34f1d791d9e7` 1, `api repos/:repo/compare/main...80ea27e0d7d9d0b8c5b933f3d09c79a9887a9579` 1, `api repos/:repo/compare/main...8459e8f20fa4a0132c8fb342c49db989892cf014` 1, `api repos/:repo/compare/main...9eda6c1e55b397268e8a5751de64813a33a0b155` 1, `api repos/:repo/compare/main...9f6996d34c02f66fb7b9a7bafe8602e87eb0e657` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...aa87d91c0b32ae90d0442218b88a153ae9ffc254` 1, `api repos/:repo/compare/main...b166a9d12251c44ecd34798321251fc9a007769b` 1, `api repos/:repo/compare/main...bb648b28d18f5cbc00e31badc2bd49db133bd3fa` 1, `api repos/:repo/compare/main...bbc9b998c39bba2ed7d17ebda4e0495a97b9a951` 1, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 1, `api repos/:repo/compare/main...ca8a9163f5a99109f6606d33148354a3e2cb9aac` 1, `api repos/:repo/compare/main...cc3c5e48321a8cfbbf655f4396c0b11f947935e2` 1, `api repos/:repo/compare/main...eaa8fcd5a8856cbcb546933e36783a0e0c2041a1` 1, `api repos/:repo/compare/main...eeba17e50ce89026be74ce3d5ef2dad894db7406` 1, `api repos/:repo/compare/main...f03aea9c56feb399e8b8621ff6d7a60fa139591b` 1, `api repos/:repo/compare/main...f19179524bc7705109372748ec0e0b405c7ae031` 1, `api repos/:repo/compare/main...f3ee65c57632955f76819c323a1982ffc5f8efec` 1, `api repos/:repo/git/refs/heads/atomaton/issue-1915` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2350` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2370` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2401` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2414` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2422` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2423` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2424` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2434` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2436` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2437` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2439` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2440` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2444` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2445` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2446` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2447` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2448` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2449` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2453` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2475` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2477` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2479` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2480` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2492` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2493` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2494` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2498` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2500` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2503` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2504` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2505` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2526` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2529` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2536` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2556` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2566` 1 |
| `atomaton-github-mcp/request_close_issue` | 92 | 2974 | 32.3 | `api graphql` 1390, `api repos/:repo/issues/:n/comments` 724, `api repos/:repo/issues/:n` 307, `issue comment` 145, `issue view` 92, `run list` 76, `issue close` 58, `api repos/:repo/collaborators/yuma-seno/permission` 52, `workflow run` 36, `api repos/:repo/issues/comments/:n` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1603` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2148` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2217` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2262` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2319` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2376` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2384` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2395` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2396` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2398` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2401` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2402` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2410` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2414` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2416` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2422` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2423` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2424` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2434` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2435` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2436` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2437` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2438` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2439` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2440` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2441` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2444` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2445` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2446` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2447` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2448` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2449` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2453` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2466` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2475` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2477` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2478` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2479` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2480` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2492` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2493` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2494` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2496` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2498` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2499` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2500` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2501` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2503` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2504` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2505` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2508` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2511` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2514` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2516` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2517` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2518` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2519` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2523` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2525` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2526` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2529` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2536` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2549` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2552` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2556` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2559` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2566` 1 |
| `atomaton-github-mcp/get_issue_comments` | 563 | 2441 | 4.3 | `api graphql` 1878, `issue view` 563 |
| `atomaton-github-mcp/create_pr` | 109 | 2197 | 20.2 | `api repos/:repo/issues/:n/comments` 494, `api graphql` 476, `api repos/:repo/issues/:n` 313, `api repos/:repo/pulls/:n/files` 113, `api repos/:repo/issues/comments/:n` 109, `api repos/:repo/collaborators` 108, `issue comment` 108, `pr create` 108, `run list` 108, `workflow run` 108, `api repos/:repo/pulls` 62, `api repos/:repo/actions/runs/:n/jobs` 27, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 10, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2148` 6, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2217` 6, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2262` 6, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2146` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2475` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2479` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2493` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` 2, `api repos/:repo/collaborators/yuma-seno/permission` 1 |
| `atomaton-github-mcp/commit_and_push` | 221 | 1993 | 9.0 | `api graphql` 440, `api repos/:repo/issues/:n/comments` 376, `api repos/:repo/issues/:n` 334, `pr list` 221, `api repos/:repo/pulls/:n/files` 115, `run list` 112, `workflow run` 112, `api repos/:repo/pulls` 59, `api repos/:repo/collaborators/yuma-seno/permission` 35, `api repos/:repo/actions/runs/:n/jobs` 25, `api repos/:repo/git/refs` 14, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2148` 7, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2217` 7, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 7, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2262` 6, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2146` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2475` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2479` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2493` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2438` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2441` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2478` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2549` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2556` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2319` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2352` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2370` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2376` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2384` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2395` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2396` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2398` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2401` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2410` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2414` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2416` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2422` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2423` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2424` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2434` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2435` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2436` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2437` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2439` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2440` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2444` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2445` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2446` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2447` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2448` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2449` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2453` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2466` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2477` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2480` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2492` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2494` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2496` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2498` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2499` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2500` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2501` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2503` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2504` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2505` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2508` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2511` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2514` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2516` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2517` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2518` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2519` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2523` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2525` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2526` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2529` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2536` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2552` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2559` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2566` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2568` 1 |
| `atomaton-github-mcp/get_issue` | 314 | 1508 | 4.8 | `api graphql` 1194, `issue view` 314 |
| `atomaton-github-mcp/get_job_log` | 1026 | 1026 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 1026 |
| `atomaton-search-mcp/search_issues` | 112 | 1000 | 8.9 | `api repos/:repo/issues/:n/comments` 577, `api repos/:repo/issues` 261, `api repos/:repo/issues/:n` 79, `api graphql` 65, `api repos/:repo/collaborators/yuma-seno/permission` 12, `api rate_limit` 6 |
| `atomaton-mcp-server/launch_sub_agent` | 42 | 981 | 23.4 | `api graphql` 301, `api repos/:repo/issues/:n/comments` 222, `api repos/:repo/issues/:n` 130, `issue comment` 66, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 50, `workflow run` 49, `api repos/:repo/collaborators/yuma-seno/permission` 40, `workflow view` 25, `issue edit` 24, `label create` 24, `run list` 9, `api repos/:repo/git/ref/heads/atomaton/issue-2217` 6, `api repos/:repo/git/ref/heads/atomaton/issue-2262` 5, `api repos/:repo/git/ref/heads/atomaton/issue-2148` 4, `api repos/:repo/git/ref/heads/atomaton/issue-1974` 3, `api repos/:repo/git/ref/heads/atomaton/issue-2146` 3, `api repos/:repo/git/ref/heads/atomaton/issue-2350` 3, `api repos/:repo/git/ref/heads/atomaton/issue-2475` 3, `api repos/:repo/git/ref/heads/atomaton/issue-2493` 3, `api repos/:repo/git/ref/heads/atomaton/issue-1915` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2286` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2374` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2380` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2055` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2381` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2479` 1 |
| `atomaton-github-mcp/update_pr` | 104 | 799 | 7.7 | `api repos/:repo/issues/:n` 223, `api repos/:repo/issues/:n/comments` 190, `api repos/:repo/collaborators` 101, `pr edit` 101, `pr view` 101, `api graphql` 80, `api repos/:repo/collaborators/yuma-seno/permission` 3 |
| `atomaton-github-mcp/create_sub_issue` | 63 | 635 | 10.1 | `api graphql` 215, `api repos/:repo/issues/:n` 83, `api repos/:repo/issues/:n/comments` 83, `api repos/:repo/collaborators` 63, `issue create` 63, `issue list` 63, `label create` 63, `api repos/:repo/collaborators/yuma-seno/permission` 2 |
| `atomaton-github-mcp/merge_base_into_branch` | 56 | 454 | 8.1 | `api graphql` 173, `api repos/:repo/issues/:n/comments` 53, `api repos/:repo/issues/:n` 40, `api repos/:repo/pulls` 39, `pr list` 32, `pr view` 18, `api repos/:repo/collaborators/yuma-seno/permission` 13, `api repos/:repo/pulls/:n/files` 13, `run list` 13, `workflow run` 13, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 12, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 8, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2493` 7, `api repos/:repo/actions/runs/:n/jobs` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2475` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2479` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2517` 1 |
| `atomaton-github-mcp/get_pr` | 363 | 363 | 1.0 | `pr view` 363 |
| `atomaton-github-public-mcp/read_public_thread` | 149 | 352 | 2.4 | `api repos/:repo/issues/:n` 149, `api repos/:repo/issues/:n/comments` 149, `api repos/:repo/pulls/:n/reviews` 54 |
| `atomaton-github-mcp/get_workflow_run` | 134 | 268 | 2.0 | `api repos/:repo/actions/runs/:n` 134, `api repos/:repo/actions/runs/:n/jobs` 134 |
| `atomaton-github-mcp/get_pr_diff` | 200 | 200 | 1.0 | `api repos/:repo/pulls/:n` 200 |
| `atomaton-github-mcp/edit_sub_issue_body` | 14 | 200 | 14.3 | `api graphql` 64, `api repos/:repo/issues/:n` 52, `api repos/:repo/issues/:n/comments` 52, `api repos/:repo/collaborators` 14, `issue edit` 14, `api repos/:repo/collaborators/yuma-seno/permission` 4 |
| `atomaton-github-mcp/get_pr_reviews` | 161 | 161 | 1.0 | `pr view` 161 |
| `atomaton-github-mcp/get_check_runs` | 134 | 134 | 1.0 | `api repos/:repo/commits/atomaton/issue-2352/check-runs` 4, `api repos/:repo/commits/atomaton/issue-2350/check-runs` 3, `api repos/:repo/commits/atomaton/issue-2370/check-runs` 3, `api repos/:repo/commits/atomaton/issue-2434/check-runs` 3, `api repos/:repo/commits/atomaton/issue-2435/check-runs` 3, `api repos/:repo/commits/:n/check-runs` 2, `api repos/:repo/commits/29e0509281427170118b5e8b86b47c62c34cada4/check-runs` 2, `api repos/:repo/commits/5abdbf04b65c12fcedd9ce0173746444d13d795c/check-runs` 2, `api repos/:repo/commits/atomaton/issue-2217/check-runs` 2, `api repos/:repo/commits/atomaton/issue-2377/check-runs` 2, `api repos/:repo/commits/atomaton/issue-2380/check-runs` 2, `api repos/:repo/commits/atomaton/issue-2381/check-runs` 2, `api repos/:repo/commits/atomaton/issue-2397-2/check-runs` 2, `api repos/:repo/commits/atomaton/issue-2479/check-runs` 2, `api repos/:repo/commits/d861dfc89dfc7176ed7f93f03ad26ef405da034d/check-runs` 2, `api repos/:repo/commits/0131c9ab6/check-runs` 1, `api repos/:repo/commits/0d1f0e4/check-runs` 1, `api repos/:repo/commits/110e97272/check-runs` 1, `api repos/:repo/commits/11bc9db0/check-runs` 1, `api repos/:repo/commits/13131a7b761328971587a40b200c036ab1d62b3d/check-runs` 1, `api repos/:repo/commits/13b98c5/check-runs` 1, `api repos/:repo/commits/1696ef4f96d8c0160d11e5273c2ca692b0633e26/check-runs` 1, `api repos/:repo/commits/1a857c4d2d9beac12d623f28d543935727d63a53/check-runs` 1, `api repos/:repo/commits/1b76d120c/check-runs` 1, `api repos/:repo/commits/1d7360cc7/check-runs` 1, `api repos/:repo/commits/207092ec/check-runs` 1, `api repos/:repo/commits/253d51b23/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/31fc65612/check-runs` 1, `api repos/:repo/commits/32a8d2d82/check-runs` 1, `api repos/:repo/commits/32dc7fb27/check-runs` 1, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 1, `api repos/:repo/commits/45a49b6479/check-runs` 1, `api repos/:repo/commits/45a49b647c6d905e3e289f79f79d45093b5c3187/check-runs` 1, `api repos/:repo/commits/463a803581d5be6ef6ed9ec64b15b7d3d391a034/check-runs` 1, `api repos/:repo/commits/4d693c1a1/check-runs` 1, `api repos/:repo/commits/4e06e3fad3246d331df41b53040f03a15ed1256a/check-runs` 1, `api repos/:repo/commits/53d8260038ea00c978a192353dff9bb941dbd69f/check-runs` 1, `api repos/:repo/commits/59f5d430d/check-runs` 1, `api repos/:repo/commits/5b95492/check-runs` 1, `api repos/:repo/commits/6188e1fe/check-runs` 1, `api repos/:repo/commits/65f27bc8e/check-runs` 1, `api repos/:repo/commits/67cabc9ef62917a2eb56b920fcf53fb78fdc1e00/check-runs` 1, `api repos/:repo/commits/68544b7a1/check-runs` 1, `api repos/:repo/commits/687afb6e/check-runs` 1, `api repos/:repo/commits/719663b2/check-runs` 1, `api repos/:repo/commits/7413b4a12/check-runs` 1, `api repos/:repo/commits/76231506004f670b55773bb7860cb43408688cc2/check-runs` 1, `api repos/:repo/commits/7f0075409/check-runs` 1, `api repos/:repo/commits/8299b053d47fe63aac8a7d06ecb303627cd0c490/check-runs` 1, `api repos/:repo/commits/8cf09b0d^2/check-runs` 1, `api repos/:repo/commits/924287adb/check-runs` 1, `api repos/:repo/commits/99cd4d366/check-runs` 1, `api repos/:repo/commits/99cd4d366f92c4250110aabffef4445a3725dd56/check-runs` 1, `api repos/:repo/commits/9b3b5e813c3631458faf72d7bd397f5e84b036ea/check-runs` 1, `api repos/:repo/commits/9befb04efb0fcabfc03b688e1577aa7ec14e7ca5/check-runs` 1, `api repos/:repo/commits/9ff75e906d735ae5722336c5f16c6eef6b03fa52/check-runs` 1, `api repos/:repo/commits/aa87d91c0b32ae90d0442218b88a153ae9ffc254/check-runs` 1, `api repos/:repo/commits/aecb1f74c3c8b25366f58f4bec7417a744aaa67d/check-runs` 1, `api repos/:repo/commits/af5cb668329237a66393c581151ac5bd7215be71/check-runs` 1, `api repos/:repo/commits/atomaton/issue-1974/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2320/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2345/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2375/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2382/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2383/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2396/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2397/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2401/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2410/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2422/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2436/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2437/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2438/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2439/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2440/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2441/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2444/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2453/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2475/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2493/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2494/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2499/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2501/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2518/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2519/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2523/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2559/check-runs` 1, `api repos/:repo/commits/atomaton/update-v0.45.53/check-runs` 1, `api repos/:repo/commits/b23b5b7e217f6c2b689e070528830a24d9362c4c/check-runs` 1, `api repos/:repo/commits/b5f5436b1d2519614195da48c67d6b85cf653d1c/check-runs` 1, `api repos/:repo/commits/c663b4352/check-runs` 1, `api repos/:repo/commits/c66e2cd850/check-runs` 1, `api repos/:repo/commits/c66e2cd854152bde1569d7603d5e27909794787b/check-runs` 1, `api repos/:repo/commits/c77eb54fd/check-runs` 1, `api repos/:repo/commits/c7f29709b/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/cda76553110a6a9335e38100c41682d20eedd28c/check-runs` 1, `api repos/:repo/commits/d7ee032cc/check-runs` 1, `api repos/:repo/commits/da2bd591c7d89747fbec01efe6537015060eb41b/check-runs` 1, `api repos/:repo/commits/df5e9f2df51815fa12ec14d2b24186e07e4324ff/check-runs` 1, `api repos/:repo/commits/e382388d0095796dad5ee0c46b43e867b376d7fe/check-runs` 1, `api repos/:repo/commits/e38bad3ca33c97fd4e08543c0c5da32de1bf6435/check-runs` 1, `api repos/:repo/commits/e44aa3cab71e1cb31b2b26d580c906168d4cbb87/check-runs` 1, `api repos/:repo/commits/e645fca0a/check-runs` 1, `api repos/:repo/commits/e8a432051926ea255982a6ba28db68179c8f1206/check-runs` 1, `api repos/:repo/commits/e8d161181/check-runs` 1, `api repos/:repo/commits/ebe3e343/check-runs` 1, `api repos/:repo/commits/ee514c09ac4ab723deddefa636085742d0211251/check-runs` 1, `api repos/:repo/commits/efcd669aa/check-runs` 1, `api repos/:repo/commits/HEAD/check-runs` 1, `api repos/:repo/commits/main/check-runs` 1, `api repos/:repo/commits/refs/pull/:n/head/check-runs` 1 |
| `atomaton-github-mcp/get_branch` | 101 | 101 | 1.0 | `api repos/:repo/branches/main` 12, `api repos/:repo/branches/atomaton/issue-1974` 9, `api repos/:repo/branches/atomaton/issue-2350` 6, `api repos/:repo/branches/atomaton/issue-2478` 6, `api repos/:repo/branches/atomaton/issue-2380` 5, `api repos/:repo/branches/atomaton/issue-2475` 4, `api repos/:repo/branches/atomaton/issue-2479` 4, `api repos/:repo/branches/atomaton/issue-2511` 4, `api repos/:repo/branches/atomaton/issue-2055` 3, `api repos/:repo/branches/atomaton/issue-2146` 3, `api repos/:repo/branches/atomaton/issue-2435` 3, `api repos/:repo/branches/atomaton/issue-2477` 3, `api repos/:repo/branches/atomaton/issue-2568` 3, `api repos/:repo/branches/atomaton/issue-2148` 2, `api repos/:repo/branches/atomaton/issue-2286` 2, `api repos/:repo/branches/atomaton/issue-2320` 2, `api repos/:repo/branches/atomaton/issue-2372` 2, `api repos/:repo/branches/atomaton/issue-2397` 2, `api repos/:repo/branches/atomaton/issue-2410` 2, `api repos/:repo/branches/atomaton/issue-2504` 2, `api repos/:repo/branches/atomaton/issue-1915` 1, `api repos/:repo/branches/atomaton/issue-2217` 1, `api repos/:repo/branches/atomaton/issue-2332` 1, `api repos/:repo/branches/atomaton/issue-2374` 1, `api repos/:repo/branches/atomaton/issue-2375` 1, `api repos/:repo/branches/atomaton/issue-2422` 1, `api repos/:repo/branches/atomaton/issue-2424` 1, `api repos/:repo/branches/atomaton/issue-2434` 1, `api repos/:repo/branches/atomaton/issue-2436` 1, `api repos/:repo/branches/atomaton/issue-2438` 1, `api repos/:repo/branches/atomaton/issue-2439` 1, `api repos/:repo/branches/atomaton/issue-2440` 1, `api repos/:repo/branches/atomaton/issue-2441` 1, `api repos/:repo/branches/atomaton/issue-2453` 1, `api repos/:repo/branches/atomaton/issue-2493` 1, `api repos/:repo/branches/atomaton/issue-2499` 1, `api repos/:repo/branches/atomaton/issue-2501` 1, `api repos/:repo/branches/atomaton/issue-2517` 1, `api repos/:repo/branches/atomaton/issue-2523` 1, `api repos/:repo/branches/atomaton/issue-2566` 1, `api repos/:repo/branches/atomaton/update-v0.45.53` 1, `api repos/:repo/branches/feat/shipped-models-antigravity` 1 |
| `atomaton-github-mcp/list_workflow_runs` | 101 | 101 | 1.0 | `api repos/:repo/actions/runs` 59, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 34, `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` 4, `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` 4 |
| `atomaton-github-public-mcp/search_public_issues` | 45 | 90 | 2.0 | `api rate_limit` 45, `api search/issues` 45 |
| `atomaton-github-mcp/create_root_issue` | 4 | 87 | 21.8 | `api repos/:repo/issues/:n/comments` 27, `api graphql` 24, `api repos/:repo/issues/:n` 16, `issue list` 7, `api repos/:repo/collaborators` 4, `issue create` 4, `workflow run` 4, `api repos/:repo/collaborators/yuma-seno/permission` 1 |
| `atomaton-github-mcp/search_remote_code` | 10 | 65 | 6.5 | `api rate_limit` 35, `search code` 30 |
| `atomaton-github-mcp/hand_off_after_ci` | 7 | 53 | 7.6 | `api repos/:repo/issues/:n` 20, `api repos/:repo/issues/:n/comments` 13, `issue comment` 7, `pr view` 7, `api graphql` 6 |
| `atomaton-github-mcp/list_prs` | 25 | 41 | 1.6 | `pr list` 25, `api graphql` 16 |
| `atomaton-github-mcp/close_sub_issue` | 4 | 32 | 8.0 | `api graphql` 8, `api repos/:repo/issues/:n` 8, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/collaborators` 4, `issue close` 4 |
| `atomaton-github-mcp/list_pr_review_comments` | 23 | 23 | 1.0 | `api repos/:repo/pulls/:n/comments` 23 |
| `atomaton-github-mcp/wait_for_issue` | 1 | 9 | 9.0 | `api repos/:repo/issues/:n` 3, `api graphql` 2, `issue comment` 2, `api repos/:repo/collaborators/yuma-seno/permission` 1, `api repos/:repo/issues/:n/comments` 1 |
| `atomaton-github-mcp/list_issues` | 7 | 8 | 1.1 | `issue list` 7, `api graphql` 1 |
| `atomaton-github-mcp/open_base_edit_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/pulls/:n/files` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-files-mcp/read` | 7272 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 6755 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 1894 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 1889 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 1304 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 444 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 174 | 0 | 0.0 |  |
| `atomaton-files-mcp/list@untrusted` | 105 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit@untrusted` | 94 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 93 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 85 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 60 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 58 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 50 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly_large` | 36 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 33 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 32 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 20 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 15 | 0 | 0.0 |  |
| `atomaton-github-mcp/sync_branch` | 9 | 0 | 0.0 |  |
| `atomaton-files-mcp/write@untrusted` | 6 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 4 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 682 |
| Atomaton Runner | `api graphql` | 170 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 145 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 99 |
| Atomaton Runner | `run list` | 55 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 32 |
| Atomaton Runner | `pr view` | 30 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 13 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 13 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 13 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 11 |
| Atomaton Runner | `api rate_limit` | 8 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 8 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 8 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 8 |
| Atomaton Runner | `api repos/:repo/commits/9b3b5e813c3631458faf72d7bd397f5e84b036ea/check-runs` | 7 |
| Atomaton Runner | `pr list` | 7 |
| Atomaton Runner | `workflow run` | 7 |
| Atomaton Runner | `api repos/:repo/collaborators` | 6 |
| Atomaton Runner | `api repos/:repo/commits/4e06e3fad3246d331df41b53040f03a15ed1256a/check-runs` | 6 |
| Atomaton Runner | `issue view` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...4e06e3fad3246d331df41b53040f03a15ed1256a` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...9b3b5e813c3631458faf72d7bd397f5e84b036ea` | 3 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 3 |
| Atomaton Runner | `issue comment` | 3 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2568` | 2 |
| Atomaton Runner | `api repos/:repo/commits/d205031d174fed6e4d9a42cf11d8fbd38aaab886/check-runs` | 2 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-1974` | 1 |
| Atomaton Runner | `api repos/:repo/branches/main` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...d205031d174fed6e4d9a42cf11d8fbd38aaab886` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` | 1 |
| Atomaton Runner | `api repos/:repo/pulls` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| **Atomaton Manual Comment** | (all) | 425 |
| Atomaton Manual Comment | `api graphql` | 192 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 145 |
| Atomaton Manual Comment | `run list` | 36 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 18 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 9 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 7 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 7 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `pr list` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 1 |
| Atomaton Manual Comment | `label create` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Patrol** | (all) | 364 |
| Atomaton Patrol | `api graphql` | 136 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 100 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 62 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 12 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 6 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `pr view` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/df3c9fd793a745f4eabe4e3d60ddd817b6a6a455/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/4e06e3fad3246d331df41b53040f03a15ed1256a/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...df3c9fd793a745f4eabe4e3d60ddd817b6a6a455` | 1 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Validate PR** | (all) | 330 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 60 |
| Atomaton Validate PR | `pr view` | 37 |
| Atomaton Validate PR | `run list` | 28 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 25 |
| Atomaton Validate PR | `api graphql` | 19 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 15 |
| Atomaton Validate PR | `release download` | 15 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 11 |
| Atomaton Validate PR | `api repos/:repo/commits/d205031d174fed6e4d9a42cf11d8fbd38aaab886/check-runs` | 11 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 10 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 10 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 10 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 9 |
| Atomaton Validate PR | `workflow run` | 9 |
| Atomaton Validate PR | `api repos/:repo/commits/4e06e3fad3246d331df41b53040f03a15ed1256a/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/69e5047e3c9a59bb1291fc5c009d6b84c34c831a...4e06e3fad3246d331df41b53040f03a15ed1256a` | 6 |
| Atomaton Validate PR | `workflow view` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/0d3e05513d969d97916a25b8a4ac5041dd9c6130/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/a2112f84cb2d9ae97c74eed5a9098930f7605a24/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/b7a64673ea8d47a784b63b1ba1b8d02987c6ba15...a2112f84cb2d9ae97c74eed5a9098930f7605a24` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/f89a367083d5b5455aea012573f2ebe58c84b8cb...0d3e05513d969d97916a25b8a4ac5041dd9c6130` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/c12d5d615a828506d3d28405a546a4655fc6da32/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/0d3e05513d969d97916a25b8a4ac5041dd9c6130/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/c12d5d615a828506d3d28405a546a4655fc6da32/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/pulls` | 2 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `pr merge` | 2 |
| Atomaton Validate PR | `api rate_limit` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...0d3e05513d969d97916a25b8a4ac5041dd9c6130` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...c12d5d615a828506d3d28405a546a4655fc6da32` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| **Atomaton Merge Queue** | (all) | 81 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n/comments` | 24 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n` | 18 |
| Atomaton Merge Queue | `api graphql` | 10 |
| Atomaton Merge Queue | `pr view` | 4 |
| Atomaton Merge Queue | `api repos/:repo/pulls` | 3 |
| Atomaton Merge Queue | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Merge Queue | `issue comment` | 3 |
| Atomaton Merge Queue | `api repos/:repo/actions/runs` | 2 |
| Atomaton Merge Queue | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Merge Queue | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Merge Queue | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Merge Queue | `workflow run` | 2 |
| Atomaton Merge Queue | `api repos/:repo/commits/4e06e3fad3246d331df41b53040f03a15ed1256a/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/d205031d174fed6e4d9a42cf11d8fbd38aaab886/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...4e06e3fad3246d331df41b53040f03a15ed1256a` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...d205031d174fed6e4d9a42cf11d8fbd38aaab886` | 1 |
| Atomaton Merge Queue | `api repos/:repo/merges` | 1 |
| Atomaton Merge Queue | `run list` | 1 |
| **Atomaton Check** | (all) | 63 |
| Atomaton Check | `api repos/:repo/issues/:n` | 13 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 12 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 5 |
| Atomaton Check | `pr view` | 5 |
| Atomaton Check | `run list` | 5 |
| Atomaton Check | `workflow run` | 5 |
| Atomaton Check | `api graphql` | 3 |
| Atomaton Check | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Check | `api repos/:repo/commits/0d3e05513d969d97916a25b8a4ac5041dd9c6130/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/4e06e3fad3246d331df41b53040f03a15ed1256a/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/a2112f84cb2d9ae97c74eed5a9098930f7605a24/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/c12d5d615a828506d3d28405a546a4655fc6da32/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/d205031d174fed6e4d9a42cf11d8fbd38aaab886/check-runs` | 1 |
| **Atomaton Update** | (all) | 22 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton Update | `pr list` | 3 |
| Atomaton Update | `api repos/:repo/issues/:n` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api rate_limit` | 1 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/0d3e05513d969d97916a25b8a4ac5041dd9c6130` | 1 |
| Atomaton Update | `issue comment` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton PR Closed** | (all) | 14 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 5 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/0d3e05513d969d97916a25b8a4ac5041dd9c6130/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/pulls/:n` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy** | (all) | 11 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 5 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Deploy | `api repos/:repo/compare/f89a367083d5b5455aea012573f2ebe58c84b8cb...b7a64673ea8d47a784b63b1ba1b8d02987c6ba15` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/main...f89a367083d5b5455aea012573f2ebe58c84b8cb` | 1 |
| Atomaton Deploy | `workflow run` | 1 |
| **Atomaton New Release** | (all) | 6 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 2 |
| Atomaton New Release | `api rate_limit` | 1 |
| Atomaton New Release | `issue list` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 1999 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2027-01-01 20:00 | 20 | 1516 | 295 | Atomaton Patrol: 334, Atomaton New Release: 2, Atomaton Entry: 239, Atomaton Validate PR: 163, Atomaton Check: 29, Atomaton Runner: 749 |
| 2027-01-01 21:00 | 35 | 1867 | 375 | Atomaton Validate PR: 238, Atomaton Patrol: 503, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 135, Atomaton Runner: 900, Atomaton Check: 46, Atomaton Deploy Entry: 0, Atomaton New Release: 6, Atomaton Deploy: 10, Atomaton PR Entry: 7, Atomaton Update: 20 |
| 2027-01-01 22:00 | 17 | 1494 | 284 | Atomaton Validate PR: 120, Atomaton PR Closed: 14, Atomaton Manual Comment: 297, Atomaton Patrol: 434, Atomaton Deploy: 4, Atomaton Check: 21, Atomaton Deploy Entry: 1, Atomaton Runner: 601, Atomaton New Release: 2 |
| 2027-01-01 23:00 | 8 | 432 | 103 | Atomaton Patrol: 327, Atomaton New Release: 2, Atomaton Manual Comment: 42, Atomaton Validate PR: 47, Atomaton Check: 14 |
| 2027-01-02 00:00 | 33 | 1680 | 339 | Atomaton Patrol: 470, Atomaton Runner: 475, Atomaton Validate PR: 208, Atomaton PR Closed: 14, Atomaton Check: 41, Atomaton Deploy: 11, Atomaton PR Entry: 7, Atomaton New Release: 6, Atomaton Deploy Entry: 1, Atomaton Update: 22, Atomaton Manual Comment: 425 |
| 2027-01-02 01:00 | 26 | 1306 | 237 | Atomaton Validate PR: 277, Atomaton PR Closed: 14, Atomaton Check: 54, Atomaton Runner: 509, Atomaton Deploy Entry: 1, Atomaton Deploy: 4, Atomaton Patrol: 364, Atomaton Merge Queue: 81, Atomaton New Release: 2 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2027-01-01 20:00 | 4831 / 5000 | 4758 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-01 21:00 | 4728 / 5000 | 4835 / 5000 | 30 / 30 | 9 / 10 | 4954 / 5000 | 4897 / 5000 |
| 2027-01-01 22:00 | 4624 / 5000 | 4775 / 5000 | 30 / 30 | 10 / 10 | 4923 / 5000 | 4870 / 5000 |
| 2027-01-01 23:00 | 4887 / 5000 | 4953 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2027-01-02 00:00 | 4826 / 5000 | 4876 / 5000 | 30 / 30 | 10 / 10 | 4962 / 5000 | 4964 / 5000 |
| 2027-01-02 01:00 | 4612 / 5000 | 4790 / 5000 | 30 / 30 | 10 / 10 | 4938 / 5000 | 4911 / 5000 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **53227231887#1** |  |  | 15 | 0 |  |  |
| 53227231887 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 53227231887 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53227231887 | Atomaton Check / signal-validation | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 53227231887 | Atomaton Check / signal-validation | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 53227231887 | Atomaton Check / signal-validation | `api graphql` | 1 |  |  |  |
| 53227231887 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53227231887 | Atomaton Check / signal-validation | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 53227231887 | Atomaton Check / signal-validation | `api repos/:repo/commits/4e06e3fad3246d331df41b53040f03a15ed1256a/check-runs` | 1 |  |  |  |
| 53227231887 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 53227231887 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 53227231887 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 53227231887 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **53227281929#1** |  |  | 14 | 1 |  |  |
| 53227281929 | Atomaton Validate PR / machinery | `api repos/:repo/compare/69e5047e3c9a59bb1291fc5c009d6b84c34c831a...4e06e3fad3246d331df41b53040f03a15ed1256a` | 1 |  |  |  |
| 53227281929 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 53227281929 | Atomaton Validate PR / validate | `api repos/:repo/commits/4e06e3fad3246d331df41b53040f03a15ed1256a/check-runs` | 2 |  |  |  |
| 53227281929 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53227281929 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53227281929 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53227281929 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 53227281929 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 53227281929 | Atomaton Validate PR / validate | `api repos/:repo/compare/69e5047e3c9a59bb1291fc5c009d6b84c34c831a...4e06e3fad3246d331df41b53040f03a15ed1256a` | 1 |  |  |  |
| 53227281929 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53227281929 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53227281929 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **53225954045#1** |  |  | 141 | 35 | 91 | 91 |
| 53225954045 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 31 |  |  |  |
| 53225954045 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 31 |  |  |  |
| 53225954045 | Atomaton Runner / run | `api graphql` | 15 |  |  |  |
| 53225954045 | Atomaton Runner / run | `run list` | 15 |  |  |  |
| 53225954045 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 53225954045 | Atomaton Runner / run | `pr view` | 8 |  |  |  |
| 53225954045 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 53225954045 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 53225954045 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 53225954045 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 53225954045 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 53225954045 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 53225954045 | Atomaton Runner / run | `api repos/:repo/commits/4e06e3fad3246d331df41b53040f03a15ed1256a/check-runs` | 2 |  |  |  |
| 53225954045 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 53225954045 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 53225954045 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 53225954045 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53225954045 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53225954045 | Atomaton Runner / run | `api repos/:repo/commits/9b3b5e813c3631458faf72d7bd397f5e84b036ea/check-runs` | 1 |  |  |  |
| 53225954045 | Atomaton Runner / run | `api repos/:repo/compare/main...4e06e3fad3246d331df41b53040f03a15ed1256a` | 1 |  |  |  |
| 53225954045 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 53225954045 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 53225954045 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 53225954045 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **53227446187#1** |  |  | 315 | 63 | 179 | 58 |
| 53227446187 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53227446187 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 60 |  |  |  |
| 53227446187 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 53227446187 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53227446187 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53227446187 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 62 |  |  |  |
| 53227446187 | Atomaton Patrol / patrol | `api graphql` | 29 |  |  |  |
| 53227446187 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 12 |  |  |  |
| 53227446187 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 6 |  |  |  |
| 53227446187 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 53227446187 | Atomaton Patrol / patrol | `pr view` | 4 |  |  |  |
| 53227446187 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 53227446187 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 53227446187 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 53227446187 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 53227446187 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 53227446187 | Atomaton Patrol / patrol | `api repos/:repo/commits/df3c9fd793a745f4eabe4e3d60ddd817b6a6a455/check-runs` | 2 |  |  |  |
| 53227446187 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 53227446187 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 53227446187 | Atomaton Patrol / patrol | `api repos/:repo/commits/4e06e3fad3246d331df41b53040f03a15ed1256a/check-runs` | 1 |  |  |  |
| 53227446187 | Atomaton Patrol / patrol | `api repos/:repo/compare/main...df3c9fd793a745f4eabe4e3d60ddd817b6a6a455` | 1 |  |  |  |
| 53227446187 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 53227446187 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53227446187 | Atomaton Patrol / dashboard | `api graphql` | 107 |  |  |  |
| 53227446187 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53227489058#1** |  |  | 2 | 0 |  |  |
| 53227489058 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 53227489058 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **53227480379#1** |  |  | 14 | 1 |  |  |
| 53227480379 | Atomaton Validate PR / machinery | `api repos/:repo/compare/b7a64673ea8d47a784b63b1ba1b8d02987c6ba15...a2112f84cb2d9ae97c74eed5a9098930f7605a24` | 1 |  |  |  |
| 53227480379 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 53227480379 | Atomaton Validate PR / validate | `api repos/:repo/commits/a2112f84cb2d9ae97c74eed5a9098930f7605a24/check-runs` | 2 |  |  |  |
| 53227480379 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53227480379 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53227480379 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 53227480379 | Atomaton Validate PR / validate | `api repos/:repo/compare/b7a64673ea8d47a784b63b1ba1b8d02987c6ba15...a2112f84cb2d9ae97c74eed5a9098930f7605a24` | 1 |  |  |  |
| 53227480379 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53227480379 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53227480379 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 53227480379 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 53227480379 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **53227697008#1** |  |  | 15 | 0 |  |  |
| 53227697008 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 53227697008 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53227697008 | Atomaton Check / signal-validation | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 53227697008 | Atomaton Check / signal-validation | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 53227697008 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 53227697008 | Atomaton Check / signal-validation | `api graphql` | 1 |  |  |  |
| 53227697008 | Atomaton Check / signal-validation | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 53227697008 | Atomaton Check / signal-validation | `api repos/:repo/commits/a2112f84cb2d9ae97c74eed5a9098930f7605a24/check-runs` | 1 |  |  |  |
| 53227697008 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 53227697008 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 53227697008 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **53227543436#1** |  |  | 47 | 12 |  |  |
| 53227543436 | Atomaton Validate PR / machinery | `api repos/:repo/compare/69e5047e3c9a59bb1291fc5c009d6b84c34c831a...4e06e3fad3246d331df41b53040f03a15ed1256a` | 1 |  |  |  |
| 53227543436 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 53227543436 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 53227543436 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 53227543436 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 53227543436 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 53227543436 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 53227543436 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 53227543436 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 53227543436 | Atomaton Validate PR / validate | `api repos/:repo/commits/4e06e3fad3246d331df41b53040f03a15ed1256a/check-runs` | 2 |  |  |  |
| 53227543436 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53227543436 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 53227543436 | Atomaton Validate PR / validate | `api repos/:repo/compare/69e5047e3c9a59bb1291fc5c009d6b84c34c831a...4e06e3fad3246d331df41b53040f03a15ed1256a` | 1 |  |  |  |
| 53227543436 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53227543436 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 53227543436 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **53226212139#1** |  |  | 202 | 27 | 173 | 85 |
| 53226212139 | Atomaton Runner / run | `api graphql` | 108 |  |  |  |
| 53226212139 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 53226212139 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 53226212139 | Atomaton Runner / run | `run list` | 17 |  |  |  |
| 53226212139 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 53226212139 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 6 |  |  |  |
| 53226212139 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 4 |  |  |  |
| 53226212139 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 53226212139 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 53226212139 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 53226212139 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 53226212139 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53226212139 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-1974` | 1 |  |  |  |
| 53226212139 | Atomaton Runner / run | `api repos/:repo/branches/main` | 1 |  |  |  |
| 53226212139 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` | 1 |  |  |  |
| 53226212139 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 53226212139 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 53226212139 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 53226212139 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **53227994073#1** |  |  | 45 | 10 |  |  |
| 53227994073 | Atomaton Validate PR / machinery | `api repos/:repo/compare/b7a64673ea8d47a784b63b1ba1b8d02987c6ba15...a2112f84cb2d9ae97c74eed5a9098930f7605a24` | 1 |  |  |  |
| 53227994073 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 53227994073 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 53227994073 | Atomaton Validate PR / validate | `api graphql` | 8 |  |  |  |
| 53227994073 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 53227994073 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 53227994073 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 53227994073 | Atomaton Validate PR / validate | `api repos/:repo/commits/a2112f84cb2d9ae97c74eed5a9098930f7605a24/check-runs` | 2 |  |  |  |
| 53227994073 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 53227994073 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53227994073 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 53227994073 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 53227994073 | Atomaton Validate PR / validate | `api repos/:repo/compare/b7a64673ea8d47a784b63b1ba1b8d02987c6ba15...a2112f84cb2d9ae97c74eed5a9098930f7605a24` | 1 |  |  |  |
| 53227994073 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53227994073 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 53227994073 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **53229088481#1** |  |  | 39 | 9 |  |  |
| 53229088481 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 53229088481 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n` | 9 |  |  |  |
| 53229088481 | Atomaton Merge Queue / advance | `api graphql` | 4 |  |  |  |
| 53229088481 | Atomaton Merge Queue / advance | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 53229088481 | Atomaton Merge Queue / advance | `issue comment` | 2 |  |  |  |
| 53229088481 | Atomaton Merge Queue / advance | `pr view` | 2 |  |  |  |
| 53229088481 | Atomaton Merge Queue / advance | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53229088481 | Atomaton Merge Queue / advance | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53229088481 | Atomaton Merge Queue / advance | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 53229088481 | Atomaton Merge Queue / advance | `api repos/:repo/commits/4e06e3fad3246d331df41b53040f03a15ed1256a/check-runs` | 1 |  |  |  |
| 53229088481 | Atomaton Merge Queue / advance | `api repos/:repo/compare/main...4e06e3fad3246d331df41b53040f03a15ed1256a` | 1 |  |  |  |
| 53229088481 | Atomaton Merge Queue / advance | `api repos/:repo/merges` | 1 |  |  |  |
| 53229088481 | Atomaton Merge Queue / advance | `api repos/:repo/pulls` | 1 |  |  |  |
| 53229088481 | Atomaton Merge Queue / advance | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53229088481 | Atomaton Merge Queue / advance | `run list` | 1 |  |  |  |
| 53229088481 | Atomaton Merge Queue / advance | `workflow run` | 1 |  |  |  |
| **53229179494#1** |  |  | 10 | 1 |  |  |
| 53229179494 | Atomaton Validate PR / validate | `api repos/:repo/commits/d205031d174fed6e4d9a42cf11d8fbd38aaab886/check-runs` | 2 |  |  |  |
| 53229179494 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53229179494 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 53229179494 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 53229179494 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53229179494 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53229179494 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 53229179494 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 53229179494 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **53229314198#1** |  |  | 14 | 0 |  |  |
| 53229314198 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 53229314198 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53229314198 | Atomaton Check / signal-validation | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 53229314198 | Atomaton Check / signal-validation | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 53229314198 | Atomaton Check / signal-validation | `api graphql` | 1 |  |  |  |
| 53229314198 | Atomaton Check / signal-validation | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 53229314198 | Atomaton Check / signal-validation | `api repos/:repo/commits/d205031d174fed6e4d9a42cf11d8fbd38aaab886/check-runs` | 1 |  |  |  |
| 53229314198 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 53229314198 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 53229314198 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 53229314198 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **53229370066#1** |  |  | 9 | 1 |  |  |
| 53229370066 | Atomaton Validate PR / validate | `api repos/:repo/commits/d205031d174fed6e4d9a42cf11d8fbd38aaab886/check-runs` | 2 |  |  |  |
| 53229370066 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53229370066 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53229370066 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 53229370066 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 53229370066 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53229370066 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53229370066 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **53229453403#1** |  |  | 31 | 7 |  |  |
| 53229453403 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 53229453403 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 53229453403 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 53229453403 | Atomaton Validate PR / validate | `api repos/:repo/commits/d205031d174fed6e4d9a42cf11d8fbd38aaab886/check-runs` | 3 |  |  |  |
| 53229453403 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 53229453403 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 2 |  |  |  |
| 53229453403 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53229453403 | Atomaton Validate PR / validate | `api graphql` | 1 |  |  |  |
| 53229453403 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 53229453403 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53229453403 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 53229453403 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53229453403 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 53229453403 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **53227816970#1** |  |  | 166 | 36 | 70 | 52 |
| 53227816970 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 37 |  |  |  |
| 53227816970 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 31 |  |  |  |
| 53227816970 | Atomaton Runner / run | `api graphql` | 21 |  |  |  |
| 53227816970 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 53227816970 | Atomaton Runner / run | `run list` | 11 |  |  |  |
| 53227816970 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 53227816970 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 53227816970 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 53227816970 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 53227816970 | Atomaton Runner / run | `api repos/:repo/commits/4e06e3fad3246d331df41b53040f03a15ed1256a/check-runs` | 4 |  |  |  |
| 53227816970 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 53227816970 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 53227816970 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 53227816970 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 53227816970 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 53227816970 | Atomaton Runner / run | `api repos/:repo/commits/d205031d174fed6e4d9a42cf11d8fbd38aaab886/check-runs` | 2 |  |  |  |
| 53227816970 | Atomaton Runner / run | `api repos/:repo/compare/main...4e06e3fad3246d331df41b53040f03a15ed1256a` | 2 |  |  |  |
| 53227816970 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 53227816970 | Atomaton Runner / run | `issue view` | 2 |  |  |  |
| 53227816970 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 53227816970 | Atomaton Runner / run | `api repos/:repo/branches/atomaton/issue-2568` | 1 |  |  |  |
| 53227816970 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 53227816970 | Atomaton Runner / run | `api repos/:repo/compare/main...d205031d174fed6e4d9a42cf11d8fbd38aaab886` | 1 |  |  |  |
| 53227816970 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 53227816970 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 53227816970 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 53227816970 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **53229647573#1** |  |  | 42 | 14 |  |  |
| 53229647573 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n/comments` | 14 |  |  |  |
| 53229647573 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n` | 9 |  |  |  |
| 53229647573 | Atomaton Merge Queue / advance | `api graphql` | 6 |  |  |  |
| 53229647573 | Atomaton Merge Queue / advance | `api repos/:repo/pulls` | 2 |  |  |  |
| 53229647573 | Atomaton Merge Queue / advance | `pr view` | 2 |  |  |  |
| 53229647573 | Atomaton Merge Queue / advance | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 53229647573 | Atomaton Merge Queue / advance | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53229647573 | Atomaton Merge Queue / advance | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 53229647573 | Atomaton Merge Queue / advance | `api repos/:repo/commits/d205031d174fed6e4d9a42cf11d8fbd38aaab886/check-runs` | 1 |  |  |  |
| 53229647573 | Atomaton Merge Queue / advance | `api repos/:repo/compare/main...d205031d174fed6e4d9a42cf11d8fbd38aaab886` | 1 |  |  |  |
| 53229647573 | Atomaton Merge Queue / advance | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 53229647573 | Atomaton Merge Queue / advance | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53229647573 | Atomaton Merge Queue / advance | `issue comment` | 1 |  |  |  |
| 53229647573 | Atomaton Merge Queue / advance | `workflow run` | 1 |  |  |  |
| **53229627426#1** |  |  | 37 | 9 |  |  |
| 53229627426 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 53229627426 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 53229627426 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 53229627426 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 53229627426 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 53229627426 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 53229627426 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 53229627426 | Atomaton Validate PR / validate | `api repos/:repo/commits/d205031d174fed6e4d9a42cf11d8fbd38aaab886/check-runs` | 2 |  |  |  |
| 53229627426 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 53229627426 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 53229627426 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **53230497892#1** |  |  | 49 | 0 | 45 | 7 |
| 53230497892 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 53230497892 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 40 |  |  |  |
| 53230497892 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 53230497892 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 53230497892 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 53230497892 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **53230555970#1** |  |  | 10 | 1 |  |  |
| 53230555970 | Atomaton Validate PR / validate | `api repos/:repo/commits/d205031d174fed6e4d9a42cf11d8fbd38aaab886/check-runs` | 2 |  |  |  |
| 53230555970 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 53230555970 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 53230555970 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 53230555970 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 53230555970 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 53230555970 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 53230555970 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 53230555970 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
