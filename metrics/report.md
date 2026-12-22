# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-22.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,639 | 0.8% | 35 | 4,724 | 6 | 7.0 |
| Last 30 days | 4,075 | 3.2% | 90 | 5,108 | 9 | 10.0 |
| Last year | 4,880 | 4% | 118 | 10,246 | 10 | 11.1 |
| All time | 4,880 | 4% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,683 |
| `failed` | 146 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

715 sessions.

**Ran to an end without a report:** 160 of 712 sessions whose last run the core recorded as `completed` — 22.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**477,573,995 tokens** over 925 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.9% of that prompt was served from cache**, over the 904 of 925 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 273,625 | 1,139,255 | 3,909,043 | 9,592,390 | 477,573,995 |
| messages per session | 43 | 117 | 242 | 345 | 39,878 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 240 | 33.6% |
| `engineer` | 236 | 33% |
| `atomaton` | 176 | 24.6% |
| `architect` | 62 | 8.7% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,786 | 253 | 108 | 4.4% |
| `read` | 2,623 | 92 | 6 | 3.5% |
| `grep` | 1,749 | 161 | 7 | 9.2% |
| `edit` | 725 | 19 | 1 | 2.6% |
| `check_merge_readiness` | 462 | 11 | 2 | 2.4% |
| `create_pr` | 430 | 130 | 3 | 30.2% |
| `commit_and_push` | 412 | 28 | 2 | 6.8% |
| `load_skill` | 265 | 6 | 3 | 2.3% |
| `request_close_issue` | 230 | 2 | 0 | 0.9% |
| `get_issue_comments` | 199 | 7 | 2 | 3.5% |
| `get_issue` | 193 | 2 | 0 | 1% |
| `get_pr` | 191 | 7 | 2 | 3.7% |
| `merge_pr` | 190 | 1 | 0 | 0.5% |
| `write` | 158 | 3 | 0 | 1.9% |
| `create_sub_issue` | 156 | 7 | 2 | 4.5% |
| `merge_base_into_branch` | 156 | 43 | 10 | 27.6% |
| `search_code` | 143 | 0 | 0 | 0% |
| `get_pr_diff` | 139 | 4 | 0 | 2.9% |
| `delegate` | 137 | 1 | 0 | 0.7% |
| `get_job_log` | 137 | 7 | 1 | 5.1% |
| `fetch` | 135 | 4 | 0 | 3% |
| `search_issues` | 129 | 1 | 0 | 0.8% |
| `get_workflow_run` | 124 | 1 | 3 | 0.8% |
| `get_branch` | 120 | 3 | 0 | 2.5% |
| `list_workflow_runs` | 118 | 2 | 0 | 1.7% |
| `get_check_runs` | 107 | 3 | 0 | 2.8% |
| `launch_sub_agent` | 104 | 13 | 1 | 12.5% |
| `glob` | 84 | 3 | 0 | 3.6% |
| `update_pr` | 72 | 3 | 0 | 4.2% |
| `delegate_large` | 60 | 0 | 0 | 0% |
| `delegate_readonly_large` | 60 | 0 | 0 | 0% |
| `list` | 52 | 2 | 0 | 3.8% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `create_root_issue` | 30 | 0 | 0 | 0% |
| `list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 21 | 7 | 0 | 33.3% |
| `reload_environment` | 20 | 1 | 0 | 5% |
| `get_pr_reviews` | 14 | 1 | 0 | 7.1% |
| `search_remote_code` | 13 | 6 | 0 | 46.2% |
| `render` | 9 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `list_issues` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 1 | 0% |
| `publish_draft` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,037 | 69.8% |
| `edit` | 904 | 15.6% |
| `open` | 382 | 6.6% |
| `search` | 325 | 5.6% |
| `verify` | 138 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 132 | 49.8% |
| `conventions` | 116 | 43.8% |
| `invariant-shape` | 9 | 3.4% |
| `reference-repos` | 3 | 1.1% |
| `web-search` | 2 | 0.8% |
| `agent-prompt-surface` | 1 | 0.4% |
| `environment` | 1 | 0.4% |
| `vector-design` | 1 | 0.4% |

## Last 30 days

1,795 sessions.

**Ran to an end without a report:** 482 of 1,753 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,689,543,118 tokens** over 1,982 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 1,960 of 1,982 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 578,212 | 3,181,471 | 10,378,153 | 35,882,108 | 2,689,543,118 |
| messages per session | 77 | 224 | 342 | 598 | 182,237 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 637 | 35.5% |
| `engineer` | 603 | 33.6% |
| `atomaton` | 474 | 26.4% |
| `architect` | 73 | 4.1% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 33,825 | 861 | 517 | 2.5% |
| `read` | 20,141 | 229 | 20 | 1.1% |
| `grep` | 10,366 | 260 | 26 | 2.5% |
| `edit` | 5,800 | 141 | 1 | 2.4% |
| `load_skill` | 1,507 | 6 | 3 | 0.4% |
| `fetch` | 1,414 | 100 | 1 | 7.1% |
| `check_merge_readiness` | 1,282 | 21 | 2 | 1.6% |
| `get_issue_comments` | 1,191 | 8 | 3 | 0.7% |
| `get_pr` | 1,172 | 12 | 4 | 1% |
| `commit_and_push` | 1,154 | 81 | 2 | 7% |
| `get_check_runs` | 1,113 | 40 | 0 | 3.6% |
| `get_issue` | 1,024 | 3 | 2 | 0.3% |
| `create_pr` | 942 | 185 | 3 | 19.6% |
| `write` | 766 | 13 | 0 | 1.7% |
| `get_branch` | 666 | 7 | 0 | 1.1% |
| `get_pr_diff` | 637 | 5 | 0 | 0.8% |
| `list` | 613 | 6 | 0 | 1% |
| `glob` | 592 | 3 | 1 | 0.5% |
| `request_close_issue` | 591 | 6 | 0 | 1% |
| `merge_pr` | 515 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 469 | 1 | 0 | 0.2% |
| `search_code` | 399 | 0 | 2 | 0% |
| `search_issues` | 393 | 1 | 0 | 0.3% |
| `create_sub_issue` | 306 | 12 | 2 | 3.9% |
| `update_pr` | 287 | 22 | 0 | 7.7% |
| `list_pr_review_comments` | 250 | 0 | 1 | 0% |
| `merge_base_into_branch` | 238 | 48 | 10 | 20.2% |
| `delegate` | 192 | 3 | 0 | 1.6% |
| `launch_sub_agent` | 190 | 15 | 1 | 7.9% |
| `list_prs` | 141 | 0 | 4 | 0% |
| `get_job_log` | 137 | 7 | 1 | 5.1% |
| `render` | 133 | 1 | 0 | 0.8% |
| `get_workflow_run` | 124 | 1 | 3 | 0.8% |
| `list_workflow_runs` | 118 | 2 | 0 | 1.7% |
| `search_remote_code` | 117 | 34 | 0 | 29.1% |
| `delegate_readonly` | 99 | 0 | 0 | 0% |
| `delegate_large` | 89 | 3 | 0 | 3.4% |
| `delegate_readonly_large` | 77 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 1 | 0 | 1.3% |
| `sync_branch` | 56 | 21 | 0 | 37.5% |
| `list_issues` | 36 | 2 | 0 | 5.6% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `reload_environment` | 22 | 1 | 0 | 4.5% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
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
| `other` | 24,607 | 72.7% |
| `edit` | 3,808 | 11.3% |
| `search` | 2,790 | 8.2% |
| `open` | 1,483 | 4.4% |
| `verify` | 1,137 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 782 | 51.9% |
| `japanese` | 654 | 43.4% |
| `invariant-shape` | 24 | 1.6% |
| `web-search` | 16 | 1.1% |
| `project/conventions` | 10 | 0.7% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,106 sessions.

**Ran to an end without a report:** 538 of 2,051 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,818,385,995 tokens** over 2,381 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,357 of 2,381 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 660,317 | 3,663,305 | 12,553,063 | 73,718,100 | 3,818,385,995 |
| messages per session | 85 | 239 | 401 | 731 | 234,806 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 766 | 36.4% |
| `engineer` | 704 | 33.4% |
| `atomaton` | 554 | 26.3% |
| `architect` | 74 | 3.5% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,235 | 1,032 | 639 | 2.4% |
| `read` | 26,501 | 263 | 20 | 1% |
| `grep` | 15,275 | 372 | 46 | 2.4% |
| `edit` | 7,995 | 176 | 1 | 2.2% |
| `fetch` | 2,468 | 198 | 1 | 8% |
| `load_skill` | 1,598 | 15 | 3 | 0.9% |
| `get_issue_comments` | 1,549 | 8 | 13 | 0.5% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,528 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,495 | 21 | 2 | 1.4% |
| `get_check_runs` | 1,461 | 53 | 0 | 3.6% |
| `get_issue` | 1,389 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,354 | 91 | 2 | 6.7% |
| `create_pr` | 1,116 | 241 | 3 | 21.6% |
| `list` | 1,000 | 11 | 0 | 1.1% |
| `write` | 966 | 15 | 0 | 1.6% |
| `glob` | 916 | 4 | 2 | 0.4% |
| `get_branch` | 876 | 7 | 0 | 0.8% |
| `get_pr_diff` | 777 | 8 | 0 | 1% |
| `request_close_issue` | 697 | 7 | 0 | 1% |
| `merge_pr` | 583 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 554 | 1 | 0 | 0.2% |
| `search_issues` | 525 | 1 | 3 | 0.2% |
| `search_code` | 451 | 0 | 2 | 0% |
| `create_sub_issue` | 328 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 287 | 22 | 0 | 7.7% |
| `merge_base_into_branch` | 242 | 48 | 10 | 19.8% |
| `delegate` | 221 | 3 | 0 | 1.4% |
| `launch_sub_agent` | 216 | 17 | 1 | 7.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 208 | 0 | 4 | 0% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_job_log` | 137 | 7 | 1 | 5.1% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 128 | 0 | 0 | 0% |
| `get_workflow_run` | 124 | 1 | 3 | 0.8% |
| `list_workflow_runs` | 118 | 2 | 0 | 1.7% |
| `create_root_issue` | 110 | 2 | 0 | 1.8% |
| `delegate_large` | 97 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 84 | 0 | 3 | 0% |
| `sync_branch` | 72 | 28 | 0 | 38.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 53 | 2 | 0 | 3.8% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 23 | 1 | 0 | 4.3% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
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
| `other` | 31,315 | 74.1% |
| `edit` | 4,464 | 10.6% |
| `search` | 3,323 | 7.9% |
| `open` | 1,751 | 4.1% |
| `verify` | 1,382 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 782 | 43.3% |
| `japanese` | 654 | 36.2% |
| `project/conventions` | 241 | 13.3% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 24 | 1.3% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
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

2,228 sessions.

**Ran to an end without a report:** 538 of 2,051 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 122 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,818,385,995 tokens** over 2,381 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,357 of 2,381 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 660,317 | 3,663,305 | 12,553,063 | 73,718,100 | 3,818,385,995 |
| messages per session | 79 | 234 | 400 | 731 | 235,315 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 792 | 35.5% |
| `reviewer` | 775 | 34.8% |
| `atomaton` | 578 | 25.9% |
| `architect` | 74 | 3.3% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,235 | 1,032 | 639 | 2.4% |
| `read` | 26,501 | 263 | 20 | 1% |
| `grep` | 15,275 | 372 | 46 | 2.4% |
| `edit` | 7,995 | 176 | 1 | 2.2% |
| `fetch` | 2,468 | 198 | 1 | 8% |
| `load_skill` | 1,598 | 15 | 3 | 0.9% |
| `get_issue_comments` | 1,549 | 8 | 13 | 0.5% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,528 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,495 | 21 | 2 | 1.4% |
| `get_check_runs` | 1,461 | 53 | 0 | 3.6% |
| `get_issue` | 1,389 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,354 | 91 | 2 | 6.7% |
| `create_pr` | 1,116 | 241 | 3 | 21.6% |
| `list` | 1,000 | 11 | 0 | 1.1% |
| `write` | 966 | 15 | 0 | 1.6% |
| `glob` | 916 | 4 | 2 | 0.4% |
| `get_branch` | 876 | 7 | 0 | 0.8% |
| `get_pr_diff` | 777 | 8 | 0 | 1% |
| `request_close_issue` | 697 | 7 | 0 | 1% |
| `merge_pr` | 583 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 554 | 1 | 0 | 0.2% |
| `search_issues` | 525 | 1 | 3 | 0.2% |
| `search_code` | 451 | 0 | 2 | 0% |
| `create_sub_issue` | 328 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 287 | 22 | 0 | 7.7% |
| `merge_base_into_branch` | 242 | 48 | 10 | 19.8% |
| `delegate` | 221 | 3 | 0 | 1.4% |
| `launch_sub_agent` | 216 | 17 | 1 | 7.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 208 | 0 | 4 | 0% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_job_log` | 137 | 7 | 1 | 5.1% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 128 | 0 | 0 | 0% |
| `get_workflow_run` | 124 | 1 | 3 | 0.8% |
| `list_workflow_runs` | 118 | 2 | 0 | 1.7% |
| `create_root_issue` | 110 | 2 | 0 | 1.8% |
| `delegate_large` | 97 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 84 | 0 | 3 | 0% |
| `sync_branch` | 72 | 28 | 0 | 38.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 53 | 2 | 0 | 3.8% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 23 | 1 | 0 | 4.3% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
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
| `other` | 31,315 | 74.1% |
| `edit` | 4,464 | 10.6% |
| `search` | 3,323 | 7.9% |
| `open` | 1,751 | 4.1% |
| `verify` | 1,382 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 782 | 43.3% |
| `japanese` | 654 | 36.2% |
| `project/conventions` | 241 | 13.3% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 24 | 1.3% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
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
| 2026-12-22 | `github` | 3 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-22 | `github` | 3 | 2 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-22 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-22 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-22 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-22 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push d2ff9a3f12a9 to refs/heads/atomaton- |
| 2026-12-22 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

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
| **Atomaton Runner** | (all) | 9306 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 6883 |
| Atomaton Runner | `api graphql` | 1283 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 212 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 210 |
| Atomaton Runner | `run list` | 162 |
| Atomaton Runner | `pr view` | 82 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 79 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 43 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 36 |
| Atomaton Runner | `api rate_limit` | 28 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 25 |
| Atomaton Runner | `label create` | 25 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 24 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 21 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 18 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 14 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 14 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 14 |
| Atomaton Runner | `pr list` | 14 |
| Atomaton Runner | `api repos/:repo/collaborators` | 12 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 9 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 9 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 8 |
| Atomaton Runner | `workflow run` | 7 |
| Atomaton Runner | `api repos/:repo/commits/42e40f4ed350ea6d77342fcce266ebfc682d3bdf/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/5fcb51d5b4fe682cc88d8945bed746377af36721/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/e4f2d97420dedc85e02f858a93ccc1ea0ad1d30f/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 5 |
| Atomaton Runner | `api repos/:repo/commits/ef161b1391620824f4fc5a1b8a1ebedf12a87264/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |
| Atomaton Runner | `api repos/:repo/pulls` | 4 |
| Atomaton Runner | `api repos/:repo/commits/69630a84be8a2ab5f0b097e3813fe1b9fc08af99/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/940f8b2c7c3595375226196f93c3c7bb92935cc7/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 3 |
| Atomaton Runner | `issue comment` | 3 |
| Atomaton Runner | `api repos/:repo/commits/76cbf18e74ca0645bd6297380ee76176a0e65104/check-runs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...42e40f4ed350ea6d77342fcce266ebfc682d3bdf` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...5fcb51d5b4fe682cc88d8945bed746377af36721` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...69630a84be8a2ab5f0b097e3813fe1b9fc08af99` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...7aa093603daea54004382dcb017376a434b2d0b7` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...e4f2d97420dedc85e02f858a93ccc1ea0ad1d30f` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ef161b1391620824f4fc5a1b8a1ebedf12a87264` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...76cbf18e74ca0645bd6297380ee76176a0e65104` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...940f8b2c7c3595375226196f93c3c7bb92935cc7` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2030` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2054` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2085` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2106` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2109` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2112` | 1 |
| **Atomaton Check** | (all) | 3390 |
| Atomaton Check | `run list` | 1220 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 890 |
| Atomaton Check | `api graphql` | 270 |
| Atomaton Check | `issue list` | 210 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 180 |
| Atomaton Check | `api repos/:repo/issues/:n` | 180 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 80 |
| Atomaton Check | `pr list` | 80 |
| Atomaton Check | `api repos/:repo/collaborators` | 70 |
| Atomaton Check | `issue create` | 70 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 20 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 20 |
| Atomaton Check | `workflow run` | 20 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 10 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 10 |
| Atomaton Check | `api repos/:repo/releases/latest` | 10 |
| Atomaton Check | `issue close` | 10 |
| Atomaton Check | `issue comment` | 10 |
| **Atomaton Validate PR** | (all) | 948 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 717 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 52 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 43 |
| Atomaton Validate PR | `pr view` | 26 |
| Atomaton Validate PR | `api graphql` | 16 |
| Atomaton Validate PR | `run list` | 16 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 15 |
| Atomaton Validate PR | `workflow run` | 11 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 7 |
| Atomaton Validate PR | `workflow view` | 6 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/42e40f4ed350ea6d77342fcce266ebfc682d3bdf/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `label create` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/b7fa4cb4f6bdb2b3fc3ba375567f7a82cbf0d7ae/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/ef161b1391620824f4fc5a1b8a1ebedf12a87264/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/06d5304e4779c81265cb5c0650ad11d02a343b71/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/0ef82e4613da0195db27ca2ee09b194cf1ff129d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5fcb51d5b4fe682cc88d8945bed746377af36721/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/69630a84be8a2ab5f0b097e3813fe1b9fc08af99/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/940f8b2c7c3595375226196f93c3c7bb92935cc7/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/c490adad0351745ba574a9035902ca77347ca1f5/check-runs` | 1 |
| **Atomaton Entry** | (all) | 694 |
| Atomaton Entry | `api repos/:repo/actions/artifacts/:n/zip` | 524 |
| Atomaton Entry | `api graphql` | 101 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 19 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 17 |
| Atomaton Entry | `run list` | 12 |
| Atomaton Entry | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Entry | `api rate_limit` | 2 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Entry | `label create` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2109` | 1 |
| Atomaton Entry | `api repos/:repo/issues/comments` | 1 |
| Atomaton Entry | `pr list` | 1 |
| Atomaton Entry | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 284 |
| Atomaton Manual Comment | `api graphql` | 118 |
| Atomaton Manual Comment | `run list` | 45 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 35 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 25 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 22 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 6 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Manual Comment | `label create` | 4 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments` | 2 |
| Atomaton Manual Comment | `issue comment` | 2 |
| Atomaton Manual Comment | `pr list` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2102` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2105` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Run Watch** | (all) | 190 |
| Atomaton Run Watch | `run list` | 73 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 28 |
| Atomaton Run Watch | `api graphql` | 26 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 26 |
| Atomaton Run Watch | `api rate_limit` | 14 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Run Watch | `label create` | 5 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Run Watch | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/42e40f4ed350ea6d77342fcce266ebfc682d3bdf/check-runs` | 2 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Run Watch | `pr view` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Run Watch | `api repos/:repo/pulls/:n/files` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 69 |
| Atomaton Sub-Issue Closed | `api graphql` | 50 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 8 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 6 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 2 |
| Atomaton Sub-Issue Closed | `pr list` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2112` | 1 |
| **Atomaton Deploy** | (all) | 64 |
| Atomaton Deploy | `run view` | 54 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 3 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Deploy | `run list` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...8248e8f57aa0205e055bafb0da32388ade623e4c` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/main...8248e8f57aa0205e055bafb0da32388ade623e4c` | 1 |
| Atomaton Deploy | `workflow run` | 1 |
| **Atomaton PR Closed** | (all) | 9 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 2 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/b7fa4cb4f6bdb2b3fc3ba375567f7a82cbf0d7ae/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Patrol** | (all) | 6 |
| Atomaton Patrol | `api rate_limit` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 14963 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 16:00 | 25 | 4356 | Atomaton Run Watch: 69, Atomaton Manual Comment: 70, Atomaton Entry: 1655, Atomaton Check: 1353, Atomaton Runner: 1060, Atomaton Validate PR: 142, Atomaton Patrol: 2, Atomaton Deploy Entry: 0, Atomaton PR Entry: 5 |
| 2026-12-22 17:00 | 88 | 11736 | Atomaton Runner: 6732, Atomaton Run Watch: 222, Atomaton Entry: 1258, Atomaton Validate PR: 1140, Atomaton Manual Comment: 1921, Atomaton Patrol: 6, Atomaton Check: 343, Atomaton Sub-Issue Closed: 112, Atomaton New Release: 2 |
| 2026-12-22 18:00 | 70 | 10996 | Atomaton Check: 1693, Atomaton Sub-Issue Closed: 195, Atomaton Manual Comment: 699, Atomaton Run Watch: 264, Atomaton PR Closed: 5, Atomaton Runner: 6963, Atomaton Validate PR: 507, Atomaton Entry: 657, Atomaton Patrol: 11, Atomaton New Release: 2 |
| 2026-12-22 19:00 | 43 | 10596 | Atomaton Deploy: 3, Atomaton Check: 2715, Atomaton Runner: 6015, Atomaton Validate PR: 1081, Atomaton Manual Comment: 728, Atomaton Run Watch: 38, Atomaton Patrol: 11, Atomaton Entry: 3, Atomaton New Release: 2 |
| 2026-12-22 20:00 | 36 | 6604 | Atomaton Run Watch: 100, Atomaton Check: 1694, Atomaton Entry: 697, Atomaton Runner: 3729, Atomaton Validate PR: 312, Atomaton Manual Comment: 59, Atomaton Patrol: 11, Atomaton New Release: 2 |
| 2026-12-22 21:00 | 44 | 9603 | Atomaton Check: 2034, Atomaton Manual Comment: 247, Atomaton Deploy: 64, Atomaton Validate PR: 636, Atomaton Run Watch: 114, Atomaton Runner: 6421, Atomaton PR Closed: 9, Atomaton Patrol: 6, Atomaton Sub-Issue Closed: 69, Atomaton Deploy Entry: 1, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51119926376#1** |  |  | 4 | 10 |
| 51119926376 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51119926376 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51119926376 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51115981164#1** |  |  | 0 |  |
| **51111237526#1** |  |  | 339 |  |
| 51111237526 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51111237526 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 51111237526 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 51111237526 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 51111237526 | Atomaton Check / checks-w1 | `issue list` | 21 |  |
| 51111237526 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 51111237526 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51111237526 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51111237526 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51111237526 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51111237526 | Atomaton Check / checks-w1 | `issue create` | 7 |  |
| 51111237526 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51111237526 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51111237526 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51111237526 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51111237526 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51111237526 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51111237526 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51111237526 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51111237526 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51111237526 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51111237526 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| **51111592515#1** |  |  | 487 | 1251 |
| 51111592515 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 375 |  |
| 51111592515 | Atomaton Runner / run | `api graphql` | 56 |  |
| 51111592515 | Atomaton Runner / run | `run list` | 20 |  |
| 51111592515 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 11 |  |
| 51111592515 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 10 |  |
| 51111592515 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 5 |  |
| 51111592515 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51111592515 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51111592515 | Atomaton Runner / run | `label create` | 2 |  |
| 51111592515 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2030` | 1 |  |
| 51111592515 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51111592515 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51111592515 | Atomaton Runner / run | `pr list` | 1 |  |
| **51116303535#1** |  |  | 5 |  |
| 51116303535 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51116303535 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51116303535 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51118684190#1** |  |  | 5 |  |
| 51118684190 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51118684190 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51118684190 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51120502499#1** |  |  | 4 | 6 |
| 51120502499 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51120502499 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51120502499 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51112991706#1** |  |  | 594 | -668 |
| 51112991706 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |
| 51112991706 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51112991706 | Atomaton Entry / run | `api repos/:repo/actions/artifacts/:n/zip` | 401 |  |
| 51112991706 | Atomaton Entry / run | `api graphql` | 118 |  |
| 51112991706 | Atomaton Entry / run | `api repos/:repo/issues/:n/comments` | 28 |  |
| 51112991706 | Atomaton Entry / run | `api repos/:repo/issues/:n` | 13 |  |
| 51112991706 | Atomaton Entry / run | `run list` | 8 |  |
| 51112991706 | Atomaton Entry / run | `api repos/:repo/actions/artifacts` | 5 |  |
| 51112991706 | Atomaton Entry / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51112991706 | Atomaton Entry / run | `api rate_limit` | 2 |  |
| 51112991706 | Atomaton Entry / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51112991706 | Atomaton Entry / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51112991706 | Atomaton Entry / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51112991706 | Atomaton Entry / run | `label create` | 2 |  |
| 51112991706 | Atomaton Entry / run | `api repos/:repo/collaborators` | 1 |  |
| 51112991706 | Atomaton Entry / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 1 |  |
| 51112991706 | Atomaton Entry / run | `api repos/:repo/issues/comments` | 1 |  |
| 51112991706 | Atomaton Entry / run | `pr list` | 1 |  |
| **51110734583#1** |  |  | 226 |  |
| 51110734583 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 206 |  |
| 51110734583 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51110734583 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51110734583 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51110734583 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51110734583 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51110734583 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51110734583 | Atomaton Validate PR / validate | `api repos/:repo/commits/d5adc09b6a319701a8c4feb144de6c7b3936ff61/check-runs` | 1 |  |
| 51110734583 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51110734583 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51110734583 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51115596631#1** |  |  | 23 | 4 |
| 51115596631 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51115596631 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51115596631 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51115596631 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51115596631 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51115596631 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51115596631 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51110657084#1** |  |  | 142 |  |
| 51110657084 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 122 |  |
| 51110657084 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51110657084 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51110657084 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51110657084 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51110657084 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51110657084 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51110657084 | Atomaton Validate PR / validate | `api repos/:repo/commits/83d2d861ebcc89bc1ba977a1d864a9b045edeb6b/check-runs` | 1 |  |
| 51110657084 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51110657084 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51110657084 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51114165951#1** |  |  | 554 | 1650 |
| 51114165951 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 394 |  |
| 51114165951 | Atomaton Runner / run | `api graphql` | 100 |  |
| 51114165951 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51114165951 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 13 |  |
| 51114165951 | Atomaton Runner / run | `run list` | 12 |  |
| 51114165951 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 5 |  |
| 51114165951 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51114165951 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51114165951 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51114165951 | Atomaton Runner / run | `label create` | 2 |  |
| 51114165951 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51114165951 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51114165951 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2078` | 1 |  |
| 51114165951 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51114165951 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51114165951 | Atomaton Runner / run | `pr list` | 1 |  |
| **51116836136#1** |  |  | 30 | 98 |
| 51116836136 | Atomaton Run Watch / watch | `run list` | 9 |  |
| 51116836136 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51116836136 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51116836136 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51116836136 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51116836136 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51116836136 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51116836136 | Atomaton Run Watch / watch | `api repos/:repo/commits/42e40f4ed350ea6d77342fcce266ebfc682d3bdf/check-runs` | 1 |  |
| 51116836136 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51116836136 | Atomaton Run Watch / watch | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51116836136 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51116836136 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51116836136 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51113887366#1** |  |  | 23 | 39 |
| 51113887366 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51113887366 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51113887366 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51113887366 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51113887366 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51113887366 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51113887366 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51114124508#1** |  |  | 593 | 1799 |
| 51114124508 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 397 |  |
| 51114124508 | Atomaton Runner / run | `api graphql` | 94 |  |
| 51114124508 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 20 |  |
| 51114124508 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |
| 51114124508 | Atomaton Runner / run | `run list` | 12 |  |
| 51114124508 | Atomaton Runner / run | `pr view` | 11 |  |
| 51114124508 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 5 |  |
| 51114124508 | Atomaton Runner / run | `api repos/:repo/commits/981711e07f4ed1f9cfe5874f9c6fcfc679a7abf2/check-runs` | 5 |  |
| 51114124508 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51114124508 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51114124508 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51114124508 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51114124508 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51114124508 | Atomaton Runner / run | `api repos/:repo/compare/main...981711e07f4ed1f9cfe5874f9c6fcfc679a7abf2` | 2 |  |
| 51114124508 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51114124508 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51114124508 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51114124508 | Atomaton Runner / run | `label create` | 2 |  |
| 51114124508 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51114124508 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51114124508 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51114124508 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51114124508 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51114124508 | Atomaton Runner / run | `pr list` | 1 |  |
| 51114124508 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51115046117#1** |  |  | 17 |  |
| 51115046117 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51115046117 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51115046117 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51115046117 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51115046117 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51115046117 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51115046117 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51115046117 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51115046117 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51110792339#1** |  |  | 543 | 1311 |
| 51110792339 | Atomaton Entry / run | `api repos/:repo/actions/artifacts/:n/zip` | 374 |  |
| 51110792339 | Atomaton Entry / run | `api graphql` | 101 |  |
| 51110792339 | Atomaton Entry / run | `api repos/:repo/issues/:n/comments` | 19 |  |
| 51110792339 | Atomaton Entry / run | `api repos/:repo/issues/:n` | 17 |  |
| 51110792339 | Atomaton Entry / run | `run list` | 12 |  |
| 51110792339 | Atomaton Entry / run | `api repos/:repo/actions/artifacts` | 5 |  |
| 51110792339 | Atomaton Entry / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51110792339 | Atomaton Entry / run | `api rate_limit` | 2 |  |
| 51110792339 | Atomaton Entry / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51110792339 | Atomaton Entry / run | `label create` | 2 |  |
| 51110792339 | Atomaton Entry / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51110792339 | Atomaton Entry / run | `api repos/:repo/collaborators` | 1 |  |
| 51110792339 | Atomaton Entry / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2073` | 1 |  |
| 51110792339 | Atomaton Entry / run | `api repos/:repo/issues/comments` | 1 |  |
| 51110792339 | Atomaton Entry / run | `pr list` | 1 |  |
| 51110792339 | Atomaton Entry / run | `workflow run` | 1 |  |
| **51110546911#1** |  |  | 2 | 91 |
| 51110546911 | Atomaton Patrol / patrol | `api rate_limit` | 2 |  |
| **51111193147#1** |  |  | 0 |  |
| **51111208056#1** |  |  | 5 |  |
| 51111208056 | Atomaton PR Entry / hand-off | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51111208056 | Atomaton PR Entry / hand-off | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51111208056 | Atomaton PR Entry / hand-off | `pr view` | 1 |  |
| 51111208056 | Atomaton PR Entry / hand-off | `run list` | 1 |  |
| 51111208056 | Atomaton PR Entry / hand-off | `workflow run` | 1 |  |
