# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,889 | 1.1% | 40 | 4,724 | 6 | 7.8 |
| Last 30 days | 4,451 | 3% | 94 | 5,108 | 9 | 10.1 |
| Last year | 5,280 | 3.9% | 118 | 10,246 | 10 | 11.1 |
| All time | 5,280 | 3.9% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,075 |
| `failed` | 154 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

772 sessions.

**Ran to an end without a report:** 171 of 768 sessions whose last run the core recorded as `completed` — 22.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**611,486,110 tokens** over 1,071 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91% of that prompt was served from cache**, over the 1,048 of 1,071 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 324,492 | 1,292,449 | 3,600,761 | 9,592,390 | 611,486,110 |
| messages per session | 48 | 132 | 258 | 345 | 48,587 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 259 | 33.5% |
| `reviewer` | 254 | 32.9% |
| `atomaton` | 192 | 24.9% |
| `architect` | 67 | 8.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,528 | 292 | 103 | 4.5% |
| `read` | 3,396 | 98 | 2 | 2.9% |
| `grep` | 2,307 | 199 | 7 | 8.6% |
| `edit` | 706 | 17 | 0 | 2.4% |
| `check_merge_readiness` | 678 | 33 | 1 | 4.9% |
| `commit_and_push` | 509 | 62 | 1 | 12.2% |
| `create_pr` | 445 | 135 | 2 | 30.3% |
| `load_skill` | 416 | 14 | 2 | 3.4% |
| `get_issue_comments` | 400 | 14 | 2 | 3.5% |
| `list_workflow_runs` | 290 | 12 | 0 | 4.1% |
| `get_issue` | 289 | 3 | 0 | 1% |
| `merge_base_into_branch` | 288 | 75 | 9 | 26% |
| `get_pr` | 254 | 8 | 2 | 3.1% |
| `get_job_log` | 224 | 9 | 1 | 4% |
| `delegate` | 223 | 1 | 0 | 0.4% |
| `search_issues` | 223 | 0 | 0 | 0% |
| `request_close_issue` | 220 | 4 | 0 | 1.8% |
| `get_pr_diff` | 219 | 2 | 0 | 0.9% |
| `get_workflow_run` | 217 | 6 | 3 | 2.8% |
| `merge_pr` | 185 | 2 | 0 | 1.1% |
| `fetch` | 150 | 7 | 0 | 4.7% |
| `search_code` | 148 | 0 | 0 | 0% |
| `get_check_runs` | 146 | 11 | 0 | 7.5% |
| `create_sub_issue` | 145 | 7 | 1 | 4.8% |
| `get_branch` | 137 | 7 | 0 | 5.1% |
| `write` | 135 | 3 | 0 | 2.2% |
| `update_pr` | 111 | 6 | 0 | 5.4% |
| `glob` | 108 | 3 | 0 | 2.8% |
| `launch_sub_agent` | 99 | 16 | 1 | 16.2% |
| `delegate_large` | 72 | 0 | 0 | 0% |
| `create_root_issue` | 69 | 1 | 0 | 1.4% |
| `delegate_readonly_large` | 66 | 0 | 0 | 0% |
| `list` | 64 | 3 | 0 | 4.7% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `list_prs` | 38 | 0 | 0 | 0% |
| `get_pr_reviews` | 32 | 0 | 0 | 0% |
| `reload_environment` | 31 | 7 | 0 | 22.6% |
| `sync_branch` | 20 | 3 | 0 | 15% |
| `list_issues` | 11 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `list_pr_review_comments` | 4 | 0 | 1 | 0% |
| `read_public_thread` | 4 | 0 | 0 | 0% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `publish_draft` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,535 | 69.5% |
| `edit` | 1,014 | 15.5% |
| `open` | 483 | 7.4% |
| `search` | 343 | 5.3% |
| `verify` | 153 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 250 | 60.1% |
| `conventions` | 145 | 34.9% |
| `invariant-shape` | 16 | 3.8% |
| `reference-repos` | 2 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,905 sessions.

**Ran to an end without a report:** 497 of 1,862 sessions whose last run the core recorded as `completed` — 26.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,857,152,747 tokens** over 2,196 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the 2,172 of 2,196 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,883 | 3,048,470 | 9,592,390 | 35,882,108 | 2,857,152,747 |
| messages per session | 79 | 222 | 340 | 598 | 194,022 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 669 | 35.1% |
| `engineer` | 642 | 33.7% |
| `atomaton` | 503 | 26.4% |
| `architect` | 83 | 4.4% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 35,116 | 939 | 531 | 2.7% |
| `read` | 20,980 | 243 | 19 | 1.2% |
| `grep` | 10,949 | 305 | 26 | 2.8% |
| `edit` | 5,823 | 141 | 1 | 2.4% |
| `load_skill` | 1,675 | 15 | 3 | 0.9% |
| `check_merge_readiness` | 1,525 | 43 | 1 | 2.8% |
| `fetch` | 1,466 | 103 | 1 | 7% |
| `get_issue_comments` | 1,417 | 15 | 4 | 1.1% |
| `commit_and_push` | 1,283 | 119 | 2 | 9.3% |
| `get_pr` | 1,255 | 14 | 5 | 1.1% |
| `get_check_runs` | 1,172 | 50 | 0 | 4.3% |
| `get_issue` | 1,133 | 4 | 2 | 0.4% |
| `create_pr` | 988 | 196 | 3 | 19.8% |
| `write` | 797 | 13 | 0 | 1.6% |
| `get_pr_diff` | 731 | 3 | 0 | 0.4% |
| `get_branch` | 707 | 11 | 0 | 1.6% |
| `list` | 627 | 7 | 0 | 1.1% |
| `glob` | 622 | 3 | 1 | 0.5% |
| `request_close_issue` | 601 | 8 | 0 | 1.3% |
| `merge_pr` | 523 | 4 | 0 | 0.8% |
| `search_issues` | 491 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 482 | 1 | 0 | 0.2% |
| `search_code` | 414 | 0 | 2 | 0% |
| `merge_base_into_branch` | 381 | 87 | 9 | 22.8% |
| `update_pr` | 336 | 26 | 0 | 7.7% |
| `create_sub_issue` | 316 | 12 | 2 | 3.8% |
| `list_workflow_runs` | 290 | 12 | 0 | 4.1% |
| `delegate` | 286 | 3 | 0 | 1% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `get_job_log` | 224 | 9 | 1 | 4% |
| `get_workflow_run` | 217 | 6 | 3 | 2.8% |
| `launch_sub_agent` | 200 | 18 | 1 | 9% |
| `list_prs` | 157 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `create_root_issue` | 115 | 2 | 0 | 1.7% |
| `delegate_large` | 106 | 3 | 0 | 2.8% |
| `delegate_readonly` | 106 | 0 | 0 | 0% |
| `delegate_readonly_large` | 94 | 0 | 0 | 0% |
| `sync_branch` | 64 | 22 | 0 | 34.4% |
| `list_issues` | 42 | 2 | 0 | 4.8% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 28 | 6 | 0 | 21.4% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 25,420 | 72.4% |
| `edit` | 3,992 | 11.4% |
| `search` | 2,886 | 8.2% |
| `open` | 1,654 | 4.7% |
| `verify` | 1,164 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 827 | 49.4% |
| `japanese` | 778 | 46.4% |
| `invariant-shape` | 32 | 1.9% |
| `web-search` | 16 | 1% |
| `environment` | 4 | 0.2% |
| `reference-repos` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `project/conventions` | 1 | 0.1% |

## Last year

2,226 sessions.

**Ran to an end without a report:** 558 of 2,170 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,991,395,212 tokens** over 2,604 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.5% of that prompt was served from cache**, over the 2,578 of 2,604 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 650,288 | 3,460,631 | 11,772,980 | 73,718,100 | 3,991,395,212 |
| messages per session | 86 | 236 | 400 | 731 | 247,397 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 803 | 36.1% |
| `engineer` | 748 | 33.6% |
| `atomaton` | 583 | 26.2% |
| `architect` | 84 | 3.8% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,646 | 1,111 | 654 | 2.5% |
| `read` | 27,451 | 277 | 19 | 1% |
| `grep` | 15,919 | 417 | 46 | 2.6% |
| `edit` | 8,053 | 179 | 1 | 2.2% |
| `fetch` | 2,522 | 201 | 1 | 8% |
| `get_issue_comments` | 1,778 | 15 | 14 | 0.8% |
| `load_skill` | 1,775 | 24 | 3 | 1.4% |
| `check_merge_readiness` | 1,746 | 43 | 1 | 2.5% |
| `get_pr` | 1,619 | 23 | 5 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,526 | 63 | 0 | 4.1% |
| `get_issue` | 1,498 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,490 | 129 | 2 | 8.7% |
| `create_pr` | 1,169 | 254 | 3 | 21.7% |
| `list` | 1,018 | 12 | 0 | 1.2% |
| `write` | 1,002 | 15 | 0 | 1.5% |
| `glob` | 953 | 4 | 2 | 0.4% |
| `get_branch` | 920 | 11 | 0 | 1.2% |
| `get_pr_diff` | 874 | 6 | 0 | 0.7% |
| `request_close_issue` | 712 | 9 | 0 | 1.3% |
| `search_issues` | 625 | 1 | 3 | 0.2% |
| `merge_pr` | 594 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 573 | 1 | 0 | 0.2% |
| `search_code` | 466 | 0 | 2 | 0% |
| `merge_base_into_branch` | 386 | 87 | 9 | 22.5% |
| `create_sub_issue` | 338 | 12 | 2 | 3.6% |
| `update_pr` | 336 | 26 | 0 | 7.7% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `delegate` | 315 | 3 | 0 | 1% |
| `list_workflow_runs` | 290 | 12 | 0 | 4.1% |
| `launch_sub_agent` | 226 | 20 | 1 | 8.8% |
| `list_prs` | 225 | 0 | 4 | 0% |
| `get_job_log` | 224 | 9 | 1 | 4% |
| `get_workflow_run` | 217 | 6 | 3 | 2.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `create_root_issue` | 150 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 135 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 114 | 3 | 0 | 2.6% |
| `delegate_readonly_large` | 101 | 0 | 3 | 0% |
| `sync_branch` | 80 | 29 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 59 | 2 | 0 | 3.4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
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
| `other` | 32,222 | 73.8% |
| `edit` | 4,663 | 10.7% |
| `search` | 3,423 | 7.8% |
| `open` | 1,927 | 4.4% |
| `verify` | 1,411 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 827 | 41.7% |
| `japanese` | 778 | 39.2% |
| `project/conventions` | 241 | 12.1% |
| `writing/japanese` | 33 | 1.7% |
| `invariant-shape` | 32 | 1.6% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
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

2,349 sessions.

**Ran to an end without a report:** 558 of 2,170 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,991,395,212 tokens** over 2,604 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.5% of that prompt was served from cache**, over the 2,578 of 2,604 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 650,288 | 3,460,631 | 11,772,980 | 73,718,100 | 3,991,395,212 |
| messages per session | 80 | 234 | 398 | 731 | 247,909 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 837 | 35.6% |
| `reviewer` | 812 | 34.6% |
| `atomaton` | 607 | 25.8% |
| `architect` | 84 | 3.6% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,646 | 1,111 | 654 | 2.5% |
| `read` | 27,451 | 277 | 19 | 1% |
| `grep` | 15,919 | 417 | 46 | 2.6% |
| `edit` | 8,053 | 179 | 1 | 2.2% |
| `fetch` | 2,522 | 201 | 1 | 8% |
| `get_issue_comments` | 1,778 | 15 | 14 | 0.8% |
| `load_skill` | 1,775 | 24 | 3 | 1.4% |
| `check_merge_readiness` | 1,746 | 43 | 1 | 2.5% |
| `get_pr` | 1,619 | 23 | 5 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,526 | 63 | 0 | 4.1% |
| `get_issue` | 1,498 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,490 | 129 | 2 | 8.7% |
| `create_pr` | 1,169 | 254 | 3 | 21.7% |
| `list` | 1,018 | 12 | 0 | 1.2% |
| `write` | 1,002 | 15 | 0 | 1.5% |
| `glob` | 953 | 4 | 2 | 0.4% |
| `get_branch` | 920 | 11 | 0 | 1.2% |
| `get_pr_diff` | 874 | 6 | 0 | 0.7% |
| `request_close_issue` | 712 | 9 | 0 | 1.3% |
| `search_issues` | 625 | 1 | 3 | 0.2% |
| `merge_pr` | 594 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 573 | 1 | 0 | 0.2% |
| `search_code` | 466 | 0 | 2 | 0% |
| `merge_base_into_branch` | 386 | 87 | 9 | 22.5% |
| `create_sub_issue` | 338 | 12 | 2 | 3.6% |
| `update_pr` | 336 | 26 | 0 | 7.7% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `delegate` | 315 | 3 | 0 | 1% |
| `list_workflow_runs` | 290 | 12 | 0 | 4.1% |
| `launch_sub_agent` | 226 | 20 | 1 | 8.8% |
| `list_prs` | 225 | 0 | 4 | 0% |
| `get_job_log` | 224 | 9 | 1 | 4% |
| `get_workflow_run` | 217 | 6 | 3 | 2.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `create_root_issue` | 150 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 135 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 114 | 3 | 0 | 2.6% |
| `delegate_readonly_large` | 101 | 0 | 3 | 0% |
| `sync_branch` | 80 | 29 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 59 | 2 | 0 | 3.4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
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
| `other` | 32,222 | 73.8% |
| `edit` | 4,663 | 10.7% |
| `search` | 3,423 | 7.8% |
| `open` | 1,927 | 4.4% |
| `verify` | 1,411 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 827 | 41.7% |
| `japanese` | 778 | 39.2% |
| `project/conventions` | 241 | 12.1% |
| `writing/japanese` | 33 | 1.7% |
| `invariant-shape` | 32 | 1.6% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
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
| 2026-12-23 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-23 | `github` | 8 | 3 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-23 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-23 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-23 | `search` | 2 | 2 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |
| 2026-12-23 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push d2ff9a3f12a9 to refs/heads/atomaton- |
| 2026-12-23 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |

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

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Check** | (all) | 3781 |
| Atomaton Check | `run list` | 1382 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 987 |
| Atomaton Check | `api graphql` | 305 |
| Atomaton Check | `issue list` | 231 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 204 |
| Atomaton Check | `api repos/:repo/issues/:n` | 198 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 88 |
| Atomaton Check | `pr list` | 88 |
| Atomaton Check | `api repos/:repo/collaborators` | 77 |
| Atomaton Check | `issue create` | 77 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 22 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 22 |
| Atomaton Check | `workflow run` | 22 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 11 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 11 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 11 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 11 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 11 |
| Atomaton Check | `issue close` | 11 |
| Atomaton Check | `issue comment` | 11 |
| Atomaton Check | `api repos/:repo/releases/latest` | 1 |
| **Atomaton Validate PR** | (all) | 2346 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1968 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 76 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 53 |
| Atomaton Validate PR | `pr view` | 52 |
| Atomaton Validate PR | `run list` | 36 |
| Atomaton Validate PR | `api graphql` | 25 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 24 |
| Atomaton Validate PR | `workflow run` | 18 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 15 |
| Atomaton Validate PR | `workflow view` | 10 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 9 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Validate PR | `issue comment` | 7 |
| Atomaton Validate PR | `release download` | 6 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Validate PR | `label create` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/4018746324fb5ce811dcbc71d99d99406683f778/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/4fa59378fc467014cccf470a5ab95cf9d111a143/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/58e88e1f50e1265fdd1514cebd5317a6485d0e80/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/65d2f59630efcf5a297f137a8febdee1ef8e3568/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/129b0ca2fea6d7db2fdec86dd48924e63147d23e...07fd4947dda44ebdd00ea98a018b5106f37a338a` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b82b9a099310a73313273e7c64bb57f88cba77b6...e6cc76a10c7636413d8f5b5555b3ae9a07aa2662` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/f6ea6e32dfc89afd8de2124c2f954d4ef813cdd7...3d1c68cb83df37c33bda6ee84a25b122f78c642b` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2196` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/012994b02d8a6d79bce2036b302f1d0bdc935ade/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/15adcf8bc250c4b3019cec2a0e814bc65f821fee/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/27079bc8d06abac591d1ea0cddddfe431a2ea9cc/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2b60833f3dbf00c51df68b4570c6e41745ca131a/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/3fd469b00b07e876800e0ed2342c74c699079500/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/76cbf18e74ca0645bd6297380ee76176a0e65104/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/9165511cab5ba8f4c50098ea36ee224bb70f52af/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/b8d003922471da315319900b09cb5de5d1ad50df/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/cced66f278f6370fcdc38d798d13347c050e000d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/d2e319b1d302c882dba040a5a901597aad7dbf6b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/dd49aca3748d3e596b2110c90d92cbba087163b4/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...76cbf18e74ca0645bd6297380ee76176a0e65104` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b82b9a099310a73313273e7c64bb57f88cba77b6...27079bc8d06abac591d1ea0cddddfe431a2ea9cc` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/f6ea6e32dfc89afd8de2124c2f954d4ef813cdd7...9165511cab5ba8f4c50098ea36ee224bb70f52af` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| **Atomaton Runner** | (all) | 1235 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 227 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 201 |
| Atomaton Runner | `api graphql` | 199 |
| Atomaton Runner | `run list` | 125 |
| Atomaton Runner | `pr view` | 104 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 43 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 37 |
| Atomaton Runner | `api rate_limit` | 26 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 26 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 19 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 19 |
| Atomaton Runner | `label create` | 19 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 17 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 15 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 15 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 13 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 13 |
| Atomaton Runner | `pr list` | 13 |
| Atomaton Runner | `api repos/:repo/collaborators` | 12 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 9 |
| Atomaton Runner | `api repos/:repo/commits/5c911272ea934dccac469cf76787a4315ecd2aca/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/c25e8e131bb762643ececfb95dc00a966ac9f9ba/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 6 |
| Atomaton Runner | `workflow run` | 6 |
| Atomaton Runner | `api repos/:repo/commits/27079bc8d06abac591d1ea0cddddfe431a2ea9cc/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/76cbf18e74ca0645bd6297380ee76176a0e65104/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/9165511cab5ba8f4c50098ea36ee224bb70f52af/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/58e88e1f50e1265fdd1514cebd5317a6485d0e80/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/97ccae635412d43174c31a91cc7d30936eaafd97/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/ed6a16bde3c9954f40189400959e9a8b165d2ff2/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/d2e319b1d302c882dba040a5a901597aad7dbf6b/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 3 |
| Atomaton Runner | `api repos/:repo/pulls` | 3 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...27079bc8d06abac591d1ea0cddddfe431a2ea9cc` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...58e88e1f50e1265fdd1514cebd5317a6485d0e80` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...5c911272ea934dccac469cf76787a4315ecd2aca` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...76cbf18e74ca0645bd6297380ee76176a0e65104` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...9165511cab5ba8f4c50098ea36ee224bb70f52af` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...97ccae635412d43174c31a91cc7d30936eaafd97` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...c25e8e131bb762643ececfb95dc00a966ac9f9ba` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |
| Atomaton Runner | `api repos/:repo/commits/f23b3b3a60a9d2b6a31f6e70c7ecdcdda859423b/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...ed6a16bde3c9954f40189400959e9a8b165d2ff2` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2141` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2196` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| **Atomaton Patrol** | (all) | 911 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 361 |
| Atomaton Patrol | `api graphql` | 169 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 135 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 95 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 28 |
| Atomaton Patrol | `pr view` | 19 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 9 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 9 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 8 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 7 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 7 |
| Atomaton Patrol | `label create` | 7 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 6 |
| Atomaton Patrol | `run list` | 6 |
| Atomaton Patrol | `api repos/:repo/issues` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/2356e613115db59a1f91606e1d9ea3def3bd9dc3/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/4018746324fb5ce811dcbc71d99d99406683f778/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/4319968f487f4893ebe3008e3a4d6013c226a819/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/4fa59378fc467014cccf470a5ab95cf9d111a143/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/58e88e1f50e1265fdd1514cebd5317a6485d0e80/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/5fbe97ea615f7e99981ccc12a00ad1bfcde4ed19/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/611cdbd95efb8915cb7defdd3ae3dc265c5a9c3c/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/65d2f59630efcf5a297f137a8febdee1ef8e3568/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/bdbffce0783c5b7f79100e4a9a2df59933452811/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/d2e319b1d302c882dba040a5a901597aad7dbf6b/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/dd49aca3748d3e596b2110c90d92cbba087163b4/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/f8b4511f392081d7037679aaffd362f3d34446e2/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-2076...5fbe97ea615f7e99981ccc12a00ad1bfcde4ed19` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-2183...4319968f487f4893ebe3008e3a4d6013c226a819` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...2356e613115db59a1f91606e1d9ea3def3bd9dc3` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...4018746324fb5ce811dcbc71d99d99406683f778` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...611cdbd95efb8915cb7defdd3ae3dc265c5a9c3c` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...bdbffce0783c5b7f79100e4a9a2df59933452811` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...f8b4511f392081d7037679aaffd362f3d34446e2` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2076` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2196` | 1 |
| **Atomaton Run Watch** | (all) | 221 |
| Atomaton Run Watch | `run list` | 56 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 41 |
| Atomaton Run Watch | `api rate_limit` | 36 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 34 |
| Atomaton Run Watch | `api graphql` | 22 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 7 |
| Atomaton Run Watch | `label create` | 7 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton Run Watch | `pr view` | 4 |
| Atomaton Run Watch | `api repos/:repo/commits/07fd4947dda44ebdd00ea98a018b5106f37a338a/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/3d1c68cb83df37c33bda6ee84a25b122f78c642b/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/e6cc76a10c7636413d8f5b5555b3ae9a07aa2662/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/f8b4511f392081d7037679aaffd362f3d34446e2/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Manual Comment** | (all) | 183 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 46 |
| Atomaton Manual Comment | `run list` | 31 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 23 |
| Atomaton Manual Comment | `api graphql` | 20 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 16 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 15 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Manual Comment | `pr view` | 3 |
| Atomaton Manual Comment | `workflow run` | 3 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1911` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| **Atomaton PR Closed** | (all) | 30 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 8 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 7 |
| Atomaton PR Closed | `api graphql` | 4 |
| Atomaton PR Closed | `pr view` | 4 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/15adcf8bc250c4b3019cec2a0e814bc65f821fee/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/ed6a16bde3c9954f40189400959e9a8b165d2ff2/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `issue comment` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Entry** | (all) | 10 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 7 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| **Atomaton PR Entry** | (all) | 5 |
| Atomaton PR Entry | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton PR Entry | `pr view` | 1 |
| Atomaton PR Entry | `run list` | 1 |
| Atomaton PR Entry | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 4 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/11858aab89fc25532d1afd349e1520fefbb1c780...6e3c47c0d436fcc9e7bdd001cb5d6a6a2990c3f8` | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy Entry** | (all) | 0 |

Total: 8726 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 10:00 | 118 | 11902 | Atomaton Validate PR: 2573, Atomaton Check: 5796, Atomaton Runner: 2791, Atomaton New Release: 2, Atomaton Patrol: 223, Atomaton Manual Comment: 219, Atomaton Entry: 92, Atomaton Run Watch: 136, Atomaton PR Entry: 10, Atomaton PR Closed: 32, Atomaton Sub-Issue Closed: 24, Atomaton Deploy: 3, Atomaton Deploy Entry: 1 |
| 2026-12-23 11:00 | 153 | 11467 | Atomaton Validate PR: 1549, Atomaton Run Watch: 401, Atomaton Manual Comment: 429, Atomaton Sub-Issue Closed: 156, Atomaton PR Closed: 48, Atomaton Deploy: 27, Atomaton Check: 5829, Atomaton Deploy Entry: 3, Atomaton Patrol: 261, Atomaton Runner: 2737, Atomaton New Release: 3, Atomaton Update: 18, Atomaton PR Entry: 6 |
| 2026-12-23 12:00 | 123 | 11898 | Atomaton Validate PR: 2346, Atomaton Runner: 2917, Atomaton Check: 5802, Atomaton Patrol: 209, Atomaton Manual Comment: 212, Atomaton Run Watch: 236, Atomaton Sub-Issue Closed: 133, Atomaton PR Closed: 26, Atomaton Deploy: 4, Atomaton New Release: 2, Atomaton Deploy Entry: 1, Atomaton PR Entry: 10 |
| 2026-12-23 13:00 | 128 | 9563 | Atomaton Validate PR: 1335, Atomaton Runner: 2418, Atomaton Check: 4561, Atomaton PR Entry: 12, Atomaton Deploy Entry: 1, Atomaton Deploy: 10, Atomaton Patrol: 212, Atomaton Manual Comment: 283, Atomaton Run Watch: 400, Atomaton Sub-Issue Closed: 123, Atomaton New Release: 2, Atomaton Entry: 184, Atomaton PR Closed: 22 |
| 2026-12-23 14:00 | 149 | 13033 | Atomaton Validate PR: 1365, Atomaton Run Watch: 347, Atomaton Manual Comment: 283, Atomaton PR Closed: 41, Atomaton Check: 6850, Atomaton Runner: 3152, Atomaton Deploy: 8, Atomaton Deploy Entry: 2, Atomaton Patrol: 974, Atomaton Entry: 4, Atomaton PR Entry: 5, Atomaton New Release: 2 |
| 2026-12-23 15:00 | 29 | 2348 | Atomaton Validate PR: 1708, Atomaton Runner: 391, Atomaton Manual Comment: 29, Atomaton Patrol: 109, Atomaton Run Watch: 96, Atomaton PR Closed: 9, Atomaton Entry: 6 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51363221248#1** |  |  | 103 | 82 |
| 51363221248 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51363221248 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51363221248 | Atomaton Runner / run | `api graphql` | 13 |  |
| 51363221248 | Atomaton Runner / run | `run list` | 12 |  |
| 51363221248 | Atomaton Runner / run | `pr view` | 11 |  |
| 51363221248 | Atomaton Runner / run | `api repos/:repo/commits/27079bc8d06abac591d1ea0cddddfe431a2ea9cc/check-runs` | 5 |  |
| 51363221248 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51363221248 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51363221248 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51363221248 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51363221248 | Atomaton Runner / run | `api repos/:repo/compare/main...27079bc8d06abac591d1ea0cddddfe431a2ea9cc` | 2 |  |
| 51363221248 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51363221248 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51363221248 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51363221248 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51363221248 | Atomaton Runner / run | `label create` | 2 |  |
| 51363221248 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51363221248 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51363221248 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51363221248 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51363221248 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51363221248 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51363221248 | Atomaton Runner / run | `pr list` | 1 |  |
| **51363244252#1** |  |  | 115 | 86 |
| 51363244252 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |
| 51363244252 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51363244252 | Atomaton Runner / run | `api graphql` | 14 |  |
| 51363244252 | Atomaton Runner / run | `run list` | 12 |  |
| 51363244252 | Atomaton Runner / run | `pr view` | 11 |  |
| 51363244252 | Atomaton Runner / run | `api repos/:repo/commits/76cbf18e74ca0645bd6297380ee76176a0e65104/check-runs` | 5 |  |
| 51363244252 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51363244252 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51363244252 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51363244252 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51363244252 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51363244252 | Atomaton Runner / run | `api repos/:repo/compare/main...76cbf18e74ca0645bd6297380ee76176a0e65104` | 2 |  |
| 51363244252 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51363244252 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51363244252 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51363244252 | Atomaton Runner / run | `label create` | 2 |  |
| 51363244252 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51363244252 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51363244252 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51363244252 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51363244252 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51363244252 | Atomaton Runner / run | `issue comment` | 1 |  |
| 51363244252 | Atomaton Runner / run | `pr list` | 1 |  |
| 51363244252 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51363239836#1** |  |  | 112 | 105 |
| 51363239836 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 21 |  |
| 51363239836 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51363239836 | Atomaton Runner / run | `api graphql` | 14 |  |
| 51363239836 | Atomaton Runner / run | `run list` | 12 |  |
| 51363239836 | Atomaton Runner / run | `pr view` | 11 |  |
| 51363239836 | Atomaton Runner / run | `api repos/:repo/commits/9165511cab5ba8f4c50098ea36ee224bb70f52af/check-runs` | 5 |  |
| 51363239836 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51363239836 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51363239836 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51363239836 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51363239836 | Atomaton Runner / run | `api repos/:repo/compare/main...9165511cab5ba8f4c50098ea36ee224bb70f52af` | 2 |  |
| 51363239836 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51363239836 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51363239836 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51363239836 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51363239836 | Atomaton Runner / run | `label create` | 2 |  |
| 51363239836 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51363239836 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51363239836 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51363239836 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51363239836 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51363239836 | Atomaton Runner / run | `pr list` | 1 |  |
| 51363239836 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51364615374#1** |  |  | 18 |  |
| 51364615374 | Atomaton Manual Comment / parse | `run list` | 8 |  |
| 51364615374 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51364615374 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51364615374 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51364615374 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |
| **51364669678#1** |  |  | 109 | 100 |
| 51364669678 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 32 |  |
| 51364669678 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |
| 51364669678 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51364669678 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| 51364669678 | Atomaton Patrol / dashboard | `api graphql` | 68 |  |
| 51364669678 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |
| **51364743067#1** |  |  | 25 | 11 |
| 51364743067 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51364743067 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51364743067 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51364743067 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51364743067 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51364743067 | Atomaton Run Watch / watch | `api repos/:repo/commits/f8b4511f392081d7037679aaffd362f3d34446e2/check-runs` | 1 |  |
| 51364743067 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51364743067 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51364743067 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51364743067 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51364743067 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51365103347#1** |  |  | 9 |  |
| 51365103347 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51365103347 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |
| 51365103347 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51365103347 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/15adcf8bc250c4b3019cec2a0e814bc65f821fee/check-runs` | 1 |  |
| 51365103347 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51365103347 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |
| 51365103347 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |
| 51365103347 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51365588106#1** |  |  | 11 |  |
| 51365588106 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51365588106 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51365588106 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51365588106 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51365588106 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| **51365614336#1** |  |  | 3 |  |
| 51365614336 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |
| 51365614336 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| **51366152540#1** |  |  | 25 | 24 |
| 51366152540 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51366152540 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51366152540 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51366152540 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51366152540 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51366152540 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51366152540 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51366152540 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51366152540 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51366695931#1** |  |  | 3 |  |
| 51366695931 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |
| 51366695931 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| **51365890458#1** |  |  | 0 |  |
| **51364803985#1** |  |  | 79 |  |
| 51364803985 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 55 |  |
| 51364803985 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51364803985 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51364803985 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51364803985 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51364803985 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51364803985 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51364803985 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51364803985 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51364803985 | Atomaton Validate PR / validate | `api repos/:repo/commits/3fd469b00b07e876800e0ed2342c74c699079500/check-runs` | 1 |  |
| 51364803985 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51364803985 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51367261843#1** |  |  | 0 |  |
| **51367570420#1** |  |  | 23 | 6 |
| 51367570420 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51367570420 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51367570420 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51367570420 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51367570420 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51367570420 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51367570420 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51365216585#1** |  |  | 78 |  |
| 51365216585 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 64 |  |
| 51365216585 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51365216585 | Atomaton Validate PR / validate | `issue comment` | 2 |  |
| 51365216585 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51365216585 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51365216585 | Atomaton Validate PR / validate | `api repos/:repo/commits/cced66f278f6370fcdc38d798d13347c050e000d/check-runs` | 1 |  |
| 51365216585 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |
| 51365216585 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51365216585 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| 51365216585 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51368438453#1** |  |  | 23 | 5 |
| 51368438453 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51368438453 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51368438453 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51368438453 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51368438453 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51368438453 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51368438453 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51365811797#1** |  |  | 73 |  |
| 51365811797 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 55 |  |
| 51365811797 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51365811797 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51365811797 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51365811797 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51365811797 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51365811797 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51365811797 | Atomaton Validate PR / validate | `api repos/:repo/commits/2b60833f3dbf00c51df68b4570c6e41745ca131a/check-runs` | 1 |  |
| 51365811797 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51365811797 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51366622557#1** |  |  | 46 |  |
| 51366622557 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 35 |  |
| 51366622557 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51366622557 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51366622557 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |
| 51366622557 | Atomaton Validate PR / validate | `api repos/:repo/commits/65d2f59630efcf5a297f137a8febdee1ef8e3568/check-runs` | 1 |  |
| 51366622557 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |
| 51366622557 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51366622557 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| **51365956611#1** |  |  | 67 |  |
| 51365956611 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 55 |  |
| 51365956611 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51365956611 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51365956611 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51365956611 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51365956611 | Atomaton Validate PR / validate | `api repos/:repo/commits/b8d003922471da315319900b09cb5de5d1ad50df/check-runs` | 1 |  |
| 51365956611 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |
| 51365956611 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2196` | 1 |  |
| 51365956611 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| 51365956611 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
