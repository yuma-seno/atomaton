# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,895 | 1.1% | 41 | 4,724 | 6 | 7.8 |
| Last 30 days | 4,462 | 3% | 93 | 5,108 | 9 | 10.0 |
| Last year | 5,291 | 3.9% | 118 | 10,246 | 10 | 11.1 |
| All time | 5,291 | 3.9% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,086 |
| `failed` | 154 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

776 sessions.

**Ran to an end without a report:** 173 of 772 sessions whose last run the core recorded as `completed` — 22.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**618,399,194 tokens** over 1,082 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91% of that prompt was served from cache**, over the 1,059 of 1,082 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 326,224 | 1,291,066 | 3,600,761 | 9,592,390 | 618,399,194 |
| messages per session | 48 | 132 | 258 | 345 | 48,907 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 258 | 33.2% |
| `reviewer` | 254 | 32.7% |
| `atomaton` | 196 | 25.3% |
| `architect` | 68 | 8.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,550 | 293 | 103 | 4.5% |
| `read` | 3,420 | 99 | 2 | 2.9% |
| `grep` | 2,338 | 200 | 7 | 8.6% |
| `edit` | 706 | 17 | 0 | 2.4% |
| `check_merge_readiness` | 680 | 33 | 1 | 4.9% |
| `commit_and_push` | 508 | 62 | 1 | 12.2% |
| `create_pr` | 444 | 135 | 2 | 30.4% |
| `load_skill` | 424 | 14 | 2 | 3.3% |
| `get_issue_comments` | 411 | 14 | 2 | 3.4% |
| `get_issue` | 299 | 3 | 0 | 1% |
| `list_workflow_runs` | 292 | 12 | 0 | 4.1% |
| `merge_base_into_branch` | 289 | 75 | 9 | 26% |
| `get_pr` | 256 | 8 | 2 | 3.1% |
| `search_issues` | 236 | 0 | 0 | 0% |
| `get_job_log` | 228 | 10 | 1 | 4.4% |
| `delegate` | 223 | 1 | 0 | 0.4% |
| `get_pr_diff` | 220 | 2 | 0 | 0.9% |
| `request_close_issue` | 220 | 4 | 0 | 1.8% |
| `get_workflow_run` | 218 | 6 | 3 | 2.8% |
| `merge_pr` | 184 | 2 | 0 | 1.1% |
| `fetch` | 151 | 7 | 0 | 4.6% |
| `search_code` | 149 | 0 | 0 | 0% |
| `create_sub_issue` | 147 | 7 | 1 | 4.8% |
| `get_check_runs` | 146 | 11 | 0 | 7.5% |
| `get_branch` | 137 | 7 | 0 | 5.1% |
| `write` | 135 | 3 | 0 | 2.2% |
| `update_pr` | 111 | 6 | 0 | 5.4% |
| `glob` | 110 | 3 | 0 | 2.7% |
| `launch_sub_agent` | 100 | 16 | 1 | 16% |
| `create_root_issue` | 72 | 1 | 0 | 1.4% |
| `delegate_large` | 72 | 0 | 0 | 0% |
| `delegate_readonly_large` | 68 | 0 | 0 | 0% |
| `list` | 64 | 3 | 0 | 4.7% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `list_prs` | 38 | 0 | 0 | 0% |
| `get_pr_reviews` | 32 | 0 | 0 | 0% |
| `reload_environment` | 31 | 7 | 0 | 22.6% |
| `sync_branch` | 20 | 3 | 0 | 15% |
| `list_issues` | 13 | 0 | 0 | 0% |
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
| `other` | 4,547 | 69.4% |
| `edit` | 1,014 | 15.5% |
| `open` | 490 | 7.5% |
| `search` | 347 | 5.3% |
| `verify` | 152 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 257 | 60.6% |
| `conventions` | 146 | 34.4% |
| `invariant-shape` | 16 | 3.8% |
| `reference-repos` | 2 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,911 sessions.

**Ran to an end without a report:** 499 of 1,868 sessions whose last run the core recorded as `completed` — 26.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,864,516,534 tokens** over 2,209 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the 2,185 of 2,209 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,522 | 3,048,366 | 9,427,728 | 35,882,108 | 2,864,516,534 |
| messages per session | 79 | 222 | 340 | 598 | 194,403 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 670 | 35.1% |
| `engineer` | 642 | 33.6% |
| `atomaton` | 507 | 26.5% |
| `architect` | 84 | 4.4% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 35,142 | 940 | 531 | 2.7% |
| `read` | 21,016 | 244 | 19 | 1.2% |
| `grep` | 10,982 | 306 | 26 | 2.8% |
| `edit` | 5,823 | 141 | 1 | 2.4% |
| `load_skill` | 1,683 | 15 | 3 | 0.9% |
| `check_merge_readiness` | 1,528 | 43 | 1 | 2.8% |
| `fetch` | 1,467 | 103 | 1 | 7% |
| `get_issue_comments` | 1,428 | 15 | 4 | 1.1% |
| `commit_and_push` | 1,283 | 119 | 2 | 9.3% |
| `get_pr` | 1,257 | 14 | 5 | 1.1% |
| `get_check_runs` | 1,172 | 50 | 0 | 4.3% |
| `get_issue` | 1,143 | 4 | 2 | 0.3% |
| `create_pr` | 988 | 196 | 3 | 19.8% |
| `write` | 797 | 13 | 0 | 1.6% |
| `get_pr_diff` | 732 | 3 | 0 | 0.4% |
| `get_branch` | 707 | 11 | 0 | 1.6% |
| `list` | 627 | 7 | 0 | 1.1% |
| `glob` | 624 | 3 | 1 | 0.5% |
| `request_close_issue` | 602 | 8 | 0 | 1.3% |
| `merge_pr` | 523 | 4 | 0 | 0.8% |
| `search_issues` | 504 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 482 | 1 | 0 | 0.2% |
| `search_code` | 415 | 0 | 2 | 0% |
| `merge_base_into_branch` | 382 | 87 | 9 | 22.8% |
| `update_pr` | 336 | 26 | 0 | 7.7% |
| `create_sub_issue` | 318 | 12 | 2 | 3.8% |
| `list_workflow_runs` | 292 | 12 | 0 | 4.1% |
| `delegate` | 286 | 3 | 0 | 1% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `get_job_log` | 228 | 10 | 1 | 4.4% |
| `get_workflow_run` | 218 | 6 | 3 | 2.8% |
| `launch_sub_agent` | 201 | 18 | 1 | 9% |
| `list_prs` | 157 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `create_root_issue` | 118 | 2 | 0 | 1.7% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `delegate_large` | 106 | 3 | 0 | 2.8% |
| `delegate_readonly` | 106 | 0 | 0 | 0% |
| `delegate_readonly_large` | 96 | 0 | 0 | 0% |
| `sync_branch` | 64 | 22 | 0 | 34.4% |
| `list_issues` | 44 | 2 | 0 | 4.5% |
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
| `other` | 25,433 | 72.4% |
| `edit` | 3,994 | 11.4% |
| `search` | 2,890 | 8.2% |
| `open` | 1,661 | 4.7% |
| `verify` | 1,164 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 828 | 49.2% |
| `japanese` | 785 | 46.6% |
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

2,232 sessions.

**Ran to an end without a report:** 560 of 2,176 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,998,758,999 tokens** over 2,617 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.5% of that prompt was served from cache**, over the 2,591 of 2,617 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 646,518 | 3,445,983 | 11,772,980 | 73,718,100 | 3,998,758,999 |
| messages per session | 86 | 236 | 400 | 731 | 247,778 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 804 | 36% |
| `engineer` | 748 | 33.5% |
| `atomaton` | 587 | 26.3% |
| `architect` | 85 | 3.8% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,672 | 1,112 | 654 | 2.5% |
| `read` | 27,487 | 278 | 19 | 1% |
| `grep` | 15,952 | 418 | 46 | 2.6% |
| `edit` | 8,053 | 179 | 1 | 2.2% |
| `fetch` | 2,523 | 201 | 1 | 8% |
| `get_issue_comments` | 1,789 | 15 | 14 | 0.8% |
| `load_skill` | 1,783 | 24 | 3 | 1.3% |
| `check_merge_readiness` | 1,749 | 43 | 1 | 2.5% |
| `get_pr` | 1,621 | 23 | 5 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,526 | 63 | 0 | 4.1% |
| `get_issue` | 1,508 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,490 | 129 | 2 | 8.7% |
| `create_pr` | 1,169 | 254 | 3 | 21.7% |
| `list` | 1,018 | 12 | 0 | 1.2% |
| `write` | 1,002 | 15 | 0 | 1.5% |
| `glob` | 955 | 4 | 2 | 0.4% |
| `get_branch` | 920 | 11 | 0 | 1.2% |
| `get_pr_diff` | 875 | 6 | 0 | 0.7% |
| `request_close_issue` | 713 | 9 | 0 | 1.3% |
| `search_issues` | 638 | 1 | 3 | 0.2% |
| `merge_pr` | 594 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 573 | 1 | 0 | 0.2% |
| `search_code` | 467 | 0 | 2 | 0% |
| `merge_base_into_branch` | 387 | 87 | 9 | 22.5% |
| `create_sub_issue` | 340 | 12 | 2 | 3.5% |
| `update_pr` | 336 | 26 | 0 | 7.7% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `delegate` | 315 | 3 | 0 | 1% |
| `list_workflow_runs` | 292 | 12 | 0 | 4.1% |
| `get_job_log` | 228 | 10 | 1 | 4.4% |
| `launch_sub_agent` | 227 | 20 | 1 | 8.8% |
| `list_prs` | 225 | 0 | 4 | 0% |
| `get_workflow_run` | 218 | 6 | 3 | 2.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `create_root_issue` | 153 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 135 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 114 | 3 | 0 | 2.6% |
| `delegate_readonly_large` | 103 | 0 | 3 | 0% |
| `sync_branch` | 80 | 29 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 61 | 2 | 0 | 3.3% |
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
| `other` | 32,235 | 73.8% |
| `edit` | 4,665 | 10.7% |
| `search` | 3,427 | 7.8% |
| `open` | 1,934 | 4.4% |
| `verify` | 1,411 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 828 | 41.5% |
| `japanese` | 785 | 39.4% |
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

2,355 sessions.

**Ran to an end without a report:** 560 of 2,176 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,998,758,999 tokens** over 2,617 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.5% of that prompt was served from cache**, over the 2,591 of 2,617 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 646,518 | 3,445,983 | 11,772,980 | 73,718,100 | 3,998,758,999 |
| messages per session | 80 | 233 | 398 | 731 | 248,290 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 837 | 35.5% |
| `reviewer` | 813 | 34.5% |
| `atomaton` | 611 | 25.9% |
| `architect` | 85 | 3.6% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,672 | 1,112 | 654 | 2.5% |
| `read` | 27,487 | 278 | 19 | 1% |
| `grep` | 15,952 | 418 | 46 | 2.6% |
| `edit` | 8,053 | 179 | 1 | 2.2% |
| `fetch` | 2,523 | 201 | 1 | 8% |
| `get_issue_comments` | 1,789 | 15 | 14 | 0.8% |
| `load_skill` | 1,783 | 24 | 3 | 1.3% |
| `check_merge_readiness` | 1,749 | 43 | 1 | 2.5% |
| `get_pr` | 1,621 | 23 | 5 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,526 | 63 | 0 | 4.1% |
| `get_issue` | 1,508 | 18 | 7 | 1.2% |
| `commit_and_push` | 1,490 | 129 | 2 | 8.7% |
| `create_pr` | 1,169 | 254 | 3 | 21.7% |
| `list` | 1,018 | 12 | 0 | 1.2% |
| `write` | 1,002 | 15 | 0 | 1.5% |
| `glob` | 955 | 4 | 2 | 0.4% |
| `get_branch` | 920 | 11 | 0 | 1.2% |
| `get_pr_diff` | 875 | 6 | 0 | 0.7% |
| `request_close_issue` | 713 | 9 | 0 | 1.3% |
| `search_issues` | 638 | 1 | 3 | 0.2% |
| `merge_pr` | 594 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 573 | 1 | 0 | 0.2% |
| `search_code` | 467 | 0 | 2 | 0% |
| `merge_base_into_branch` | 387 | 87 | 9 | 22.5% |
| `create_sub_issue` | 340 | 12 | 2 | 3.5% |
| `update_pr` | 336 | 26 | 0 | 7.7% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `delegate` | 315 | 3 | 0 | 1% |
| `list_workflow_runs` | 292 | 12 | 0 | 4.1% |
| `get_job_log` | 228 | 10 | 1 | 4.4% |
| `launch_sub_agent` | 227 | 20 | 1 | 8.8% |
| `list_prs` | 225 | 0 | 4 | 0% |
| `get_workflow_run` | 218 | 6 | 3 | 2.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `create_root_issue` | 153 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 135 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 114 | 3 | 0 | 2.6% |
| `delegate_readonly_large` | 103 | 0 | 3 | 0% |
| `sync_branch` | 80 | 29 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 61 | 2 | 0 | 3.3% |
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
| `other` | 32,235 | 73.8% |
| `edit` | 4,665 | 10.7% |
| `search` | 3,427 | 7.8% |
| `open` | 1,934 | 4.4% |
| `verify` | 1,411 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 828 | 41.5% |
| `japanese` | 785 | 39.4% |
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
| **Atomaton Check** | (all) | 4970 |
| Atomaton Check | `run list` | 1868 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1267 |
| Atomaton Check | `api graphql` | 410 |
| Atomaton Check | `issue list` | 294 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 276 |
| Atomaton Check | `api repos/:repo/issues/:n` | 252 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 112 |
| Atomaton Check | `pr list` | 112 |
| Atomaton Check | `api repos/:repo/collaborators` | 98 |
| Atomaton Check | `issue create` | 98 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 28 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 28 |
| Atomaton Check | `workflow run` | 28 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 14 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 14 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 14 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 14 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 14 |
| Atomaton Check | `issue close` | 14 |
| Atomaton Check | `issue comment` | 14 |
| Atomaton Check | `api repos/:repo/releases/latest` | 1 |
| **Atomaton Validate PR** | (all) | 2480 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2054 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 88 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 61 |
| Atomaton Validate PR | `pr view` | 56 |
| Atomaton Validate PR | `run list` | 44 |
| Atomaton Validate PR | `api graphql` | 31 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 26 |
| Atomaton Validate PR | `workflow run` | 20 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 17 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 11 |
| Atomaton Validate PR | `workflow view` | 10 |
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
| Atomaton Validate PR | `api repos/:repo/commits/2a640fc12e3ab8fc5f28a6e2948518e07ad63c41/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2b60833f3dbf00c51df68b4570c6e41745ca131a/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/3fd469b00b07e876800e0ed2342c74c699079500/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/76cbf18e74ca0645bd6297380ee76176a0e65104/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/9165511cab5ba8f4c50098ea36ee224bb70f52af/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/b8d003922471da315319900b09cb5de5d1ad50df/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/cced66f278f6370fcdc38d798d13347c050e000d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/d2e319b1d302c882dba040a5a901597aad7dbf6b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/dd49aca3748d3e596b2110c90d92cbba087163b4/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/dec652f471f0bc29e0f15f7dc44194202e9a16f2/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...76cbf18e74ca0645bd6297380ee76176a0e65104` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b82b9a099310a73313273e7c64bb57f88cba77b6...27079bc8d06abac591d1ea0cddddfe431a2ea9cc` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/f6ea6e32dfc89afd8de2124c2f954d4ef813cdd7...9165511cab5ba8f4c50098ea36ee224bb70f52af` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| **Atomaton Runner** | (all) | 1899 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 348 |
| Atomaton Runner | `api graphql` | 320 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 308 |
| Atomaton Runner | `run list` | 206 |
| Atomaton Runner | `pr view` | 150 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 54 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 54 |
| Atomaton Runner | `api rate_limit` | 38 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 34 |
| Atomaton Runner | `label create` | 34 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 32 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 32 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 25 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 24 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 24 |
| Atomaton Runner | `pr list` | 20 |
| Atomaton Runner | `api repos/:repo/collaborators` | 18 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 16 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 16 |
| Atomaton Runner | `workflow run` | 13 |
| Atomaton Runner | `api repos/:repo/commits/3fd469b00b07e876800e0ed2342c74c699079500/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 10 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2196` | 10 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 7 |
| Atomaton Runner | `api repos/:repo/commits/9165511cab5ba8f4c50098ea36ee224bb70f52af/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/dd49aca3748d3e596b2110c90d92cbba087163b4/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/27079bc8d06abac591d1ea0cddddfe431a2ea9cc/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/2b60833f3dbf00c51df68b4570c6e41745ca131a/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/65d2f59630efcf5a297f137a8febdee1ef8e3568/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/76cbf18e74ca0645bd6297380ee76176a0e65104/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/2a640fc12e3ab8fc5f28a6e2948518e07ad63c41/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/97ccae635412d43174c31a91cc7d30936eaafd97/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/b8d003922471da315319900b09cb5de5d1ad50df/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/dec652f471f0bc29e0f15f7dc44194202e9a16f2/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...3fd469b00b07e876800e0ed2342c74c699079500` | 4 |
| Atomaton Runner | `api repos/:repo/commits/d2e319b1d302c882dba040a5a901597aad7dbf6b/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 3 |
| Atomaton Runner | `api repos/:repo/pulls` | 3 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2196...b8d003922471da315319900b09cb5de5d1ad50df` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2196...dd49aca3748d3e596b2110c90d92cbba087163b4` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...27079bc8d06abac591d1ea0cddddfe431a2ea9cc` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...2a640fc12e3ab8fc5f28a6e2948518e07ad63c41` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...2b60833f3dbf00c51df68b4570c6e41745ca131a` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...65d2f59630efcf5a297f137a8febdee1ef8e3568` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...76cbf18e74ca0645bd6297380ee76176a0e65104` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...9165511cab5ba8f4c50098ea36ee224bb70f52af` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...97ccae635412d43174c31a91cc7d30936eaafd97` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...dec652f471f0bc29e0f15f7dc44194202e9a16f2` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2196` | 2 |
| Atomaton Runner | `api repos/:repo/merges` | 2 |
| Atomaton Runner | `api repos/:repo/commits/012994b02d8a6d79bce2036b302f1d0bdc935ade/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/5c911272ea934dccac469cf76787a4315ecd2aca/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/c25e8e131bb762643ececfb95dc00a966ac9f9ba/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1886` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2203` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2204` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2207` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| **Atomaton Patrol** | (all) | 986 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 361 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 201 |
| Atomaton Patrol | `api graphql` | 169 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 95 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 28 |
| Atomaton Patrol | `pr view` | 19 |
| Atomaton Patrol | `api rate_limit` | 15 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 13 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 9 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 8 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 7 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 7 |
| Atomaton Patrol | `label create` | 7 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 6 |
| Atomaton Patrol | `run list` | 6 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 3 |
| Atomaton Patrol | `api repos/:repo/issues` | 2 |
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
| **Atomaton Manual Comment** | (all) | 269 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 52 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 47 |
| Atomaton Manual Comment | `run list` | 42 |
| Atomaton Manual Comment | `api graphql` | 41 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 33 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 16 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 5 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |
| Atomaton Manual Comment | `workflow run` | 3 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1886` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1911` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| **Atomaton Entry** | (all) | 261 |
| Atomaton Entry | `api graphql` | 70 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 56 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 56 |
| Atomaton Entry | `run list` | 32 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 10 |
| Atomaton Entry | `api rate_limit` | 6 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 6 |
| Atomaton Entry | `label create` | 6 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 4 |
| Atomaton Entry | `api repos/:repo/collaborators` | 3 |
| Atomaton Entry | `pr list` | 3 |
| Atomaton Entry | `workflow run` | 2 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2202` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2204` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2206` | 1 |
| **Atomaton Run Watch** | (all) | 219 |
| Atomaton Run Watch | `run list` | 56 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 41 |
| Atomaton Run Watch | `api rate_limit` | 36 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 34 |
| Atomaton Run Watch | `api graphql` | 24 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 7 |
| Atomaton Run Watch | `label create` | 7 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Run Watch | `pr view` | 3 |
| Atomaton Run Watch | `api repos/:repo/commits/07fd4947dda44ebdd00ea98a018b5106f37a338a/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/3d1c68cb83df37c33bda6ee84a25b122f78c642b/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/f8b4511f392081d7037679aaffd362f3d34446e2/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 14 |
| Atomaton Sub-Issue Closed | `api graphql` | 6 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2207` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Sub-Issue Closed | `pr list` | 1 |
| **Atomaton PR Closed** | (all) | 9 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 2 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/15adcf8bc250c4b3019cec2a0e814bc65f821fee/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton PR Entry** | (all) | 8 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton PR Entry | `pr view` | 2 |
| Atomaton PR Entry | `run list` | 2 |
| Atomaton PR Entry | `workflow run` | 2 |
| **Atomaton Deploy** | (all) | 5 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 3 |
| Atomaton Deploy | `api repos/:repo/compare/6e3c47c0d436fcc9e7bdd001cb5d6a6a2990c3f8...c71b025efb278d5c6aad6893ebe00e3df580ee7c` | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 11123 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 10:00 | 118 | 11902 | Atomaton Validate PR: 2573, Atomaton Check: 5796, Atomaton Runner: 2791, Atomaton New Release: 2, Atomaton Patrol: 223, Atomaton Manual Comment: 219, Atomaton Entry: 92, Atomaton Run Watch: 136, Atomaton PR Entry: 10, Atomaton PR Closed: 32, Atomaton Sub-Issue Closed: 24, Atomaton Deploy: 3, Atomaton Deploy Entry: 1 |
| 2026-12-23 11:00 | 153 | 11467 | Atomaton Validate PR: 1549, Atomaton Run Watch: 401, Atomaton Manual Comment: 429, Atomaton Sub-Issue Closed: 156, Atomaton PR Closed: 48, Atomaton Deploy: 27, Atomaton Check: 5829, Atomaton Deploy Entry: 3, Atomaton Patrol: 261, Atomaton Runner: 2737, Atomaton New Release: 3, Atomaton Update: 18, Atomaton PR Entry: 6 |
| 2026-12-23 12:00 | 123 | 11898 | Atomaton Validate PR: 2346, Atomaton Runner: 2917, Atomaton Check: 5802, Atomaton Patrol: 209, Atomaton Manual Comment: 212, Atomaton Run Watch: 236, Atomaton Sub-Issue Closed: 133, Atomaton PR Closed: 26, Atomaton Deploy: 4, Atomaton New Release: 2, Atomaton Deploy Entry: 1, Atomaton PR Entry: 10 |
| 2026-12-23 13:00 | 128 | 9563 | Atomaton Validate PR: 1335, Atomaton Runner: 2418, Atomaton Check: 4561, Atomaton PR Entry: 12, Atomaton Deploy Entry: 1, Atomaton Deploy: 10, Atomaton Patrol: 212, Atomaton Manual Comment: 283, Atomaton Run Watch: 400, Atomaton Sub-Issue Closed: 123, Atomaton New Release: 2, Atomaton Entry: 184, Atomaton PR Closed: 22 |
| 2026-12-23 14:00 | 149 | 13033 | Atomaton Validate PR: 1365, Atomaton Run Watch: 347, Atomaton Manual Comment: 283, Atomaton PR Closed: 41, Atomaton Check: 6850, Atomaton Runner: 3152, Atomaton Deploy: 8, Atomaton Deploy Entry: 2, Atomaton Patrol: 974, Atomaton Entry: 4, Atomaton PR Entry: 5, Atomaton New Release: 2 |
| 2026-12-23 15:00 | 69 | 6803 | Atomaton Validate PR: 1842, Atomaton Runner: 1653, Atomaton Manual Comment: 167, Atomaton Patrol: 184, Atomaton Run Watch: 119, Atomaton PR Closed: 9, Atomaton Entry: 257, Atomaton Sub-Issue Closed: 14, Atomaton Check: 2543, Atomaton Deploy Entry: 1, Atomaton PR Entry: 8, Atomaton Deploy: 4, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51368760706#1** |  |  | 4 |  |
| 51368760706 | Atomaton PR Entry / hand-off | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51368760706 | Atomaton PR Entry / hand-off | `pr view` | 1 |  |
| 51368760706 | Atomaton PR Entry / hand-off | `run list` | 1 |  |
| 51368760706 | Atomaton PR Entry / hand-off | `workflow run` | 1 |  |
| **51368814753#1** |  |  | 0 |  |
| **51367582468#1** |  |  | 112 | 135 |
| 51367582468 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 20 |  |
| 51367582468 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51367582468 | Atomaton Runner / run | `api graphql` | 13 |  |
| 51367582468 | Atomaton Runner / run | `run list` | 12 |  |
| 51367582468 | Atomaton Runner / run | `pr view` | 11 |  |
| 51367582468 | Atomaton Runner / run | `api repos/:repo/commits/3fd469b00b07e876800e0ed2342c74c699079500/check-runs` | 5 |  |
| 51367582468 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51367582468 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51367582468 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51367582468 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51367582468 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51367582468 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51367582468 | Atomaton Runner / run | `api repos/:repo/compare/main...3fd469b00b07e876800e0ed2342c74c699079500` | 2 |  |
| 51367582468 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51367582468 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51367582468 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51367582468 | Atomaton Runner / run | `label create` | 2 |  |
| 51367582468 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51367582468 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51367582468 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51367582468 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51367582468 | Atomaton Runner / run | `pr list` | 1 |  |
| 51367582468 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51367532273#1** |  |  | 87 | 157 |
| 51367532273 | Atomaton Runner / run | `api graphql` | 25 |  |
| 51367532273 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |
| 51367532273 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51367532273 | Atomaton Runner / run | `run list` | 12 |  |
| 51367532273 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51367532273 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51367532273 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51367532273 | Atomaton Runner / run | `label create` | 2 |  |
| 51367532273 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51367532273 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51367532273 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2204` | 1 |  |
| 51367532273 | Atomaton Runner / run | `pr list` | 1 |  |
| 51367532273 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51365661611#1** |  |  | 109 | 322 |
| 51365661611 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51365661611 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51365661611 | Atomaton Runner / run | `run list` | 14 |  |
| 51365661611 | Atomaton Runner / run | `api graphql` | 13 |  |
| 51365661611 | Atomaton Runner / run | `pr view` | 11 |  |
| 51365661611 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51365661611 | Atomaton Runner / run | `api repos/:repo/commits/dec652f471f0bc29e0f15f7dc44194202e9a16f2/check-runs` | 4 |  |
| 51365661611 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |
| 51365661611 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51365661611 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51365661611 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51365661611 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51365661611 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51365661611 | Atomaton Runner / run | `api repos/:repo/compare/main...dec652f471f0bc29e0f15f7dc44194202e9a16f2` | 2 |  |
| 51365661611 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51365661611 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51365661611 | Atomaton Runner / run | `label create` | 2 |  |
| 51365661611 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51365661611 | Atomaton Runner / run | `api repos/:repo/commits/012994b02d8a6d79bce2036b302f1d0bdc935ade/check-runs` | 1 |  |
| 51365661611 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51365661611 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51365661611 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51365661611 | Atomaton Runner / run | `pr list` | 1 |  |
| 51365661611 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51369204323#1** |  |  | 0 |  |
| **51369076724#1** |  |  | 58 |  |
| 51369076724 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 34 |  |
| 51369076724 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51369076724 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51369076724 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51369076724 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51369076724 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51369076724 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51369076724 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51369076724 | Atomaton Validate PR / validate | `api repos/:repo/commits/dec652f471f0bc29e0f15f7dc44194202e9a16f2/check-runs` | 1 |  |
| 51369076724 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51369076724 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51368396499#1** |  |  | 94 | 204 |
| 51368396499 | Atomaton Runner / run | `api graphql` | 34 |  |
| 51368396499 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 23 |  |
| 51368396499 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |
| 51368396499 | Atomaton Runner / run | `run list` | 8 |  |
| 51368396499 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |
| 51368396499 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51368396499 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51368396499 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51368396499 | Atomaton Runner / run | `label create` | 2 |  |
| 51368396499 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51368396499 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1886` | 1 |  |
| 51368396499 | Atomaton Runner / run | `pr list` | 1 |  |
| **51369531139#1** |  |  | 11 |  |
| 51369531139 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51369531139 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51369531139 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51369531139 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51369531139 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51369531139 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51368575065#1** |  |  | 111 | 191 |
| 51368575065 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |
| 51368575065 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51368575065 | Atomaton Runner / run | `api graphql` | 12 |  |
| 51368575065 | Atomaton Runner / run | `run list` | 12 |  |
| 51368575065 | Atomaton Runner / run | `pr view` | 11 |  |
| 51368575065 | Atomaton Runner / run | `api repos/:repo/commits/2b60833f3dbf00c51df68b4570c6e41745ca131a/check-runs` | 5 |  |
| 51368575065 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51368575065 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51368575065 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51368575065 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51368575065 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51368575065 | Atomaton Runner / run | `api repos/:repo/compare/main...2b60833f3dbf00c51df68b4570c6e41745ca131a` | 2 |  |
| 51368575065 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51368575065 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51368575065 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51368575065 | Atomaton Runner / run | `label create` | 2 |  |
| 51368575065 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51368575065 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51368575065 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51368575065 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51368575065 | Atomaton Runner / run | `pr list` | 1 |  |
| 51368575065 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51369555042#1** |  |  | 23 | 8 |
| 51369555042 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51369555042 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51369555042 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51369555042 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51369555042 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51369555042 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51369555042 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51368732771#1** |  |  | 88 | 190 |
| 51368732771 | Atomaton Runner / run | `api graphql` | 26 |  |
| 51368732771 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |
| 51368732771 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51368732771 | Atomaton Runner / run | `run list` | 12 |  |
| 51368732771 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51368732771 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51368732771 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51368732771 | Atomaton Runner / run | `label create` | 2 |  |
| 51368732771 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51368732771 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51368732771 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2203` | 1 |  |
| 51368732771 | Atomaton Runner / run | `pr list` | 1 |  |
| 51368732771 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51368774712#1** |  |  | 78 | 208 |
| 51368774712 | Atomaton Runner / run | `api graphql` | 23 |  |
| 51368774712 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51368774712 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51368774712 | Atomaton Runner / run | `run list` | 12 |  |
| 51368774712 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51368774712 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51368774712 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51368774712 | Atomaton Runner / run | `label create` | 2 |  |
| 51368774712 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51368774712 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51368774712 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2207` | 1 |  |
| 51368774712 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51368774712 | Atomaton Runner / run | `pr list` | 1 |  |
| **51370319005#1** |  |  | 14 |  |
| 51370319005 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2207` | 1 |  |
| 51370319005 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |
| 51370319005 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |
| 51370319005 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |
| 51370319005 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51370319005 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51370319005 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |
| 51370319005 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |
| 51370319005 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51370319005 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |
| **51369001547#1** |  |  | 108 | 182 |
| 51369001547 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 20 |  |
| 51369001547 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |
| 51369001547 | Atomaton Runner / run | `api graphql` | 12 |  |
| 51369001547 | Atomaton Runner / run | `run list` | 12 |  |
| 51369001547 | Atomaton Runner / run | `pr view` | 11 |  |
| 51369001547 | Atomaton Runner / run | `api repos/:repo/commits/3fd469b00b07e876800e0ed2342c74c699079500/check-runs` | 5 |  |
| 51369001547 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51369001547 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51369001547 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51369001547 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51369001547 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51369001547 | Atomaton Runner / run | `api repos/:repo/compare/main...3fd469b00b07e876800e0ed2342c74c699079500` | 2 |  |
| 51369001547 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51369001547 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51369001547 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51369001547 | Atomaton Runner / run | `label create` | 2 |  |
| 51369001547 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51369001547 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51369001547 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51369001547 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51369001547 | Atomaton Runner / run | `pr list` | 1 |  |
| 51369001547 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51369913810#1** |  |  | 3 |  |
| 51369913810 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |
| 51369913810 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| **51369674492#1** |  |  | 16 |  |
| 51369674492 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51369674492 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51369674492 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51369674492 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51369674492 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51369674492 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51369674492 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51369674492 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51369674492 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51369769128#1** |  |  | 16 |  |
| 51369769128 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51369769128 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51369769128 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51369769128 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51369769128 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51369769128 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51369769128 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51369769128 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51369769128 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51370316664#1** |  |  | 5 |  |
| 51370316664 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51370316664 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51370316664 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51370512399#1** |  |  | 73 | 108 |
| 51370512399 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 66 |  |
| 51370512399 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |
| 51370512399 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51370512399 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
