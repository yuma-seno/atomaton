# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-22.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,547 | 0.6% | 33 | 2,965 | 6 | 6.8 |
| Last 30 days | 3,961 | 3.3% | 88 | 5,108 | 9 | 10.0 |
| Last year | 4,761 | 4.1% | 118 | 10,246 | 10 | 11.1 |
| All time | 4,761 | 4.1% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,567 |
| `failed` | 146 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

663 sessions.

**Ran to an end without a report:** 147 of 662 sessions whose last run the core recorded as `completed` — 22.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**437,825,690 tokens** over 882 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.1% of that prompt was served from cache**, over the 862 of 882 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 260,549 | 1,056,022 | 4,006,545 | 9,592,390 | 437,825,690 |
| messages per session | 38 | 113 | 242 | 345 | 34,671 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 229 | 34.5% |
| `engineer` | 215 | 32.4% |
| `atomaton` | 156 | 23.5% |
| `architect` | 62 | 9.4% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,915 | 216 | 96 | 4.4% |
| `read` | 2,127 | 89 | 5 | 4.2% |
| `grep` | 1,471 | 137 | 6 | 9.3% |
| `edit` | 709 | 19 | 1 | 2.7% |
| `check_merge_readiness` | 423 | 6 | 1 | 1.4% |
| `create_pr` | 405 | 128 | 3 | 31.6% |
| `commit_and_push` | 368 | 23 | 2 | 6.3% |
| `request_close_issue` | 230 | 2 | 0 | 0.9% |
| `merge_pr` | 189 | 1 | 0 | 0.5% |
| `get_pr` | 173 | 7 | 2 | 4% |
| `load_skill` | 171 | 5 | 3 | 2.9% |
| `create_sub_issue` | 150 | 7 | 2 | 4.7% |
| `get_issue` | 146 | 2 | 0 | 1.4% |
| `write` | 142 | 3 | 0 | 2.1% |
| `search_code` | 139 | 0 | 0 | 0% |
| `merge_base_into_branch` | 137 | 37 | 9 | 27% |
| `get_issue_comments` | 133 | 6 | 2 | 4.5% |
| `get_pr_diff` | 119 | 0 | 0 | 0% |
| `get_branch` | 112 | 3 | 0 | 2.7% |
| `search_issues` | 106 | 1 | 0 | 0.9% |
| `get_job_log` | 102 | 7 | 1 | 6.9% |
| `get_check_runs` | 99 | 3 | 0 | 3% |
| `launch_sub_agent` | 98 | 9 | 1 | 9.2% |
| `get_workflow_run` | 95 | 1 | 3 | 1.1% |
| `list_workflow_runs` | 95 | 1 | 0 | 1.1% |
| `fetch` | 85 | 1 | 0 | 1.2% |
| `delegate` | 82 | 1 | 0 | 1.2% |
| `glob` | 74 | 2 | 0 | 2.7% |
| `update_pr` | 67 | 3 | 0 | 4.5% |
| `delegate_readonly_large` | 57 | 0 | 0 | 0% |
| `list` | 44 | 0 | 0 | 0% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `delegate_large` | 40 | 0 | 0 | 0% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `sync_branch` | 20 | 7 | 0 | 35% |
| `reload_environment` | 17 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 5 | 0 | 41.7% |
| `get_pr_reviews` | 9 | 1 | 0 | 11.1% |
| `render` | 9 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |
| `publish_draft` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,406 | 69.3% |
| `edit` | 803 | 16.3% |
| `open` | 298 | 6.1% |
| `search` | 279 | 5.7% |
| `verify` | 129 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 86 | 50.3% |
| `japanese` | 71 | 41.5% |
| `invariant-shape` | 6 | 3.5% |
| `reference-repos` | 3 | 1.8% |
| `web-search` | 2 | 1.2% |
| `agent-prompt-surface` | 1 | 0.6% |
| `environment` | 1 | 0.6% |
| `vector-design` | 1 | 0.6% |

## Last 30 days

1,729 sessions.

**Ran to an end without a report:** 469 of 1,689 sessions whose last run the core recorded as `completed` — 27.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,647,135,856 tokens** over 1,927 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 1,906 of 1,927 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,883 | 3,242,947 | 10,378,153 | 35,882,108 | 2,647,135,856 |
| messages per session | 79 | 225 | 340 | 598 | 176,430 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 620 | 35.9% |
| `engineer` | 578 | 33.4% |
| `atomaton` | 450 | 26% |
| `architect` | 73 | 4.2% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 32,828 | 823 | 502 | 2.5% |
| `read` | 19,616 | 224 | 19 | 1.1% |
| `grep` | 10,092 | 235 | 25 | 2.3% |
| `edit` | 5,767 | 141 | 1 | 2.4% |
| `load_skill` | 1,413 | 5 | 3 | 0.4% |
| `fetch` | 1,364 | 97 | 1 | 7.1% |
| `check_merge_readiness` | 1,237 | 16 | 1 | 1.3% |
| `get_pr` | 1,154 | 12 | 4 | 1% |
| `get_issue_comments` | 1,120 | 7 | 3 | 0.6% |
| `get_check_runs` | 1,105 | 40 | 0 | 3.6% |
| `commit_and_push` | 1,104 | 76 | 2 | 6.9% |
| `get_issue` | 974 | 3 | 2 | 0.3% |
| `create_pr` | 910 | 180 | 3 | 19.8% |
| `write` | 747 | 13 | 0 | 1.7% |
| `get_branch` | 659 | 7 | 0 | 1.1% |
| `get_pr_diff` | 614 | 1 | 0 | 0.2% |
| `list` | 603 | 4 | 0 | 0.7% |
| `request_close_issue` | 587 | 6 | 0 | 1% |
| `glob` | 578 | 2 | 1 | 0.3% |
| `merge_pr` | 512 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 463 | 1 | 0 | 0.2% |
| `search_code` | 394 | 0 | 2 | 0% |
| `search_issues` | 370 | 1 | 0 | 0.3% |
| `create_sub_issue` | 300 | 12 | 2 | 4% |
| `update_pr` | 282 | 22 | 0 | 7.8% |
| `list_pr_review_comments` | 248 | 0 | 0 | 0% |
| `merge_base_into_branch` | 219 | 42 | 9 | 19.2% |
| `launch_sub_agent` | 184 | 11 | 1 | 6% |
| `delegate` | 136 | 3 | 0 | 2.2% |
| `list_prs` | 135 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 116 | 33 | 0 | 28.4% |
| `get_job_log` | 102 | 7 | 1 | 6.9% |
| `delegate_readonly` | 96 | 0 | 0 | 0% |
| `get_workflow_run` | 95 | 1 | 3 | 1.1% |
| `list_workflow_runs` | 95 | 1 | 0 | 1.1% |
| `delegate_readonly_large` | 74 | 0 | 0 | 0% |
| `delegate_large` | 69 | 3 | 0 | 4.3% |
| `create_root_issue` | 58 | 1 | 0 | 1.7% |
| `sync_branch` | 55 | 21 | 0 | 38.2% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 17 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 23,870 | 72.7% |
| `edit` | 3,687 | 11.2% |
| `search` | 2,747 | 8.4% |
| `open` | 1,396 | 4.3% |
| `verify` | 1,128 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 751 | 53.1% |
| `japanese` | 593 | 42% |
| `invariant-shape` | 21 | 1.5% |
| `web-search` | 16 | 1.1% |
| `project/conventions` | 11 | 0.8% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,038 sessions.

**Ran to an end without a report:** 525 of 1,985 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,775,744,069 tokens** over 2,325 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,302 of 2,325 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 666,047 | 3,715,983 | 12,553,063 | 73,718,100 | 3,775,744,069 |
| messages per session | 87 | 241 | 402 | 731 | 228,835 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 748 | 36.7% |
| `engineer` | 678 | 33.3% |
| `atomaton` | 530 | 26% |
| `architect` | 74 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 41,223 | 993 | 624 | 2.4% |
| `read` | 25,950 | 257 | 19 | 1% |
| `grep` | 14,967 | 347 | 45 | 2.3% |
| `edit` | 7,952 | 176 | 1 | 2.2% |
| `fetch` | 2,418 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,509 | 21 | 4 | 1.4% |
| `load_skill` | 1,503 | 14 | 3 | 0.9% |
| `get_issue_comments` | 1,478 | 7 | 13 | 0.5% |
| `get_check_runs` | 1,453 | 53 | 0 | 3.6% |
| `check_merge_readiness` | 1,449 | 16 | 1 | 1.1% |
| `get_issue` | 1,339 | 17 | 7 | 1.3% |
| `commit_and_push` | 1,303 | 86 | 2 | 6.6% |
| `create_pr` | 1,083 | 236 | 3 | 21.8% |
| `list` | 990 | 9 | 0 | 0.9% |
| `write` | 947 | 15 | 0 | 1.6% |
| `glob` | 902 | 3 | 2 | 0.3% |
| `get_branch` | 868 | 7 | 0 | 0.8% |
| `get_pr_diff` | 754 | 4 | 0 | 0.5% |
| `request_close_issue` | 692 | 7 | 0 | 1% |
| `merge_pr` | 579 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 548 | 1 | 0 | 0.2% |
| `search_issues` | 502 | 1 | 3 | 0.2% |
| `search_code` | 446 | 0 | 2 | 0% |
| `create_sub_issue` | 322 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 282 | 22 | 0 | 7.8% |
| `merge_base_into_branch` | 223 | 42 | 9 | 18.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `launch_sub_agent` | 210 | 13 | 1 | 6.2% |
| `list_prs` | 202 | 0 | 4 | 0% |
| `delegate` | 165 | 3 | 0 | 1.8% |
| `search_remote_code` | 163 | 50 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_job_log` | 102 | 7 | 1 | 6.9% |
| `get_workflow_run` | 95 | 1 | 3 | 1.1% |
| `list_workflow_runs` | 95 | 1 | 0 | 1.1% |
| `create_root_issue` | 92 | 2 | 0 | 2.2% |
| `delegate_readonly_large` | 81 | 0 | 3 | 0% |
| `delegate_large` | 77 | 3 | 0 | 3.9% |
| `sync_branch` | 71 | 28 | 0 | 39.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 18 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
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
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 30,574 | 74.2% |
| `edit` | 4,343 | 10.5% |
| `search` | 3,274 | 7.9% |
| `open` | 1,662 | 4% |
| `verify` | 1,370 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 751 | 43.8% |
| `japanese` | 593 | 34.6% |
| `project/conventions` | 241 | 14.1% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 21 | 1.2% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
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

2,158 sessions.

**Ran to an end without a report:** 525 of 1,985 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 120 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,775,744,069 tokens** over 2,325 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,302 of 2,325 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 666,047 | 3,715,983 | 12,553,063 | 73,718,100 | 3,775,744,069 |
| messages per session | 80 | 236 | 401 | 731 | 229,338 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 764 | 35.4% |
| `reviewer` | 757 | 35.1% |
| `atomaton` | 554 | 25.7% |
| `architect` | 74 | 3.4% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 41,223 | 993 | 624 | 2.4% |
| `read` | 25,950 | 257 | 19 | 1% |
| `grep` | 14,967 | 347 | 45 | 2.3% |
| `edit` | 7,952 | 176 | 1 | 2.2% |
| `fetch` | 2,418 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,509 | 21 | 4 | 1.4% |
| `load_skill` | 1,503 | 14 | 3 | 0.9% |
| `get_issue_comments` | 1,478 | 7 | 13 | 0.5% |
| `get_check_runs` | 1,453 | 53 | 0 | 3.6% |
| `check_merge_readiness` | 1,449 | 16 | 1 | 1.1% |
| `get_issue` | 1,339 | 17 | 7 | 1.3% |
| `commit_and_push` | 1,303 | 86 | 2 | 6.6% |
| `create_pr` | 1,083 | 236 | 3 | 21.8% |
| `list` | 990 | 9 | 0 | 0.9% |
| `write` | 947 | 15 | 0 | 1.6% |
| `glob` | 902 | 3 | 2 | 0.3% |
| `get_branch` | 868 | 7 | 0 | 0.8% |
| `get_pr_diff` | 754 | 4 | 0 | 0.5% |
| `request_close_issue` | 692 | 7 | 0 | 1% |
| `merge_pr` | 579 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 548 | 1 | 0 | 0.2% |
| `search_issues` | 502 | 1 | 3 | 0.2% |
| `search_code` | 446 | 0 | 2 | 0% |
| `create_sub_issue` | 322 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 282 | 22 | 0 | 7.8% |
| `merge_base_into_branch` | 223 | 42 | 9 | 18.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `launch_sub_agent` | 210 | 13 | 1 | 6.2% |
| `list_prs` | 202 | 0 | 4 | 0% |
| `delegate` | 165 | 3 | 0 | 1.8% |
| `search_remote_code` | 163 | 50 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_job_log` | 102 | 7 | 1 | 6.9% |
| `get_workflow_run` | 95 | 1 | 3 | 1.1% |
| `list_workflow_runs` | 95 | 1 | 0 | 1.1% |
| `create_root_issue` | 92 | 2 | 0 | 2.2% |
| `delegate_readonly_large` | 81 | 0 | 3 | 0% |
| `delegate_large` | 77 | 3 | 0 | 3.9% |
| `sync_branch` | 71 | 28 | 0 | 39.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 18 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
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
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 30,574 | 74.2% |
| `edit` | 4,343 | 10.5% |
| `search` | 3,274 | 7.9% |
| `open` | 1,662 | 4% |
| `verify` | 1,370 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 751 | 43.8% |
| `japanese` | 593 | 34.6% |
| `project/conventions` | 241 | 14.1% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 21 | 1.2% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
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
| 2026-12-22 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-22 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-22 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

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
| **Atomaton Runner** | (all) | 3846 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 1522 |
| Atomaton Runner | `api graphql` | 1390 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 258 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 194 |
| Atomaton Runner | `run list` | 122 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 48 |
| Atomaton Runner | `pr view` | 34 |
| Atomaton Runner | `api rate_limit` | 24 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 24 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 23 |
| Atomaton Runner | `label create` | 23 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 18 |
| Atomaton Runner | `api repos/:repo/pulls` | 18 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 16 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 16 |
| Atomaton Runner | `api repos/:repo/collaborators` | 12 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 12 |
| Atomaton Runner | `pr list` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 8 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 6 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/a906e1a47df25250f2b5c5c01233def802852567/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 6 |
| Atomaton Runner | `workflow run` | 5 |
| Atomaton Runner | `api repos/:repo/commits/cb95d442d6ea5828af4cb8181ad421147a72bb0a/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...a906e1a47df25250f2b5c5c01233def802852567` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...cb95d442d6ea5828af4cb8181ad421147a72bb0a` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ccfb3ca57adb38bd521fa35e0417d0d29bcc8946` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2035` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2042` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2043` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2037` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| **Atomaton Manual Comment** | (all) | 1160 |
| Atomaton Manual Comment | `api graphql` | 442 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts/:n/zip` | 359 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 144 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 56 |
| Atomaton Manual Comment | `run list` | 49 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 26 |
| Atomaton Manual Comment | `pr list` | 10 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 7 |
| Atomaton Manual Comment | `label create` | 7 |
| Atomaton Manual Comment | `api rate_limit` | 6 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 6 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 6 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 3 |
| Atomaton Manual Comment | `issue comment` | 3 |
| Atomaton Manual Comment | `workflow run` | 3 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2035` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| **Atomaton Patrol** | (all) | 1060 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 481 |
| Atomaton Patrol | `api graphql` | 406 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 65 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 23 |
| Atomaton Patrol | `run list` | 11 |
| Atomaton Patrol | `pr view` | 10 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `api rate_limit` | 6 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 6 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 5 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `label create` | 4 |
| Atomaton Patrol | `api repos/:repo/commits/3cd75a6f5631359c9c320dbc708ff5eefc5d2467/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 2 |
| Atomaton Patrol | `api repos/:repo/compare/main...3cd75a6f5631359c9c320dbc708ff5eefc5d2467` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/8b2b7c439eb82ac2468540924612b64bbd3277fc/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/a906e1a47df25250f2b5c5c01233def802852567/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Patrol | `workflow run` | 1 |
| **Atomaton Check** | (all) | 1012 |
| Atomaton Check | `run list` | 366 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 266 |
| Atomaton Check | `api graphql` | 81 |
| Atomaton Check | `issue list` | 61 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 54 |
| Atomaton Check | `api repos/:repo/issues/:n` | 54 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 24 |
| Atomaton Check | `pr list` | 24 |
| Atomaton Check | `api repos/:repo/collaborators` | 21 |
| Atomaton Check | `issue create` | 19 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 6 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 6 |
| Atomaton Check | `workflow run` | 6 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 3 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 3 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 3 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 3 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Check | `api repos/:repo/releases/latest` | 3 |
| Atomaton Check | `issue close` | 3 |
| Atomaton Check | `issue comment` | 3 |
| **Atomaton Run Watch** | (all) | 402 |
| Atomaton Run Watch | `api graphql` | 178 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 115 |
| Atomaton Run Watch | `run list` | 48 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 28 |
| Atomaton Run Watch | `api rate_limit` | 14 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 6 |
| Atomaton Run Watch | `label create` | 6 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Run Watch | `pr view` | 1 |
| **Atomaton Validate PR** | (all) | 231 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 166 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 14 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 14 |
| Atomaton Validate PR | `pr view` | 9 |
| Atomaton Validate PR | `api graphql` | 6 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton Validate PR | `workflow run` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/3cd75a6f5631359c9c320dbc708ff5eefc5d2467/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/bc42d7f43563aca436356b383559d0a09801d90a...ccfb3ca57adb38bd521fa35e0417d0d29bcc8946` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/a906e1a47df25250f2b5c5c01233def802852567/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| Atomaton Validate PR | `release download` | 1 |
| **Atomaton Deploy** | (all) | 3 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 7716 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 08:00 | 7 | 1919 | Atomaton Patrol: 939, Atomaton Runner: 621, Atomaton Validate PR: 20, Atomaton Check: 337, Atomaton New Release: 2 |
| 2026-12-22 09:00 | 3 | 920 | Atomaton Patrol: 918, Atomaton New Release: 2 |
| 2026-12-22 10:00 | 3 | 920 | Atomaton Patrol: 918, Atomaton New Release: 2 |
| 2026-12-22 11:00 | 3 | 920 | Atomaton Patrol: 918, Atomaton New Release: 2 |
| 2026-12-22 12:00 | 31 | 4410 | Atomaton Check: 673, Atomaton Run Watch: 179, Atomaton Validate PR: 400, Atomaton Patrol: 929, Atomaton Manual Comment: 986, Atomaton Runner: 897, Atomaton Deploy: 22, Atomaton PR Closed: 16, Atomaton Update: 298, Atomaton Deploy Entry: 2, Atomaton PR Entry: 6, Atomaton New Release: 2 |
| 2026-12-22 13:00 | 36 | 5956 | Atomaton Deploy: 3, Atomaton Runner: 3263, Atomaton Patrol: 1060, Atomaton Validate PR: 135, Atomaton Check: 675, Atomaton Run Watch: 290, Atomaton Manual Comment: 528, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51042060357#1** |  |  | 2 |  |
| 51042060357 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51042060357 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51040763588#1** |  |  | 459 | 2 |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 209 |  |
| 51040763588 | Atomaton Patrol / patrol | `api graphql` | 188 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 24 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 6 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51040763588 | Atomaton Patrol / patrol | `pr view` | 4 |  |
| 51040763588 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51040763588 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 3 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51040763588 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 1 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/compare/main...c50a0da96cc10be6ef26536be99e407100e68215` | 1 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 1 |  |
| **51034898378#1** |  |  | 459 | -4 |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 209 |  |
| 51034898378 | Atomaton Patrol / patrol | `api graphql` | 188 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 24 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 6 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51034898378 | Atomaton Patrol / patrol | `pr view` | 4 |  |
| 51034898378 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51034898378 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 3 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51034898378 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 1 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/compare/main...c50a0da96cc10be6ef26536be99e407100e68215` | 1 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| 51034898378 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 1 |  |
| **51030407057#1** |  |  | 2 |  |
| 51030407057 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51030407057 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51029135724#1** |  |  | 459 | 2 |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 209 |  |
| 51029135724 | Atomaton Patrol / patrol | `api graphql` | 188 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 24 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 6 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51029135724 | Atomaton Patrol / patrol | `pr view` | 4 |  |
| 51029135724 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51029135724 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 3 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51029135724 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 1 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/compare/main...c50a0da96cc10be6ef26536be99e407100e68215` | 1 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| 51029135724 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 1 |  |
| **51023084659#1** |  |  | 459 | 2 |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 209 |  |
| 51023084659 | Atomaton Patrol / patrol | `api graphql` | 188 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 24 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 6 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51023084659 | Atomaton Patrol / patrol | `pr view` | 4 |  |
| 51023084659 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51023084659 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 3 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51023084659 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 1 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/compare/main...c50a0da96cc10be6ef26536be99e407100e68215` | 1 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| 51023084659 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 1 |  |
| **51018912817#1** |  |  | 2 |  |
| 51018912817 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51018912817 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51017415420#1** |  |  | 459 | 2 |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 209 |  |
| 51017415420 | Atomaton Patrol / patrol | `api graphql` | 188 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 24 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 6 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51017415420 | Atomaton Patrol / patrol | `pr view` | 4 |  |
| 51017415420 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51017415420 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 3 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51017415420 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 1 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/compare/main...c50a0da96cc10be6ef26536be99e407100e68215` | 1 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| 51017415420 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 1 |  |
| **51011489477#1** |  |  | 459 | 2 |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 209 |  |
| 51011489477 | Atomaton Patrol / patrol | `api graphql` | 188 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 24 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 6 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51011489477 | Atomaton Patrol / patrol | `pr view` | 4 |  |
| 51011489477 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51011489477 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 3 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51011489477 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 1 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/compare/main...c50a0da96cc10be6ef26536be99e407100e68215` | 1 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| 51011489477 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 1 |  |
| **51006755587#1** |  |  | 312 | 138 |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 109 |  |
| 51006755587 | Atomaton Runner / run | `api graphql` | 105 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |
| 51006755587 | Atomaton Runner / run | `run list` | 12 |  |
| 51006755587 | Atomaton Runner / run | `pr view` | 11 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 5 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51006755587 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/compare/main...ccfb3ca57adb38bd521fa35e0417d0d29bcc8946` | 2 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51006755587 | Atomaton Runner / run | `label create` | 2 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51006755587 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51006755587 | Atomaton Runner / run | `pr list` | 1 |  |
| **51006418803#1** |  |  | 20 |  |
| 51006418803 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51006418803 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51006418803 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51006418803 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51006418803 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51006418803 | Atomaton Validate PR / validate | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 1 |  |
| 51006418803 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51006418803 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51006342639#1** |  |  | 480 | 44 |
| 51006342639 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 211 |  |
| 51006342639 | Atomaton Patrol / patrol | `api graphql` | 188 |  |
| 51006342639 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 30 |  |
| 51006342639 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 6 |  |
| 51006342639 | Atomaton Patrol / patrol | `run list` | 6 |  |
| 51006342639 | Atomaton Patrol / patrol | `pr view` | 5 |  |
| 51006342639 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51006342639 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51006342639 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 3 |  |
| 51006342639 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 3 |  |
| 51006342639 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51006342639 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51006342639 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51006342639 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 2 |  |
| 51006342639 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51006342639 | Atomaton Patrol / patrol | `label create` | 2 |  |
| 51006342639 | Atomaton Patrol / patrol | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 1 |  |
| 51006342639 | Atomaton Patrol / patrol | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 1 |  |
| 51006342639 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 51006342639 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 51006342639 | Atomaton Patrol / patrol | `api repos/:repo/compare/main...c50a0da96cc10be6ef26536be99e407100e68215` | 1 |  |
| 51006342639 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51006342639 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51006342639 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| 51006342639 | Atomaton Patrol / patrol | `workflow run` | 1 |  |
| **51003027323#1** |  |  | 337 |  |
| 51003027323 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 51003027323 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 51003027323 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 51003027323 | Atomaton Check / checks-w1 | `issue list` | 20 |  |
| 51003027323 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 51003027323 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51003027323 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51003027323 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51003027323 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51003027323 | Atomaton Check / checks-w1 | `issue create` | 6 |  |
| 51003027323 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51003027323 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51003027323 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51003027323 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51003027323 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51003027323 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51003027323 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51003027323 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51003027323 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51003027323 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51003027323 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| 51003027323 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51007974335#1** |  |  | 2 |  |
| 51007974335 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51007974335 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51002471706#1** |  |  | 105 |  |
| 51002471706 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 87 |  |
| 51002471706 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |
| 51002471706 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51002471706 | Atomaton Validate PR / validate | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 2 |  |
| 51002471706 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51002471706 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |
| 51002471706 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51002471706 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51002471706 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51002471706 | Atomaton Validate PR / validate | `label create` | 1 |  |
| 51002471706 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| 51002471706 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51006535094#1** |  |  | 309 | 151 |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 107 |  |
| 51006535094 | Atomaton Runner / run | `api graphql` | 105 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |
| 51006535094 | Atomaton Runner / run | `run list` | 12 |  |
| 51006535094 | Atomaton Runner / run | `pr view` | 11 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 5 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51006535094 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/compare/main...ccfb3ca57adb38bd521fa35e0417d0d29bcc8946` | 2 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51006535094 | Atomaton Runner / run | `label create` | 2 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51006535094 | Atomaton Runner / run | `pr list` | 1 |  |
| **51003541007#1** |  |  | 277 | 133 |
| 51003541007 | Atomaton Runner / run | `api graphql` | 116 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 97 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51003541007 | Atomaton Runner / run | `run list` | 12 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51003541007 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51003541007 | Atomaton Runner / run | `label create` | 2 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2035` | 1 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51003541007 | Atomaton Runner / run | `pr list` | 1 |  |
| **51002776762#1** |  |  | 336 |  |
| 51002776762 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 51002776762 | Atomaton Check / checks-w1 | `issue list` | 20 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51002776762 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51002776762 | Atomaton Check / checks-w1 | `issue create` | 6 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51002776762 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51002776762 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51002776762 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| **51001928526#1** |  |  | 279 | 772 |
| 51001928526 | Atomaton Runner / run | `api graphql` | 117 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 91 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |
| 51001928526 | Atomaton Runner / run | `run list` | 12 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51001928526 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51001928526 | Atomaton Runner / run | `label create` | 2 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2035` | 1 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51001928526 | Atomaton Runner / run | `pr list` | 1 |  |
| 51001928526 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51002379379#1** |  |  | 351 | 652 |
| 51002379379 | Atomaton Runner / run | `api graphql` | 159 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 93 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 50 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51002379379 | Atomaton Runner / run | `run list` | 12 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51002379379 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51002379379 | Atomaton Runner / run | `label create` | 2 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51002379379 | Atomaton Runner / run | `pr list` | 1 |  |
