# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,725 | 0.8% | 36 | 4,724 | 6 | 7.0 |
| Last 30 days | 4,189 | 3.1% | 91 | 5,108 | 9 | 10.0 |
| Last year | 5,014 | 3.9% | 118 | 10,246 | 10 | 11.1 |
| All time | 5,014 | 3.9% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,816 |
| `failed` | 147 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

750 sessions.

**Ran to an end without a report:** 167 of 747 sessions whose last run the core recorded as `completed` — 22.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**528,764,625 tokens** over 980 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the 958 of 980 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 289,989 | 1,211,345 | 3,909,043 | 9,592,390 | 528,764,625 |
| messages per session | 44 | 124 | 242 | 345 | 43,624 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 250 | 33.3% |
| `reviewer` | 243 | 32.4% |
| `atomaton` | 192 | 25.6% |
| `architect` | 65 | 8.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,150 | 268 | 116 | 4.4% |
| `read` | 2,972 | 97 | 4 | 3.3% |
| `grep` | 1,966 | 179 | 7 | 9.1% |
| `edit` | 730 | 17 | 0 | 2.3% |
| `check_merge_readiness` | 521 | 22 | 1 | 4.2% |
| `commit_and_push` | 450 | 40 | 1 | 8.9% |
| `create_pr` | 444 | 137 | 2 | 30.9% |
| `load_skill` | 334 | 11 | 2 | 3.3% |
| `get_issue_comments` | 276 | 11 | 1 | 4% |
| `get_issue` | 244 | 2 | 0 | 0.8% |
| `request_close_issue` | 228 | 2 | 0 | 0.9% |
| `get_pr` | 210 | 7 | 2 | 3.3% |
| `merge_base_into_branch` | 194 | 58 | 9 | 29.9% |
| `merge_pr` | 189 | 1 | 0 | 0.5% |
| `delegate` | 184 | 1 | 0 | 0.5% |
| `list_workflow_runs` | 181 | 6 | 0 | 3.3% |
| `get_job_log` | 176 | 10 | 1 | 5.7% |
| `get_workflow_run` | 171 | 6 | 3 | 3.5% |
| `search_issues` | 168 | 1 | 0 | 0.6% |
| `create_sub_issue` | 161 | 7 | 2 | 4.3% |
| `get_pr_diff` | 161 | 4 | 0 | 2.5% |
| `fetch` | 154 | 6 | 0 | 3.9% |
| `search_code` | 148 | 0 | 0 | 0% |
| `write` | 147 | 3 | 0 | 2% |
| `get_branch` | 140 | 5 | 0 | 3.6% |
| `get_check_runs` | 120 | 9 | 0 | 7.5% |
| `launch_sub_agent` | 110 | 15 | 1 | 13.6% |
| `glob` | 94 | 3 | 0 | 3.2% |
| `update_pr` | 85 | 3 | 0 | 3.5% |
| `delegate_large` | 62 | 0 | 0 | 0% |
| `list` | 61 | 2 | 0 | 3.3% |
| `delegate_readonly_large` | 56 | 0 | 0 | 0% |
| `create_root_issue` | 50 | 0 | 0 | 0% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `list_prs` | 32 | 0 | 0 | 0% |
| `reload_environment` | 27 | 5 | 0 | 18.5% |
| `sync_branch` | 22 | 7 | 0 | 31.8% |
| `get_pr_reviews` | 20 | 1 | 0 | 5% |
| `search_remote_code` | 13 | 5 | 0 | 38.5% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 1 | 0% |
| `publish_draft` | 2 | 1 | 0 | 50% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,270 | 69.4% |
| `edit` | 959 | 15.6% |
| `open` | 441 | 7.2% |
| `search` | 336 | 5.5% |
| `verify` | 144 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 183 | 54.8% |
| `conventions` | 132 | 39.5% |
| `invariant-shape` | 13 | 3.9% |
| `reference-repos` | 2 | 0.6% |
| `web-search` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `environment` | 1 | 0.3% |

## Last 30 days

1,842 sessions.

**Ran to an end without a report:** 488 of 1,800 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,747,477,699 tokens** over 2,053 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 2,030 of 2,053 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 579,363 | 3,131,825 | 9,765,436 | 35,882,108 | 2,747,477,699 |
| messages per session | 78 | 222 | 340 | 598 | 186,785 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 644 | 35% |
| `engineer` | 619 | 33.6% |
| `atomaton` | 493 | 26.8% |
| `architect` | 78 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,383 | 886 | 531 | 2.6% |
| `read` | 20,467 | 237 | 19 | 1.2% |
| `grep` | 10,566 | 279 | 26 | 2.6% |
| `edit` | 5,810 | 138 | 1 | 2.4% |
| `load_skill` | 1,579 | 12 | 3 | 0.8% |
| `fetch` | 1,440 | 102 | 1 | 7.1% |
| `check_merge_readiness` | 1,344 | 32 | 1 | 2.4% |
| `get_issue_comments` | 1,278 | 12 | 3 | 0.9% |
| `commit_and_push` | 1,196 | 94 | 2 | 7.9% |
| `get_pr` | 1,195 | 12 | 4 | 1% |
| `get_check_runs` | 1,129 | 46 | 0 | 4.1% |
| `get_issue` | 1,079 | 3 | 2 | 0.3% |
| `create_pr` | 961 | 192 | 3 | 20% |
| `write` | 780 | 13 | 0 | 1.7% |
| `get_branch` | 687 | 9 | 0 | 1.3% |
| `get_pr_diff` | 663 | 5 | 0 | 0.8% |
| `list` | 621 | 6 | 0 | 1% |
| `glob` | 604 | 3 | 1 | 0.5% |
| `request_close_issue` | 593 | 6 | 0 | 1% |
| `merge_pr` | 517 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 470 | 1 | 0 | 0.2% |
| `search_issues` | 434 | 1 | 0 | 0.2% |
| `search_code` | 406 | 0 | 2 | 0% |
| `create_sub_issue` | 313 | 12 | 2 | 3.8% |
| `update_pr` | 304 | 23 | 0 | 7.6% |
| `merge_base_into_branch` | 278 | 66 | 9 | 23.7% |
| `list_pr_review_comments` | 248 | 0 | 1 | 0% |
| `delegate` | 244 | 3 | 0 | 1.2% |
| `launch_sub_agent` | 197 | 17 | 1 | 8.6% |
| `list_workflow_runs` | 181 | 6 | 0 | 3.3% |
| `get_job_log` | 176 | 10 | 1 | 5.7% |
| `get_workflow_run` | 171 | 6 | 3 | 3.5% |
| `list_prs` | 146 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 117 | 34 | 0 | 29.1% |
| `delegate_readonly` | 101 | 0 | 0 | 0% |
| `create_root_issue` | 97 | 1 | 0 | 1% |
| `delegate_large` | 96 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 81 | 0 | 0 | 0% |
| `sync_branch` | 61 | 22 | 0 | 36.1% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `reload_environment` | 30 | 5 | 0 | 16.7% |
| `publish_draft` | 28 | 6 | 0 | 21.4% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 24,991 | 72.7% |
| `edit` | 3,877 | 11.3% |
| `search` | 2,823 | 8.2% |
| `open` | 1,550 | 4.5% |
| `verify` | 1,142 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 805 | 51% |
| `japanese` | 707 | 44.8% |
| `invariant-shape` | 28 | 1.8% |
| `web-search` | 16 | 1% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `project/conventions` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,161 sessions.

**Ran to an end without a report:** 548 of 2,106 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,881,571,741 tokens** over 2,460 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,435 of 2,460 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,600,761 | 11,979,849 | 73,718,100 | 3,881,571,741 |
| messages per session | 85 | 237 | 401 | 731 | 239,951 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 777 | 36% |
| `engineer` | 724 | 33.5% |
| `atomaton` | 573 | 26.5% |
| `architect` | 79 | 3.7% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,856 | 1,057 | 653 | 2.5% |
| `read` | 26,924 | 271 | 19 | 1% |
| `grep` | 15,530 | 391 | 46 | 2.5% |
| `edit` | 8,024 | 176 | 1 | 2.2% |
| `fetch` | 2,494 | 200 | 1 | 8% |
| `load_skill` | 1,678 | 21 | 3 | 1.3% |
| `get_issue_comments` | 1,639 | 12 | 13 | 0.7% |
| `check_merge_readiness` | 1,564 | 32 | 1 | 2% |
| `get_pr` | 1,557 | 21 | 4 | 1.3% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,483 | 59 | 0 | 4% |
| `get_issue` | 1,444 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,402 | 104 | 2 | 7.4% |
| `create_pr` | 1,140 | 249 | 3 | 21.8% |
| `list` | 1,011 | 11 | 0 | 1.1% |
| `write` | 983 | 15 | 0 | 1.5% |
| `glob` | 932 | 4 | 2 | 0.4% |
| `get_branch` | 900 | 9 | 0 | 1% |
| `get_pr_diff` | 805 | 8 | 0 | 1% |
| `request_close_issue` | 703 | 7 | 0 | 1% |
| `merge_pr` | 588 | 3 | 0 | 0.5% |
| `search_issues` | 566 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 560 | 1 | 0 | 0.2% |
| `search_code` | 458 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 304 | 23 | 0 | 7.6% |
| `merge_base_into_branch` | 283 | 66 | 9 | 23.3% |
| `delegate` | 273 | 3 | 0 | 1.1% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_prs` | 214 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_workflow_runs` | 181 | 6 | 0 | 3.3% |
| `get_job_log` | 176 | 10 | 1 | 5.7% |
| `get_workflow_run` | 171 | 6 | 3 | 3.5% |
| `search_remote_code` | 165 | 51 | 0 | 30.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `create_root_issue` | 131 | 2 | 0 | 1.5% |
| `delegate_readonly` | 130 | 0 | 0 | 0% |
| `delegate_large` | 104 | 3 | 0 | 2.9% |
| `delegate_readonly_large` | 88 | 0 | 3 | 0% |
| `sync_branch` | 77 | 29 | 0 | 37.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 56 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `reload_environment` | 31 | 5 | 0 | 16.1% |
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
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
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
| `other` | 31,743 | 74.1% |
| `edit` | 4,543 | 10.6% |
| `search` | 3,359 | 7.8% |
| `open` | 1,822 | 4.3% |
| `verify` | 1,389 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 805 | 42.6% |
| `japanese` | 707 | 37.4% |
| `project/conventions` | 241 | 12.8% |
| `writing/japanese` | 33 | 1.7% |
| `invariant-shape` | 28 | 1.5% |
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

2,284 sessions.

**Ran to an end without a report:** 548 of 2,106 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,881,571,741 tokens** over 2,460 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,435 of 2,460 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,600,761 | 11,979,849 | 73,718,100 | 3,881,571,741 |
| messages per session | 79 | 234 | 400 | 731 | 240,463 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 813 | 35.6% |
| `reviewer` | 786 | 34.4% |
| `atomaton` | 597 | 26.1% |
| `architect` | 79 | 3.5% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,856 | 1,057 | 653 | 2.5% |
| `read` | 26,924 | 271 | 19 | 1% |
| `grep` | 15,530 | 391 | 46 | 2.5% |
| `edit` | 8,024 | 176 | 1 | 2.2% |
| `fetch` | 2,494 | 200 | 1 | 8% |
| `load_skill` | 1,678 | 21 | 3 | 1.3% |
| `get_issue_comments` | 1,639 | 12 | 13 | 0.7% |
| `check_merge_readiness` | 1,564 | 32 | 1 | 2% |
| `get_pr` | 1,557 | 21 | 4 | 1.3% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,483 | 59 | 0 | 4% |
| `get_issue` | 1,444 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,402 | 104 | 2 | 7.4% |
| `create_pr` | 1,140 | 249 | 3 | 21.8% |
| `list` | 1,011 | 11 | 0 | 1.1% |
| `write` | 983 | 15 | 0 | 1.5% |
| `glob` | 932 | 4 | 2 | 0.4% |
| `get_branch` | 900 | 9 | 0 | 1% |
| `get_pr_diff` | 805 | 8 | 0 | 1% |
| `request_close_issue` | 703 | 7 | 0 | 1% |
| `merge_pr` | 588 | 3 | 0 | 0.5% |
| `search_issues` | 566 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 560 | 1 | 0 | 0.2% |
| `search_code` | 458 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 304 | 23 | 0 | 7.6% |
| `merge_base_into_branch` | 283 | 66 | 9 | 23.3% |
| `delegate` | 273 | 3 | 0 | 1.1% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_prs` | 214 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_workflow_runs` | 181 | 6 | 0 | 3.3% |
| `get_job_log` | 176 | 10 | 1 | 5.7% |
| `get_workflow_run` | 171 | 6 | 3 | 3.5% |
| `search_remote_code` | 165 | 51 | 0 | 30.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `create_root_issue` | 131 | 2 | 0 | 1.5% |
| `delegate_readonly` | 130 | 0 | 0 | 0% |
| `delegate_large` | 104 | 3 | 0 | 2.9% |
| `delegate_readonly_large` | 88 | 0 | 3 | 0% |
| `sync_branch` | 77 | 29 | 0 | 37.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 56 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `reload_environment` | 31 | 5 | 0 | 16.1% |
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
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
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
| `other` | 31,743 | 74.1% |
| `edit` | 4,543 | 10.6% |
| `search` | 3,359 | 7.8% |
| `open` | 1,822 | 4.3% |
| `verify` | 1,389 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 805 | 42.6% |
| `japanese` | 707 | 37.4% |
| `project/conventions` | 241 | 12.8% |
| `writing/japanese` | 33 | 1.7% |
| `invariant-shape` | 28 | 1.5% |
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
| 2026-12-23 | `github` | 11 | 5 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `github` | 5 | 3 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-23 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-23 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-23 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push d2ff9a3f12a9 to refs/heads/atomaton- |
| 2026-12-23 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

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
| **Atomaton Runner** | (all) | 1689 |
| Atomaton Runner | `api graphql` | 320 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 297 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 289 |
| Atomaton Runner | `run list` | 216 |
| Atomaton Runner | `pr view` | 100 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 66 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 46 |
| Atomaton Runner | `api rate_limit` | 38 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 30 |
| Atomaton Runner | `label create` | 30 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 26 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 24 |
| Atomaton Runner | `api repos/:repo/collaborators` | 19 |
| Atomaton Runner | `pr list` | 19 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 18 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 18 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 18 |
| Atomaton Runner | `api repos/:repo/commits/f3631e89f80b4173322ce466744887ff293c62ab/check-runs` | 10 |
| Atomaton Runner | `workflow run` | 10 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 9 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 9 |
| Atomaton Runner | `api repos/:repo/commits/adbfb3246e7011bf61385b8f3ac85af1a08ee69f/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/ebe85f84605a3777d0da93c0b62d94d395be79ef/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/ebebb66fa90d50217804b61b1d4fa7559eb57b95/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/1eed6200407472da7b33a8bf2e78f4cb2df1e12f/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/255b95a0f1291fb0277bbda9e14ce38379b75996/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/62a27777119de4184fd4e18bd2eeb380905f6045/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...f3631e89f80b4173322ce466744887ff293c62ab` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...1eed6200407472da7b33a8bf2e78f4cb2df1e12f` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...255b95a0f1291fb0277bbda9e14ce38379b75996` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...62a27777119de4184fd4e18bd2eeb380905f6045` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...7aa093603daea54004382dcb017376a434b2d0b7` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...adbfb3246e7011bf61385b8f3ac85af1a08ee69f` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ebe85f84605a3777d0da93c0b62d94d395be79ef` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ebebb66fa90d50217804b61b1d4fa7559eb57b95` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2140` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Runner | `api repos/:repo/commits/7161e7ca35e09f50a94b43ca9f38fa91a29eb772/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2079` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2080` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2141` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2144` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2160` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2161` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2163` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2165` | 1 |
| Atomaton Runner | `api repos/:repo/pulls` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| **Atomaton Check** | (all) | 1354 |
| Atomaton Check | `run list` | 488 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 355 |
| Atomaton Check | `api graphql` | 108 |
| Atomaton Check | `issue list` | 84 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 72 |
| Atomaton Check | `api repos/:repo/issues/:n` | 72 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 32 |
| Atomaton Check | `pr list` | 32 |
| Atomaton Check | `api repos/:repo/collaborators` | 28 |
| Atomaton Check | `issue create` | 28 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 8 |
| Atomaton Check | `workflow run` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 4 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 4 |
| Atomaton Check | `issue close` | 4 |
| Atomaton Check | `issue comment` | 4 |
| Atomaton Check | `api repos/:repo/releases/latest` | 3 |
| **Atomaton Validate PR** | (all) | 573 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 310 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 68 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 45 |
| Atomaton Validate PR | `pr view` | 41 |
| Atomaton Validate PR | `run list` | 20 |
| Atomaton Validate PR | `api graphql` | 19 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 11 |
| Atomaton Validate PR | `workflow run` | 11 |
| Atomaton Validate PR | `release download` | 9 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...d5adc09b6a319701a8c4feb144de6c7b3936ff61` | 5 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...ebebb66fa90d50217804b61b1d4fa7559eb57b95` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/ebebb66fa90d50217804b61b1d4fa7559eb57b95/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...0f4c20d823f6e72cd476f7c716cdf917e693b163` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...1c4fd1242cb188ade27b6747c0382adda8ca5812` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...7aa093603daea54004382dcb017376a434b2d0b7` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d651686535df894fe5416a984036792705877091...2390413074bc7f0978dc40e6ffa3c9c028d65c1b` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d651686535df894fe5416a984036792705877091...5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/0f4c20d823f6e72cd476f7c716cdf917e693b163/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/1c4fd1242cb188ade27b6747c0382adda8ca5812/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2390413074bc7f0978dc40e6ffa3c9c028d65c1b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/255b95a0f1291fb0277bbda9e14ce38379b75996/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/62a27777119de4184fd4e18bd2eeb380905f6045/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/d5adc09b6a319701a8c4feb144de6c7b3936ff61/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/f3631e89f80b4173322ce466744887ff293c62ab/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 1 |
| **Atomaton Run Watch** | (all) | 544 |
| Atomaton Run Watch | `run list` | 141 |
| Atomaton Run Watch | `api graphql` | 114 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 100 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 77 |
| Atomaton Run Watch | `api rate_limit` | 50 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 10 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 10 |
| Atomaton Run Watch | `label create` | 10 |
| Atomaton Run Watch | `pr view` | 10 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 5 |
| Atomaton Run Watch | `api repos/:repo/commits/ebebb66fa90d50217804b61b1d4fa7559eb57b95/check-runs` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/0f4c20d823f6e72cd476f7c716cdf917e693b163/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/1c4fd1242cb188ade27b6747c0382adda8ca5812/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/2390413074bc7f0978dc40e6ffa3c9c028d65c1b/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/89ceeb2683eb4b53c93efbc1cc767b57817da0b0/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/bb5646f72a65f5419bb522bb36dbf0f1e77a7e14/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/d5adc09b6a319701a8c4feb144de6c7b3936ff61/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Run Watch | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 489 |
| Atomaton Manual Comment | `run list` | 128 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 90 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 86 |
| Atomaton Manual Comment | `api graphql` | 49 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 45 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 27 |
| Atomaton Manual Comment | `workflow run` | 9 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 8 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 8 |
| Atomaton Manual Comment | `pr view` | 8 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 7 |
| Atomaton Manual Comment | `issue comment` | 5 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Manual Comment | `label create` | 3 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Manual Comment | `pr list` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2147` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2149` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 170 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 63 |
| Atomaton Sub-Issue Closed | `api graphql` | 50 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 29 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 10 |
| Atomaton Sub-Issue Closed | `pr list` | 8 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2087` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2133` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2134` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2136` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2137` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2138` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2144` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2160` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2161` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2165` | 1 |
| **Atomaton Patrol** | (all) | 156 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 68 |
| Atomaton Patrol | `api graphql` | 66 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 12 |
| Atomaton Patrol | `api rate_limit` | 8 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| **Atomaton PR Closed** | (all) | 16 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton PR Closed | `pr view` | 3 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/89ceeb2683eb4b53c93efbc1cc767b57817da0b0/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/926302748da107171f76a67978ad4f3318dedb4d/check-runs` | 1 |
| **Atomaton Deploy** | (all) | 7 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 4 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/e545d69393d059e127428b1a913920b20f408174...b7d2cbf80722251220481ba99505dd2e025f12b9` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 5001 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 03:00 | 74 | 8999 | Atomaton Check: 3048, Atomaton Patrol: 2, Atomaton Validate PR: 1553, Atomaton Run Watch: 254, Atomaton Entry: 2, Atomaton Runner: 3870, Atomaton Manual Comment: 239, Atomaton New Release: 2, Atomaton PR Closed: 26, Atomaton Deploy: 3, Atomaton Deploy Entry: 0 |
| 2026-12-23 04:00 | 8 | 583 | Atomaton Deploy: 3, Atomaton Validate PR: 348, Atomaton Sub-Issue Closed: 13, Atomaton Runner: 196, Atomaton New Release: 2, Atomaton Run Watch: 16, Atomaton Manual Comment: 5 |
| 2026-12-23 06:00 | 1 | 0 | Atomaton Deploy Entry: 0 |
| 2026-12-23 07:00 | 1 | 0 | Atomaton Deploy Entry: 0 |
| 2026-12-23 08:00 | 113 | 5001 | Atomaton PR Closed: 16, Atomaton Deploy: 7, Atomaton Deploy Entry: 1, Atomaton Manual Comment: 489, Atomaton Patrol: 156, Atomaton Run Watch: 544, Atomaton Validate PR: 573, Atomaton Sub-Issue Closed: 170, Atomaton Runner: 1689, Atomaton Check: 1354, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51286632226#1** |  |  | 102 | 188 |
| 51286632226 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51286632226 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51286632226 | Atomaton Runner / run | `pr view` | 12 |  |
| 51286632226 | Atomaton Runner / run | `run list` | 12 |  |
| 51286632226 | Atomaton Runner / run | `api graphql` | 11 |  |
| 51286632226 | Atomaton Runner / run | `api repos/:repo/commits/f3631e89f80b4173322ce466744887ff293c62ab/check-runs` | 6 |  |
| 51286632226 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 6 |  |
| 51286632226 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51286632226 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51286632226 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51286632226 | Atomaton Runner / run | `api repos/:repo/compare/main...f3631e89f80b4173322ce466744887ff293c62ab` | 2 |  |
| 51286632226 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51286632226 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51286632226 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51286632226 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51286632226 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51286632226 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51286632226 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51286632226 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51286632226 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51286632226 | Atomaton Runner / run | `label create` | 1 |  |
| 51286632226 | Atomaton Runner / run | `pr list` | 1 |  |
| **51286830817#1** |  |  | 50 | 150 |
| 51286830817 | Atomaton Runner / run | `api graphql` | 15 |  |
| 51286830817 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 12 |  |
| 51286830817 | Atomaton Runner / run | `run list` | 8 |  |
| 51286830817 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51286830817 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51286830817 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51286830817 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51286830817 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2165` | 1 |  |
| 51286830817 | Atomaton Runner / run | `pr list` | 1 |  |
| **51286962106#1** |  |  | 18 |  |
| 51286962106 | Atomaton Manual Comment / parse | `run list` | 8 |  |
| 51286962106 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51286962106 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51286962106 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51286962106 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |
| **51284920632#1** |  |  | 122 | 313 |
| 51284920632 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 21 |  |
| 51284920632 | Atomaton Runner / run | `run list` | 17 |  |
| 51284920632 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51284920632 | Atomaton Runner / run | `api graphql` | 13 |  |
| 51284920632 | Atomaton Runner / run | `pr view` | 11 |  |
| 51284920632 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51284920632 | Atomaton Runner / run | `api repos/:repo/commits/1eed6200407472da7b33a8bf2e78f4cb2df1e12f/check-runs` | 4 |  |
| 51284920632 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51284920632 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |
| 51284920632 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51284920632 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51284920632 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51284920632 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51284920632 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51284920632 | Atomaton Runner / run | `api repos/:repo/compare/main...1eed6200407472da7b33a8bf2e78f4cb2df1e12f` | 2 |  |
| 51284920632 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51284920632 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51284920632 | Atomaton Runner / run | `label create` | 2 |  |
| 51284920632 | Atomaton Runner / run | `workflow run` | 2 |  |
| 51284920632 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51284920632 | Atomaton Runner / run | `api repos/:repo/commits/ebebb66fa90d50217804b61b1d4fa7559eb57b95/check-runs` | 1 |  |
| 51284920632 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51284920632 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51284920632 | Atomaton Runner / run | `issue comment` | 1 |  |
| 51284920632 | Atomaton Runner / run | `pr list` | 1 |  |
| **51285764285#1** |  |  | 87 | 240 |
| 51285764285 | Atomaton Runner / run | `api graphql` | 25 |  |
| 51285764285 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |
| 51285764285 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51285764285 | Atomaton Runner / run | `run list` | 12 |  |
| 51285764285 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51285764285 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51285764285 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51285764285 | Atomaton Runner / run | `label create` | 2 |  |
| 51285764285 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51285764285 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51285764285 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2163` | 1 |  |
| 51285764285 | Atomaton Runner / run | `pr list` | 1 |  |
| 51285764285 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51287410186#1** |  |  | 5 |  |
| 51287410186 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51287410186 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51287410186 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51287923247#1** |  |  | 16 | 3 |
| 51287923247 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51287923247 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51287923247 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51287923247 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51287923247 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| **51287257342#1** |  |  | 0 |  |
| **51288022256#1** |  |  | 16 | 33 |
| 51288022256 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51288022256 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51288022256 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51288022256 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51288022256 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| **51286861084#1** |  |  | 136 | 286 |
| 51286861084 | Atomaton Runner / run | `api graphql` | 29 |  |
| 51286861084 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |
| 51286861084 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |
| 51286861084 | Atomaton Runner / run | `run list` | 12 |  |
| 51286861084 | Atomaton Runner / run | `pr view` | 11 |  |
| 51286861084 | Atomaton Runner / run | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 5 |  |
| 51286861084 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51286861084 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51286861084 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51286861084 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51286861084 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51286861084 | Atomaton Runner / run | `api repos/:repo/compare/main...7aa093603daea54004382dcb017376a434b2d0b7` | 2 |  |
| 51286861084 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51286861084 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51286861084 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51286861084 | Atomaton Runner / run | `label create` | 2 |  |
| 51286861084 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51286861084 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51286861084 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |  |
| 51286861084 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51286861084 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51286861084 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51286861084 | Atomaton Runner / run | `pr list` | 1 |  |
| 51286861084 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51286963937#1** |  |  | 1 |  |
| 51286963937 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2165` | 1 |  |
| **51288243348#1** |  |  | 23 | 47 |
| 51288243348 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51288243348 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51288243348 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51288243348 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51288243348 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51288243348 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51288243348 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51287686546#1** |  |  | 10 |  |
| 51287686546 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51287686546 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51287686546 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51287686546 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51287686546 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51288111431#1** |  |  | 68 | 109 |
| 51288111431 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 62 |  |
| 51288111431 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |
| 51288111431 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51288111431 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
| **51287759542#1** |  |  | 18 |  |
| 51287759542 | Atomaton Manual Comment / parse | `run list` | 8 |  |
| 51287759542 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51287759542 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51287759542 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51287759542 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |
| **51287801417#1** |  |  | 18 |  |
| 51287801417 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51287801417 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51287801417 | Atomaton Manual Comment / parse | `api graphql` | 2 |  |
| 51287801417 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51287801417 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51287801417 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51287801417 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51287801417 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51287801417 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51287801417 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51287801417 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51288363772#1** |  |  | 17 | 13 |
| 51288363772 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51288363772 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51288363772 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51288363772 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51288363772 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51288363772 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| **51288406286#1** |  |  | 16 | 5 |
| 51288406286 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51288406286 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51288406286 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51288406286 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51288406286 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| **51288457045#1** |  |  | 25 | 11 |
| 51288457045 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51288457045 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51288457045 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51288457045 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51288457045 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51288457045 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51288457045 | Atomaton Run Watch / watch | `api repos/:repo/commits/bb5646f72a65f5419bb522bb36dbf0f1e77a7e14/check-runs` | 1 |  |
| 51288457045 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51288457045 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51288457045 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51288457045 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51289064945#1** |  |  | 11 |  |
| 51289064945 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51289064945 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51289064945 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51289064945 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51289064945 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
