# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-26.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 3,186 | 4.6% | 100 | 7,497 | 9 | 9.0 |
| Last 30 days | 6,320 | 4% | 105 | 7,497 | 10 | 9.8 |
| Last year | 7,190 | 4.7% | 118 | 10,246 | 10 | 10.7 |
| All time | 7,190 | 4.7% | 118 | 10,246 | 10 | 10.7 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,855 |
| `failed` | 185 |
| `context_limit` | 105 |
| `stopped` | 45 |

## Last 7 days

925 sessions.

**Ran to an end without a report:** 253 of 907 sessions whose last run the core recorded as `completed` — 27.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,045,145,039 tokens** over 1,311 runs that reported them, **99.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**89.4% of that prompt was served from cache**, over the 1,301 of 1,311 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 480,022 | 1,626,420 | 5,269,218 | 13,898,236 | 1,045,145,039 |
| messages per session | 82 | 144 | 283 | 592 | 78,989 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 377 | 40.8% |
| `engineer` | 313 | 33.8% |
| `atomaton` | 190 | 20.5% |
| `architect` | 45 | 4.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,242 | 364 | 134 | 3.9% |
| `read` | 7,587 | 111 | 3 | 1.5% |
| `grep` | 3,584 | 244 | 4 | 6.8% |
| `check_merge_readiness` | 1,155 | 42 | 2 | 3.6% |
| `load_skill` | 987 | 14 | 2 | 1.4% |
| `get_issue_comments` | 897 | 17 | 3 | 1.9% |
| `get_job_log` | 824 | 6 | 0 | 0.7% |
| `edit` | 761 | 8 | 0 | 1.1% |
| `commit_and_push` | 660 | 60 | 3 | 9.1% |
| `get_pr` | 549 | 9 | 0 | 1.6% |
| `get_issue` | 537 | 5 | 0 | 0.9% |
| `merge_base_into_branch` | 507 | 62 | 6 | 12.2% |
| `get_pr_diff` | 459 | 2 | 0 | 0.4% |
| `list_workflow_runs` | 455 | 21 | 1 | 4.6% |
| `create_pr` | 411 | 89 | 1 | 21.7% |
| `get_workflow_run` | 366 | 9 | 1 | 2.5% |
| `search_issues` | 284 | 0 | 0 | 0% |
| `get_check_runs` | 264 | 13 | 0 | 4.9% |
| `update_pr` | 241 | 6 | 0 | 2.5% |
| `request_close_issue` | 221 | 4 | 0 | 1.8% |
| `delegate` | 214 | 0 | 0 | 0% |
| `fetch` | 210 | 12 | 0 | 5.7% |
| `get_branch` | 187 | 4 | 1 | 2.1% |
| `merge_pr` | 152 | 2 | 0 | 1.3% |
| `write` | 148 | 3 | 0 | 2% |
| `create_sub_issue` | 138 | 6 | 1 | 4.3% |
| `search_code` | 129 | 0 | 0 | 0% |
| `glob` | 128 | 2 | 0 | 1.6% |
| `delegate_large` | 107 | 0 | 0 | 0% |
| `get_pr_reviews` | 104 | 0 | 0 | 0% |
| `list_prs` | 90 | 0 | 1 | 0% |
| `delegate_readonly_large` | 89 | 0 | 0 | 0% |
| `launch_sub_agent` | 89 | 13 | 1 | 14.6% |
| `create_root_issue` | 86 | 0 | 0 | 0% |
| `read_public_thread` | 80 | 0 | 0 | 0% |
| `list` | 53 | 2 | 0 | 3.8% |
| `get_issue_family` | 50 | 0 | 0 | 0% |
| `list_pr_review_comments` | 42 | 0 | 1 | 0% |
| `delegate_readonly` | 39 | 0 | 0 | 0% |
| `list_issues` | 31 | 0 | 0 | 0% |
| `search_public_issues` | 31 | 0 | 0 | 0% |
| `sync_branch` | 27 | 4 | 0 | 14.8% |
| `reload_environment` | 26 | 7 | 0 | 26.9% |
| `search_remote_code` | 14 | 3 | 0 | 21.4% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `publish_draft` | 4 | 1 | 0 | 25% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,282 | 68% |
| `edit` | 1,655 | 17.9% |
| `open` | 671 | 7.3% |
| `search` | 387 | 4.2% |
| `verify` | 247 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 525 | 53.2% |
| `conventions` | 257 | 26% |
| `testing` | 82 | 8.3% |
| `object-design` | 61 | 6.2% |
| `invariant-shape` | 54 | 5.5% |
| `reference-repos` | 3 | 0.3% |
| `screenshot` | 3 | 0.3% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |

## Last 30 days

2,315 sessions.

**Ran to an end without a report:** 600 of 2,257 sessions whose last run the core recorded as `completed` — 26.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,398,708,984 tokens** over 2,755 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92% of that prompt was served from cache**, over the 2,730 of 2,755 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 587,395 | 2,762,691 | 9,592,390 | 35,882,108 | 3,398,708,984 |
| messages per session | 87 | 214 | 337 | 598 | 235,667 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 879 | 38% |
| `engineer` | 774 | 33.4% |
| `atomaton` | 558 | 24.1% |
| `architect` | 96 | 4.1% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 39,161 | 1,080 | 592 | 2.8% |
| `read` | 25,807 | 288 | 20 | 1.1% |
| `grep` | 12,779 | 411 | 26 | 3.2% |
| `edit` | 6,001 | 134 | 1 | 2.2% |
| `load_skill` | 2,311 | 15 | 4 | 0.6% |
| `check_merge_readiness` | 2,146 | 52 | 2 | 2.4% |
| `get_issue_comments` | 1,943 | 19 | 5 | 1% |
| `get_pr` | 1,594 | 15 | 4 | 0.9% |
| `commit_and_push` | 1,553 | 122 | 5 | 7.9% |
| `fetch` | 1,533 | 108 | 1 | 7% |
| `get_issue` | 1,427 | 6 | 2 | 0.4% |
| `get_check_runs` | 1,312 | 52 | 0 | 4% |
| `create_pr` | 1,106 | 197 | 3 | 17.8% |
| `get_pr_diff` | 1,000 | 3 | 0 | 0.3% |
| `get_job_log` | 876 | 10 | 1 | 1.1% |
| `write` | 839 | 13 | 0 | 1.5% |
| `get_branch` | 792 | 9 | 1 | 1.1% |
| `request_close_issue` | 687 | 8 | 0 | 1.2% |
| `glob` | 677 | 3 | 1 | 0.4% |
| `list` | 635 | 6 | 0 | 0.9% |
| `merge_base_into_branch` | 619 | 75 | 9 | 12.1% |
| `search_issues` | 618 | 1 | 0 | 0.2% |
| `merge_pr` | 572 | 5 | 0 | 0.9% |
| `get_pr_reviews` | 553 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 501 | 21 | 1 | 4.2% |
| `update_pr` | 476 | 26 | 0 | 5.5% |
| `search_code` | 462 | 0 | 2 | 0% |
| `get_workflow_run` | 409 | 9 | 3 | 2.2% |
| `create_sub_issue` | 354 | 14 | 2 | 4% |
| `delegate` | 313 | 3 | 0 | 1% |
| `list_pr_review_comments` | 284 | 0 | 1 | 0% |
| `launch_sub_agent` | 221 | 17 | 1 | 7.7% |
| `list_prs` | 214 | 0 | 5 | 0% |
| `delegate_large` | 163 | 3 | 0 | 1.8% |
| `delegate_readonly_large` | 138 | 0 | 0 | 0% |
| `create_root_issue` | 136 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 123 | 35 | 0 | 28.5% |
| `delegate_readonly` | 120 | 0 | 0 | 0% |
| `read_public_thread` | 86 | 0 | 0 | 0% |
| `sync_branch` | 74 | 23 | 0 | 31.1% |
| `list_issues` | 63 | 2 | 0 | 3.2% |
| `get_issue_family` | 50 | 0 | 0 | 0% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `search_public_issues` | 32 | 0 | 0 | 0% |
| `publish_draft` | 30 | 6 | 0 | 20% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,977 | 71.4% |
| `edit` | 4,873 | 12.4% |
| `search` | 3,037 | 7.8% |
| `open` | 1,958 | 5% |
| `verify` | 1,316 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,089 | 47.1% |
| `conventions` | 964 | 41.7% |
| `testing` | 82 | 3.5% |
| `invariant-shape` | 71 | 3.1% |
| `object-design` | 61 | 2.6% |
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

2,647 sessions.

**Ran to an end without a report:** 666 of 2,576 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,561,381,971 tokens** over 3,179 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the 3,152 of 3,179 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 636,598 | 3,171,499 | 11,546,188 | 73,718,100 | 4,561,381,971 |
| messages per session | 90 | 229 | 397 | 731 | 290,691 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 1,017 | 38.4% |
| `engineer` | 887 | 33.5% |
| `atomaton` | 638 | 24.1% |
| `architect` | 97 | 3.7% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 48,078 | 1,262 | 715 | 2.6% |
| `read` | 32,434 | 322 | 20 | 1% |
| `grep` | 17,842 | 523 | 46 | 2.9% |
| `edit` | 8,314 | 179 | 1 | 2.2% |
| `fetch` | 2,612 | 207 | 1 | 7.9% |
| `load_skill` | 2,416 | 24 | 4 | 1% |
| `check_merge_readiness` | 2,374 | 52 | 2 | 2.2% |
| `get_issue_comments` | 2,307 | 19 | 15 | 0.8% |
| `get_pr` | 1,965 | 24 | 4 | 1.2% |
| `get_issue` | 1,794 | 20 | 7 | 1.1% |
| `commit_and_push` | 1,771 | 132 | 5 | 7.5% |
| `get_check_runs` | 1,675 | 65 | 0 | 3.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,298 | 258 | 3 | 19.9% |
| `get_pr_diff` | 1,146 | 6 | 0 | 0.5% |
| `write` | 1,058 | 15 | 0 | 1.4% |
| `list` | 1,028 | 11 | 0 | 1.1% |
| `glob` | 1,012 | 4 | 2 | 0.4% |
| `get_branch` | 1,005 | 9 | 1 | 0.9% |
| `get_job_log` | 876 | 10 | 1 | 1.1% |
| `request_close_issue` | 804 | 9 | 0 | 1.1% |
| `search_issues` | 752 | 1 | 3 | 0.1% |
| `get_pr_reviews` | 648 | 1 | 0 | 0.2% |
| `merge_pr` | 647 | 5 | 0 | 0.8% |
| `merge_base_into_branch` | 624 | 75 | 9 | 12% |
| `search_code` | 514 | 0 | 2 | 0% |
| `list_workflow_runs` | 501 | 21 | 1 | 4.2% |
| `update_pr` | 476 | 26 | 0 | 5.5% |
| `get_workflow_run` | 409 | 9 | 3 | 2.2% |
| `create_sub_issue` | 376 | 14 | 2 | 3.7% |
| `list_pr_review_comments` | 355 | 0 | 1 | 0% |
| `delegate` | 342 | 3 | 0 | 0.9% |
| `list_prs` | 282 | 0 | 5 | 0% |
| `launch_sub_agent` | 247 | 19 | 1 | 7.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `delegate_large` | 171 | 3 | 0 | 1.8% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_readonly` | 151 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly_large` | 146 | 0 | 3 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `sync_branch` | 90 | 30 | 0 | 33.3% |
| `read_public_thread` | 86 | 0 | 0 | 0% |
| `list_issues` | 80 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `get_issue_family` | 50 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 39 | 6 | 0 | 15.4% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `search_public_issues` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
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
| `other` | 35,108 | 73% |
| `edit` | 5,602 | 11.7% |
| `search` | 3,574 | 7.4% |
| `open` | 2,231 | 4.6% |
| `verify` | 1,563 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,089 | 41.5% |
| `conventions` | 968 | 36.9% |
| `project/conventions` | 241 | 9.2% |
| `testing` | 82 | 3.1% |
| `invariant-shape` | 71 | 2.7% |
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

2,821 sessions.

**Ran to an end without a report:** 666 of 2,576 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 174 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,561,381,971 tokens** over 3,179 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the 3,152 of 3,179 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 636,598 | 3,171,499 | 11,546,188 | 73,718,100 | 4,561,381,971 |
| messages per session | 85 | 224 | 394 | 731 | 291,487 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 1,043 | 37% |
| `engineer` | 1,005 | 35.6% |
| `atomaton` | 663 | 23.5% |
| `architect` | 101 | 3.6% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 48,078 | 1,262 | 715 | 2.6% |
| `read` | 32,434 | 322 | 20 | 1% |
| `grep` | 17,842 | 523 | 46 | 2.9% |
| `edit` | 8,314 | 179 | 1 | 2.2% |
| `fetch` | 2,612 | 207 | 1 | 7.9% |
| `load_skill` | 2,416 | 24 | 4 | 1% |
| `check_merge_readiness` | 2,374 | 52 | 2 | 2.2% |
| `get_issue_comments` | 2,307 | 19 | 15 | 0.8% |
| `get_pr` | 1,965 | 24 | 4 | 1.2% |
| `get_issue` | 1,794 | 20 | 7 | 1.1% |
| `commit_and_push` | 1,771 | 132 | 5 | 7.5% |
| `get_check_runs` | 1,675 | 65 | 0 | 3.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,298 | 258 | 3 | 19.9% |
| `get_pr_diff` | 1,146 | 6 | 0 | 0.5% |
| `write` | 1,058 | 15 | 0 | 1.4% |
| `list` | 1,028 | 11 | 0 | 1.1% |
| `glob` | 1,012 | 4 | 2 | 0.4% |
| `get_branch` | 1,005 | 9 | 1 | 0.9% |
| `get_job_log` | 876 | 10 | 1 | 1.1% |
| `request_close_issue` | 804 | 9 | 0 | 1.1% |
| `search_issues` | 752 | 1 | 3 | 0.1% |
| `get_pr_reviews` | 648 | 1 | 0 | 0.2% |
| `merge_pr` | 647 | 5 | 0 | 0.8% |
| `merge_base_into_branch` | 624 | 75 | 9 | 12% |
| `search_code` | 514 | 0 | 2 | 0% |
| `list_workflow_runs` | 501 | 21 | 1 | 4.2% |
| `update_pr` | 476 | 26 | 0 | 5.5% |
| `get_workflow_run` | 409 | 9 | 3 | 2.2% |
| `create_sub_issue` | 376 | 14 | 2 | 3.7% |
| `list_pr_review_comments` | 355 | 0 | 1 | 0% |
| `delegate` | 342 | 3 | 0 | 0.9% |
| `list_prs` | 282 | 0 | 5 | 0% |
| `launch_sub_agent` | 247 | 19 | 1 | 7.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `delegate_large` | 171 | 3 | 0 | 1.8% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_readonly` | 151 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly_large` | 146 | 0 | 3 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `sync_branch` | 90 | 30 | 0 | 33.3% |
| `read_public_thread` | 86 | 0 | 0 | 0% |
| `list_issues` | 80 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `get_issue_family` | 50 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 39 | 6 | 0 | 15.4% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `search_public_issues` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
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
| `other` | 35,108 | 73% |
| `edit` | 5,602 | 11.7% |
| `search` | 3,574 | 7.4% |
| `open` | 2,231 | 4.6% |
| `verify` | 1,563 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,089 | 41.5% |
| `conventions` | 968 | 36.9% |
| `project/conventions` | 241 | 9.2% |
| `testing` | 82 | 3.1% |
| `invariant-shape` | 71 | 2.7% |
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
| `atomaton-github-mcp/check_merge_readiness` | 127 | 1290 | 10.2 | `api graphql` 221, `pr view` 161, `api repos/:repo/issues/:n/comments` 128, `api repos/:repo/actions/runs` 127, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 127, `api repos/:repo/pulls/:n/files` 127, `api repos/:repo/rules/branches/main` 49, `api repos/:repo/rules/branches/atomaton/issue-2350` 39, `api repos/:repo/collaborators/yuma-seno/permission` 17, `api repos/:repo/rules/branches/atomaton/issue-2374` 14, `api repos/:repo/rules/branches/atomaton/issue-2381` 11, `api repos/:repo/rules/branches/atomaton/issue-2380` 6, `api repos/:repo/commits/ace620b425254e6bcbaeb7fbc1d15e5a345fef77/check-runs` 5, `api repos/:repo/compare/atomaton/issue-2350...ace620b425254e6bcbaeb7fbc1d15e5a345fef77` 5, `api repos/:repo/commits/6188e1fe3139bf1a2e96c65ad8fc38231ea250f0/check-runs` 4, `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` 4, `api repos/:repo/commits/d91aacbffb7ccd490378521ad318f5f50a6539a1/check-runs` 4, `api repos/:repo/compare/atomaton/issue-2350...6188e1fe3139bf1a2e96c65ad8fc38231ea250f0` 4, `api repos/:repo/compare/atomaton/issue-2374...b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1` 4, `api repos/:repo/compare/atomaton/issue-2381...d91aacbffb7ccd490378521ad318f5f50a6539a1` 4, `api repos/:repo/rules/branches/atomaton/issue-1915` 4, `api repos/:repo/rules/branches/atomaton/issue-1974` 4, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 3, `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` 3, `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` 3, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 3, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 3, `api repos/:repo/commits/59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a/check-runs` 3, `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` 3, `api repos/:repo/commits/65aba0830b4232494936720c105184787fb79e05/check-runs` 3, `api repos/:repo/commits/65f27bc8e4cdccc10822858843573292c62a50b3/check-runs` 3, `api repos/:repo/commits/9251522a10367e3782d3cd427af8958ae06e208b/check-runs` 3, `api repos/:repo/commits/a2ce0ec49083e515c363ef9f95d61c35985f826c/check-runs` 3, `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` 3, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 3, `api repos/:repo/commits/f48fc626409e5d2bb184875ab7f25a7d1bfa78af/check-runs` 3, `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` 3, `api repos/:repo/compare/atomaton/issue-1915...f48fc626409e5d2bb184875ab7f25a7d1bfa78af` 3, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 3, `api repos/:repo/compare/atomaton/issue-2350...1852c54fbb3acee5df27ba79e37d25f8412367f3` 3, `api repos/:repo/compare/atomaton/issue-2350...391b0d7331661ce0a08c1c7c3ca3817342169359` 3, `api repos/:repo/compare/atomaton/issue-2350...59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a` 3, `api repos/:repo/compare/atomaton/issue-2350...5b95492c1e494a74cbc3d2dca2b02824bfbb210b` 3, `api repos/:repo/compare/atomaton/issue-2350...65f27bc8e4cdccc10822858843573292c62a50b3` 3, `api repos/:repo/compare/atomaton/issue-2350...a2ce0ec49083e515c363ef9f95d61c35985f826c` 3, `api repos/:repo/compare/atomaton/issue-2374...9251522a10367e3782d3cd427af8958ae06e208b` 3, `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` 3, `api repos/:repo/compare/atomaton/issue-2380...65aba0830b4232494936720c105184787fb79e05` 3, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 3, `api repos/:repo/compare/main...08983a4eddc77f81a941755850dfd0b51e9018bb` 3, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 3, `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` 3, `api repos/:repo/commits/0404447a70644bdf2d5021a82bd6ec080009ff7e/check-runs` 2, `api repos/:repo/commits/0bad95b69aab698be1add1ff0ebe49166a99b61a/check-runs` 2, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 2, `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` 2, `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` 2, `api repos/:repo/commits/4d8c50c9a0f7431778be17ecf1ae49efc8bc675b/check-runs` 2, `api repos/:repo/commits/8a171d812477d1edbe05faba88d94c103c8964ec/check-runs` 2, `api repos/:repo/commits/996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89/check-runs` 2, `api repos/:repo/commits/aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69/check-runs` 2, `api repos/:repo/commits/bab9a524463fa6a451feceed94a2ce0f35beacb0/check-runs` 2, `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` 2, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 2, `api repos/:repo/commits/dd6f15297165f86017e568b1654262e6ff7b2392/check-runs` 2, `api repos/:repo/commits/e53d9dad01a690ee4b87f3c59dcf332e15593178/check-runs` 2, `api repos/:repo/commits/e64667b860639edf3c192fb5dd0a58ae1e1089f4/check-runs` 2, `api repos/:repo/commits/fc56e5f1baef9fd56d468397b14b9857f3e67691/check-runs` 2, `api repos/:repo/compare/atomaton/issue-2350...4d8c50c9a0f7431778be17ecf1ae49efc8bc675b` 2, `api repos/:repo/compare/atomaton/issue-2350...e53d9dad01a690ee4b87f3c59dcf332e15593178` 2, `api repos/:repo/compare/atomaton/issue-2350...fc56e5f1baef9fd56d468397b14b9857f3e67691` 2, `api repos/:repo/compare/atomaton/issue-2374...dd6f15297165f86017e568b1654262e6ff7b2392` 2, `api repos/:repo/compare/atomaton/issue-2380...996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89` 2, `api repos/:repo/compare/atomaton/issue-2381...0bad95b69aab698be1add1ff0ebe49166a99b61a` 2, `api repos/:repo/compare/atomaton/issue-2381...8a171d812477d1edbe05faba88d94c103c8964ec` 2, `api repos/:repo/compare/atomaton/issue-2381...bab9a524463fa6a451feceed94a2ce0f35beacb0` 2, `api repos/:repo/compare/main...0404447a70644bdf2d5021a82bd6ec080009ff7e` 2, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 2, `api repos/:repo/compare/main...3846ecf828f5f2eb79566e835b4c4882035b051c` 2, `api repos/:repo/compare/main...38a49189dfaf8319abd04633cc9d68e2841b982c` 2, `api repos/:repo/compare/main...aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69` 2, `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` 2, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 2, `api repos/:repo/compare/main...e64667b860639edf3c192fb5dd0a58ae1e1089f4` 2, `api repos/:repo/commits/06c746ecefa8a1d471cd68a5c905d4344fc93745/check-runs` 1, `api repos/:repo/commits/0d39f765a65daa8396d53fa9daa2a2ab049e2cbb/check-runs` 1, `api repos/:repo/commits/13b98c5e9796a214a4878bb253f4c8c217527a0a/check-runs` 1, `api repos/:repo/commits/26dc5b711a1c564476c81d30cef566131c17d256/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2c744521231e47f7ed1cab15aa0f58675d84d513/check-runs` 1, `api repos/:repo/commits/2cdbde6a5858c4fc9cdddfcd6d7571fcd357c7d0/check-runs` 1, `api repos/:repo/commits/3aef8386971b8876ac46a72c2e05297899e57710/check-runs` 1, `api repos/:repo/commits/3cfa0355feef751093c7da13aaa930c889483513/check-runs` 1, `api repos/:repo/commits/3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6/check-runs` 1, `api repos/:repo/commits/45cb6c82bb47f1e52775bb98350f35ef05d111b8/check-runs` 1, `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` 1, `api repos/:repo/commits/494ab34f12c5ee01d4977b595c0668946290e881/check-runs` 1, `api repos/:repo/commits/4dc655565d929931ccaeab55269c870ff786384a/check-runs` 1, `api repos/:repo/commits/4fb13ddf38a74e77a9ed05b435411f432779301c/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` 1, `api repos/:repo/commits/69e5a3e942034ead1c8ffde02ccda3329311ba06/check-runs` 1, `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` 1, `api repos/:repo/commits/7d43b2facbc6b0ff563a2cdd143801ae0fac9524/check-runs` 1, `api repos/:repo/commits/9209f920297efc6cf47269684ddbe92b362054e7/check-runs` 1, `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` 1, `api repos/:repo/commits/97f3ff9e7a74277420a05fc74b096025f5e7e45b/check-runs` 1, `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/bad521ac1a68028322ef2c943485ef21ad809dbc/check-runs` 1, `api repos/:repo/commits/d6d0b9dceda25f60a30f914924284ffdf8dcd9df/check-runs` 1, `api repos/:repo/commits/dfeab2d671adef920a1146d1646f1a3e194a0f90/check-runs` 1, `api repos/:repo/commits/e0b6b1d19f1060a427485d1c072ffb03cf773841/check-runs` 1, `api repos/:repo/commits/f3d72e83d391eace6c1b38c386fc9ac6a43dfe04/check-runs` 1, `api repos/:repo/commits/f3f00909a3ae76f83da802b8d198b1b3f862bb33/check-runs` 1, `api repos/:repo/commits/fdda9bb4cedc3656cfdedc490d1517ac047bcd92/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1915...0d39f765a65daa8396d53fa9daa2a2ab049e2cbb` 1, `api repos/:repo/compare/atomaton/issue-1974...bad521ac1a68028322ef2c943485ef21ad809dbc` 1, `api repos/:repo/compare/atomaton/issue-2350...13b98c5e9796a214a4878bb253f4c8c217527a0a` 1, `api repos/:repo/compare/atomaton/issue-2350...26dc5b711a1c564476c81d30cef566131c17d256` 1, `api repos/:repo/compare/atomaton/issue-2350...494ab34f12c5ee01d4977b595c0668946290e881` 1, `api repos/:repo/compare/atomaton/issue-2350...69e5a3e942034ead1c8ffde02ccda3329311ba06` 1, `api repos/:repo/compare/atomaton/issue-2350...97f3ff9e7a74277420a05fc74b096025f5e7e45b` 1, `api repos/:repo/compare/atomaton/issue-2350...e0b6b1d19f1060a427485d1c072ffb03cf773841` 1, `api repos/:repo/compare/atomaton/issue-2374...3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6` 1, `api repos/:repo/compare/atomaton/issue-2374...fdda9bb4cedc3656cfdedc490d1517ac047bcd92` 1, `api repos/:repo/compare/atomaton/issue-2380...3cfa0355feef751093c7da13aaa930c889483513` 1, `api repos/:repo/compare/atomaton/issue-2381...4dc655565d929931ccaeab55269c870ff786384a` 1, `api repos/:repo/compare/main...06c746ecefa8a1d471cd68a5c905d4344fc93745` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2c744521231e47f7ed1cab15aa0f58675d84d513` 1, `api repos/:repo/compare/main...2cdbde6a5858c4fc9cdddfcd6d7571fcd357c7d0` 1, `api repos/:repo/compare/main...3aef8386971b8876ac46a72c2e05297899e57710` 1, `api repos/:repo/compare/main...45cb6c82bb47f1e52775bb98350f35ef05d111b8` 1, `api repos/:repo/compare/main...463388edb1cfe35929c337a3bac23d755715ba47` 1, `api repos/:repo/compare/main...4fb13ddf38a74e77a9ed05b435411f432779301c` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...5f47c4fea2e757c4c09fa81e111be2245be1c5eb` 1, `api repos/:repo/compare/main...70c7022cf4eac1eeca450403a3fda5417f2c304e` 1, `api repos/:repo/compare/main...7d43b2facbc6b0ff563a2cdd143801ae0fac9524` 1, `api repos/:repo/compare/main...9209f920297efc6cf47269684ddbe92b362054e7` 1, `api repos/:repo/compare/main...950f3dc2a9771519550abc32c763aa6651bab0b2` 1, `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...d6d0b9dceda25f60a30f914924284ffdf8dcd9df` 1, `api repos/:repo/compare/main...dfeab2d671adef920a1146d1646f1a3e194a0f90` 1, `api repos/:repo/compare/main...f3d72e83d391eace6c1b38c386fc9ac6a43dfe04` 1, `api repos/:repo/compare/main...f3f00909a3ae76f83da802b8d198b1b3f862bb33` 1, `run list` 1 |
| `atomaton-github-mcp/get_issue_comments` | 261 | 1145 | 4.4 | `api graphql` 884, `issue view` 261 |
| `atomaton-github-mcp/get_issue` | 135 | 692 | 5.1 | `api graphql` 557, `issue view` 135 |
| `atomaton-github-mcp/request_close_issue` | 23 | 537 | 23.3 | `api graphql` 279, `api repos/:repo/issues/:n/comments` 96, `api repos/:repo/issues/:n` 46, `issue comment` 36, `issue view` 23, `issue close` 14, `api repos/:repo/collaborators/yuma-seno/permission` 9, `workflow run` 7, `run list` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1603` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2319` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2376` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2384` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2402` 1 |
| `atomaton-github-mcp/merge_pr` | 21 | 455 | 21.7 | `api graphql` 106, `api repos/:repo/issues/:n/comments` 92, `api repos/:repo/issues/:n` 34, `pr view` 28, `workflow run` 22, `api repos/:repo/actions/runs` 20, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 20, `api repos/:repo/pulls/:n/files` 20, `api repos/:repo/pulls` 11, `pr merge` 11, `api repos/:repo/collaborators/yuma-seno/permission` 9, `api repos/:repo/rules/branches/main` 9, `issue comment` 9, `api repos/:repo/rules/branches/atomaton/issue-2374` 3, `api repos/:repo/rules/branches/atomaton/issue-2350` 2, `api repos/:repo/rules/branches/atomaton/issue-2380` 2, `api repos/:repo/rules/branches/atomaton/issue-2381` 2, `workflow view` 2, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 1, `api repos/:repo/commits/0bad95b69aab698be1add1ff0ebe49166a99b61a/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a/check-runs` 1, `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` 1, `api repos/:repo/commits/65aba0830b4232494936720c105184787fb79e05/check-runs` 1, `api repos/:repo/commits/65f27bc8e4cdccc10822858843573292c62a50b3/check-runs` 1, `api repos/:repo/commits/9251522a10367e3782d3cd427af8958ae06e208b/check-runs` 1, `api repos/:repo/commits/996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` 1, `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/d91aacbffb7ccd490378521ad318f5f50a6539a1/check-runs` 1, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 1, `api repos/:repo/commits/f48fc626409e5d2bb184875ab7f25a7d1bfa78af/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1915...f48fc626409e5d2bb184875ab7f25a7d1bfa78af` 1, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 1, `api repos/:repo/compare/atomaton/issue-2350...59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a` 1, `api repos/:repo/compare/atomaton/issue-2350...65f27bc8e4cdccc10822858843573292c62a50b3` 1, `api repos/:repo/compare/atomaton/issue-2374...9251522a10367e3782d3cd427af8958ae06e208b` 1, `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` 1, `api repos/:repo/compare/atomaton/issue-2374...b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1` 1, `api repos/:repo/compare/atomaton/issue-2380...65aba0830b4232494936720c105184787fb79e05` 1, `api repos/:repo/compare/atomaton/issue-2380...996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89` 1, `api repos/:repo/compare/atomaton/issue-2381...0bad95b69aab698be1add1ff0ebe49166a99b61a` 1, `api repos/:repo/compare/atomaton/issue-2381...d91aacbffb7ccd490378521ad318f5f50a6539a1` 1, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 1, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...5f47c4fea2e757c4c09fa81e111be2245be1c5eb` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2370` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2401` 1, `api repos/:repo/rules/branches/atomaton/issue-1915` 1, `api repos/:repo/rules/branches/atomaton/issue-1974` 1 |
| `atomaton-github-mcp/get_job_log` | 425 | 425 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 425 |
| `atomaton-github-mcp/create_pr` | 29 | 394 | 13.6 | `api repos/:repo/issues/:n/comments` 84, `api graphql` 45, `api repos/:repo/collaborators` 28, `api repos/:repo/issues/:n` 28, `api repos/:repo/issues/comments/:n` 28, `api repos/:repo/pulls/:n/files` 28, `issue comment` 28, `pr create` 28, `run list` 28, `workflow run` 28, `api repos/:repo/pulls` 17, `api repos/:repo/actions/runs/:n/jobs` 7, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 6, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 11 | 331 | 30.1 | `api graphql` 126, `api repos/:repo/issues/:n/comments` 81, `api repos/:repo/issues/:n` 39, `workflow run` 16, `issue comment` 13, `issue edit` 13, `label create` 13, `api repos/:repo/collaborators/yuma-seno/permission` 11, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 6, `workflow view` 3, `api repos/:repo/git/ref/heads/atomaton/issue-1974` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2350` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2374` 2, `api repos/:repo/git/ref/heads/atomaton/issue-1915` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2055` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2380` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2381` 1 |
| `atomaton-github-mcp/commit_and_push` | 61 | 322 | 5.3 | `pr list` 61, `api graphql` 50, `api repos/:repo/issues/:n/comments` 33, `api repos/:repo/pulls/:n/files` 33, `run list` 33, `workflow run` 33, `api repos/:repo/pulls` 18, `api repos/:repo/actions/runs/:n/jobs` 11, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 6, `api repos/:repo/git/refs` 6, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2319` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2352` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2370` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2376` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2384` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2396` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2398` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2401` 1 |
| `atomaton-search-mcp/search_issues` | 52 | 285 | 5.5 | `api repos/:repo/issues/:n/comments` 183, `api repos/:repo/issues` 100, `api rate_limit` 2 |
| `atomaton-github-public-mcp/read_public_thread` | 93 | 226 | 2.4 | `api repos/:repo/issues/:n` 93, `api repos/:repo/issues/:n/comments` 93, `api repos/:repo/pulls/:n/reviews` 40 |
| `atomaton-github-mcp/create_sub_issue` | 24 | 216 | 9.0 | `api graphql` 72, `api repos/:repo/collaborators` 24, `api repos/:repo/issues/:n` 24, `api repos/:repo/issues/:n/comments` 24, `issue create` 24, `issue list` 24, `label create` 24 |
| `atomaton-github-mcp/update_pr` | 31 | 155 | 5.0 | `api repos/:repo/collaborators` 31, `api repos/:repo/issues/:n` 31, `api repos/:repo/issues/:n/comments` 31, `pr edit` 31, `pr view` 31 |
| `atomaton-github-mcp/get_pr` | 109 | 109 | 1.0 | `pr view` 109 |
| `atomaton-github-mcp/get_workflow_run` | 48 | 96 | 2.0 | `api repos/:repo/actions/runs/:n` 48, `api repos/:repo/actions/runs/:n/jobs` 48 |
| `atomaton-github-public-mcp/search_public_issues` | 38 | 76 | 2.0 | `api rate_limit` 38, `api search/issues` 38 |
| `atomaton-github-mcp/get_pr_diff` | 70 | 70 | 1.0 | `api repos/:repo/pulls/:n` 70 |
| `atomaton-github-mcp/merge_base_into_branch` | 12 | 67 | 5.6 | `pr list` 10, `pr view` 9, `api graphql` 8, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/pulls/:n/files` 8, `run list` 8, `workflow run` 8, `api repos/:repo/actions/runs/:n/jobs` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2, `api repos/:repo/pulls` 2 |
| `atomaton-github-mcp/get_pr_reviews` | 48 | 48 | 1.0 | `pr view` 48 |
| `atomaton-github-mcp/list_workflow_runs` | 35 | 35 | 1.0 | `api repos/:repo/actions/runs` 19, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 11, `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` 3, `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` 2 |
| `atomaton-github-mcp/close_sub_issue` | 4 | 32 | 8.0 | `api graphql` 8, `api repos/:repo/issues/:n` 8, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/collaborators` 4, `issue close` 4 |
| `atomaton-github-mcp/get_check_runs` | 31 | 31 | 1.0 | `api repos/:repo/commits/atomaton/issue-2352/check-runs` 4, `api repos/:repo/commits/atomaton/issue-2370/check-runs` 3, `api repos/:repo/commits/atomaton/issue-2377/check-runs` 2, `api repos/:repo/commits/13b98c5/check-runs` 1, `api repos/:repo/commits/1696ef4f96d8c0160d11e5273c2ca692b0633e26/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 1, `api repos/:repo/commits/59f5d430d/check-runs` 1, `api repos/:repo/commits/5b95492/check-runs` 1, `api repos/:repo/commits/6188e1fe/check-runs` 1, `api repos/:repo/commits/65f27bc8e/check-runs` 1, `api repos/:repo/commits/af5cb668329237a66393c581151ac5bd7215be71/check-runs` 1, `api repos/:repo/commits/atomaton/issue-1974/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2320/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2345/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2350/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2375/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2382/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2383/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2401/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/e382388d0095796dad5ee0c46b43e867b376d7fe/check-runs` 1, `api repos/:repo/commits/ebe3e343/check-runs` 1, `api repos/:repo/commits/ee514c09ac4ab723deddefa636085742d0211251/check-runs` 1, `api repos/:repo/commits/HEAD/check-runs` 1 |
| `atomaton-github-mcp/get_branch` | 17 | 17 | 1.0 | `api repos/:repo/branches/atomaton/issue-2055` 3, `api repos/:repo/branches/atomaton/issue-1974` 2, `api repos/:repo/branches/atomaton/issue-2320` 2, `api repos/:repo/branches/atomaton/issue-2372` 2, `api repos/:repo/branches/atomaton/issue-2380` 2, `api repos/:repo/branches/atomaton/issue-2332` 1, `api repos/:repo/branches/atomaton/issue-2350` 1, `api repos/:repo/branches/atomaton/issue-2374` 1, `api repos/:repo/branches/atomaton/issue-2375` 1, `api repos/:repo/branches/feat/shipped-models-antigravity` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/create_root_issue` | 1 | 17 | 17.0 | `api graphql` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues/:n` 2, `issue list` 2, `api repos/:repo/collaborators` 1, `issue create` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_pr_review_comments` | 16 | 16 | 1.0 | `api repos/:repo/pulls/:n/comments` 16 |
| `atomaton-github-mcp/list_prs` | 6 | 9 | 1.5 | `pr list` 6, `api graphql` 3 |
| `atomaton-github-mcp/open_base_edit_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/pulls/:n/files` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-files-mcp/read` | 2507 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 1563 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 659 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 602 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 514 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 120 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 41 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 36 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 27 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 26 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 25 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 21 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 18 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly_large` | 14 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 12 | 0 | 0.0 |  |
| `atomaton-files-mcp/list@untrusted` | 12 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 7 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 4 | 0 | 0.0 |  |
| `atomaton-files-mcp/write@untrusted` | 3 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 1 | 0 | 0.0 |  |
| `atomaton-github-mcp/sync_branch` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 2839 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 768 |
| Atomaton Runner | `api graphql` | 580 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 332 |
| Atomaton Runner | `run list` | 241 |
| Atomaton Runner | `pr view` | 135 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 62 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 54 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 47 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 46 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 46 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 41 |
| Atomaton Runner | `api rate_limit` | 38 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 38 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2350` | 36 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 31 |
| Atomaton Runner | `api repos/:repo/collaborators` | 26 |
| Atomaton Runner | `pr list` | 26 |
| Atomaton Runner | `workflow run` | 21 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 17 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 17 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-1915` | 17 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2374` | 17 |
| Atomaton Runner | `api repos/:repo/commits/9251522a10367e3782d3cd427af8958ae06e208b/check-runs` | 16 |
| Atomaton Runner | `api repos/:repo/commits/f48fc626409e5d2bb184875ab7f25a7d1bfa78af/check-runs` | 16 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 12 |
| Atomaton Runner | `api repos/:repo/commits/ace620b425254e6bcbaeb7fbc1d15e5a345fef77/check-runs` | 12 |
| Atomaton Runner | `issue view` | 11 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1915...f48fc626409e5d2bb184875ab7f25a7d1bfa78af` | 10 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2374...9251522a10367e3782d3cd427af8958ae06e208b` | 10 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2350...ace620b425254e6bcbaeb7fbc1d15e5a345fef77` | 9 |
| Atomaton Runner | `api repos/:repo/commits/e047fd5732aa98ddce2aede62e706af1588c192c/check-runs` | 7 |
| Atomaton Runner | `issue comment` | 7 |
| Atomaton Runner | `api repos/:repo/commits/69e5a3e942034ead1c8ffde02ccda3329311ba06/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/e0b6b1d19f1060a427485d1c072ffb03cf773841/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 6 |
| Atomaton Runner | `api repos/:repo/pulls` | 6 |
| Atomaton Runner | `api repos/:repo/commits/2cdbde6a5858c4fc9cdddfcd6d7571fcd357c7d0/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/494ab34f12c5ee01d4977b595c0668946290e881/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Runner | `pr edit` | 5 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2350...e047fd5732aa98ddce2aede62e706af1588c192c` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2350...494ab34f12c5ee01d4977b595c0668946290e881` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2350...69e5a3e942034ead1c8ffde02ccda3329311ba06` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2350...e0b6b1d19f1060a427485d1c072ffb03cf773841` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...2cdbde6a5858c4fc9cdddfcd6d7571fcd357c7d0` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Runner | `label create` | 3 |
| Atomaton Runner | `api repos/:repo/commits/atomaton/issue-2377/check-runs` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2319` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2377` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2384` | 2 |
| Atomaton Runner | `issue close` | 2 |
| Atomaton Runner | `pr create` | 2 |
| Atomaton Runner | `pr merge` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton/business-docs/issues/:n/fonts-chrome.png` | 1 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton/business-docs/issues/:n/fonts-resvg.png` | 1 |
| Atomaton Runner | `api repos/:repo/commits/0d39f765a65daa8396d53fa9daa2a2ab049e2cbb/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/atomaton/issue-2401/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/dd6f15297165f86017e568b1654262e6ff7b2392/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2377` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2401` | 1 |
| Atomaton Runner | `api repos/:repo/issues` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Patrol** | (all) | 864 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 302 |
| Atomaton Patrol | `api graphql` | 285 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 114 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 46 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 36 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `pr view` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 9 |
| Atomaton Patrol | `run list` | 7 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Patrol | `label create` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/2cdbde6a5858c4fc9cdddfcd6d7571fcd357c7d0/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/494ab34f12c5ee01d4977b595c0668946290e881/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/0d39f765a65daa8396d53fa9daa2a2ab049e2cbb/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/69e5a3e942034ead1c8ffde02ccda3329311ba06/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/9251522a10367e3782d3cd427af8958ae06e208b/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/9e5b6270419f2cf3c92c08c412c7a4f1980c23a8/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/e0b6b1d19f1060a427485d1c072ffb03cf773841/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/f07c26f82a5a14e6017426fd88a340b9c010a0e0/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/f85325db49c157b72efa4e4ea641b19ba2a80b3c/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2381` | 1 |
| Atomaton Patrol | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 559 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 88 |
| Atomaton Validate PR | `api graphql` | 72 |
| Atomaton Validate PR | `run list` | 68 |
| Atomaton Validate PR | `pr view` | 62 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 42 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 20 |
| Atomaton Validate PR | `workflow run` | 18 |
| Atomaton Validate PR | `release download` | 17 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 15 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 15 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 13 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 10 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 9 |
| Atomaton Validate PR | `workflow view` | 9 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2350` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/2cdbde6a5858c4fc9cdddfcd6d7571fcd357c7d0/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/9251522a10367e3782d3cd427af8958ae06e208b/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/ace620b425254e6bcbaeb7fbc1d15e5a345fef77/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/f48fc626409e5d2bb184875ab7f25a7d1bfa78af/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/1a722d64f2fe6e4c21b053d142a386d9c2a4f89a...9251522a10367e3782d3cd427af8958ae06e208b` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/30b59bc9a0d3231640b0193c29d43c5902246d9f...f48fc626409e5d2bb184875ab7f25a7d1bfa78af` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/e382388d0095796dad5ee0c46b43e867b376d7fe...ace620b425254e6bcbaeb7fbc1d15e5a345fef77` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/539bf24ad3c2568da69862ecac7f8198dde3178a/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/c29d5489ac84385b4f5219e47bdc99927eb883aa/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/e047fd5732aa98ddce2aede62e706af1588c192c/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/f07c26f82a5a14e6017426fd88a340b9c010a0e0/check-runs` | 4 |
| Atomaton Validate PR | `issue comment` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/e382388d0095796dad5ee0c46b43e867b376d7fe...e047fd5732aa98ddce2aede62e706af1588c192c` | 3 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1915` | 3 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2374` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/494ab34f12c5ee01d4977b595c0668946290e881/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/9e5b6270419f2cf3c92c08c412c7a4f1980c23a8/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/e0b6b1d19f1060a427485d1c072ffb03cf773841/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/ec81dae6f473707d4243a5c9534c25c8203dfa6b/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/e382388d0095796dad5ee0c46b43e867b376d7fe...494ab34f12c5ee01d4977b595c0668946290e881` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/e382388d0095796dad5ee0c46b43e867b376d7fe...e0b6b1d19f1060a427485d1c072ffb03cf773841` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/f5e9156430621f521abda7481548c97e88d1e914...9e5b6270419f2cf3c92c08c412c7a4f1980c23a8` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/0fe8ff71c0a1536fb3e4899cf929361d5b0192b2...ec81dae6f473707d4243a5c9534c25c8203dfa6b` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2381` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| **Atomaton Manual Comment** | (all) | 383 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 100 |
| Atomaton Manual Comment | `api graphql` | 76 |
| Atomaton Manual Comment | `run list` | 60 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 53 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 29 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 12 |
| Atomaton Manual Comment | `api rate_limit` | 9 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 6 |
| Atomaton Manual Comment | `label create` | 6 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Manual Comment | `pr list` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Manual Comment | `api search/issues` | 3 |
| Atomaton Manual Comment | `issue comment` | 3 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2402` | 2 |
| Atomaton Manual Comment | `issue view` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2262` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 1 |
| Atomaton Manual Comment | `issue close` | 1 |
| Atomaton Manual Comment | `run cancel` | 1 |
| **Atomaton Merge Queue** | (all) | 68 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n/comments` | 19 |
| Atomaton Merge Queue | `api graphql` | 12 |
| Atomaton Merge Queue | `pr view` | 6 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n` | 5 |
| Atomaton Merge Queue | `api repos/:repo/pulls` | 4 |
| Atomaton Merge Queue | `workflow run` | 3 |
| Atomaton Merge Queue | `api repos/:repo/actions/runs` | 2 |
| Atomaton Merge Queue | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Merge Queue | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Merge Queue | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Merge Queue | `pr merge` | 2 |
| Atomaton Merge Queue | `api repos/:repo/commits/9e5b6270419f2cf3c92c08c412c7a4f1980c23a8/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/f07c26f82a5a14e6017426fd88a340b9c010a0e0/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/atomaton/issue-2381...9e5b6270419f2cf3c92c08c412c7a4f1980c23a8` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...f07c26f82a5a14e6017426fd88a340b9c010a0e0` | 1 |
| Atomaton Merge Queue | `api repos/:repo/git/refs/heads/atomaton/issue-2319` | 1 |
| Atomaton Merge Queue | `api repos/:repo/git/refs/heads/atomaton/issue-2384` | 1 |
| Atomaton Merge Queue | `api repos/:repo/rules/branches/atomaton/issue-2381` | 1 |
| Atomaton Merge Queue | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Merge Queue | `workflow view` | 1 |
| **Atomaton Check** | (all) | 50 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 7 |
| Atomaton Check | `pr view` | 7 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 6 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Check | `run list` | 6 |
| Atomaton Check | `workflow run` | 6 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Check | `api repos/:repo/commits/2cdbde6a5858c4fc9cdddfcd6d7571fcd357c7d0/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/494ab34f12c5ee01d4977b595c0668946290e881/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/9251522a10367e3782d3cd427af8958ae06e208b/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/9e5b6270419f2cf3c92c08c412c7a4f1980c23a8/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/f07c26f82a5a14e6017426fd88a340b9c010a0e0/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/f48fc626409e5d2bb184875ab7f25a7d1bfa78af/check-runs` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 43 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 18 |
| Atomaton Sub-Issue Closed | `api graphql` | 11 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 7 |
| Atomaton Sub-Issue Closed | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Sub-Issue Closed | `pr list` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2319` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Sub-Issue Closed | `issue comment` | 1 |
| **Atomaton Run Watch** | (all) | 18 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 5 |
| Atomaton Run Watch | `run list` | 4 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 3 |
| Atomaton Run Watch | `api rate_limit` | 2 |
| Atomaton Run Watch | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |
| Atomaton Run Watch | `label create` | 1 |
| **Atomaton PR Entry** | (all) | 5 |
| Atomaton PR Entry | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton PR Entry | `pr view` | 1 |
| Atomaton PR Entry | `run list` | 1 |
| Atomaton PR Entry | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 3 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Entry** | (all) | 3 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| **Atomaton Deploy Entry** | (all) | 0 |

Total: 4835 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-26 12:00 | 26 | 1944 | 465 | Atomaton Manual Comment: 331, Atomaton Patrol: 565, Atomaton Validate PR: 198, Atomaton Entry: 2, Atomaton Check: 24, Atomaton New Release: 2, Atomaton Runner: 822 |
| 2026-12-26 13:00 | 31 | 2887 | 737 | Atomaton Validate PR: 184, Atomaton Runner: 1429, Atomaton Manual Comment: 355, Atomaton Check: 19, Atomaton Patrol: 875, Atomaton New Release: 2, Atomaton Merge Queue: 20, Atomaton Entry: 3 |
| 2026-12-26 14:00 | 58 | 4125 | 937 | Atomaton Run Watch: 13, Atomaton Manual Comment: 132, Atomaton Check: 76, Atomaton Entry: 123, Atomaton Runner: 2381, Atomaton Patrol: 1068, Atomaton Validate PR: 279, Atomaton Merge Queue: 35, Atomaton PR Entry: 9, Atomaton Deploy Entry: 0, Atomaton New Release: 2, Atomaton Deploy: 7 |
| 2026-12-26 15:00 | 105 | 6862 | 1544 | Atomaton Validate PR: 596, Atomaton Check: 194, Atomaton Runner: 3822, Atomaton Patrol: 1418, Atomaton Entry: 1, Atomaton Manual Comment: 669, Atomaton Sub-Issue Closed: 25, Atomaton PR Closed: 19, Atomaton Merge Queue: 82, Atomaton Deploy: 8, Atomaton PR Entry: 5, Atomaton Deploy Entry: 2, Atomaton Update: 17, Atomaton New Release: 4 |
| 2026-12-26 16:00 | 85 | 5844 | 1397 | Atomaton Validate PR: 679, Atomaton Entry: 1, Atomaton Merge Queue: 128, Atomaton Patrol: 1591, Atomaton New Release: 2, Atomaton Check: 92, Atomaton Runner: 3190, Atomaton Deploy: 10, Atomaton Manual Comment: 103, Atomaton Sub-Issue Closed: 43, Atomaton Deploy Entry: 0, Atomaton PR Entry: 5 |
| 2026-12-26 17:00 | 23 | 1562 | 257 | Atomaton Validate PR: 175, Atomaton Run Watch: 18, Atomaton Entry: 3, Atomaton Manual Comment: 280, Atomaton Check: 0, Atomaton Runner: 908, Atomaton Patrol: 178 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-26 12:00 | 4757 / 5000 | 4770 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 13:00 | 4604 / 5000 | 4746 / 5000 | 25 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 14:00 | 4426 / 5000 | 4586 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 15:00 | 3988 / 5000 | 4421 / 5000 | 24 / 30 | 10 / 10 | 4739 / 5000 | 4903 / 5000 |
| 2026-12-26 16:00 | 4008 / 5000 | 4308 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-26 17:00 | 4415 / 5000 | 4653 / 5000 | 27 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51979050885#1** |  |  | 127 | 22 | 120 | 103 |
| 51979050885 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51979050885 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51979050885 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51979050885 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51979050885 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51979050885 | Atomaton Manual Comment / run | `api graphql` | 41 |  |  |  |
| 51979050885 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 23 |  |  |  |
| 51979050885 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51979050885 | Atomaton Manual Comment / run | `run list` | 8 |  |  |  |
| 51979050885 | Atomaton Manual Comment / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 51979050885 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51979050885 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51979050885 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2402` | 2 |  |  |  |
| 51979050885 | Atomaton Manual Comment / run | `issue comment` | 2 |  |  |  |
| 51979050885 | Atomaton Manual Comment / run | `issue view` | 2 |  |  |  |
| 51979050885 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51979050885 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` | 1 |  |  |  |
| 51979050885 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51979050885 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51979050885 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51979050885 | Atomaton Manual Comment / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51979050885 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51979050885 | Atomaton Manual Comment / run | `issue close` | 1 |  |  |  |
| 51979050885 | Atomaton Manual Comment / run | `label create` | 1 |  |  |  |
| 51979050885 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| **51976012800#1** |  |  | 178 | 35 | -549 | -420 |
| 51976012800 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 67 |  |  |  |
| 51976012800 | Atomaton Runner / run | `api graphql` | 30 |  |  |  |
| 51976012800 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |  |  |
| 51976012800 | Atomaton Runner / run | `run list` | 15 |  |  |  |
| 51976012800 | Atomaton Runner / run | `pr view` | 8 |  |  |  |
| 51976012800 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2350` | 4 |  |  |  |
| 51976012800 | Atomaton Runner / run | `api repos/:repo/commits/e047fd5732aa98ddce2aede62e706af1588c192c/check-runs` | 3 |  |  |  |
| 51976012800 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51976012800 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51976012800 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51976012800 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51976012800 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51976012800 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51976012800 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51976012800 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2350...e047fd5732aa98ddce2aede62e706af1588c192c` | 2 |  |  |  |
| 51976012800 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51976012800 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51976012800 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51976012800 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51976012800 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51976012800 | Atomaton Runner / run | `api repos/:repo/commits/e0b6b1d19f1060a427485d1c072ffb03cf773841/check-runs` | 1 |  |  |  |
| 51976012800 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51976012800 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51976012800 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51979147666#1** |  |  | 18 | 5 | 6 | 2 |
| 51979147666 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51979147666 | Atomaton Run Watch / watch | `run list` | 4 |  |  |  |
| 51979147666 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 51979147666 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |  |  |
| 51979147666 | Atomaton Run Watch / watch | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51979147666 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51979147666 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |  |  |
| 51979147666 | Atomaton Run Watch / watch | `label create` | 1 |  |  |  |
| **51978541764#1** |  |  | 146 | 27 | 114 | 70 |
| 51978541764 | Atomaton Runner / run | `api graphql` | 28 |  |  |  |
| 51978541764 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 27 |  |  |  |
| 51978541764 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51978541764 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51978541764 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51978541764 | Atomaton Runner / run | `api repos/:repo/commits/9251522a10367e3782d3cd427af8958ae06e208b/check-runs` | 7 |  |  |  |
| 51978541764 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2374` | 7 |  |  |  |
| 51978541764 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51978541764 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51978541764 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2374...9251522a10367e3782d3cd427af8958ae06e208b` | 4 |  |  |  |
| 51978541764 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51978541764 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51978541764 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51978541764 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51978541764 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51978541764 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51978541764 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51978541764 | Atomaton Runner / run | `api repos/:repo/commits/atomaton/issue-2377/check-runs` | 1 |  |  |  |
| 51978541764 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-2377` | 1 |  |  |  |
| 51978541764 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51978541764 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51978541764 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51978541764 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51978541764 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51978541764 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 51978541764 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51979290578#1** |  |  | 0 | 0 |  |  |
| **51979314280#1** |  |  | 0 | 0 |  |  |
| **51978425827#1** |  |  | 167 | 27 | 134 | 80 |
| 51978425827 | Atomaton Runner / run | `api graphql` | 32 |  |  |  |
| 51978425827 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 27 |  |  |  |
| 51978425827 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51978425827 | Atomaton Runner / run | `pr view` | 14 |  |  |  |
| 51978425827 | Atomaton Runner / run | `run list` | 13 |  |  |  |
| 51978425827 | Atomaton Runner / run | `api repos/:repo/commits/ace620b425254e6bcbaeb7fbc1d15e5a345fef77/check-runs` | 9 |  |  |  |
| 51978425827 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2350` | 9 |  |  |  |
| 51978425827 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 8 |  |  |  |
| 51978425827 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 8 |  |  |  |
| 51978425827 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 7 |  |  |  |
| 51978425827 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2350...ace620b425254e6bcbaeb7fbc1d15e5a345fef77` | 7 |  |  |  |
| 51978425827 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51978425827 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51978425827 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51978425827 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51978425827 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51978425827 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51978425827 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51978425827 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51978425827 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51978425827 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51978425827 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51979490667#1** |  |  | 12 | 1 |  |  |
| 51979490667 | Atomaton Validate PR / machinery | `api repos/:repo/compare/e382388d0095796dad5ee0c46b43e867b376d7fe...ace620b425254e6bcbaeb7fbc1d15e5a345fef77` | 1 |  |  |  |
| 51979490667 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51979490667 | Atomaton Validate PR / validate | `api repos/:repo/commits/ace620b425254e6bcbaeb7fbc1d15e5a345fef77/check-runs` | 2 |  |  |  |
| 51979490667 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51979490667 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51979490667 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51979490667 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51979490667 | Atomaton Validate PR / validate | `api repos/:repo/compare/e382388d0095796dad5ee0c46b43e867b376d7fe...ace620b425254e6bcbaeb7fbc1d15e5a345fef77` | 1 |  |  |  |
| 51979490667 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51979490667 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51979758243#1** |  |  | 3 | 0 |  |  |
| 51979758243 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51979758243 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| **51979129988#1** |  |  | 121 | 15 | 105 | 88 |
| 51979129988 | Atomaton Runner / run | `api graphql` | 48 |  |  |  |
| 51979129988 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51979129988 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51979129988 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51979129988 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51979129988 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51979129988 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51979129988 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2377` | 2 |  |  |  |
| 51979129988 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51979129988 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 51979129988 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51979129988 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` | 1 |  |  |  |
| 51979129988 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51979129988 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51979129988 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51979129988 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51979129988 | Atomaton Runner / run | `issue close` | 1 |  |  |  |
| 51979129988 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51979129988 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51979129988 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| 51979129988 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51979086052#1** |  |  | 148 | 27 | 120 | 98 |
| 51979086052 | Atomaton Runner / run | `api graphql` | 28 |  |  |  |
| 51979086052 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 28 |  |  |  |
| 51979086052 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51979086052 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51979086052 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51979086052 | Atomaton Runner / run | `api repos/:repo/commits/f48fc626409e5d2bb184875ab7f25a7d1bfa78af/check-runs` | 7 |  |  |  |
| 51979086052 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-1915` | 7 |  |  |  |
| 51979086052 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51979086052 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51979086052 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-1915...f48fc626409e5d2bb184875ab7f25a7d1bfa78af` | 4 |  |  |  |
| 51979086052 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51979086052 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51979086052 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51979086052 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51979086052 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51979086052 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51979086052 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51979086052 | Atomaton Runner / run | `api repos/:repo/commits/atomaton/issue-2401/check-runs` | 1 |  |  |  |
| 51979086052 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-2401` | 1 |  |  |  |
| 51979086052 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51979086052 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51979086052 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51979086052 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51979086052 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51979086052 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 51979086052 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51979106306#1** |  |  | 148 | 36 | 113 | 96 |
| 51979106306 | Atomaton Runner / run | `api graphql` | 44 |  |  |  |
| 51979106306 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 27 |  |  |  |
| 51979106306 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |  |  |
| 51979106306 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51979106306 | Atomaton Runner / run | `pr view` | 8 |  |  |  |
| 51979106306 | Atomaton Runner / run | `api repos/:repo/commits/e047fd5732aa98ddce2aede62e706af1588c192c/check-runs` | 4 |  |  |  |
| 51979106306 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51979106306 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2350` | 4 |  |  |  |
| 51979106306 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51979106306 | Atomaton Runner / run | `issue view` | 3 |  |  |  |
| 51979106306 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51979106306 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51979106306 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51979106306 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51979106306 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2350...e047fd5732aa98ddce2aede62e706af1588c192c` | 2 |  |  |  |
| 51979106306 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 51979106306 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51979106306 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51979106306 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51979106306 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51979106306 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51979106306 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51980105770#1** |  |  | 178 | 0 | 122 | 54 |
| 51980105770 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51980105770 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51980105770 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 64 |  |  |  |
| 51980105770 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 5 |  |  |  |
| 51980105770 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51980105770 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51980105770 | Atomaton Patrol / dashboard | `api graphql` | 102 |  |  |  |
| 51980105770 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51980405487#1** |  |  | 14 | 1 |  |  |
| 51980405487 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51980405487 | Atomaton Validate PR / validate | `api repos/:repo/commits/ec81dae6f473707d4243a5c9534c25c8203dfa6b/check-runs` | 2 |  |  |  |
| 51980405487 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51980405487 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51980405487 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51980405487 | Atomaton Validate PR / validate | `api repos/:repo/compare/0fe8ff71c0a1536fb3e4899cf929361d5b0192b2...ec81dae6f473707d4243a5c9534c25c8203dfa6b` | 1 |  |  |  |
| 51980405487 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51980405487 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51980405487 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51980405487 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51980821047#1** |  |  | 29 | 5 |  |  |
| 51980821047 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51980821047 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51980821047 | Atomaton Manual Comment / parse | `api graphql` | 4 |  |  |  |
| 51980821047 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51980821047 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51980821047 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51980821047 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51980821047 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51980821047 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |  |
| 51980821047 | Atomaton Manual Comment / parse | `label create` | 1 |  |  |  |
| 51980821047 | Atomaton Manual Comment / parse | `pr list` | 1 |  |  |  |
| 51980821047 | Atomaton Manual Comment / parse | `run cancel` | 1 |  |  |  |
| **51981081578#1** |  |  | 10 | 2 |  |  |
| 51981081578 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51981081578 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51981081578 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51981081578 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51981081578 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51980778695#1** |  |  | 13 | 3 |  |  |
| 51980778695 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51980778695 | Atomaton Validate PR / validate | `api repos/:repo/commits/539bf24ad3c2568da69862ecac7f8198dde3178a/check-runs` | 2 |  |  |  |
| 51980778695 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51980778695 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51980778695 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51980778695 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51980778695 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51980778695 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51980976967#1** |  |  | 39 | 9 |  |  |
| 51980976967 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51980976967 | Atomaton Validate PR / validate | `api graphql` | 8 |  |  |  |
| 51980976967 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51980976967 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51980976967 | Atomaton Validate PR / validate | `api repos/:repo/commits/c29d5489ac84385b4f5219e47bdc99927eb883aa/check-runs` | 2 |  |  |  |
| 51980976967 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51980976967 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51980976967 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51980976967 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51980976967 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51980976967 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51980976967 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51980931094#1** |  |  | 52 | 10 |  |  |
| 51980931094 | Atomaton Validate PR / validate | `api graphql` | 12 |  |  |  |
| 51980931094 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 11 |  |  |  |
| 51980931094 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51980931094 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |  |  |
| 51980931094 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51980931094 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51980931094 | Atomaton Validate PR / validate | `api repos/:repo/commits/ace620b425254e6bcbaeb7fbc1d15e5a345fef77/check-runs` | 2 |  |  |  |
| 51980931094 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51980931094 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51980931094 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51980931094 | Atomaton Validate PR / validate | `api repos/:repo/compare/e382388d0095796dad5ee0c46b43e867b376d7fe...ace620b425254e6bcbaeb7fbc1d15e5a345fef77` | 1 |  |  |  |
| 51980931094 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51980931094 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51980931094 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51981109355#1** |  |  | 25 | 6 |  |  |
| 51981109355 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51981109355 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51981109355 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51981109355 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51981109355 | Atomaton Validate PR / validate | `api repos/:repo/commits/e047fd5732aa98ddce2aede62e706af1588c192c/check-runs` | 2 |  |  |  |
| 51981109355 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51981109355 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51981109355 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51981109355 | Atomaton Validate PR / validate | `api repos/:repo/compare/e382388d0095796dad5ee0c46b43e867b376d7fe...e047fd5732aa98ddce2aede62e706af1588c192c` | 1 |  |  |  |
| 51981109355 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2350` | 1 |  |  |  |
| 51981109355 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51981109355 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
