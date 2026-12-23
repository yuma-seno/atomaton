# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,052 | 2.2% | 42 | 4,724 | 6 | 8.0 |
| Last 30 days | 4,634 | 3.4% | 93 | 5,108 | 9 | 10.0 |
| Last year | 5,468 | 4.2% | 116 | 10,246 | 9 | 11.1 |
| All time | 5,468 | 4.2% | 116 | 10,246 | 9 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,239 |
| `failed` | 178 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

805 sessions.

**Ran to an end without a report:** 177 of 794 sessions whose last run the core recorded as `completed` — 22.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**668,401,076 tokens** over 1,148 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the 1,126 of 1,148 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 342,012 | 1,298,086 | 3,909,043 | 9,592,390 | 668,401,076 |
| messages per session | 49 | 138 | 265 | 345 | 52,977 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 270 | 33.5% |
| `reviewer` | 268 | 33.3% |
| `atomaton` | 198 | 24.6% |
| `architect` | 69 | 8.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,022 | 314 | 111 | 4.5% |
| `read` | 3,800 | 102 | 2 | 2.7% |
| `grep` | 2,522 | 212 | 7 | 8.4% |
| `check_merge_readiness` | 784 | 41 | 1 | 5.2% |
| `edit` | 710 | 16 | 0 | 2.3% |
| `commit_and_push` | 539 | 64 | 1 | 11.9% |
| `get_issue_comments` | 495 | 15 | 1 | 3% |
| `load_skill` | 486 | 14 | 2 | 2.9% |
| `create_pr` | 457 | 135 | 2 | 29.5% |
| `merge_base_into_branch` | 344 | 67 | 9 | 19.5% |
| `list_workflow_runs` | 336 | 18 | 0 | 5.4% |
| `get_issue` | 335 | 4 | 0 | 1.2% |
| `get_pr` | 285 | 8 | 1 | 2.8% |
| `get_pr_diff` | 265 | 2 | 0 | 0.8% |
| `search_issues` | 252 | 0 | 0 | 0% |
| `get_job_log` | 233 | 10 | 1 | 4.3% |
| `delegate` | 231 | 1 | 0 | 0.4% |
| `get_workflow_run` | 230 | 7 | 3 | 3% |
| `request_close_issue` | 226 | 4 | 0 | 1.8% |
| `merge_pr` | 187 | 2 | 0 | 1.1% |
| `get_check_runs` | 163 | 10 | 0 | 6.1% |
| `fetch` | 156 | 7 | 0 | 4.5% |
| `search_code` | 150 | 0 | 0 | 0% |
| `get_branch` | 148 | 5 | 0 | 3.4% |
| `create_sub_issue` | 145 | 7 | 1 | 4.8% |
| `write` | 142 | 3 | 0 | 2.1% |
| `update_pr` | 126 | 6 | 0 | 4.8% |
| `glob` | 114 | 3 | 0 | 2.6% |
| `launch_sub_agent` | 98 | 16 | 1 | 16.3% |
| `create_root_issue` | 76 | 0 | 0 | 0% |
| `delegate_readonly_large` | 74 | 0 | 0 | 0% |
| `delegate_large` | 73 | 0 | 0 | 0% |
| `list` | 65 | 3 | 0 | 4.6% |
| `list_prs` | 47 | 0 | 0 | 0% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `get_pr_reviews` | 38 | 0 | 0 | 0% |
| `reload_environment` | 31 | 7 | 0 | 22.6% |
| `sync_branch` | 22 | 3 | 0 | 13.6% |
| `list_issues` | 15 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `list_pr_review_comments` | 4 | 0 | 1 | 0% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,784 | 68.1% |
| `edit` | 1,141 | 16.2% |
| `open` | 547 | 7.8% |
| `search` | 376 | 5.4% |
| `verify` | 174 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 300 | 61.7% |
| `conventions` | 159 | 32.7% |
| `invariant-shape` | 19 | 3.9% |
| `reference-repos` | 3 | 0.6% |
| `screenshot` | 2 | 0.4% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,944 sessions.

**Ran to an end without a report:** 502 of 1,894 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,919,927,623 tokens** over 2,288 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the 2,264 of 2,288 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 571,954 | 2,990,728 | 9,427,728 | 35,882,108 | 2,919,927,623 |
| messages per session | 80 | 222 | 340 | 598 | 198,441 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 684 | 35.2% |
| `engineer` | 654 | 33.6% |
| `atomaton` | 512 | 26.3% |
| `architect` | 86 | 4.4% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 35,571 | 961 | 539 | 2.7% |
| `read` | 21,379 | 247 | 19 | 1.2% |
| `grep` | 11,162 | 318 | 26 | 2.8% |
| `edit` | 5,826 | 140 | 1 | 2.4% |
| `load_skill` | 1,745 | 15 | 3 | 0.9% |
| `check_merge_readiness` | 1,636 | 51 | 1 | 3.1% |
| `get_issue_comments` | 1,511 | 16 | 3 | 1.1% |
| `fetch` | 1,469 | 103 | 1 | 7% |
| `commit_and_push` | 1,314 | 121 | 2 | 9.2% |
| `get_pr` | 1,285 | 14 | 4 | 1.1% |
| `get_check_runs` | 1,189 | 49 | 0 | 4.1% |
| `get_issue` | 1,178 | 5 | 2 | 0.4% |
| `create_pr` | 1,001 | 196 | 3 | 19.6% |
| `write` | 804 | 13 | 0 | 1.6% |
| `get_pr_diff` | 778 | 3 | 0 | 0.4% |
| `get_branch` | 721 | 9 | 0 | 1.2% |
| `glob` | 627 | 3 | 1 | 0.5% |
| `list` | 627 | 7 | 0 | 1.1% |
| `request_close_issue` | 609 | 8 | 0 | 1.3% |
| `merge_pr` | 527 | 4 | 0 | 0.8% |
| `search_issues` | 522 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 487 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 437 | 79 | 9 | 18.1% |
| `search_code` | 416 | 0 | 2 | 0% |
| `update_pr` | 351 | 26 | 0 | 7.4% |
| `list_workflow_runs` | 336 | 18 | 0 | 5.4% |
| `create_sub_issue` | 318 | 12 | 2 | 3.8% |
| `delegate` | 294 | 3 | 0 | 1% |
| `list_pr_review_comments` | 248 | 0 | 1 | 0% |
| `get_job_log` | 233 | 10 | 1 | 4.3% |
| `get_workflow_run` | 230 | 7 | 3 | 3% |
| `launch_sub_agent` | 202 | 18 | 1 | 8.9% |
| `list_prs` | 166 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `create_root_issue` | 122 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `delegate_large` | 107 | 3 | 0 | 2.8% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate_readonly_large` | 102 | 0 | 0 | 0% |
| `sync_branch` | 66 | 22 | 0 | 33.3% |
| `list_issues` | 46 | 2 | 0 | 4.3% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 25,628 | 72% |
| `edit` | 4,119 | 11.6% |
| `search` | 2,919 | 8.2% |
| `open` | 1,719 | 4.8% |
| `verify` | 1,186 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 841 | 48.2% |
| `japanese` | 829 | 47.5% |
| `invariant-shape` | 35 | 2% |
| `web-search` | 16 | 0.9% |
| `reference-repos` | 5 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `screenshot` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,267 sessions.

**Ran to an end without a report:** 564 of 2,204 sessions whose last run the core recorded as `completed` — 25.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,054,372,715 tokens** over 2,697 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.4% of that prompt was served from cache**, over the 2,671 of 2,697 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 638,185 | 3,366,622 | 11,772,980 | 73,718,100 | 4,054,372,715 |
| messages per session | 86 | 236 | 400 | 731 | 252,002 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 819 | 36.1% |
| `engineer` | 761 | 33.6% |
| `atomaton` | 592 | 26.1% |
| `architect` | 87 | 3.8% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,148 | 1,133 | 662 | 2.6% |
| `read` | 27,871 | 281 | 19 | 1% |
| `grep` | 16,143 | 430 | 46 | 2.7% |
| `edit` | 8,059 | 178 | 1 | 2.2% |
| `fetch` | 2,530 | 201 | 1 | 7.9% |
| `get_issue_comments` | 1,873 | 16 | 13 | 0.9% |
| `check_merge_readiness` | 1,858 | 51 | 1 | 2.7% |
| `load_skill` | 1,846 | 24 | 3 | 1.3% |
| `get_pr` | 1,650 | 23 | 4 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue` | 1,545 | 19 | 7 | 1.2% |
| `get_check_runs` | 1,544 | 62 | 0 | 4% |
| `commit_and_push` | 1,522 | 131 | 2 | 8.6% |
| `create_pr` | 1,183 | 254 | 3 | 21.5% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,009 | 15 | 0 | 1.5% |
| `glob` | 959 | 4 | 2 | 0.4% |
| `get_branch` | 934 | 9 | 0 | 1% |
| `get_pr_diff` | 921 | 6 | 0 | 0.7% |
| `request_close_issue` | 721 | 9 | 0 | 1.2% |
| `search_issues` | 656 | 1 | 3 | 0.2% |
| `merge_pr` | 598 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 579 | 1 | 0 | 0.2% |
| `search_code` | 468 | 0 | 2 | 0% |
| `merge_base_into_branch` | 442 | 79 | 9 | 17.9% |
| `update_pr` | 351 | 26 | 0 | 7.4% |
| `create_sub_issue` | 340 | 12 | 2 | 3.5% |
| `list_workflow_runs` | 336 | 18 | 0 | 5.4% |
| `delegate` | 323 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `list_prs` | 234 | 0 | 4 | 0% |
| `get_job_log` | 233 | 10 | 1 | 4.3% |
| `get_workflow_run` | 230 | 7 | 3 | 3% |
| `launch_sub_agent` | 228 | 20 | 1 | 8.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `create_root_issue` | 157 | 2 | 0 | 1.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 115 | 3 | 0 | 2.6% |
| `delegate_readonly_large` | 109 | 0 | 3 | 0% |
| `sync_branch` | 82 | 29 | 0 | 35.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 63 | 2 | 0 | 3.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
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
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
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
| `other` | 32,475 | 73.6% |
| `edit` | 4,792 | 10.9% |
| `search` | 3,456 | 7.8% |
| `open` | 1,992 | 4.5% |
| `verify` | 1,433 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 841 | 40.9% |
| `japanese` | 829 | 40.3% |
| `project/conventions` | 241 | 11.7% |
| `invariant-shape` | 35 | 1.7% |
| `writing/japanese` | 33 | 1.6% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 5 | 0.2% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `screenshot` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,391 sessions.

**Ran to an end without a report:** 564 of 2,204 sessions whose last run the core recorded as `completed` — 25.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 124 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,054,372,715 tokens** over 2,697 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.4% of that prompt was served from cache**, over the 2,671 of 2,697 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 638,185 | 3,366,622 | 11,772,980 | 73,718,100 | 4,054,372,715 |
| messages per session | 81 | 233 | 398 | 731 | 252,517 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 851 | 35.6% |
| `reviewer` | 828 | 34.6% |
| `atomaton` | 616 | 25.8% |
| `architect` | 87 | 3.6% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,148 | 1,133 | 662 | 2.6% |
| `read` | 27,871 | 281 | 19 | 1% |
| `grep` | 16,143 | 430 | 46 | 2.7% |
| `edit` | 8,059 | 178 | 1 | 2.2% |
| `fetch` | 2,530 | 201 | 1 | 7.9% |
| `get_issue_comments` | 1,873 | 16 | 13 | 0.9% |
| `check_merge_readiness` | 1,858 | 51 | 1 | 2.7% |
| `load_skill` | 1,846 | 24 | 3 | 1.3% |
| `get_pr` | 1,650 | 23 | 4 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue` | 1,545 | 19 | 7 | 1.2% |
| `get_check_runs` | 1,544 | 62 | 0 | 4% |
| `commit_and_push` | 1,522 | 131 | 2 | 8.6% |
| `create_pr` | 1,183 | 254 | 3 | 21.5% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,009 | 15 | 0 | 1.5% |
| `glob` | 959 | 4 | 2 | 0.4% |
| `get_branch` | 934 | 9 | 0 | 1% |
| `get_pr_diff` | 921 | 6 | 0 | 0.7% |
| `request_close_issue` | 721 | 9 | 0 | 1.2% |
| `search_issues` | 656 | 1 | 3 | 0.2% |
| `merge_pr` | 598 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 579 | 1 | 0 | 0.2% |
| `search_code` | 468 | 0 | 2 | 0% |
| `merge_base_into_branch` | 442 | 79 | 9 | 17.9% |
| `update_pr` | 351 | 26 | 0 | 7.4% |
| `create_sub_issue` | 340 | 12 | 2 | 3.5% |
| `list_workflow_runs` | 336 | 18 | 0 | 5.4% |
| `delegate` | 323 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `list_prs` | 234 | 0 | 4 | 0% |
| `get_job_log` | 233 | 10 | 1 | 4.3% |
| `get_workflow_run` | 230 | 7 | 3 | 3% |
| `launch_sub_agent` | 228 | 20 | 1 | 8.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `create_root_issue` | 157 | 2 | 0 | 1.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 115 | 3 | 0 | 2.6% |
| `delegate_readonly_large` | 109 | 0 | 3 | 0% |
| `sync_branch` | 82 | 29 | 0 | 35.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 63 | 2 | 0 | 3.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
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
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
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
| `other` | 32,475 | 73.6% |
| `edit` | 4,792 | 10.9% |
| `search` | 3,456 | 7.8% |
| `open` | 1,992 | 4.5% |
| `verify` | 1,433 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 841 | 40.9% |
| `japanese` | 829 | 40.3% |
| `project/conventions` | 241 | 11.7% |
| `invariant-shape` | 35 | 1.7% |
| `writing/japanese` | 33 | 1.6% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 5 | 0.2% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `screenshot` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-23 | `github` | 19 | 5 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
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
- `diagram`
- `explainer-video`
- `gh-actions-surface`
- `secrets-in-a-check`

## GitHub API calls

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Check** | (all) | 5426 |
| Atomaton Check | `run list` | 1980 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1360 |
| Atomaton Check | `api graphql` | 539 |
| Atomaton Check | `api repos/:repo/issues/:n` | 338 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 286 |
| Atomaton Check | `issue list` | 273 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 104 |
| Atomaton Check | `pr list` | 104 |
| Atomaton Check | `api repos/:repo/collaborators` | 91 |
| Atomaton Check | `issue create` | 91 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 39 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 26 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 26 |
| Atomaton Check | `workflow run` | 26 |
| Atomaton Check | `api rate_limit` | 13 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 13 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 13 |
| Atomaton Check | `issue close` | 13 |
| Atomaton Check | `issue comment` | 13 |
| Atomaton Check | `pr view` | 13 |
| Atomaton Check | `release download` | 13 |
| **Atomaton Runner** | (all) | 3530 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 625 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 545 |
| Atomaton Runner | `api graphql` | 441 |
| Atomaton Runner | `run list` | 375 |
| Atomaton Runner | `pr view` | 322 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 135 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 110 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 80 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 78 |
| Atomaton Runner | `api rate_limit` | 70 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 55 |
| Atomaton Runner | `label create` | 55 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 53 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 53 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 53 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 40 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 40 |
| Atomaton Runner | `pr list` | 34 |
| Atomaton Runner | `api repos/:repo/collaborators` | 31 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 25 |
| Atomaton Runner | `workflow run` | 25 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 21 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 18 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 14 |
| Atomaton Runner | `api repos/:repo/commits/0d64cca5fb8bf0e7febb963a207f7c8bc1cd8405/check-runs` | 10 |
| Atomaton Runner | `issue comment` | 10 |
| Atomaton Runner | `api repos/:repo/commits/2356e613115db59a1f91606e1d9ea3def3bd9dc3/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/3b3fedb94ff7a57b1cdf8bb5a44b1e6d4d43d559/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/4e15766b27aea3f990247b4d5ad7a2d986b46701/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/635f639a2b2e241e05fd59c0878117d2c8470bfb/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/728d3e9a50ba65b711a46c08236099e38b697ee4/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/7f2303fab8484b09d6f3b45b88ecb18899250826/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/9afd27ca9e84dab7e65a691fdb12a947d4beafb3/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/d488e1423d31e37c1561e71bcaaacc3a699e0bfb/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/e6cc76a10c7636413d8f5b5555b3ae9a07aa2662/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/eed1fe3e209772d363edd83dd66df8a7de397c7b/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/pulls` | 6 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2196` | 6 |
| Atomaton Runner | `api repos/:repo/commits/92a3f4308dc88a09949af73defa5b654791958e0/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/9c4cec5a8023538ae9cb8a44d5b02949a34f1b9f/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/d2e319b1d302c882dba040a5a901597aad7dbf6b/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/3c394836b890f74d317d8f3f38f583d0c928ac62/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/4b84e4cca0619fd5d4f5b2e67383b73f1e033bd0/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/540ff23a191ffd900ff358fec98025d4764c70b1/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/5a11b16279b57e0efcea1f538c4874e684a67cac/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/62ad65d242be45629fe6eedb9c35166705d82a17/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/8a040ec359f24f105b19ea4eaf782c85fed6ce31/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/9a5bcf990ff808ae4f84d16e8ea615bd927cd81e/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/ba2ce6015f4088b0eeffcb5dd9297cdc550885b7/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/d01ea43e92318ed4f86ef5fc0ddfe4e556484294/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/dc7d6ef3c6f0ad653b53d4251be916c5614a31be/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/eaf065ab8c3be8a340d0eba977de402e395e1f3f/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...0d64cca5fb8bf0e7febb963a207f7c8bc1cd8405` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2071` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2196` | 3 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton/business-docs/images/:n/desktop.png` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton/business-docs/images/:n/phone.png` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton/business-docs/images/:n/tree-800.png` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton/business-docs/images/:n/tree.png` | 2 |
| Atomaton Runner | `api repos/:repo/commits/33b94320188a3c92dabbc3e2864f4312b97ad802/check-runs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2196...9afd27ca9e84dab7e65a691fdb12a947d4beafb3` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...2356e613115db59a1f91606e1d9ea3def3bd9dc3` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...3b3fedb94ff7a57b1cdf8bb5a44b1e6d4d43d559` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...3c394836b890f74d317d8f3f38f583d0c928ac62` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...4b84e4cca0619fd5d4f5b2e67383b73f1e033bd0` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...4e15766b27aea3f990247b4d5ad7a2d986b46701` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...540ff23a191ffd900ff358fec98025d4764c70b1` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...5a11b16279b57e0efcea1f538c4874e684a67cac` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...62ad65d242be45629fe6eedb9c35166705d82a17` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...635f639a2b2e241e05fd59c0878117d2c8470bfb` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...728d3e9a50ba65b711a46c08236099e38b697ee4` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...7f2303fab8484b09d6f3b45b88ecb18899250826` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...8a040ec359f24f105b19ea4eaf782c85fed6ce31` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...92a3f4308dc88a09949af73defa5b654791958e0` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...9a5bcf990ff808ae4f84d16e8ea615bd927cd81e` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...9c4cec5a8023538ae9cb8a44d5b02949a34f1b9f` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ba2ce6015f4088b0eeffcb5dd9297cdc550885b7` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...d01ea43e92318ed4f86ef5fc0ddfe4e556484294` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...d2e319b1d302c882dba040a5a901597aad7dbf6b` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...d488e1423d31e37c1561e71bcaaacc3a699e0bfb` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...dc7d6ef3c6f0ad653b53d4251be916c5614a31be` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...e6cc76a10c7636413d8f5b5555b3ae9a07aa2662` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...eaf065ab8c3be8a340d0eba977de402e395e1f3f` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...eed1fe3e209772d363edd83dd66df8a7de397c7b` | 2 |
| Atomaton Runner | `api repos/:repo/merges` | 2 |
| Atomaton Runner | `api repos/:repo/commits/2a640fc12e3ab8fc5f28a6e2948518e07ad63c41/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/58e88e1f50e1265fdd1514cebd5317a6485d0e80/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/76730c9fc564a56ffaf7383a7d09c242f4a683be/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/76d1c8ba268448fbfb10ad02b59b3cc6346b1e68/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/79b192f08fcd7c5f333d0ce73f1f6df01ec2838c/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/84df614e5fa86d58a2cc0af3ed1220a6a370f198/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/d7236cc6319a6b1c1fdd95522f13b65b3f53fd7f/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...33b94320188a3c92dabbc3e2864f4312b97ad802` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2088` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2199` | 1 |
| **Atomaton Validate PR** | (all) | 2464 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1974 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 111 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 78 |
| Atomaton Validate PR | `run list` | 60 |
| Atomaton Validate PR | `pr view` | 55 |
| Atomaton Validate PR | `api graphql` | 50 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 28 |
| Atomaton Validate PR | `workflow run` | 28 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 15 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 14 |
| Atomaton Validate PR | `workflow view` | 10 |
| Atomaton Validate PR | `release download` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/2a18aa724990f30d087dd0556e3a5f89fb811fc8/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/3b3fedb94ff7a57b1cdf8bb5a44b1e6d4d43d559/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/9c4cec5a8023538ae9cb8a44d5b02949a34f1b9f/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/5f407e8f9d7a521e77157684fd9bf7bc266beb6d...2a18aa724990f30d087dd0556e3a5f89fb811fc8` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b82b9a099310a73313273e7c64bb57f88cba77b6...e6cc76a10c7636413d8f5b5555b3ae9a07aa2662` | 2 |
| Atomaton Validate PR | `issue comment` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/0d64cca5fb8bf0e7febb963a207f7c8bc1cd8405/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2a18aa724990f30d087dd0556e3a5f89fb811fc8/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/30dc880af2f03e3fede7df70e08fc7130492eecb/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/540ff23a191ffd900ff358fec98025d4764c70b1/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/635f639a2b2e241e05fd59c0878117d2c8470bfb/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/728d3e9a50ba65b711a46c08236099e38b697ee4/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/7f2303fab8484b09d6f3b45b88ecb18899250826/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/84df614e5fa86d58a2cc0af3ed1220a6a370f198/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/92a3f4308dc88a09949af73defa5b654791958e0/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/9afd27ca9e84dab7e65a691fdb12a947d4beafb3/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/a4e720d00021b5f1e742125df4d512a75e1d1ec6/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/d2e319b1d302c882dba040a5a901597aad7dbf6b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/dc7d6ef3c6f0ad653b53d4251be916c5614a31be/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/e6cc76a10c7636413d8f5b5555b3ae9a07aa2662/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/eaf065ab8c3be8a340d0eba977de402e395e1f3f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...2a18aa724990f30d087dd0556e3a5f89fb811fc8` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2196` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Patrol** | (all) | 327 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 225 |
| Atomaton Patrol | `api graphql` | 69 |
| Atomaton Patrol | `api rate_limit` | 16 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 14 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 3 |
| **Atomaton Run Watch** | (all) | 152 |
| Atomaton Run Watch | `run list` | 48 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 24 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 18 |
| Atomaton Run Watch | `api graphql` | 12 |
| Atomaton Run Watch | `api rate_limit` | 12 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 6 |
| Atomaton Run Watch | `label create` | 6 |
| Atomaton Run Watch | `pr view` | 6 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/30dc880af2f03e3fede7df70e08fc7130492eecb/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/9afd27ca9e84dab7e65a691fdb12a947d4beafb3/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/9c4cec5a8023538ae9cb8a44d5b02949a34f1b9f/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/a4e720d00021b5f1e742125df4d512a75e1d1ec6/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/d2e319b1d302c882dba040a5a901597aad7dbf6b/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/e6cc76a10c7636413d8f5b5555b3ae9a07aa2662/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-2196` | 1 |
| **Atomaton Manual Comment** | (all) | 104 |
| Atomaton Manual Comment | `run list` | 30 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 18 |
| Atomaton Manual Comment | `api graphql` | 8 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 7 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 6 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 6 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Manual Comment | `pr view` | 6 |
| Atomaton Manual Comment | `workflow run` | 6 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 5 |
| **Atomaton PR Closed** | (all) | 25 |
| Atomaton PR Closed | `api graphql` | 8 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 7 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 5 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/9afd27ca9e84dab7e65a691fdb12a947d4beafb3/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/atomaton/issue-2196` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Update** | (all) | 18 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/2a18aa724990f30d087dd0556e3a5f89fb811fc8` | 1 |
| Atomaton Update | `issue comment` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 3 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton New Release** | (all) | 3 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 0 |

Total: 12052 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 16:00 | 122 | 9158 | Atomaton Validate PR: 1091, Atomaton Manual Comment: 514, Atomaton Sub-Issue Closed: 24, Atomaton Run Watch: 489, Atomaton Runner: 2475, Atomaton Check: 4325, Atomaton Patrol: 223, Atomaton PR Entry: 15, Atomaton Deploy Entry: 0, Atomaton New Release: 2 |
| 2026-12-23 17:00 | 25 | 4098 | Atomaton Validate PR: 1000, Atomaton Check: 1894, Atomaton Runner: 1045, Atomaton Patrol: 157, Atomaton New Release: 2 |
| 2026-12-23 18:00 | 128 | 9024 | Atomaton PR Closed: 64, Atomaton PR Entry: 9, Atomaton Deploy: 12, Atomaton Deploy Entry: 3, Atomaton Validate PR: 862, Atomaton Manual Comment: 445, Atomaton Patrol: 159, Atomaton Run Watch: 476, Atomaton Entry: 1, Atomaton Runner: 2529, Atomaton Check: 4462, Atomaton New Release: 2 |
| 2026-12-23 19:00 | 140 | 9958 | Atomaton Validate PR: 1538, Atomaton Manual Comment: 480, Atomaton Run Watch: 218, Atomaton Runner: 2279, Atomaton Check: 4979, Atomaton Patrol: 239, Atomaton Deploy Entry: 3, Atomaton Sub-Issue Closed: 52, Atomaton PR Closed: 107, Atomaton Deploy: 43, Atomaton PR Entry: 18, Atomaton New Release: 2 |
| 2026-12-23 20:00 | 129 | 13020 | Atomaton Validate PR: 1349, Atomaton Check: 7115, Atomaton Deploy Entry: 0, Atomaton Runner: 4012, Atomaton New Release: 3, Atomaton Update: 18, Atomaton Deploy: 4, Atomaton Manual Comment: 104, Atomaton Patrol: 238, Atomaton Run Watch: 152, Atomaton PR Closed: 25 |
| 2026-12-23 21:00 | 22 | 2479 | Atomaton Validate PR: 1476, Atomaton Check: 834, Atomaton Runner: 80, Atomaton Patrol: 89 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- |
| **51434631477#1** |  |  | 416 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `run list` | 150 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 104 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `api graphql` | 42 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 26 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `issue list` | 21 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `pr list` | 8 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `issue create` | 7 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `issue close` | 1 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `pr view` | 1 |  |  |
| 51434631477 | Atomaton Check / checks-w1 | `release download` | 1 |  |  |
| 51434631477 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |
| **51433258127#1** |  |  | 83 | 173 |  |
| 51433258127 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |  |
| 51433258127 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |
| 51433258127 | Atomaton Runner / run | `api graphql` | 11 |  |  |
| 51433258127 | Atomaton Runner / run | `pr view` | 8 |  |  |
| 51433258127 | Atomaton Runner / run | `run list` | 5 |  |  |
| 51433258127 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |
| 51433258127 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 3 |  |  |
| 51433258127 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |
| 51433258127 | Atomaton Runner / run | `api repos/:repo/commits/33b94320188a3c92dabbc3e2864f4312b97ad802/check-runs` | 2 |  |  |
| 51433258127 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |
| 51433258127 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 1 |  |  |
| 51433258127 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |
| 51433258127 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51433258127 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |
| 51433258127 | Atomaton Runner / run | `api repos/:repo/commits/2a640fc12e3ab8fc5f28a6e2948518e07ad63c41/check-runs` | 1 |  |  |
| 51433258127 | Atomaton Runner / run | `api repos/:repo/compare/main...33b94320188a3c92dabbc3e2864f4312b97ad802` | 1 |  |  |
| 51433258127 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |
| 51433258127 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |
| 51433258127 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |
| 51433258127 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |  |
| 51433258127 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |
| 51433258127 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |
| 51433258127 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |
| 51433258127 | Atomaton Runner / run | `label create` | 1 |  |  |
| 51433258127 | Atomaton Runner / run | `pr list` | 1 |  |  |
| **51434176979#1** |  |  | 81 | 128 |  |
| 51434176979 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |  |
| 51434176979 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |
| 51434176979 | Atomaton Runner / run | `api graphql` | 10 |  |  |
| 51434176979 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 10 |  |  |
| 51434176979 | Atomaton Runner / run | `pr view` | 6 |  |  |
| 51434176979 | Atomaton Runner / run | `issue comment` | 3 |  |  |
| 51434176979 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |
| 51434176979 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |
| 51434176979 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 2 |  |  |
| 51434176979 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |
| 51434176979 | Atomaton Runner / run | `api repos/:repo/commits/e6cc76a10c7636413d8f5b5555b3ae9a07aa2662/check-runs` | 1 |  |  |
| 51434176979 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |
| 51434176979 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |
| 51434176979 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |
| 51434176979 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |  |
| 51434176979 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |
| 51434176979 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |
| 51434176979 | Atomaton Runner / run | `label create` | 1 |  |  |
| 51434176979 | Atomaton Runner / run | `pr list` | 1 |  |  |
| **51434786235#1** |  |  | 63 | 48 |  |
| 51434786235 | Atomaton Runner / run | `api graphql` | 19 |  |  |
| 51434786235 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 11 |  |  |
| 51434786235 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 7 |  |  |
| 51434786235 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |  |  |
| 51434786235 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |  |  |
| 51434786235 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |  |  |
| 51434786235 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |
| 51434786235 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2196` | 2 |  |  |
| 51434786235 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |  |
| 51434786235 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |
| 51434786235 | Atomaton Runner / run | `pr list` | 2 |  |  |
| 51434786235 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2199` | 1 |  |  |
| 51434786235 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |  |
| 51434786235 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |
| 51434786235 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |
| **51433469185#1** |  |  | 0 |  |  |
| **51433519065#1** |  |  | 2 |  |  |
| 51433519065 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51433519065 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |
| **51435049166#1** |  |  | 24 | 11 |  |
| 51435049166 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 8 |  |  |
| 51435049166 | Atomaton Runner / run | `api graphql` | 6 |  |  |
| 51435049166 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 4 |  |  |
| 51435049166 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |
| 51435049166 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2071` | 1 |  |  |
| 51435049166 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |
| 51435049166 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |
| 51435049166 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |  |
| **51433336876#1** |  |  | 70 | 197 |  |
| 51433336876 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |  |
| 51433336876 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |
| 51433336876 | Atomaton Runner / run | `api graphql` | 10 |  |  |
| 51433336876 | Atomaton Runner / run | `pr view` | 6 |  |  |
| 51433336876 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |
| 51433336876 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |
| 51433336876 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |
| 51433336876 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 2 |  |  |
| 51433336876 | Atomaton Runner / run | `issue comment` | 2 |  |  |
| 51433336876 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |
| 51433336876 | Atomaton Runner / run | `api repos/:repo/commits/76730c9fc564a56ffaf7383a7d09c242f4a683be/check-runs` | 1 |  |  |
| 51433336876 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |
| 51433336876 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |
| 51433336876 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |
| 51433336876 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |  |
| 51433336876 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |
| 51433336876 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |
| 51433336876 | Atomaton Runner / run | `label create` | 1 |  |  |
| 51433336876 | Atomaton Runner / run | `pr list` | 1 |  |  |
| **51433546948#1** |  |  | 2 |  |  |
| 51433546948 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51433546948 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |
| **51434792209#1** |  |  | 30 | 43 |  |
| 51434792209 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 7 |  |  |
| 51434792209 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 6 |  |  |
| 51434792209 | Atomaton Runner / run | `api graphql` | 4 |  |  |
| 51434792209 | Atomaton Runner / run | `pr view` | 4 |  |  |
| 51434792209 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |
| 51434792209 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |
| 51434792209 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |
| 51434792209 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |
| 51434792209 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |  |
| 51434792209 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |
| 51434792209 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |
| **51433770482#1** |  |  | 2 |  |  |
| 51433770482 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51433770482 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |
| **51433735398#1** |  |  | 2 |  |  |
| 51433735398 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51433735398 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |
| **51433828037#1** |  |  | 0 |  |  |
| **51434213495#1** |  |  | 2 |  |  |
| 51434213495 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51434213495 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |
| **51435153863#1** |  |  | 32 | 7 |  |
| 51435153863 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 8 |  |  |
| 51435153863 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 6 |  |  |
| 51435153863 | Atomaton Runner / run | `api graphql` | 5 |  |  |
| 51435153863 | Atomaton Runner / run | `pr view` | 4 |  |  |
| 51435153863 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |
| 51435153863 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |
| 51435153863 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |
| 51435153863 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |
| 51435153863 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |  |
| 51435153863 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |
| 51435153863 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |
| **51435272924#1** |  |  | 2 |  |  |
| 51435272924 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51435272924 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |
| **51435111492#1** |  |  | 2 |  |  |
| 51435111492 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51435111492 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |
| **51435277445#1** |  |  | 2 |  |  |
| 51435277445 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51435277445 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |
| **51434004250#1** |  |  | 80 | 207 |  |
| 51434004250 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |
| 51434004250 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |  |
| 51434004250 | Atomaton Runner / run | `api graphql` | 10 |  |  |
| 51434004250 | Atomaton Runner / run | `pr view` | 6 |  |  |
| 51434004250 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |
| 51434004250 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |  |  |
| 51434004250 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |  |  |
| 51434004250 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |  |  |
| 51434004250 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |
| 51434004250 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |
| 51434004250 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 2 |  |  |
| 51434004250 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |
| 51434004250 | Atomaton Runner / run | `api repos/:repo/commits/0d64cca5fb8bf0e7febb963a207f7c8bc1cd8405/check-runs` | 1 |  |  |
| 51434004250 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |
| 51434004250 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |
| 51434004250 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |
| 51434004250 | Atomaton Runner / run | `label create` | 1 |  |  |
| 51434004250 | Atomaton Runner / run | `pr list` | 1 |  |  |
| **51438418197#1** |  |  | 89 | 111 |  |
| 51438418197 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |
| 51438418197 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 79 |  |  |
| 51438418197 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 5 |  |  |
| 51438418197 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |
| 51438418197 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |
