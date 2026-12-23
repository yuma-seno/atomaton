# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,763 | 0.8% | 36 | 4,724 | 6 | 7.2 |
| Last 30 days | 4,236 | 3% | 92 | 5,108 | 9 | 10.0 |
| Last year | 5,063 | 3.9% | 119 | 10,246 | 10 | 11.1 |
| All time | 5,063 | 3.9% | 119 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,865 |
| `failed` | 147 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

765 sessions.

**Ran to an end without a report:** 166 of 762 sessions whose last run the core recorded as `completed` — 21.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**558,439,622 tokens** over 1,008 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.7% of that prompt was served from cache**, over the 985 of 1,008 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 299,627 | 1,264,097 | 3,909,043 | 9,592,390 | 558,439,622 |
| messages per session | 44 | 125 | 256 | 345 | 45,431 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 256 | 33.5% |
| `reviewer` | 250 | 32.7% |
| `atomaton` | 195 | 25.5% |
| `architect` | 64 | 8.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,448 | 299 | 117 | 4.6% |
| `read` | 3,054 | 101 | 4 | 3.3% |
| `grep` | 2,042 | 190 | 7 | 9.3% |
| `edit` | 737 | 19 | 0 | 2.6% |
| `check_merge_readiness` | 559 | 32 | 1 | 5.7% |
| `commit_and_push` | 473 | 50 | 1 | 10.6% |
| `create_pr` | 451 | 136 | 2 | 30.2% |
| `load_skill` | 351 | 13 | 2 | 3.7% |
| `get_issue_comments` | 301 | 12 | 1 | 4% |
| `get_issue` | 250 | 4 | 0 | 1.6% |
| `request_close_issue` | 228 | 2 | 0 | 0.9% |
| `get_pr` | 218 | 10 | 2 | 4.6% |
| `merge_base_into_branch` | 214 | 70 | 9 | 32.7% |
| `delegate` | 212 | 1 | 0 | 0.5% |
| `list_workflow_runs` | 208 | 9 | 0 | 4.3% |
| `get_job_log` | 204 | 11 | 1 | 5.4% |
| `merge_pr` | 190 | 1 | 0 | 0.5% |
| `get_workflow_run` | 182 | 7 | 3 | 3.8% |
| `search_issues` | 176 | 1 | 0 | 0.6% |
| `get_pr_diff` | 175 | 4 | 0 | 2.3% |
| `fetch` | 169 | 6 | 0 | 3.6% |
| `create_sub_issue` | 161 | 7 | 2 | 4.3% |
| `write` | 149 | 3 | 0 | 2% |
| `search_code` | 147 | 0 | 0 | 0% |
| `get_branch` | 142 | 7 | 0 | 4.9% |
| `get_check_runs` | 130 | 9 | 0 | 6.9% |
| `launch_sub_agent` | 110 | 15 | 1 | 13.6% |
| `glob` | 102 | 3 | 0 | 2.9% |
| `update_pr` | 91 | 5 | 0 | 5.5% |
| `delegate_large` | 63 | 0 | 0 | 0% |
| `list` | 62 | 3 | 0 | 4.8% |
| `delegate_readonly_large` | 59 | 0 | 0 | 0% |
| `create_root_issue` | 57 | 1 | 0 | 1.8% |
| `delegate_readonly` | 42 | 0 | 0 | 0% |
| `list_prs` | 34 | 0 | 0 | 0% |
| `reload_environment` | 27 | 5 | 0 | 18.5% |
| `sync_branch` | 23 | 8 | 0 | 34.8% |
| `get_pr_reviews` | 22 | 2 | 0 | 9.1% |
| `search_remote_code` | 14 | 5 | 0 | 35.7% |
| `list_issues` | 10 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `read_public_thread` | 4 | 0 | 0 | 0% |
| `list_pr_review_comments` | 3 | 0 | 1 | 0% |
| `publish_draft` | 2 | 1 | 0 | 50% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,452 | 69% |
| `edit` | 985 | 15.3% |
| `open` | 490 | 7.6% |
| `search` | 366 | 5.7% |
| `verify` | 155 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 198 | 56.4% |
| `conventions` | 136 | 38.7% |
| `invariant-shape` | 12 | 3.4% |
| `reference-repos` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `environment` | 1 | 0.3% |
| `web-search` | 1 | 0.3% |

## Last 30 days

1,859 sessions.

**Ran to an end without a report:** 488 of 1,817 sessions whose last run the core recorded as `completed` — 26.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,779,794,882 tokens** over 2,086 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 2,062 of 2,086 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 583,560 | 3,131,587 | 9,765,436 | 35,882,108 | 2,779,794,882 |
| messages per session | 78 | 223 | 340 | 598 | 188,854 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 651 | 35% |
| `engineer` | 626 | 33.7% |
| `atomaton` | 496 | 26.7% |
| `architect` | 78 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,752 | 921 | 532 | 2.7% |
| `read` | 20,558 | 241 | 19 | 1.2% |
| `grep` | 10,648 | 290 | 26 | 2.7% |
| `edit` | 5,817 | 140 | 1 | 2.4% |
| `load_skill` | 1,600 | 14 | 3 | 0.9% |
| `fetch` | 1,455 | 102 | 1 | 7% |
| `check_merge_readiness` | 1,382 | 42 | 1 | 3% |
| `get_issue_comments` | 1,304 | 13 | 3 | 1% |
| `commit_and_push` | 1,222 | 104 | 2 | 8.5% |
| `get_pr` | 1,204 | 15 | 4 | 1.2% |
| `get_check_runs` | 1,141 | 47 | 0 | 4.1% |
| `get_issue` | 1,086 | 5 | 2 | 0.5% |
| `create_pr` | 970 | 192 | 3 | 19.8% |
| `write` | 785 | 13 | 0 | 1.7% |
| `get_branch` | 692 | 11 | 0 | 1.6% |
| `get_pr_diff` | 677 | 5 | 0 | 0.7% |
| `list` | 624 | 7 | 0 | 1.1% |
| `glob` | 614 | 3 | 1 | 0.5% |
| `request_close_issue` | 594 | 6 | 0 | 1% |
| `merge_pr` | 518 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 472 | 2 | 0 | 0.4% |
| `search_issues` | 443 | 1 | 0 | 0.2% |
| `search_code` | 407 | 0 | 2 | 0% |
| `create_sub_issue` | 313 | 12 | 2 | 3.8% |
| `update_pr` | 311 | 25 | 0 | 8% |
| `merge_base_into_branch` | 299 | 78 | 9 | 26.1% |
| `delegate` | 272 | 3 | 0 | 1.1% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `list_workflow_runs` | 208 | 9 | 0 | 4.3% |
| `get_job_log` | 204 | 11 | 1 | 5.4% |
| `launch_sub_agent` | 197 | 17 | 1 | 8.6% |
| `get_workflow_run` | 182 | 7 | 3 | 3.8% |
| `list_prs` | 148 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `create_root_issue` | 104 | 2 | 0 | 1.9% |
| `delegate_readonly` | 102 | 0 | 0 | 0% |
| `delegate_large` | 97 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 86 | 0 | 0 | 0% |
| `sync_branch` | 62 | 23 | 0 | 37.1% |
| `list_issues` | 41 | 2 | 0 | 4.9% |
| `reload_environment` | 31 | 5 | 0 | 16.1% |
| `publish_draft` | 28 | 6 | 0 | 21.4% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 25,202 | 72.5% |
| `edit` | 3,914 | 11.3% |
| `search` | 2,865 | 8.2% |
| `open` | 1,616 | 4.7% |
| `verify` | 1,155 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 810 | 50.6% |
| `japanese` | 723 | 45.2% |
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

2,178 sessions.

**Ran to an end without a report:** 548 of 2,123 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,913,888,924 tokens** over 2,493 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,467 of 2,493 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,294 | 3,563,700 | 11,979,849 | 73,718,100 | 3,913,888,924 |
| messages per session | 85 | 237 | 401 | 731 | 242,020 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 784 | 36% |
| `engineer` | 731 | 33.6% |
| `atomaton` | 576 | 26.4% |
| `architect` | 79 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,225 | 1,092 | 654 | 2.5% |
| `read` | 27,015 | 275 | 19 | 1% |
| `grep` | 15,612 | 402 | 46 | 2.6% |
| `edit` | 8,031 | 178 | 1 | 2.2% |
| `fetch` | 2,509 | 200 | 1 | 8% |
| `load_skill` | 1,699 | 23 | 3 | 1.4% |
| `get_issue_comments` | 1,665 | 13 | 13 | 0.8% |
| `check_merge_readiness` | 1,602 | 42 | 1 | 2.6% |
| `get_pr` | 1,566 | 24 | 4 | 1.5% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,495 | 60 | 0 | 4% |
| `get_issue` | 1,451 | 19 | 7 | 1.3% |
| `commit_and_push` | 1,428 | 114 | 2 | 8% |
| `create_pr` | 1,149 | 249 | 3 | 21.7% |
| `list` | 1,014 | 12 | 0 | 1.2% |
| `write` | 988 | 15 | 0 | 1.5% |
| `glob` | 942 | 4 | 2 | 0.4% |
| `get_branch` | 905 | 11 | 0 | 1.2% |
| `get_pr_diff` | 819 | 8 | 0 | 1% |
| `request_close_issue` | 704 | 7 | 0 | 1% |
| `merge_pr` | 589 | 3 | 0 | 0.5% |
| `search_issues` | 575 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 562 | 2 | 0 | 0.4% |
| `search_code` | 459 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 316 | 0 | 1 | 0% |
| `update_pr` | 311 | 25 | 0 | 8% |
| `merge_base_into_branch` | 304 | 78 | 9 | 25.7% |
| `delegate` | 301 | 3 | 0 | 1% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_prs` | 216 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_workflow_runs` | 208 | 9 | 0 | 4.3% |
| `get_job_log` | 204 | 11 | 1 | 5.4% |
| `get_workflow_run` | 182 | 7 | 3 | 3.8% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 138 | 3 | 0 | 2.2% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 131 | 0 | 0 | 0% |
| `delegate_large` | 105 | 3 | 0 | 2.9% |
| `delegate_readonly_large` | 93 | 0 | 3 | 0% |
| `sync_branch` | 78 | 30 | 0 | 38.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 58 | 2 | 0 | 3.4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `reload_environment` | 32 | 5 | 0 | 15.6% |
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
| `other` | 31,954 | 73.9% |
| `edit` | 4,580 | 10.6% |
| `search` | 3,401 | 7.9% |
| `open` | 1,888 | 4.4% |
| `verify` | 1,402 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 810 | 42.4% |
| `japanese` | 723 | 37.9% |
| `project/conventions` | 241 | 12.6% |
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

2,301 sessions.

**Ran to an end without a report:** 548 of 2,123 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,913,888,924 tokens** over 2,493 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,467 of 2,493 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,294 | 3,563,700 | 11,979,849 | 73,718,100 | 3,913,888,924 |
| messages per session | 79 | 234 | 398 | 731 | 242,532 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 820 | 35.6% |
| `reviewer` | 793 | 34.5% |
| `atomaton` | 600 | 26.1% |
| `architect` | 79 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 43,225 | 1,092 | 654 | 2.5% |
| `read` | 27,015 | 275 | 19 | 1% |
| `grep` | 15,612 | 402 | 46 | 2.6% |
| `edit` | 8,031 | 178 | 1 | 2.2% |
| `fetch` | 2,509 | 200 | 1 | 8% |
| `load_skill` | 1,699 | 23 | 3 | 1.4% |
| `get_issue_comments` | 1,665 | 13 | 13 | 0.8% |
| `check_merge_readiness` | 1,602 | 42 | 1 | 2.6% |
| `get_pr` | 1,566 | 24 | 4 | 1.5% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,495 | 60 | 0 | 4% |
| `get_issue` | 1,451 | 19 | 7 | 1.3% |
| `commit_and_push` | 1,428 | 114 | 2 | 8% |
| `create_pr` | 1,149 | 249 | 3 | 21.7% |
| `list` | 1,014 | 12 | 0 | 1.2% |
| `write` | 988 | 15 | 0 | 1.5% |
| `glob` | 942 | 4 | 2 | 0.4% |
| `get_branch` | 905 | 11 | 0 | 1.2% |
| `get_pr_diff` | 819 | 8 | 0 | 1% |
| `request_close_issue` | 704 | 7 | 0 | 1% |
| `merge_pr` | 589 | 3 | 0 | 0.5% |
| `search_issues` | 575 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 562 | 2 | 0 | 0.4% |
| `search_code` | 459 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 316 | 0 | 1 | 0% |
| `update_pr` | 311 | 25 | 0 | 8% |
| `merge_base_into_branch` | 304 | 78 | 9 | 25.7% |
| `delegate` | 301 | 3 | 0 | 1% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_prs` | 216 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_workflow_runs` | 208 | 9 | 0 | 4.3% |
| `get_job_log` | 204 | 11 | 1 | 5.4% |
| `get_workflow_run` | 182 | 7 | 3 | 3.8% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_root_issue` | 138 | 3 | 0 | 2.2% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 131 | 0 | 0 | 0% |
| `delegate_large` | 105 | 3 | 0 | 2.9% |
| `delegate_readonly_large` | 93 | 0 | 3 | 0% |
| `sync_branch` | 78 | 30 | 0 | 38.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 58 | 2 | 0 | 3.4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `reload_environment` | 32 | 5 | 0 | 15.6% |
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
| `other` | 31,954 | 73.9% |
| `edit` | 4,580 | 10.6% |
| `search` | 3,401 | 7.9% |
| `open` | 1,888 | 4.4% |
| `verify` | 1,402 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 810 | 42.4% |
| `japanese` | 723 | 37.9% |
| `project/conventions` | 241 | 12.6% |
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
| 2026-12-23 | `github` | 8 | 3 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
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
| **Atomaton Check** | (all) | 5110 |
| Atomaton Check | `run list` | 1850 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1341 |
| Atomaton Check | `api graphql` | 409 |
| Atomaton Check | `issue list` | 315 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 273 |
| Atomaton Check | `api repos/:repo/issues/:n` | 270 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 120 |
| Atomaton Check | `pr list` | 120 |
| Atomaton Check | `api repos/:repo/collaborators` | 105 |
| Atomaton Check | `issue create` | 105 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 30 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 30 |
| Atomaton Check | `workflow run` | 30 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 15 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 15 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 15 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 15 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 15 |
| Atomaton Check | `issue close` | 15 |
| Atomaton Check | `issue comment` | 15 |
| Atomaton Check | `api repos/:repo/releases/latest` | 7 |
| **Atomaton Runner** | (all) | 2617 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 482 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 438 |
| Atomaton Runner | `api graphql` | 385 |
| Atomaton Runner | `run list` | 287 |
| Atomaton Runner | `pr view` | 207 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 83 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 80 |
| Atomaton Runner | `api rate_limit` | 58 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 54 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 47 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 43 |
| Atomaton Runner | `label create` | 43 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 35 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 33 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 33 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 27 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 27 |
| Atomaton Runner | `pr list` | 27 |
| Atomaton Runner | `api repos/:repo/collaborators` | 25 |
| Atomaton Runner | `workflow run` | 20 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 17 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 14 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 10 |
| Atomaton Runner | `api repos/:repo/commits/ad5ef4e9abadc67e29224ffb097488c9e56848df/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/c8c1f6da99f16bcf04924d4415738451a5a7c463/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/1f5036fcaec72778d36c195c5c25b7e1a10a33d0/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/36f85ad4cc1622e8c01b0978e1550a08fb18039b/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/6578c2208fb91889fc9b3e037eeeaea311f54466/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/bb5646f72a65f5419bb522bb36dbf0f1e77a7e14/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/e089d43198e6f860c64aed39190a78f7554fe08d/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/4285ad4ce7e5785ee166929bf08f2e6a82a46187/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/ed87befc4b0fd25fe8d18275124ef4bfa884ac57/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2076` | 5 |
| Atomaton Runner | `api repos/:repo/commits/27079bc8d06abac591d1ea0cddddfe431a2ea9cc/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/27469adbb99667c1b924e15cc9f36d188755f4b7/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/cb781f3930890ad5d2c5caa63c9927a6e9655736/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/e6cc76a10c7636413d8f5b5555b3ae9a07aa2662/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...ad5ef4e9abadc67e29224ffb097488c9e56848df` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...c8c1f6da99f16bcf04924d4415738451a5a7c463` | 4 |
| Atomaton Runner | `api repos/:repo/commits/ac2f32d342545ae982bd70b6f74a625f3f46eb95/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2172` | 3 |
| Atomaton Runner | `api repos/:repo/commits/5e876ca2ce9f606dd67933dc61ae246892cda382/check-runs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2076...4285ad4ce7e5785ee166929bf08f2e6a82a46187` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...1f5036fcaec72778d36c195c5c25b7e1a10a33d0` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...27079bc8d06abac591d1ea0cddddfe431a2ea9cc` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...27469adbb99667c1b924e15cc9f36d188755f4b7` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...36f85ad4cc1622e8c01b0978e1550a08fb18039b` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...6578c2208fb91889fc9b3e037eeeaea311f54466` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ac2f32d342545ae982bd70b6f74a625f3f46eb95` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...bb5646f72a65f5419bb522bb36dbf0f1e77a7e14` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...cb781f3930890ad5d2c5caa63c9927a6e9655736` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...e089d43198e6f860c64aed39190a78f7554fe08d` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...e6cc76a10c7636413d8f5b5555b3ae9a07aa2662` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ed87befc4b0fd25fe8d18275124ef4bfa884ac57` | 2 |
| Atomaton Runner | `api repos/:repo/pulls` | 2 |
| Atomaton Runner | `issue comment` | 2 |
| Atomaton Runner | `api repos/:repo/commits/1eed6200407472da7b33a8bf2e78f4cb2df1e12f/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/20025053fc6fabcd1e9ac19b7ea451d8fb0cceb9/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/80073f2349d087cd0db6ad865c705aa26d39f89b/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/e18093f84569a96ac473b3a89d97d4a07c73aca5/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/e1c2a50dd8f70c154e87a3189d0924d8cf3c832e/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...5e876ca2ce9f606dd67933dc61ae246892cda382` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2149` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2166` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2167` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2174` | 1 |
| Atomaton Runner | `api repos/:repo/merges` | 1 |
| **Atomaton Validate PR** | (all) | 2354 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1911 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 95 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 72 |
| Atomaton Validate PR | `pr view` | 58 |
| Atomaton Validate PR | `run list` | 44 |
| Atomaton Validate PR | `api graphql` | 36 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 24 |
| Atomaton Validate PR | `workflow run` | 23 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 14 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 12 |
| Atomaton Validate PR | `workflow view` | 9 |
| Atomaton Validate PR | `release download` | 8 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 7 |
| Atomaton Validate PR | `issue comment` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/cb781f3930890ad5d2c5caa63c9927a6e9655736/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/5becb77be5135af0fe576394106acfcd229f894a...4285ad4ce7e5785ee166929bf08f2e6a82a46187` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/63290f28b09f419978fa22bc79c840f7e9678bf4...1f5036fcaec72778d36c195c5c25b7e1a10a33d0` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/63290f28b09f419978fa22bc79c840f7e9678bf4...9116a06edb20ccf103c9539f990df5413f7458d2` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...fdcd6cedad440256b2cd94ac172dc9ebbf8fb3c1` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d651686535df894fe5416a984036792705877091...84f6c6eb53ee689a9d7b3023546208e01bf802f9` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d651686535df894fe5416a984036792705877091...bb5646f72a65f5419bb522bb36dbf0f1e77a7e14` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/f62fbd1a1e12aeb7b9bb5083fa2acdeac8c7c529...7cb400f430b7f9d0d375807b7e008a1143b2db9f` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/1f5036fcaec72778d36c195c5c25b7e1a10a33d0/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/27469adbb99667c1b924e15cc9f36d188755f4b7/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/36f85ad4cc1622e8c01b0978e1550a08fb18039b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/4285ad4ce7e5785ee166929bf08f2e6a82a46187/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/6578c2208fb91889fc9b3e037eeeaea311f54466/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/675ae8f4dddaf966cfc60180ab319f05d4986d8e/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/76730c9fc564a56ffaf7383a7d09c242f4a683be/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/7cb400f430b7f9d0d375807b7e008a1143b2db9f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/80073f2349d087cd0db6ad865c705aa26d39f89b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/9116a06edb20ccf103c9539f990df5413f7458d2/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ad5ef4e9abadc67e29224ffb097488c9e56848df/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/bb5646f72a65f5419bb522bb36dbf0f1e77a7e14/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/c8c1f6da99f16bcf04924d4415738451a5a7c463/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/e089d43198e6f860c64aed39190a78f7554fe08d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/e1c2a50dd8f70c154e87a3189d0924d8cf3c832e/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ed87befc4b0fd25fe8d18275124ef4bfa884ac57/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...80073f2349d087cd0db6ad865c705aa26d39f89b` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2076` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| **Atomaton Patrol** | (all) | 296 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 201 |
| Atomaton Patrol | `api graphql` | 67 |
| Atomaton Patrol | `api rate_limit` | 14 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 11 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 3 |
| **Atomaton Run Watch** | (all) | 243 |
| Atomaton Run Watch | `run list` | 65 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 44 |
| Atomaton Run Watch | `api rate_limit` | 34 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 34 |
| Atomaton Run Watch | `api graphql` | 22 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 7 |
| Atomaton Run Watch | `label create` | 7 |
| Atomaton Run Watch | `pr view` | 7 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 6 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/1f5036fcaec72778d36c195c5c25b7e1a10a33d0/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/4285ad4ce7e5785ee166929bf08f2e6a82a46187/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/76730c9fc564a56ffaf7383a7d09c242f4a683be/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/7cb400f430b7f9d0d375807b7e008a1143b2db9f/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/9116a06edb20ccf103c9539f990df5413f7458d2/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/bb5646f72a65f5419bb522bb36dbf0f1e77a7e14/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-2076` | 1 |
| **Atomaton Manual Comment** | (all) | 165 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 48 |
| Atomaton Manual Comment | `run list` | 35 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 17 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 16 |
| Atomaton Manual Comment | `api graphql` | 8 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 7 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 7 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 7 |
| Atomaton Manual Comment | `pr view` | 7 |
| Atomaton Manual Comment | `workflow run` | 7 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 6 |
| **Atomaton Sub-Issue Closed** | (all) | 81 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 48 |
| Atomaton Sub-Issue Closed | `api graphql` | 13 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 10 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 4 |
| Atomaton Sub-Issue Closed | `pr list` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2166` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2174` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2177` | 1 |
| Atomaton Sub-Issue Closed | `issue comment` | 1 |
| **Atomaton PR Closed** | (all) | 45 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 10 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 9 |
| Atomaton PR Closed | `api graphql` | 5 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 5 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 5 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 5 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `run list` | 2 |
| Atomaton PR Closed | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton PR Closed | `issue comment` | 1 |
| **Atomaton Entry** | (all) | 38 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 13 |
| Atomaton Entry | `api graphql` | 5 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 4 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |
| Atomaton Entry | `api rate_limit` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2177` | 1 |
| **Atomaton Deploy** | (all) | 3 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 10955 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 06:00 | 1 | 0 | Atomaton Deploy Entry: 0 |
| 2026-12-23 07:00 | 1 | 0 | Atomaton Deploy Entry: 0 |
| 2026-12-23 08:00 | 174 | 7521 | Atomaton PR Closed: 16, Atomaton Deploy: 7, Atomaton Deploy Entry: 1, Atomaton Manual Comment: 658, Atomaton Patrol: 160, Atomaton Run Watch: 605, Atomaton Validate PR: 618, Atomaton Sub-Issue Closed: 326, Atomaton Runner: 3095, Atomaton Check: 2033, Atomaton New Release: 2 |
| 2026-12-23 09:00 | 137 | 10654 | Atomaton Validate PR: 1836, Atomaton Check: 5109, Atomaton Runner: 2906, Atomaton Patrol: 225, Atomaton Sub-Issue Closed: 81, Atomaton Manual Comment: 165, Atomaton Run Watch: 243, Atomaton Deploy: 3, Atomaton New Release: 2, Atomaton Entry: 38, Atomaton PR Closed: 45, Atomaton Deploy Entry: 1 |
| 2026-12-23 10:00 | 16 | 2504 | Atomaton Validate PR: 1159, Atomaton Check: 1017, Atomaton Runner: 255, Atomaton New Release: 2, Atomaton Patrol: 71 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51303058240#1** |  |  | 4 | 0 |
| 51303058240 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51303058240 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51303058240 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51303138445#1** |  |  | 4 | 0 |
| 51303138445 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51303138445 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51303138445 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51303196100#1** |  |  | 5 |  |
| 51303196100 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51303196100 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51303196100 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51303293234#1** |  |  | 4 | 0 |
| 51303293234 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51303293234 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51303293234 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51301881949#1** |  |  | 29 | 82 |
| 51301881949 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 7 |  |
| 51301881949 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51301881949 | Atomaton Runner / run | `pr view` | 4 |  |
| 51301881949 | Atomaton Runner / run | `api graphql` | 3 |  |
| 51301881949 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51301881949 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51301881949 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51301881949 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51301881949 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51301881949 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51301881949 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| **51301949823#1** |  |  | 32 | 57 |
| 51301949823 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 8 |  |
| 51301949823 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51301949823 | Atomaton Runner / run | `api graphql` | 5 |  |
| 51301949823 | Atomaton Runner / run | `pr view` | 4 |  |
| 51301949823 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51301949823 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51301949823 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51301949823 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51301949823 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51301949823 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51301949823 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| **51303414769#1** |  |  | 1 |  |
| 51303414769 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |
| **51303415109#1** |  |  | 34 |  |
| 51303415109 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51303415109 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 5 |  |
| 51303415109 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |  |
| 51303415109 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |  |
| 51303415109 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |  |
| 51303415109 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51303415109 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 3 |  |
| 51303415109 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |
| 51303415109 | Atomaton PR Closed / reinvoke-origin-agent | `run list` | 2 |  |
| 51303415109 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51303415109 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |
| 51303415109 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |
| **51303479672#1** |  |  | 11 |  |
| 51303479672 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51303479672 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51303479672 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51303479672 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51303479672 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51303479672 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |
| 51303479672 | Atomaton PR Closed / notify-rejected | `api repos/:repo/issues/:n` | 1 |  |
| 51303479672 | Atomaton PR Closed / notify-rejected | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51303479672 | Atomaton PR Closed / notify-rejected | `issue comment` | 1 |  |
| 51303479672 | Atomaton PR Closed / notify-rejected | `pr view` | 1 |  |
| **51303479413#1** |  |  | 5 |  |
| 51303479413 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51303479413 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51303479413 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51302637975#1** |  |  | 29 | 63 |
| 51302637975 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 7 |  |
| 51302637975 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51302637975 | Atomaton Runner / run | `pr view` | 4 |  |
| 51302637975 | Atomaton Runner / run | `api graphql` | 3 |  |
| 51302637975 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51302637975 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51302637975 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51302637975 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51302637975 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51302637975 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51302637975 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| **51303560434#1** |  |  | 4 | 0 |
| 51303560434 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51303560434 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51303560434 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51303702776#1** |  |  | 5 |  |
| 51303702776 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51303702776 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51303702776 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51303760537#1** |  |  | 4 | 0 |
| 51303760537 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51303760537 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51303760537 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51304338430#1** |  |  | 132 | 80 |
| 51304338430 | Atomaton Runner / run | `api graphql` | 26 |  |
| 51304338430 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 23 |  |
| 51304338430 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |
| 51304338430 | Atomaton Runner / run | `run list` | 12 |  |
| 51304338430 | Atomaton Runner / run | `pr view` | 11 |  |
| 51304338430 | Atomaton Runner / run | `api repos/:repo/commits/4285ad4ce7e5785ee166929bf08f2e6a82a46187/check-runs` | 5 |  |
| 51304338430 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2076` | 5 |  |
| 51304338430 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51304338430 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51304338430 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51304338430 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2076...4285ad4ce7e5785ee166929bf08f2e6a82a46187` | 2 |  |
| 51304338430 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51304338430 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51304338430 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51304338430 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51304338430 | Atomaton Runner / run | `label create` | 2 |  |
| 51304338430 | Atomaton Runner / run | `pr list` | 2 |  |
| 51304338430 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51304338430 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51304338430 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 1 |  |
| 51304338430 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51304338430 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51304338430 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51304338430 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51304338430 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51304338430 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51304385924#1** |  |  | 123 | 77 |
| 51304385924 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |
| 51304385924 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51304385924 | Atomaton Runner / run | `api graphql` | 14 |  |
| 51304385924 | Atomaton Runner / run | `run list` | 12 |  |
| 51304385924 | Atomaton Runner / run | `pr view` | 11 |  |
| 51304385924 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 6 |  |
| 51304385924 | Atomaton Runner / run | `api repos/:repo/commits/ad5ef4e9abadc67e29224ffb097488c9e56848df/check-runs` | 5 |  |
| 51304385924 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51304385924 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51304385924 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 3 |  |
| 51304385924 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 3 |  |
| 51304385924 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51304385924 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51304385924 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51304385924 | Atomaton Runner / run | `api repos/:repo/compare/main...ad5ef4e9abadc67e29224ffb097488c9e56848df` | 2 |  |
| 51304385924 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51304385924 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51304385924 | Atomaton Runner / run | `label create` | 2 |  |
| 51304385924 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51304385924 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51304385924 | Atomaton Runner / run | `pr list` | 1 |  |
| 51304385924 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51305324399#1** |  |  | 0 |  |
| **51305670541#1** |  |  | 0 |  |
| **51305824524#1** |  |  | 2 |  |
| 51305824524 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51305824524 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51305809666#1** |  |  | 71 | 114 |
| 51305809666 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 64 |  |
| 51305809666 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |
| 51305809666 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |
| 51305809666 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |
