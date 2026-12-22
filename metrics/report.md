# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-22.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,602 | 0.8% | 35 | 4,323 | 6 | 7.0 |
| Last 30 days | 4,038 | 3.3% | 90 | 5,108 | 9 | 10.0 |
| Last year | 4,843 | 4.1% | 118 | 10,246 | 10 | 11.1 |
| All time | 4,843 | 4.1% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,646 |
| `failed` | 146 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

695 sessions.

**Ran to an end without a report:** 156 of 692 sessions whose last run the core recorded as `completed` — 22.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**466,529,812 tokens** over 911 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92% of that prompt was served from cache**, over the 890 of 911 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 272,284 | 1,133,537 | 3,600,761 | 9,592,390 | 466,529,812 |
| messages per session | 42 | 117 | 242 | 345 | 37,980 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 230 | 33.1% |
| `engineer` | 228 | 32.8% |
| `atomaton` | 174 | 25% |
| `architect` | 62 | 8.9% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,496 | 245 | 102 | 4.5% |
| `read` | 2,407 | 88 | 5 | 3.7% |
| `grep` | 1,640 | 156 | 6 | 9.5% |
| `edit` | 715 | 19 | 1 | 2.7% |
| `check_merge_readiness` | 445 | 10 | 1 | 2.2% |
| `create_pr` | 418 | 127 | 3 | 30.4% |
| `commit_and_push` | 398 | 28 | 2 | 7% |
| `load_skill` | 231 | 7 | 3 | 3% |
| `request_close_issue` | 228 | 2 | 0 | 0.9% |
| `merge_pr` | 188 | 1 | 0 | 0.5% |
| `get_issue` | 187 | 2 | 0 | 1.1% |
| `get_pr` | 183 | 7 | 2 | 3.8% |
| `get_issue_comments` | 179 | 7 | 2 | 3.9% |
| `create_sub_issue` | 156 | 7 | 2 | 4.5% |
| `write` | 156 | 3 | 0 | 1.9% |
| `merge_base_into_branch` | 152 | 42 | 9 | 27.6% |
| `search_code` | 142 | 0 | 0 | 0% |
| `fetch` | 129 | 4 | 0 | 3.1% |
| `get_pr_diff` | 128 | 1 | 0 | 0.8% |
| `delegate` | 126 | 1 | 0 | 0.8% |
| `get_job_log` | 126 | 7 | 1 | 5.6% |
| `search_issues` | 120 | 1 | 0 | 0.8% |
| `get_workflow_run` | 118 | 1 | 3 | 0.8% |
| `get_branch` | 116 | 3 | 0 | 2.6% |
| `list_workflow_runs` | 108 | 1 | 0 | 0.9% |
| `launch_sub_agent` | 104 | 13 | 1 | 12.5% |
| `get_check_runs` | 101 | 3 | 0 | 3% |
| `glob` | 80 | 2 | 0 | 2.5% |
| `update_pr` | 69 | 3 | 0 | 4.3% |
| `delegate_readonly_large` | 58 | 0 | 0 | 0% |
| `delegate_large` | 57 | 0 | 0 | 0% |
| `list` | 52 | 2 | 0 | 3.8% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `list_prs` | 25 | 0 | 0 | 0% |
| `create_root_issue` | 24 | 0 | 0 | 0% |
| `sync_branch` | 21 | 7 | 0 | 33.3% |
| `reload_environment` | 19 | 1 | 0 | 5.3% |
| `search_remote_code` | 13 | 6 | 0 | 46.2% |
| `get_pr_reviews` | 10 | 1 | 0 | 10% |
| `render` | 9 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `list_issues` | 4 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `publish_draft` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,810 | 69.3% |
| `edit` | 871 | 15.8% |
| `open` | 365 | 6.6% |
| `search` | 313 | 5.7% |
| `verify` | 137 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 110 | 47.6% |
| `conventions` | 105 | 45.5% |
| `invariant-shape` | 8 | 3.5% |
| `reference-repos` | 3 | 1.3% |
| `web-search` | 2 | 0.9% |
| `agent-prompt-surface` | 1 | 0.4% |
| `environment` | 1 | 0.4% |
| `vector-design` | 1 | 0.4% |

## Last 30 days

1,775 sessions.

**Ran to an end without a report:** 478 of 1,733 sessions whose last run the core recorded as `completed` — 27.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,678,498,935 tokens** over 1,968 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 1,946 of 1,968 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 578,212 | 3,185,897 | 10,378,153 | 35,882,108 | 2,678,498,935 |
| messages per session | 78 | 224 | 340 | 598 | 180,339 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 627 | 35.3% |
| `engineer` | 595 | 33.5% |
| `atomaton` | 472 | 26.6% |
| `architect` | 73 | 4.1% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 33,535 | 853 | 511 | 2.5% |
| `read` | 19,925 | 225 | 19 | 1.1% |
| `grep` | 10,257 | 255 | 25 | 2.5% |
| `edit` | 5,790 | 141 | 1 | 2.4% |
| `load_skill` | 1,473 | 7 | 3 | 0.5% |
| `fetch` | 1,408 | 100 | 1 | 7.1% |
| `check_merge_readiness` | 1,265 | 20 | 1 | 1.6% |
| `get_issue_comments` | 1,171 | 8 | 3 | 0.7% |
| `get_pr` | 1,164 | 12 | 4 | 1% |
| `commit_and_push` | 1,140 | 81 | 2 | 7.1% |
| `get_check_runs` | 1,107 | 40 | 0 | 3.6% |
| `get_issue` | 1,018 | 3 | 2 | 0.3% |
| `create_pr` | 930 | 182 | 3 | 19.6% |
| `write` | 764 | 13 | 0 | 1.7% |
| `get_branch` | 662 | 7 | 0 | 1.1% |
| `get_pr_diff` | 626 | 2 | 0 | 0.3% |
| `list` | 613 | 6 | 0 | 1% |
| `request_close_issue` | 589 | 6 | 0 | 1% |
| `glob` | 588 | 2 | 1 | 0.3% |
| `merge_pr` | 513 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 465 | 1 | 0 | 0.2% |
| `search_code` | 398 | 0 | 2 | 0% |
| `search_issues` | 384 | 1 | 0 | 0.3% |
| `create_sub_issue` | 306 | 12 | 2 | 3.9% |
| `update_pr` | 284 | 22 | 0 | 7.7% |
| `list_pr_review_comments` | 248 | 0 | 0 | 0% |
| `merge_base_into_branch` | 234 | 47 | 9 | 20.1% |
| `launch_sub_agent` | 190 | 15 | 1 | 7.9% |
| `delegate` | 181 | 3 | 0 | 1.7% |
| `list_prs` | 139 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `get_job_log` | 126 | 7 | 1 | 5.6% |
| `get_workflow_run` | 118 | 1 | 3 | 0.8% |
| `search_remote_code` | 117 | 34 | 0 | 29.1% |
| `list_workflow_runs` | 108 | 1 | 0 | 0.9% |
| `delegate_readonly` | 96 | 0 | 0 | 0% |
| `delegate_large` | 86 | 3 | 0 | 3.5% |
| `delegate_readonly_large` | 75 | 0 | 0 | 0% |
| `create_root_issue` | 70 | 1 | 0 | 1.4% |
| `sync_branch` | 56 | 21 | 0 | 37.5% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `reload_environment` | 21 | 1 | 0 | 4.8% |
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
| `other` | 24,380 | 72.7% |
| `edit` | 3,775 | 11.3% |
| `search` | 2,778 | 8.3% |
| `open` | 1,466 | 4.4% |
| `verify` | 1,136 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 771 | 52.3% |
| `japanese` | 632 | 42.9% |
| `invariant-shape` | 23 | 1.6% |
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

2,086 sessions.

**Ran to an end without a report:** 534 of 2,031 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,807,341,812 tokens** over 2,367 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,343 of 2,367 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 662,180 | 3,669,687 | 12,553,063 | 73,718,100 | 3,807,341,812 |
| messages per session | 85 | 239 | 402 | 731 | 232,908 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 756 | 36.2% |
| `engineer` | 696 | 33.4% |
| `atomaton` | 552 | 26.5% |
| `architect` | 74 | 3.5% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 41,945 | 1,024 | 633 | 2.4% |
| `read` | 26,285 | 259 | 19 | 1% |
| `grep` | 15,166 | 367 | 45 | 2.4% |
| `edit` | 7,985 | 176 | 1 | 2.2% |
| `fetch` | 2,462 | 198 | 1 | 8% |
| `load_skill` | 1,564 | 16 | 3 | 1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,529 | 8 | 13 | 0.5% |
| `get_pr` | 1,520 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,478 | 20 | 1 | 1.4% |
| `get_check_runs` | 1,455 | 53 | 0 | 3.6% |
| `get_issue` | 1,383 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,340 | 91 | 2 | 6.8% |
| `create_pr` | 1,104 | 238 | 3 | 21.6% |
| `list` | 1,000 | 11 | 0 | 1.1% |
| `write` | 964 | 15 | 0 | 1.6% |
| `glob` | 912 | 3 | 2 | 0.3% |
| `get_branch` | 872 | 7 | 0 | 0.8% |
| `get_pr_diff` | 766 | 5 | 0 | 0.7% |
| `request_close_issue` | 695 | 7 | 0 | 1% |
| `merge_pr` | 581 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 550 | 1 | 0 | 0.2% |
| `search_issues` | 516 | 1 | 3 | 0.2% |
| `search_code` | 450 | 0 | 2 | 0% |
| `create_sub_issue` | 328 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 284 | 22 | 0 | 7.7% |
| `merge_base_into_branch` | 238 | 47 | 9 | 19.7% |
| `launch_sub_agent` | 216 | 17 | 1 | 7.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `delegate` | 210 | 3 | 0 | 1.4% |
| `list_prs` | 206 | 0 | 4 | 0% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `get_job_log` | 126 | 7 | 1 | 5.6% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_workflow_run` | 118 | 1 | 3 | 0.8% |
| `list_workflow_runs` | 108 | 1 | 0 | 0.9% |
| `create_root_issue` | 104 | 2 | 0 | 1.9% |
| `delegate_large` | 94 | 3 | 0 | 3.2% |
| `delegate_readonly_large` | 82 | 0 | 3 | 0% |
| `sync_branch` | 72 | 28 | 0 | 38.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 52 | 2 | 0 | 3.8% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 22 | 1 | 0 | 4.5% |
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
| `other` | 31,088 | 74.1% |
| `edit` | 4,431 | 10.6% |
| `search` | 3,311 | 7.9% |
| `open` | 1,734 | 4.1% |
| `verify` | 1,381 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 771 | 43.5% |
| `japanese` | 632 | 35.6% |
| `project/conventions` | 241 | 13.6% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 23 | 1.3% |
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

2,208 sessions.

**Ran to an end without a report:** 534 of 2,031 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 122 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,807,341,812 tokens** over 2,367 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,343 of 2,367 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 662,180 | 3,669,687 | 12,553,063 | 73,718,100 | 3,807,341,812 |
| messages per session | 79 | 235 | 400 | 731 | 233,417 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 784 | 35.5% |
| `reviewer` | 765 | 34.6% |
| `atomaton` | 576 | 26.1% |
| `architect` | 74 | 3.4% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 41,945 | 1,024 | 633 | 2.4% |
| `read` | 26,285 | 259 | 19 | 1% |
| `grep` | 15,166 | 367 | 45 | 2.4% |
| `edit` | 7,985 | 176 | 1 | 2.2% |
| `fetch` | 2,462 | 198 | 1 | 8% |
| `load_skill` | 1,564 | 16 | 3 | 1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,529 | 8 | 13 | 0.5% |
| `get_pr` | 1,520 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,478 | 20 | 1 | 1.4% |
| `get_check_runs` | 1,455 | 53 | 0 | 3.6% |
| `get_issue` | 1,383 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,340 | 91 | 2 | 6.8% |
| `create_pr` | 1,104 | 238 | 3 | 21.6% |
| `list` | 1,000 | 11 | 0 | 1.1% |
| `write` | 964 | 15 | 0 | 1.6% |
| `glob` | 912 | 3 | 2 | 0.3% |
| `get_branch` | 872 | 7 | 0 | 0.8% |
| `get_pr_diff` | 766 | 5 | 0 | 0.7% |
| `request_close_issue` | 695 | 7 | 0 | 1% |
| `merge_pr` | 581 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 550 | 1 | 0 | 0.2% |
| `search_issues` | 516 | 1 | 3 | 0.2% |
| `search_code` | 450 | 0 | 2 | 0% |
| `create_sub_issue` | 328 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 284 | 22 | 0 | 7.7% |
| `merge_base_into_branch` | 238 | 47 | 9 | 19.7% |
| `launch_sub_agent` | 216 | 17 | 1 | 7.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `delegate` | 210 | 3 | 0 | 1.4% |
| `list_prs` | 206 | 0 | 4 | 0% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `get_job_log` | 126 | 7 | 1 | 5.6% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_workflow_run` | 118 | 1 | 3 | 0.8% |
| `list_workflow_runs` | 108 | 1 | 0 | 0.9% |
| `create_root_issue` | 104 | 2 | 0 | 1.9% |
| `delegate_large` | 94 | 3 | 0 | 3.2% |
| `delegate_readonly_large` | 82 | 0 | 3 | 0% |
| `sync_branch` | 72 | 28 | 0 | 38.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 52 | 2 | 0 | 3.8% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 22 | 1 | 0 | 4.5% |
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
| `other` | 31,088 | 74.1% |
| `edit` | 4,431 | 10.6% |
| `search` | 3,311 | 7.9% |
| `open` | 1,734 | 4.1% |
| `verify` | 1,381 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 771 | 43.5% |
| `japanese` | 632 | 35.6% |
| `project/conventions` | 241 | 13.6% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 23 | 1.3% |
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
| 2026-12-22 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-22 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-22 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-22 | `github` | 1 | 1 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-22 | `github` | 1 | 1 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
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
| **Atomaton Runner** | (all) | 3346 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 2438 |
| Atomaton Runner | `api graphql` | 505 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 84 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 82 |
| Atomaton Runner | `run list` | 57 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 30 |
| Atomaton Runner | `pr view` | 22 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 16 |
| Atomaton Runner | `api rate_limit` | 10 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 10 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 10 |
| Atomaton Runner | `label create` | 10 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Runner | `api repos/:repo/collaborators` | 5 |
| Atomaton Runner | `api repos/:repo/commits/569e5a1c6f2a6e11ed96a0383a44418b28c58ea1/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/8b97217210e2c50f6fd6ca356a4e04a4444a92d2/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 5 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 5 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 4 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 4 |
| Atomaton Runner | `pr list` | 4 |
| Atomaton Runner | `workflow run` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 3 |
| Atomaton Runner | `api repos/:repo/pulls` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...569e5a1c6f2a6e11ed96a0383a44418b28c58ea1` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...8b97217210e2c50f6fd6ca356a4e04a4444a92d2` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 2 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2083` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2085` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2093` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Check** | (all) | 677 |
| Atomaton Check | `run list` | 244 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 177 |
| Atomaton Check | `api graphql` | 54 |
| Atomaton Check | `issue list` | 42 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 36 |
| Atomaton Check | `api repos/:repo/issues/:n` | 36 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 16 |
| Atomaton Check | `pr list` | 16 |
| Atomaton Check | `api repos/:repo/collaborators` | 14 |
| Atomaton Check | `issue create` | 14 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 4 |
| Atomaton Check | `workflow run` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 2 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 2 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 2 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 2 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Check | `api repos/:repo/releases/latest` | 2 |
| Atomaton Check | `issue close` | 2 |
| Atomaton Check | `issue comment` | 2 |
| **Atomaton Validate PR** | (all) | 179 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 90 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 22 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 20 |
| Atomaton Validate PR | `api graphql` | 13 |
| Atomaton Validate PR | `pr view` | 8 |
| Atomaton Validate PR | `run list` | 8 |
| Atomaton Validate PR | `workflow run` | 5 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/569e5a1c6f2a6e11ed96a0383a44418b28c58ea1/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/6fad205d11aa0f865101ffd66c06bd13a996c45a/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/86de8e883de478a8c3dbe034f11786da4d14789f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/8b97217210e2c50f6fd6ca356a4e04a4444a92d2/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |
| Atomaton Validate PR | `workflow view` | 1 |
| **Atomaton Run Watch** | (all) | 66 |
| Atomaton Run Watch | `run list` | 20 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 12 |
| Atomaton Run Watch | `api graphql` | 8 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 8 |
| Atomaton Run Watch | `api rate_limit` | 6 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Run Watch | `label create` | 2 |
| Atomaton Run Watch | `pr view` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/6fad205d11aa0f865101ffd66c06bd13a996c45a/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/86de8e883de478a8c3dbe034f11786da4d14789f/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Manual Comment** | (all) | 47 |
| Atomaton Manual Comment | `run list` | 14 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 12 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 7 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| **Atomaton Patrol** | (all) | 11 |
| Atomaton Patrol | `api rate_limit` | 5 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 1 |
| **Atomaton Entry** | (all) | 3 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 4331 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 17:00 | 19 | 2533 | Atomaton Runner: 1875, Atomaton Run Watch: 12, Atomaton Entry: 1, Atomaton Validate PR: 4, Atomaton Manual Comment: 591, Atomaton Patrol: 4, Atomaton Check: 0, Atomaton Sub-Issue Closed: 46 |
| 2026-12-22 18:00 | 34 | 4331 | Atomaton Validate PR: 179, Atomaton Check: 677, Atomaton Runner: 3346, Atomaton Manual Comment: 47, Atomaton Patrol: 11, Atomaton Entry: 3, Atomaton Run Watch: 66, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51116929822#1** |  |  | 659 | -1035 |
| 51116929822 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 489 |  |
| 51116929822 | Atomaton Runner / run | `api graphql` | 110 |  |
| 51116929822 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51116929822 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 12 |  |
| 51116929822 | Atomaton Runner / run | `run list` | 8 |  |
| 51116929822 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 6 |  |
| 51116929822 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51116929822 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51116929822 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51116929822 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 2 |  |
| 51116929822 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51116929822 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51116929822 | Atomaton Runner / run | `label create` | 2 |  |
| 51116929822 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51116929822 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2083` | 1 |  |
| 51116929822 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51116929822 | Atomaton Runner / run | `pr list` | 1 |  |
| **51116900448#1** |  |  | 165 | 3532 |
| 51116900448 | Atomaton Runner / run | `api graphql` | 112 |  |
| 51116900448 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51116900448 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 13 |  |
| 51116900448 | Atomaton Runner / run | `run list` | 8 |  |
| 51116900448 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51116900448 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 2 |  |
| 51116900448 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51116900448 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51116900448 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51116900448 | Atomaton Runner / run | `label create` | 2 |  |
| 51116900448 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51116900448 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51116900448 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2082` | 1 |  |
| 51116900448 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51116900448 | Atomaton Runner / run | `pr list` | 1 |  |
| **51123561802#1** |  |  | 4 | 0 |
| 51123561802 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51123561802 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51123561802 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51123463431#1** |  |  | 1 |  |
| 51123463431 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 1 |  |
| **51118050414#1** |  |  | 2 |  |
| 51118050414 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51118050414 | Atomaton Validate PR / validate | `pr view` | 1 |  |
| **51123537402#1** |  |  | 4 | 0 |
| 51123537402 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51123537402 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51123537402 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51117508172#1** |  |  | 534 | 2147 |
| 51117508172 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 460 |  |
| 51117508172 | Atomaton Runner / run | `api graphql` | 44 |  |
| 51117508172 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 6 |  |
| 51117508172 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 6 |  |
| 51117508172 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51117508172 | Atomaton Runner / run | `pr view` | 4 |  |
| 51117508172 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51117508172 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51117508172 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51117508172 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51117508172 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51117508172 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| **51123490411#1** |  |  | 1 |  |
| 51123490411 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |
| **51119887766#1** |  |  | 62 | 0 |
| 51119887766 | Atomaton Runner / run | `api graphql` | 45 |  |
| 51119887766 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 7 |  |
| 51119887766 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51119887766 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51119887766 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51119887766 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2072` | 1 |  |
| 51119887766 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51119887766 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| **51114592193#1** |  |  | 590 | 3701 |
| 51114592193 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts/:n/zip` | 438 |  |
| 51114592193 | Atomaton Manual Comment / run | `api graphql` | 96 |  |
| 51114592193 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 14 |  |
| 51114592193 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51114592193 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts` | 5 |  |
| 51114592193 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n/jobs` | 4 |  |
| 51114592193 | Atomaton Manual Comment / run | `run list` | 4 |  |
| 51114592193 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |
| 51114592193 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |  |
| 51114592193 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51114592193 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51114592193 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |
| 51114592193 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2054` | 1 |  |
| 51114592193 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51114592193 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51114592193 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51114592193 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments` | 1 |  |
| 51114592193 | Atomaton Manual Comment / run | `label create` | 1 |  |
| 51114592193 | Atomaton Manual Comment / run | `pr list` | 1 |  |
| **51122450979#1** |  |  | 4 | 0 |
| 51122450979 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51122450979 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 1 |  |
| 51122450979 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51120345776#1** |  |  | 62 | 0 |
| 51120345776 | Atomaton Runner / run | `api graphql` | 44 |  |
| 51120345776 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 6 |  |
| 51120345776 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51120345776 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51120345776 | Atomaton Runner / run | `pr view` | 2 |  |
| 51120345776 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51120345776 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51120345776 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51120345776 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 1 |  |
| **51123996405#1** |  |  | 4 | 0 |
| 51123996405 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51123996405 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |
| **51119721005#1** |  |  | 2 |  |
| 51119721005 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51119721005 | Atomaton Validate PR / validate | `pr view` | 1 |  |
| **51123367647#1** |  |  | 0 |  |
| **51117763947#1** |  |  | 42 |  |
| 51117763947 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 42 |  |
| **51117574247#1** |  |  | 525 | 2067 |
| 51117574247 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 458 |  |
| 51117574247 | Atomaton Runner / run | `api graphql` | 45 |  |
| 51117574247 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 7 |  |
| 51117574247 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 6 |  |
| 51117574247 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51117574247 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51117574247 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2086` | 1 |  |
| 51117574247 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51117574247 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| **51118065873#1** |  |  | 0 |  |
| **51120452916#1** |  |  | 4 |  |
| 51120452916 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |
| 51120452916 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51120452916 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2090` | 1 |  |
| 51120452916 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues` | 1 |  |
| **51118318003#1** |  |  | 527 | 1634 |
| 51118318003 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 460 |  |
| 51118318003 | Atomaton Runner / run | `api graphql` | 45 |  |
| 51118318003 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 7 |  |
| 51118318003 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 6 |  |
| 51118318003 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51118318003 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51118318003 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2089` | 1 |  |
| 51118318003 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51118318003 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
