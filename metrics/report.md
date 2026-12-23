# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,670 | 0.8% | 35 | 4,724 | 6 | 7.0 |
| Last 30 days | 4,106 | 3.2% | 90 | 5,108 | 9 | 10.0 |
| Last year | 4,911 | 4% | 118 | 10,246 | 10 | 11.1 |
| All time | 4,911 | 4% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,713 |
| `failed` | 147 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

732 sessions.

**Ran to an end without a report:** 164 of 729 sessions whose last run the core recorded as `completed` — 22.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**488,137,072 tokens** over 942 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.9% of that prompt was served from cache**, over the 920 of 942 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 279,152 | 1,139,278 | 3,909,043 | 9,592,390 | 488,137,072 |
| messages per session | 43 | 118 | 242 | 345 | 41,209 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 242 | 33.1% |
| `reviewer` | 242 | 33.1% |
| `atomaton` | 183 | 25% |
| `architect` | 64 | 8.7% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,935 | 257 | 114 | 4.3% |
| `read` | 2,742 | 92 | 6 | 3.4% |
| `grep` | 1,833 | 167 | 7 | 9.1% |
| `edit` | 728 | 19 | 1 | 2.6% |
| `check_merge_readiness` | 472 | 11 | 2 | 2.3% |
| `create_pr` | 443 | 138 | 3 | 31.2% |
| `commit_and_push` | 420 | 28 | 2 | 6.7% |
| `load_skill` | 289 | 7 | 3 | 2.4% |
| `request_close_issue` | 230 | 2 | 0 | 0.9% |
| `get_issue_comments` | 221 | 7 | 2 | 3.2% |
| `get_issue` | 216 | 2 | 0 | 0.9% |
| `get_pr` | 197 | 7 | 2 | 3.6% |
| `merge_pr` | 191 | 1 | 0 | 0.5% |
| `write` | 168 | 3 | 0 | 1.8% |
| `create_sub_issue` | 159 | 7 | 2 | 4.4% |
| `merge_base_into_branch` | 158 | 45 | 10 | 28.5% |
| `get_job_log` | 153 | 9 | 1 | 5.9% |
| `delegate` | 152 | 1 | 0 | 0.7% |
| `search_code` | 147 | 0 | 0 | 0% |
| `get_pr_diff` | 144 | 4 | 0 | 2.8% |
| `search_issues` | 144 | 1 | 0 | 0.7% |
| `fetch` | 142 | 4 | 0 | 2.8% |
| `get_workflow_run` | 136 | 1 | 3 | 0.7% |
| `list_workflow_runs` | 127 | 2 | 0 | 1.6% |
| `get_branch` | 123 | 3 | 0 | 2.4% |
| `launch_sub_agent` | 109 | 14 | 1 | 12.8% |
| `get_check_runs` | 108 | 3 | 0 | 2.8% |
| `glob` | 87 | 3 | 0 | 3.4% |
| `update_pr` | 74 | 3 | 0 | 4.1% |
| `delegate_large` | 61 | 0 | 0 | 0% |
| `delegate_readonly_large` | 60 | 0 | 0 | 0% |
| `list` | 53 | 2 | 0 | 3.8% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `create_root_issue` | 34 | 0 | 0 | 0% |
| `list_prs` | 28 | 0 | 0 | 0% |
| `sync_branch` | 24 | 8 | 0 | 33.3% |
| `reload_environment` | 23 | 3 | 0 | 13% |
| `get_pr_reviews` | 14 | 1 | 0 | 7.1% |
| `search_remote_code` | 13 | 6 | 0 | 46.2% |
| `render` | 9 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 1 | 0% |
| `publish_draft` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,146 | 69.9% |
| `edit` | 921 | 15.5% |
| `open` | 397 | 6.7% |
| `search` | 331 | 5.6% |
| `verify` | 140 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 149 | 51.6% |
| `conventions` | 122 | 42.2% |
| `invariant-shape` | 10 | 3.5% |
| `reference-repos` | 3 | 1% |
| `web-search` | 2 | 0.7% |
| `agent-prompt-surface` | 1 | 0.3% |
| `environment` | 1 | 0.3% |
| `vector-design` | 1 | 0.3% |

## Last 30 days

1,812 sessions.

**Ran to an end without a report:** 486 of 1,770 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,700,106,195 tokens** over 1,999 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 1,976 of 1,999 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,522 | 3,174,001 | 10,378,153 | 35,882,108 | 2,700,106,195 |
| messages per session | 77 | 223 | 340 | 598 | 183,568 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 639 | 35.3% |
| `engineer` | 609 | 33.6% |
| `atomaton` | 481 | 26.5% |
| `architect` | 75 | 4.1% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 33,974 | 865 | 523 | 2.5% |
| `read` | 20,260 | 229 | 20 | 1.1% |
| `grep` | 10,450 | 266 | 26 | 2.5% |
| `edit` | 5,803 | 141 | 1 | 2.4% |
| `load_skill` | 1,531 | 7 | 3 | 0.5% |
| `fetch` | 1,421 | 100 | 1 | 7% |
| `check_merge_readiness` | 1,292 | 21 | 2 | 1.6% |
| `get_issue_comments` | 1,213 | 8 | 3 | 0.7% |
| `get_pr` | 1,178 | 12 | 4 | 1% |
| `commit_and_push` | 1,162 | 81 | 2 | 7% |
| `get_check_runs` | 1,114 | 40 | 0 | 3.6% |
| `get_issue` | 1,047 | 3 | 2 | 0.3% |
| `create_pr` | 955 | 193 | 3 | 20.2% |
| `write` | 776 | 13 | 0 | 1.7% |
| `get_branch` | 669 | 7 | 0 | 1% |
| `get_pr_diff` | 642 | 5 | 0 | 0.8% |
| `list` | 614 | 6 | 0 | 1% |
| `glob` | 595 | 3 | 1 | 0.5% |
| `request_close_issue` | 591 | 6 | 0 | 1% |
| `merge_pr` | 516 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 469 | 1 | 0 | 0.2% |
| `search_issues` | 408 | 1 | 0 | 0.2% |
| `search_code` | 403 | 0 | 2 | 0% |
| `create_sub_issue` | 309 | 12 | 2 | 3.9% |
| `update_pr` | 289 | 22 | 0 | 7.6% |
| `list_pr_review_comments` | 250 | 0 | 1 | 0% |
| `merge_base_into_branch` | 240 | 50 | 10 | 20.8% |
| `delegate` | 207 | 3 | 0 | 1.4% |
| `launch_sub_agent` | 195 | 16 | 1 | 8.2% |
| `get_job_log` | 153 | 9 | 1 | 5.9% |
| `list_prs` | 142 | 0 | 4 | 0% |
| `get_workflow_run` | 136 | 1 | 3 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_workflow_runs` | 127 | 2 | 0 | 1.6% |
| `search_remote_code` | 117 | 34 | 0 | 29.1% |
| `delegate_readonly` | 99 | 0 | 0 | 0% |
| `delegate_large` | 90 | 3 | 0 | 3.3% |
| `create_root_issue` | 80 | 1 | 0 | 1.3% |
| `delegate_readonly_large` | 77 | 0 | 0 | 0% |
| `sync_branch` | 59 | 22 | 0 | 37.3% |
| `list_issues` | 38 | 2 | 0 | 5.3% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `reload_environment` | 25 | 3 | 0 | 12% |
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
| `other` | 24,716 | 72.7% |
| `edit` | 3,825 | 11.3% |
| `search` | 2,796 | 8.2% |
| `open` | 1,498 | 4.4% |
| `verify` | 1,139 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 788 | 51.5% |
| `japanese` | 671 | 43.8% |
| `invariant-shape` | 25 | 1.6% |
| `web-search` | 16 | 1% |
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

2,123 sessions.

**Ran to an end without a report:** 542 of 2,068 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,828,949,072 tokens** over 2,398 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,373 of 2,398 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,651,091 | 12,553,063 | 73,718,100 | 3,828,949,072 |
| messages per session | 84 | 238 | 401 | 731 | 236,137 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 768 | 36.2% |
| `engineer` | 710 | 33.4% |
| `atomaton` | 561 | 26.4% |
| `architect` | 76 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,384 | 1,036 | 645 | 2.4% |
| `read` | 26,620 | 263 | 20 | 1% |
| `grep` | 15,359 | 378 | 46 | 2.5% |
| `edit` | 7,998 | 176 | 1 | 2.2% |
| `fetch` | 2,475 | 198 | 1 | 8% |
| `load_skill` | 1,622 | 16 | 3 | 1% |
| `get_issue_comments` | 1,571 | 8 | 13 | 0.5% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,534 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,505 | 21 | 2 | 1.4% |
| `get_check_runs` | 1,462 | 53 | 0 | 3.6% |
| `get_issue` | 1,412 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,362 | 91 | 2 | 6.7% |
| `create_pr` | 1,129 | 249 | 3 | 22.1% |
| `list` | 1,001 | 11 | 0 | 1.1% |
| `write` | 976 | 15 | 0 | 1.5% |
| `glob` | 919 | 4 | 2 | 0.4% |
| `get_branch` | 879 | 7 | 0 | 0.8% |
| `get_pr_diff` | 782 | 8 | 0 | 1% |
| `request_close_issue` | 697 | 7 | 0 | 1% |
| `merge_pr` | 584 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 554 | 1 | 0 | 0.2% |
| `search_issues` | 540 | 1 | 3 | 0.2% |
| `search_code` | 455 | 0 | 2 | 0% |
| `create_sub_issue` | 331 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 289 | 22 | 0 | 7.6% |
| `merge_base_into_branch` | 244 | 50 | 10 | 20.5% |
| `delegate` | 236 | 3 | 0 | 1.3% |
| `launch_sub_agent` | 221 | 18 | 1 | 8.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 209 | 0 | 4 | 0% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `get_job_log` | 153 | 9 | 1 | 5.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_workflow_run` | 136 | 1 | 3 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 128 | 0 | 0 | 0% |
| `list_workflow_runs` | 127 | 2 | 0 | 1.6% |
| `create_root_issue` | 114 | 2 | 0 | 1.8% |
| `delegate_large` | 98 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 84 | 0 | 3 | 0% |
| `sync_branch` | 75 | 29 | 0 | 38.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 26 | 3 | 0 | 11.5% |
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
| `other` | 31,424 | 74.1% |
| `edit` | 4,481 | 10.6% |
| `search` | 3,329 | 7.9% |
| `open` | 1,766 | 4.2% |
| `verify` | 1,384 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 788 | 43% |
| `japanese` | 671 | 36.6% |
| `project/conventions` | 241 | 13.2% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 25 | 1.4% |
| `web-search` | 16 | 0.9% |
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

2,246 sessions.

**Ran to an end without a report:** 542 of 2,068 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,828,949,072 tokens** over 2,398 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,373 of 2,398 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,651,091 | 12,553,063 | 73,718,100 | 3,828,949,072 |
| messages per session | 79 | 234 | 400 | 731 | 236,649 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 799 | 35.6% |
| `reviewer` | 777 | 34.6% |
| `atomaton` | 585 | 26% |
| `architect` | 76 | 3.4% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,384 | 1,036 | 645 | 2.4% |
| `read` | 26,620 | 263 | 20 | 1% |
| `grep` | 15,359 | 378 | 46 | 2.5% |
| `edit` | 7,998 | 176 | 1 | 2.2% |
| `fetch` | 2,475 | 198 | 1 | 8% |
| `load_skill` | 1,622 | 16 | 3 | 1% |
| `get_issue_comments` | 1,571 | 8 | 13 | 0.5% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,534 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,505 | 21 | 2 | 1.4% |
| `get_check_runs` | 1,462 | 53 | 0 | 3.6% |
| `get_issue` | 1,412 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,362 | 91 | 2 | 6.7% |
| `create_pr` | 1,129 | 249 | 3 | 22.1% |
| `list` | 1,001 | 11 | 0 | 1.1% |
| `write` | 976 | 15 | 0 | 1.5% |
| `glob` | 919 | 4 | 2 | 0.4% |
| `get_branch` | 879 | 7 | 0 | 0.8% |
| `get_pr_diff` | 782 | 8 | 0 | 1% |
| `request_close_issue` | 697 | 7 | 0 | 1% |
| `merge_pr` | 584 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 554 | 1 | 0 | 0.2% |
| `search_issues` | 540 | 1 | 3 | 0.2% |
| `search_code` | 455 | 0 | 2 | 0% |
| `create_sub_issue` | 331 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 289 | 22 | 0 | 7.6% |
| `merge_base_into_branch` | 244 | 50 | 10 | 20.5% |
| `delegate` | 236 | 3 | 0 | 1.3% |
| `launch_sub_agent` | 221 | 18 | 1 | 8.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 209 | 0 | 4 | 0% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `get_job_log` | 153 | 9 | 1 | 5.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_workflow_run` | 136 | 1 | 3 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 128 | 0 | 0 | 0% |
| `list_workflow_runs` | 127 | 2 | 0 | 1.6% |
| `create_root_issue` | 114 | 2 | 0 | 1.8% |
| `delegate_large` | 98 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 84 | 0 | 3 | 0% |
| `sync_branch` | 75 | 29 | 0 | 38.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 26 | 3 | 0 | 11.5% |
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
| `other` | 31,424 | 74.1% |
| `edit` | 4,481 | 10.6% |
| `search` | 3,329 | 7.9% |
| `open` | 1,766 | 4.2% |
| `verify` | 1,384 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 788 | 43% |
| `japanese` | 671 | 36.6% |
| `project/conventions` | 241 | 13.2% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 25 | 1.4% |
| `web-search` | 16 | 0.9% |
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
| 2026-12-23 | `github` | 5 | 3 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-23 | `github` | 5 | 3 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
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
| **Atomaton Runner** | (all) | 2345 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 850 |
| Atomaton Runner | `api graphql` | 799 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 149 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 133 |
| Atomaton Runner | `run list` | 97 |
| Atomaton Runner | `pr view` | 44 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 43 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 27 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 20 |
| Atomaton Runner | `api rate_limit` | 16 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 16 |
| Atomaton Runner | `label create` | 16 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 13 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 13 |
| Atomaton Runner | `workflow run` | 9 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 8 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 8 |
| Atomaton Runner | `api repos/:repo/collaborators` | 8 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 8 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 8 |
| Atomaton Runner | `pr list` | 8 |
| Atomaton Runner | `api repos/:repo/commits/7c2ce63d7365dd0beb340b4f6e1eccd2f5678474/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/ef161b1391620824f4fc5a1b8a1ebedf12a87264/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/fa3cef9884dd49cc4faa7f5728c76c58bb608e6a/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/058ff9d2284988ad2e39f343e9abcc0ecfc3d83a/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 4 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...058ff9d2284988ad2e39f343e9abcc0ecfc3d83a` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...7c2ce63d7365dd0beb340b4f6e1eccd2f5678474` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ef161b1391620824f4fc5a1b8a1ebedf12a87264` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...fa3cef9884dd49cc4faa7f5728c76c58bb608e6a` | 2 |
| Atomaton Runner | `api repos/:repo/pulls` | 2 |
| Atomaton Runner | `issue comment` | 2 |
| Atomaton Runner | `api repos/:repo/commits/34f8c9c0e2ed3b85ac9e42fc2452261169b5916f/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2084` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2116` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2123` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2125` | 1 |
| Atomaton Runner | `api repos/:repo/merges` | 1 |
| **Atomaton Check** | (all) | 1695 |
| Atomaton Check | `run list` | 610 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 445 |
| Atomaton Check | `api graphql` | 135 |
| Atomaton Check | `issue list` | 105 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 90 |
| Atomaton Check | `api repos/:repo/issues/:n` | 90 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 40 |
| Atomaton Check | `pr list` | 40 |
| Atomaton Check | `api repos/:repo/collaborators` | 35 |
| Atomaton Check | `issue create` | 35 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 10 |
| Atomaton Check | `workflow run` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 5 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 5 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 5 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 5 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Check | `api repos/:repo/releases/latest` | 5 |
| Atomaton Check | `issue close` | 5 |
| Atomaton Check | `issue comment` | 5 |
| **Atomaton Validate PR** | (all) | 413 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 275 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 26 |
| Atomaton Validate PR | `pr view` | 26 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 22 |
| Atomaton Validate PR | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...fa3cef9884dd49cc4faa7f5728c76c58bb608e6a` | 8 |
| Atomaton Validate PR | `release download` | 8 |
| Atomaton Validate PR | `run list` | 8 |
| Atomaton Validate PR | `api graphql` | 7 |
| Atomaton Validate PR | `workflow run` | 7 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...7c2ce63d7365dd0beb340b4f6e1eccd2f5678474` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/1f448eb4c4513a62fd3106ac8ab664f7503e7171...4494aa500c81c3fc0b3322ec8a90ddd143eb913f` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...ef161b1391620824f4fc5a1b8a1ebedf12a87264` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/4494aa500c81c3fc0b3322ec8a90ddd143eb913f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/468fbcbc2f55860c50a140b4fa6eaee60bbd7fe0/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/7c2ce63d7365dd0beb340b4f6e1eccd2f5678474/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ef161b1391620824f4fc5a1b8a1ebedf12a87264/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/fa3cef9884dd49cc4faa7f5728c76c58bb608e6a/check-runs` | 1 |
| **Atomaton Manual Comment** | (all) | 345 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts/:n/zip` | 150 |
| Atomaton Manual Comment | `api graphql` | 99 |
| Atomaton Manual Comment | `run list` | 22 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 19 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 16 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 13 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `workflow run` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2030` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| **Atomaton Entry** | (all) | 329 |
| Atomaton Entry | `api repos/:repo/actions/artifacts/:n/zip` | 150 |
| Atomaton Entry | `api graphql` | 105 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 21 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 19 |
| Atomaton Entry | `run list` | 12 |
| Atomaton Entry | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Entry | `api rate_limit` | 2 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Entry | `label create` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2123` | 1 |
| Atomaton Entry | `api repos/:repo/issues/comments` | 1 |
| Atomaton Entry | `pr list` | 1 |
| Atomaton Entry | `workflow run` | 1 |
| **Atomaton Run Watch** | (all) | 101 |
| Atomaton Run Watch | `run list` | 33 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 16 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 13 |
| Atomaton Run Watch | `api graphql` | 12 |
| Atomaton Run Watch | `api rate_limit` | 8 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Run Watch | `label create` | 4 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Run Watch | `pr view` | 2 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/7c2ce63d7365dd0beb340b4f6e1eccd2f5678474/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/ef161b1391620824f4fc5a1b8a1ebedf12a87264/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Run Watch | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Run Watch | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 3 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Patrol** | (all) | 2 |
| Atomaton Patrol | `api rate_limit` | 2 |

Total: 5235 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 19:00 | 43 | 10596 | Atomaton Deploy: 3, Atomaton Check: 2715, Atomaton Runner: 6015, Atomaton Validate PR: 1081, Atomaton Manual Comment: 728, Atomaton Run Watch: 38, Atomaton Patrol: 11, Atomaton Entry: 3, Atomaton New Release: 2 |
| 2026-12-22 20:00 | 36 | 6604 | Atomaton Run Watch: 100, Atomaton Check: 1694, Atomaton Entry: 697, Atomaton Runner: 3729, Atomaton Validate PR: 312, Atomaton Manual Comment: 59, Atomaton Patrol: 11, Atomaton New Release: 2 |
| 2026-12-22 21:00 | 53 | 11879 | Atomaton Validate PR: 738, Atomaton Runner: 8044, Atomaton Check: 2373, Atomaton Run Watch: 134, Atomaton Manual Comment: 248, Atomaton Deploy: 64, Atomaton Update: 191, Atomaton PR Closed: 9, Atomaton Patrol: 6, Atomaton Sub-Issue Closed: 69, Atomaton Deploy Entry: 1, Atomaton New Release: 2 |
| 2026-12-22 22:00 | 25 | 5254 | Atomaton Sub-Issue Closed: 20, Atomaton Manual Comment: 38, Atomaton Validate PR: 400, Atomaton Run Watch: 43, Atomaton Runner: 3368, Atomaton Deploy: 4, Atomaton Check: 1356, Atomaton Entry: 3, Atomaton Patrol: 11, Atomaton PR Closed: 9, Atomaton Deploy Entry: 1, Atomaton New Release: 1 |
| 2026-12-22 23:00 | 24 | 3905 | Atomaton Runner: 2907, Atomaton Patrol: 6, Atomaton Validate PR: 153, Atomaton Check: 337, Atomaton Entry: 326, Atomaton Sub-Issue Closed: 118, Atomaton New Release: 1, Atomaton Run Watch: 39, Atomaton Manual Comment: 18 |
| 2026-12-23 00:00 | 39 | 5235 | Atomaton Validate PR: 413, Atomaton Run Watch: 101, Atomaton Check: 1695, Atomaton Manual Comment: 345, Atomaton Patrol: 2, Atomaton Entry: 329, Atomaton Runner: 2345, Atomaton New Release: 2, Atomaton Deploy: 3 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51206052612#1** |  |  | 0 |  |
| **51206315247#1** |  |  | 339 |  |
| 51206315247 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 51206315247 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 51206315247 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 51206315247 | Atomaton Check / checks-w1 | `issue list` | 21 |  |
| 51206315247 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 51206315247 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51206315247 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51206315247 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51206315247 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51206315247 | Atomaton Check / checks-w1 | `issue create` | 7 |  |
| 51206315247 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51206315247 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51206315247 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51206315247 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51206315247 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51206315247 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51206315247 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51206315247 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51206315247 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51206315247 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51206315247 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| 51206315247 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51206327904#1** |  |  | 23 | 54 |
| 51206327904 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51206327904 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51206327904 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51206327904 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51206327904 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51206327904 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51206327904 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51204723038#1** |  |  | 325 | 804 |
| 51204723038 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 150 |  |
| 51204723038 | Atomaton Runner / run | `api graphql` | 105 |  |
| 51204723038 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |
| 51204723038 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51204723038 | Atomaton Runner / run | `run list` | 12 |  |
| 51204723038 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 6 |  |
| 51204723038 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51204723038 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51204723038 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51204723038 | Atomaton Runner / run | `label create` | 2 |  |
| 51204723038 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51204723038 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51204723038 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2116` | 1 |  |
| 51204723038 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51204723038 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51204723038 | Atomaton Runner / run | `pr list` | 1 |  |
| 51204723038 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51206375528#1** |  |  | 0 |  |
| **51206531663#1** |  |  | 5 |  |
| 51206531663 | Atomaton Validate PR / machinery | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...fa3cef9884dd49cc4faa7f5728c76c58bb608e6a` | 1 |  |
| 51206531663 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| 51206531663 | Atomaton Validate PR / validate | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...fa3cef9884dd49cc4faa7f5728c76c58bb608e6a` | 1 |  |
| 51206531663 | Atomaton Validate PR / validate | `pr view` | 1 |  |
| 51206531663 | Atomaton Validate PR / validate | `release download` | 1 |  |
| **51205218251#1** |  |  | 321 | 884 |
| 51205218251 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 150 |  |
| 51205218251 | Atomaton Runner / run | `api graphql` | 110 |  |
| 51205218251 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51205218251 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 13 |  |
| 51205218251 | Atomaton Runner / run | `run list` | 8 |  |
| 51205218251 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 6 |  |
| 51205218251 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51205218251 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51205218251 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51205218251 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51205218251 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51205218251 | Atomaton Runner / run | `label create` | 2 |  |
| 51205218251 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51205218251 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 1 |  |
| 51205218251 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2084` | 1 |  |
| 51205218251 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51205218251 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51205218251 | Atomaton Runner / run | `pr list` | 1 |  |
| **51204812949#1** |  |  | 353 | 942 |
| 51204812949 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 150 |  |
| 51204812949 | Atomaton Runner / run | `api graphql` | 93 |  |
| 51204812949 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |
| 51204812949 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51204812949 | Atomaton Runner / run | `run list` | 15 |  |
| 51204812949 | Atomaton Runner / run | `pr view` | 11 |  |
| 51204812949 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 6 |  |
| 51204812949 | Atomaton Runner / run | `api repos/:repo/commits/fa3cef9884dd49cc4faa7f5728c76c58bb608e6a/check-runs` | 5 |  |
| 51204812949 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |
| 51204812949 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51204812949 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51204812949 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51204812949 | Atomaton Runner / run | `workflow run` | 3 |  |
| 51204812949 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51204812949 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51204812949 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51204812949 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51204812949 | Atomaton Runner / run | `api repos/:repo/compare/main...fa3cef9884dd49cc4faa7f5728c76c58bb608e6a` | 2 |  |
| 51204812949 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51204812949 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51204812949 | Atomaton Runner / run | `label create` | 2 |  |
| 51204812949 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51204812949 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51204812949 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51204812949 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51204812949 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51204812949 | Atomaton Runner / run | `pr list` | 1 |  |
| **51206768242#1** |  |  | 55 |  |
| 51206768242 | Atomaton Validate PR / machinery | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...fa3cef9884dd49cc4faa7f5728c76c58bb608e6a` | 1 |  |
| 51206768242 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| 51206768242 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 26 |  |
| 51206768242 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51206768242 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51206768242 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51206768242 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51206768242 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51206768242 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51206768242 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51206768242 | Atomaton Validate PR / validate | `api repos/:repo/commits/fa3cef9884dd49cc4faa7f5728c76c58bb608e6a/check-runs` | 1 |  |
| 51206768242 | Atomaton Validate PR / validate | `api repos/:repo/compare/b5394e33fe63aca6064f53295090ba56388a77c7...fa3cef9884dd49cc4faa7f5728c76c58bb608e6a` | 1 |  |
| 51206768242 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51206768242 | Atomaton Validate PR / validate | `release download` | 1 |  |
| 51206768242 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51204934442#1** |  |  | 346 | 1213 |
| 51204934442 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 150 |  |
| 51204934442 | Atomaton Runner / run | `api graphql` | 93 |  |
| 51204934442 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51204934442 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51204934442 | Atomaton Runner / run | `run list` | 14 |  |
| 51204934442 | Atomaton Runner / run | `pr view` | 11 |  |
| 51204934442 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 6 |  |
| 51204934442 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51204934442 | Atomaton Runner / run | `api repos/:repo/commits/058ff9d2284988ad2e39f343e9abcc0ecfc3d83a/check-runs` | 4 |  |
| 51204934442 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |
| 51204934442 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51204934442 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51204934442 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51204934442 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51204934442 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51204934442 | Atomaton Runner / run | `api repos/:repo/compare/main...058ff9d2284988ad2e39f343e9abcc0ecfc3d83a` | 2 |  |
| 51204934442 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51204934442 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51204934442 | Atomaton Runner / run | `label create` | 2 |  |
| 51204934442 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51204934442 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51204934442 | Atomaton Runner / run | `api repos/:repo/commits/34f8c9c0e2ed3b85ac9e42fc2452261169b5916f/check-runs` | 1 |  |
| 51204934442 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51204934442 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51204934442 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51204934442 | Atomaton Runner / run | `pr list` | 1 |  |
| 51204934442 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51207183927#1** |  |  | 0 |  |
| **51207503260#1** |  |  | 2 |  |
| 51207503260 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51207503260 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51207546688#1** |  |  | 23 | 33 |
| 51207546688 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51207546688 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51207546688 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51207546688 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51207546688 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51207546688 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51207546688 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51206061325#1** |  |  | 356 | 1050 |
| 51206061325 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 150 |  |
| 51206061325 | Atomaton Runner / run | `api graphql` | 94 |  |
| 51206061325 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |
| 51206061325 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51206061325 | Atomaton Runner / run | `run list` | 12 |  |
| 51206061325 | Atomaton Runner / run | `pr view` | 11 |  |
| 51206061325 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 6 |  |
| 51206061325 | Atomaton Runner / run | `api repos/:repo/commits/ef161b1391620824f4fc5a1b8a1ebedf12a87264/check-runs` | 5 |  |
| 51206061325 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |
| 51206061325 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51206061325 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51206061325 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51206061325 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51206061325 | Atomaton Runner / run | `api repos/:repo/compare/main...ef161b1391620824f4fc5a1b8a1ebedf12a87264` | 2 |  |
| 51206061325 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51206061325 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51206061325 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51206061325 | Atomaton Runner / run | `issue comment` | 2 |  |
| 51206061325 | Atomaton Runner / run | `label create` | 2 |  |
| 51206061325 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51206061325 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51206061325 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51206061325 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51206061325 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51206061325 | Atomaton Runner / run | `pr list` | 1 |  |
| 51206061325 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51206348944#1** |  |  | 227 | 936 |
| 51206348944 | Atomaton Runner / run | `api graphql` | 105 |  |
| 51206348944 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 53 |  |
| 51206348944 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |
| 51206348944 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51206348944 | Atomaton Runner / run | `run list` | 12 |  |
| 51206348944 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 6 |  |
| 51206348944 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51206348944 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51206348944 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51206348944 | Atomaton Runner / run | `label create` | 2 |  |
| 51206348944 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51206348944 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51206348944 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2125` | 1 |  |
| 51206348944 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51206348944 | Atomaton Runner / run | `pr list` | 1 |  |
| 51206348944 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51206887206#1** |  |  | 246 | 625 |
| 51206887206 | Atomaton Runner / run | `api graphql` | 94 |  |
| 51206887206 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 45 |  |
| 51206887206 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |
| 51206887206 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51206887206 | Atomaton Runner / run | `run list` | 12 |  |
| 51206887206 | Atomaton Runner / run | `pr view` | 11 |  |
| 51206887206 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 6 |  |
| 51206887206 | Atomaton Runner / run | `api repos/:repo/commits/7c2ce63d7365dd0beb340b4f6e1eccd2f5678474/check-runs` | 5 |  |
| 51206887206 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51206887206 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51206887206 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51206887206 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51206887206 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51206887206 | Atomaton Runner / run | `api repos/:repo/compare/main...7c2ce63d7365dd0beb340b4f6e1eccd2f5678474` | 2 |  |
| 51206887206 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51206887206 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51206887206 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51206887206 | Atomaton Runner / run | `label create` | 2 |  |
| 51206887206 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51206887206 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51206887206 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51206887206 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51206887206 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51206887206 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51206887206 | Atomaton Runner / run | `pr list` | 1 |  |
| 51206887206 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51208768650#1** |  |  | 3 |  |
| 51208768650 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| 51208768650 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |
| 51208768650 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| **51208797456#1** |  |  | 0 |  |
| **51207518401#1** |  |  | 171 | 352 |
| 51207518401 | Atomaton Runner / run | `api graphql` | 105 |  |
| 51207518401 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |
| 51207518401 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51207518401 | Atomaton Runner / run | `run list` | 12 |  |
| 51207518401 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51207518401 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51207518401 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |
| 51207518401 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51207518401 | Atomaton Runner / run | `label create` | 2 |  |
| 51207518401 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51207518401 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51207518401 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51207518401 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2123` | 1 |  |
| 51207518401 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51207518401 | Atomaton Runner / run | `pr list` | 1 |  |
| 51207518401 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51209102136#1** |  |  | 0 |  |
