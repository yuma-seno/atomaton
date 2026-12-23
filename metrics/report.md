# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,707 | 0.8% | 36 | 4,724 | 6 | 7.0 |
| Last 30 days | 4,161 | 3.1% | 90 | 5,108 | 9 | 10.0 |
| Last year | 4,974 | 4% | 118 | 10,246 | 10 | 11.1 |
| All time | 4,974 | 4% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,776 |
| `failed` | 147 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

746 sessions.

**Ran to an end without a report:** 164 of 743 sessions whose last run the core recorded as `completed` — 22.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**513,904,648 tokens** over 969 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the 947 of 969 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 286,478 | 1,181,303 | 3,909,043 | 9,592,390 | 513,904,648 |
| messages per session | 43 | 121 | 242 | 345 | 43,057 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 247 | 33.1% |
| `reviewer` | 247 | 33.1% |
| `atomaton` | 187 | 25.1% |
| `architect` | 65 | 8.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,127 | 272 | 121 | 4.4% |
| `read` | 2,925 | 97 | 5 | 3.3% |
| `grep` | 1,943 | 176 | 7 | 9.1% |
| `edit` | 735 | 19 | 1 | 2.6% |
| `check_merge_readiness` | 504 | 20 | 1 | 4% |
| `create_pr` | 446 | 138 | 3 | 30.9% |
| `commit_and_push` | 444 | 39 | 2 | 8.8% |
| `load_skill` | 317 | 10 | 3 | 3.2% |
| `get_issue_comments` | 262 | 9 | 2 | 3.4% |
| `get_issue` | 233 | 2 | 0 | 0.9% |
| `request_close_issue` | 229 | 2 | 0 | 0.9% |
| `get_pr` | 210 | 7 | 2 | 3.3% |
| `merge_pr` | 190 | 1 | 0 | 0.5% |
| `merge_base_into_branch` | 184 | 57 | 9 | 31% |
| `delegate` | 169 | 1 | 0 | 0.6% |
| `write` | 169 | 3 | 0 | 1.8% |
| `get_job_log` | 165 | 9 | 1 | 5.5% |
| `search_issues` | 163 | 1 | 0 | 0.6% |
| `create_sub_issue` | 161 | 7 | 2 | 4.3% |
| `list_workflow_runs` | 158 | 6 | 0 | 3.8% |
| `get_workflow_run` | 153 | 5 | 3 | 3.3% |
| `get_pr_diff` | 151 | 4 | 0 | 2.6% |
| `search_code` | 148 | 0 | 0 | 0% |
| `fetch` | 147 | 5 | 0 | 3.4% |
| `get_branch` | 140 | 4 | 0 | 2.9% |
| `get_check_runs` | 117 | 5 | 0 | 4.3% |
| `launch_sub_agent` | 110 | 15 | 1 | 13.6% |
| `glob` | 92 | 3 | 0 | 3.3% |
| `update_pr` | 83 | 3 | 0 | 3.6% |
| `delegate_large` | 63 | 0 | 0 | 0% |
| `list` | 58 | 2 | 0 | 3.4% |
| `delegate_readonly_large` | 56 | 0 | 0 | 0% |
| `delegate_readonly` | 42 | 0 | 0 | 0% |
| `create_root_issue` | 41 | 0 | 0 | 0% |
| `list_prs` | 32 | 0 | 0 | 0% |
| `reload_environment` | 25 | 5 | 0 | 20% |
| `sync_branch` | 24 | 8 | 0 | 33.3% |
| `get_pr_reviews` | 17 | 1 | 0 | 5.9% |
| `search_remote_code` | 14 | 6 | 0 | 42.9% |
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
| `other` | 4,273 | 69.7% |
| `edit` | 949 | 15.5% |
| `open` | 418 | 6.8% |
| `search` | 345 | 5.6% |
| `verify` | 142 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 171 | 53.9% |
| `conventions` | 127 | 40.1% |
| `invariant-shape` | 13 | 4.1% |
| `reference-repos` | 2 | 0.6% |
| `web-search` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `environment` | 1 | 0.3% |

## Last 30 days

1,833 sessions.

**Ran to an end without a report:** 486 of 1,791 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,726,335,456 tokens** over 2,033 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 2,010 of 2,033 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,200 | 3,148,072 | 9,765,436 | 35,882,108 | 2,726,335,456 |
| messages per session | 77 | 222 | 340 | 598 | 185,513 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 645 | 35.2% |
| `engineer` | 614 | 33.5% |
| `atomaton` | 488 | 26.6% |
| `architect` | 78 | 4.3% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,174 | 881 | 531 | 2.6% |
| `read` | 20,418 | 234 | 19 | 1.1% |
| `grep` | 10,539 | 275 | 26 | 2.6% |
| `edit` | 5,798 | 138 | 1 | 2.4% |
| `load_skill` | 1,564 | 10 | 3 | 0.6% |
| `fetch` | 1,426 | 101 | 1 | 7.1% |
| `check_merge_readiness` | 1,325 | 30 | 1 | 2.3% |
| `get_issue_comments` | 1,256 | 10 | 3 | 0.8% |
| `get_pr` | 1,188 | 12 | 4 | 1% |
| `commit_and_push` | 1,186 | 92 | 2 | 7.8% |
| `get_check_runs` | 1,121 | 42 | 0 | 3.7% |
| `get_issue` | 1,067 | 3 | 2 | 0.3% |
| `create_pr` | 961 | 194 | 3 | 20.2% |
| `write` | 778 | 13 | 0 | 1.7% |
| `get_branch` | 684 | 8 | 0 | 1.2% |
| `get_pr_diff` | 649 | 5 | 0 | 0.8% |
| `list` | 620 | 6 | 0 | 1% |
| `glob` | 600 | 3 | 1 | 0.5% |
| `request_close_issue` | 593 | 6 | 0 | 1% |
| `merge_pr` | 517 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 470 | 1 | 0 | 0.2% |
| `search_issues` | 429 | 1 | 0 | 0.2% |
| `search_code` | 406 | 0 | 2 | 0% |
| `create_sub_issue` | 313 | 12 | 2 | 3.8% |
| `update_pr` | 298 | 22 | 0 | 7.4% |
| `merge_base_into_branch` | 266 | 62 | 9 | 23.3% |
| `list_pr_review_comments` | 250 | 0 | 1 | 0% |
| `delegate` | 224 | 3 | 0 | 1.3% |
| `launch_sub_agent` | 197 | 17 | 1 | 8.6% |
| `get_job_log` | 165 | 9 | 1 | 5.5% |
| `list_workflow_runs` | 158 | 6 | 0 | 3.8% |
| `get_workflow_run` | 153 | 5 | 3 | 3.3% |
| `list_prs` | 146 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `delegate_readonly` | 100 | 0 | 0 | 0% |
| `delegate_large` | 92 | 3 | 0 | 3.3% |
| `create_root_issue` | 88 | 1 | 0 | 1.1% |
| `delegate_readonly_large` | 81 | 0 | 0 | 0% |
| `sync_branch` | 61 | 22 | 0 | 36.1% |
| `list_issues` | 38 | 2 | 0 | 5.3% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `reload_environment` | 27 | 5 | 0 | 18.5% |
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
| `other` | 24,851 | 72.7% |
| `edit` | 3,849 | 11.3% |
| `search` | 2,811 | 8.2% |
| `open` | 1,521 | 4.5% |
| `verify` | 1,142 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 796 | 50.9% |
| `japanese` | 695 | 44.4% |
| `invariant-shape` | 28 | 1.8% |
| `web-search` | 16 | 1% |
| `project/conventions` | 8 | 0.5% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,146 sessions.

**Ran to an end without a report:** 543 of 2,091 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,858,815,098 tokens** over 2,435 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,410 of 2,435 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,294 | 3,619,418 | 11,979,849 | 73,718,100 | 3,858,815,098 |
| messages per session | 84 | 237 | 401 | 731 | 238,295 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 775 | 36.1% |
| `engineer` | 716 | 33.4% |
| `atomaton` | 568 | 26.5% |
| `architect` | 79 | 3.7% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,609 | 1,052 | 653 | 2.5% |
| `read` | 26,810 | 268 | 19 | 1% |
| `grep` | 15,474 | 387 | 46 | 2.5% |
| `edit` | 8,005 | 176 | 1 | 2.2% |
| `fetch` | 2,480 | 199 | 1 | 8% |
| `load_skill` | 1,657 | 19 | 3 | 1.1% |
| `get_issue_comments` | 1,616 | 10 | 13 | 0.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,547 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,539 | 30 | 1 | 1.9% |
| `get_check_runs` | 1,471 | 55 | 0 | 3.7% |
| `get_issue` | 1,432 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,388 | 102 | 2 | 7.3% |
| `create_pr` | 1,136 | 250 | 3 | 22% |
| `list` | 1,007 | 11 | 0 | 1.1% |
| `write` | 978 | 15 | 0 | 1.5% |
| `glob` | 925 | 4 | 2 | 0.4% |
| `get_branch` | 896 | 8 | 0 | 0.9% |
| `get_pr_diff` | 790 | 8 | 0 | 1% |
| `request_close_issue` | 700 | 7 | 0 | 1% |
| `merge_pr` | 585 | 3 | 0 | 0.5% |
| `search_issues` | 561 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 557 | 1 | 0 | 0.2% |
| `search_code` | 458 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 298 | 22 | 0 | 7.4% |
| `merge_base_into_branch` | 270 | 62 | 9 | 23% |
| `delegate` | 253 | 3 | 0 | 1.2% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_prs` | 213 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_job_log` | 165 | 9 | 1 | 5.5% |
| `search_remote_code` | 165 | 51 | 0 | 30.9% |
| `list_workflow_runs` | 158 | 6 | 0 | 3.8% |
| `get_workflow_run` | 153 | 5 | 3 | 3.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 129 | 0 | 0 | 0% |
| `create_root_issue` | 122 | 2 | 0 | 1.6% |
| `delegate_large` | 100 | 3 | 0 | 3% |
| `delegate_readonly_large` | 88 | 0 | 3 | 0% |
| `sync_branch` | 77 | 29 | 0 | 37.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `reload_environment` | 28 | 5 | 0 | 17.9% |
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
| `other` | 31,577 | 74.1% |
| `edit` | 4,512 | 10.6% |
| `search` | 3,344 | 7.8% |
| `open` | 1,789 | 4.2% |
| `verify` | 1,387 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 796 | 42.6% |
| `japanese` | 695 | 37.2% |
| `project/conventions` | 241 | 12.9% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 28 | 1.5% |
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

2,269 sessions.

**Ran to an end without a report:** 543 of 2,091 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,858,815,098 tokens** over 2,435 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,410 of 2,435 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,294 | 3,619,418 | 11,979,849 | 73,718,100 | 3,858,815,098 |
| messages per session | 79 | 234 | 400 | 731 | 238,807 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 805 | 35.5% |
| `reviewer` | 784 | 34.6% |
| `atomaton` | 592 | 26.1% |
| `architect` | 79 | 3.5% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,609 | 1,052 | 653 | 2.5% |
| `read` | 26,810 | 268 | 19 | 1% |
| `grep` | 15,474 | 387 | 46 | 2.5% |
| `edit` | 8,005 | 176 | 1 | 2.2% |
| `fetch` | 2,480 | 199 | 1 | 8% |
| `load_skill` | 1,657 | 19 | 3 | 1.1% |
| `get_issue_comments` | 1,616 | 10 | 13 | 0.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,547 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,539 | 30 | 1 | 1.9% |
| `get_check_runs` | 1,471 | 55 | 0 | 3.7% |
| `get_issue` | 1,432 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,388 | 102 | 2 | 7.3% |
| `create_pr` | 1,136 | 250 | 3 | 22% |
| `list` | 1,007 | 11 | 0 | 1.1% |
| `write` | 978 | 15 | 0 | 1.5% |
| `glob` | 925 | 4 | 2 | 0.4% |
| `get_branch` | 896 | 8 | 0 | 0.9% |
| `get_pr_diff` | 790 | 8 | 0 | 1% |
| `request_close_issue` | 700 | 7 | 0 | 1% |
| `merge_pr` | 585 | 3 | 0 | 0.5% |
| `search_issues` | 561 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 557 | 1 | 0 | 0.2% |
| `search_code` | 458 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 298 | 22 | 0 | 7.4% |
| `merge_base_into_branch` | 270 | 62 | 9 | 23% |
| `delegate` | 253 | 3 | 0 | 1.2% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_prs` | 213 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_job_log` | 165 | 9 | 1 | 5.5% |
| `search_remote_code` | 165 | 51 | 0 | 30.9% |
| `list_workflow_runs` | 158 | 6 | 0 | 3.8% |
| `get_workflow_run` | 153 | 5 | 3 | 3.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 129 | 0 | 0 | 0% |
| `create_root_issue` | 122 | 2 | 0 | 1.6% |
| `delegate_large` | 100 | 3 | 0 | 3% |
| `delegate_readonly_large` | 88 | 0 | 3 | 0% |
| `sync_branch` | 77 | 29 | 0 | 37.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `reload_environment` | 28 | 5 | 0 | 17.9% |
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
| `other` | 31,577 | 74.1% |
| `edit` | 4,512 | 10.6% |
| `search` | 3,344 | 7.8% |
| `open` | 1,789 | 4.2% |
| `verify` | 1,387 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 796 | 42.6% |
| `japanese` | 695 | 37.2% |
| `project/conventions` | 241 | 12.9% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 28 | 1.5% |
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
| **Atomaton Runner** | (all) | 3514 |
| Atomaton Runner | `api graphql` | 1782 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 307 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 304 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 296 |
| Atomaton Runner | `run list` | 169 |
| Atomaton Runner | `pr view` | 119 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 48 |
| Atomaton Runner | `api rate_limit` | 40 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 37 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 30 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 27 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 26 |
| Atomaton Runner | `label create` | 26 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 20 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 20 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 20 |
| Atomaton Runner | `pr list` | 19 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 17 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 17 |
| Atomaton Runner | `api repos/:repo/collaborators` | 17 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 15 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 15 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 13 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 10 |
| Atomaton Runner | `workflow run` | 10 |
| Atomaton Runner | `api repos/:repo/commits/5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 7 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2076` | 7 |
| Atomaton Runner | `api repos/:repo/commits/0b1896d509672227b7c9839193c75c9628af238f/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/9ef5c88c9964329b08c1320267e073ec3888482b/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/a9f9a0a129024cb8a97982d45ea2ffc7020137d8/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2133` | 6 |
| Atomaton Runner | `api repos/:repo/commits/ebe85f84605a3777d0da93c0b62d94d395be79ef/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/pulls` | 5 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/02fa4422f901a671ade6a71bbc43248b0ee4a93d/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/f6779a36c8e631f947ea5d1b41c62cf7487c53f0/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2133` | 3 |
| Atomaton Runner | `api repos/:repo/merges` | 3 |
| Atomaton Runner | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2076...a9f9a0a129024cb8a97982d45ea2ffc7020137d8` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2133...0b1896d509672227b7c9839193c75c9628af238f` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...02fa4422f901a671ade6a71bbc43248b0ee4a93d` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...9ef5c88c9964329b08c1320267e073ec3888482b` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ebe85f84605a3777d0da93c0b62d94d395be79ef` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...f6779a36c8e631f947ea5d1b41c62cf7487c53f0` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2076` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2141` | 2 |
| Atomaton Runner | `issue comment` | 2 |
| Atomaton Runner | `api repos/:repo/commits/058ff9d2284988ad2e39f343e9abcc0ecfc3d83a/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/0ef82e4613da0195db27ca2ee09b194cf1ff129d/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/0f4c20d823f6e72cd476f7c716cdf917e693b163/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/0ffbaff8f7fa529ca49fb7055e0b25a18039fdac/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/757e6759f94336b741210d5c38b493368f2843d1/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...84f6c6eb53ee689a9d7b3023546208e01bf802f9` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2062` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2125` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2128` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2135` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2142` | 1 |
| **Atomaton Check** | (all) | 3052 |
| Atomaton Check | `run list` | 1098 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 802 |
| Atomaton Check | `api graphql` | 243 |
| Atomaton Check | `issue list` | 189 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 162 |
| Atomaton Check | `api repos/:repo/issues/:n` | 162 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 72 |
| Atomaton Check | `pr list` | 72 |
| Atomaton Check | `api repos/:repo/collaborators` | 63 |
| Atomaton Check | `issue create` | 63 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 18 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 18 |
| Atomaton Check | `workflow run` | 18 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 9 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 9 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 9 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 9 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Check | `api repos/:repo/releases/latest` | 9 |
| Atomaton Check | `issue close` | 9 |
| Atomaton Check | `issue comment` | 9 |
| **Atomaton Validate PR** | (all) | 1715 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1400 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 59 |
| Atomaton Validate PR | `pr view` | 54 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 40 |
| Atomaton Validate PR | `run list` | 33 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 19 |
| Atomaton Validate PR | `api graphql` | 18 |
| Atomaton Validate PR | `workflow run` | 11 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 10 |
| Atomaton Validate PR | `release download` | 9 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...0ef82e4613da0195db27ca2ee09b194cf1ff129d` | 5 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/bb5646f72a65f5419bb522bb36dbf0f1e77a7e14/check-runs` | 4 |
| Atomaton Validate PR | `workflow view` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...02fa4422f901a671ade6a71bbc43248b0ee4a93d` | 3 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/2390413074bc7f0978dc40e6ffa3c9c028d65c1b/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/1f448eb4c4513a62fd3106ac8ab664f7503e7171...6493f69c6b11d5d75a764263eef1207152eace99` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...2e0f6542f0e0b22d24404773a49e513d11bffdbd` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...6f7d8490371e5b49e7c889f2c3289982154fff6f` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...f9dc6773e94c86d337d167b186c0067a5d3d8097` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Validate PR | `label create` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/0b1896d509672227b7c9839193c75c9628af238f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/0ef82e4613da0195db27ca2ee09b194cf1ff129d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2e0f6542f0e0b22d24404773a49e513d11bffdbd/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/6493f69c6b11d5d75a764263eef1207152eace99/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/80073f2349d087cd0db6ad865c705aa26d39f89b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ebe85f84605a3777d0da93c0b62d94d395be79ef/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/f6779a36c8e631f947ea5d1b41c62cf7487c53f0/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...0f4c20d823f6e72cd476f7c716cdf917e693b163` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...757e6759f94336b741210d5c38b493368f2843d1` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...80073f2349d087cd0db6ad865c705aa26d39f89b` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...c565157536ec2030f34175f63ccb425a8c5274cf` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2071` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2076` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2133` | 1 |
| **Atomaton Manual Comment** | (all) | 1026 |
| Atomaton Manual Comment | `api graphql` | 490 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 112 |
| Atomaton Manual Comment | `run list` | 92 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 89 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts/:n/zip` | 74 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 54 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 15 |
| Atomaton Manual Comment | `pr list` | 11 |
| Atomaton Manual Comment | `api rate_limit` | 10 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 9 |
| Atomaton Manual Comment | `label create` | 9 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Manual Comment | `workflow run` | 6 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts` | 5 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments` | 5 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 5 |
| Atomaton Manual Comment | `issue comment` | 5 |
| Atomaton Manual Comment | `pr view` | 5 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2062` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2079` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2080` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2140` | 1 |
| **Atomaton Run Watch** | (all) | 308 |
| Atomaton Run Watch | `api graphql` | 80 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 57 |
| Atomaton Run Watch | `run list` | 57 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 48 |
| Atomaton Run Watch | `api rate_limit` | 36 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 7 |
| Atomaton Run Watch | `label create` | 7 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Run Watch | `pr view` | 3 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/0ef82e4613da0195db27ca2ee09b194cf1ff129d/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/0f4c20d823f6e72cd476f7c716cdf917e693b163/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/2e0f6542f0e0b22d24404773a49e513d11bffdbd/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Run Watch | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Run Watch | `workflow run` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 127 |
| Atomaton Sub-Issue Closed | `api graphql` | 98 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 12 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 9 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 3 |
| Atomaton Sub-Issue Closed | `pr list` | 3 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2128` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2142` | 1 |
| **Atomaton Patrol** | (all) | 6 |
| Atomaton Patrol | `api rate_limit` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 1 |
| **Atomaton New Release** | (all) | 4 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 2 |
| Atomaton New Release | `issue list` | 2 |
| **Atomaton Entry** | (all) | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 1 |

Total: 9753 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 22:00 | 25 | 5254 | Atomaton Sub-Issue Closed: 20, Atomaton Manual Comment: 38, Atomaton Validate PR: 400, Atomaton Run Watch: 43, Atomaton Runner: 3368, Atomaton Deploy: 4, Atomaton Check: 1356, Atomaton Entry: 3, Atomaton Patrol: 11, Atomaton PR Closed: 9, Atomaton Deploy Entry: 1, Atomaton New Release: 1 |
| 2026-12-22 23:00 | 24 | 3905 | Atomaton Runner: 2907, Atomaton Patrol: 6, Atomaton Validate PR: 153, Atomaton Check: 337, Atomaton Entry: 326, Atomaton Sub-Issue Closed: 118, Atomaton New Release: 1, Atomaton Run Watch: 39, Atomaton Manual Comment: 18 |
| 2026-12-23 00:00 | 68 | 9631 | Atomaton Validate PR: 606, Atomaton Run Watch: 121, Atomaton Check: 3390, Atomaton Manual Comment: 368, Atomaton Patrol: 6, Atomaton Entry: 329, Atomaton Runner: 4752, Atomaton New Release: 2, Atomaton Deploy: 3, Atomaton Sub-Issue Closed: 54 |
| 2026-12-23 01:00 | 111 | 6421 | Atomaton Patrol: 4, Atomaton Check: 1356, Atomaton Validate PR: 926, Atomaton New Release: 2, Atomaton Runner: 2855, Atomaton Entry: 376, Atomaton Sub-Issue Closed: 193, Atomaton PR Closed: 42, Atomaton Deploy: 8, Atomaton Deploy Entry: 2, Atomaton Run Watch: 344, Atomaton Manual Comment: 313 |
| 2026-12-23 02:00 | 108 | 9020 | Atomaton Run Watch: 362, Atomaton Runner: 3728, Atomaton Check: 3052, Atomaton Manual Comment: 1031, Atomaton Validate PR: 651, Atomaton Sub-Issue Closed: 187, Atomaton Patrol: 6, Atomaton Entry: 1, Atomaton New Release: 2 |
| 2026-12-23 03:00 | 26 | 1902 | Atomaton Check: 0, Atomaton Patrol: 2, Atomaton Validate PR: 1074, Atomaton Run Watch: 76, Atomaton Entry: 1, Atomaton Runner: 696, Atomaton Manual Comment: 51, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51233953030#1** |  |  | 5 |  |
| 51233953030 | Atomaton Validate PR / machinery | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...0ef82e4613da0195db27ca2ee09b194cf1ff129d` | 1 |  |
| 51233953030 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| 51233953030 | Atomaton Validate PR / validate | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...0ef82e4613da0195db27ca2ee09b194cf1ff129d` | 1 |  |
| 51233953030 | Atomaton Validate PR / validate | `pr view` | 1 |  |
| 51233953030 | Atomaton Validate PR / validate | `release download` | 1 |  |
| **51233954739#1** |  |  | 0 |  |
| **51234035235#1** |  |  | 0 |  |
| **51234213032#1** |  |  | 0 |  |
| **51234207610#1** |  |  | 0 |  |
| **51234325049#1** |  |  | 0 |  |
| **51234275431#1** |  |  | 23 |  |
| 51234275431 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51234275431 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |
| 51234275431 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51234275431 | Atomaton Validate PR / validate | `api graphql` | 2 |  |
| 51234275431 | Atomaton Validate PR / validate | `api repos/:repo/commits/bb5646f72a65f5419bb522bb36dbf0f1e77a7e14/check-runs` | 2 |  |
| 51234275431 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51234275431 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |
| 51234275431 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51234275431 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51234275431 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |
| 51234275431 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51234275431 | Atomaton Validate PR / validate | `label create` | 1 |  |
| **51234377124#1** |  |  | 5 |  |
| 51234377124 | Atomaton Validate PR / machinery | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...02fa4422f901a671ade6a71bbc43248b0ee4a93d` | 1 |  |
| 51234377124 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| 51234377124 | Atomaton Validate PR / validate | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...02fa4422f901a671ade6a71bbc43248b0ee4a93d` | 1 |  |
| 51234377124 | Atomaton Validate PR / validate | `pr view` | 1 |  |
| 51234377124 | Atomaton Validate PR / validate | `release download` | 1 |  |
| **51234417468#1** |  |  | 25 |  |
| 51234417468 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51234417468 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51234417468 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51234417468 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51234417468 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51234417468 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51234417468 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51234417468 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51234417468 | Atomaton Validate PR / validate | `api repos/:repo/commits/f6779a36c8e631f947ea5d1b41c62cf7487c53f0/check-runs` | 1 |  |
| 51234417468 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51234417468 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51234705569#1** |  |  | 0 |  |
| **51233878625#1** |  |  | 2 | 254 |
| 51233878625 | Atomaton Patrol / patrol | `api rate_limit` | 2 |  |
| **51234767927#1** |  |  | 21 |  |
| 51234767927 | Atomaton Validate PR / machinery | `api repos/:repo/compare/1f448eb4c4513a62fd3106ac8ab664f7503e7171...6493f69c6b11d5d75a764263eef1207152eace99` | 1 |  |
| 51234767927 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| 51234767927 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51234767927 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51234767927 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51234767927 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51234767927 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51234767927 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51234767927 | Atomaton Validate PR / validate | `api repos/:repo/commits/6493f69c6b11d5d75a764263eef1207152eace99/check-runs` | 1 |  |
| 51234767927 | Atomaton Validate PR / validate | `api repos/:repo/compare/1f448eb4c4513a62fd3106ac8ab664f7503e7171...6493f69c6b11d5d75a764263eef1207152eace99` | 1 |  |
| 51234767927 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |
| 51234767927 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51234767927 | Atomaton Validate PR / validate | `release download` | 1 |  |
| **51234862717#1** |  |  | 51 |  |
| 51234862717 | Atomaton Manual Comment / parse | `api graphql` | 19 |  |
| 51234862717 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 12 |  |
| 51234862717 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 5 |  |
| 51234862717 | Atomaton Manual Comment / parse | `pr list` | 5 |  |
| 51234862717 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51234862717 | Atomaton Manual Comment / parse | `issue comment` | 2 |  |
| 51234862717 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51234862717 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51234862717 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51234862717 | Atomaton Manual Comment / parse | `label create` | 1 |  |
| **51233534627#1** |  |  | 230 | 403 |
| 51233534627 | Atomaton Runner / run | `api graphql` | 95 |  |
| 51233534627 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 29 |  |
| 51233534627 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |
| 51233534627 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |
| 51233534627 | Atomaton Runner / run | `run list` | 16 |  |
| 51233534627 | Atomaton Runner / run | `pr view` | 11 |  |
| 51233534627 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |
| 51233534627 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51233534627 | Atomaton Runner / run | `api repos/:repo/commits/02fa4422f901a671ade6a71bbc43248b0ee4a93d/check-runs` | 4 |  |
| 51233534627 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51233534627 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51233534627 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51233534627 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51233534627 | Atomaton Runner / run | `api repos/:repo/compare/main...02fa4422f901a671ade6a71bbc43248b0ee4a93d` | 2 |  |
| 51233534627 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51233534627 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51233534627 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51233534627 | Atomaton Runner / run | `label create` | 2 |  |
| 51233534627 | Atomaton Runner / run | `workflow run` | 2 |  |
| 51233534627 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51233534627 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51233534627 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51233534627 | Atomaton Runner / run | `api repos/:repo/commits/0ef82e4613da0195db27ca2ee09b194cf1ff129d/check-runs` | 1 |  |
| 51233534627 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51233534627 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51233534627 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51233534627 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51233534627 | Atomaton Runner / run | `pr list` | 1 |  |
| **51233525091#1** |  |  | 234 | 407 |
| 51233525091 | Atomaton Runner / run | `api graphql` | 105 |  |
| 51233525091 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 29 |  |
| 51233525091 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |
| 51233525091 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51233525091 | Atomaton Runner / run | `pr view` | 12 |  |
| 51233525091 | Atomaton Runner / run | `run list` | 12 |  |
| 51233525091 | Atomaton Runner / run | `api repos/:repo/commits/0b1896d509672227b7c9839193c75c9628af238f/check-runs` | 6 |  |
| 51233525091 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2133` | 6 |  |
| 51233525091 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51233525091 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51233525091 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51233525091 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51233525091 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2133...0b1896d509672227b7c9839193c75c9628af238f` | 2 |  |
| 51233525091 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51233525091 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51233525091 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51233525091 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51233525091 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51233525091 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2133` | 1 |  |
| 51233525091 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51233525091 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51233525091 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51233525091 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 51233525091 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51233525091 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51233525091 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51233525091 | Atomaton Runner / run | `label create` | 1 |  |
| 51233525091 | Atomaton Runner / run | `pr list` | 1 |  |
| **51234969015#1** |  |  | 60 | 19 |
| 51234969015 | Atomaton Run Watch / watch | `api graphql` | 30 |  |
| 51234969015 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51234969015 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51234969015 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51234969015 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51234969015 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51234969015 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51234989174#1** |  |  | 2 |  |
| 51234989174 | Atomaton Validate PR / machinery | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...02fa4422f901a671ade6a71bbc43248b0ee4a93d` | 1 |  |
| 51234989174 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| **51235131894#1** |  |  | 2 |  |
| 51235131894 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51235131894 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51233544383#1** |  |  | 232 | 452 |
| 51233544383 | Atomaton Runner / run | `api graphql` | 96 |  |
| 51233544383 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 34 |  |
| 51233544383 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |
| 51233544383 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51233544383 | Atomaton Runner / run | `run list` | 15 |  |
| 51233544383 | Atomaton Runner / run | `pr view` | 11 |  |
| 51233544383 | Atomaton Runner / run | `api repos/:repo/commits/5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff/check-runs` | 5 |  |
| 51233544383 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51233544383 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |
| 51233544383 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51233544383 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51233544383 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51233544383 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51233544383 | Atomaton Runner / run | `api repos/:repo/compare/main...5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff` | 2 |  |
| 51233544383 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51233544383 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51233544383 | Atomaton Runner / run | `label create` | 2 |  |
| 51233544383 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51233544383 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51233544383 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51233544383 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51233544383 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51233544383 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51233544383 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51233544383 | Atomaton Runner / run | `pr list` | 1 |  |
| 51233544383 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51235125666#1** |  |  | 2 |  |
| 51235125666 | Atomaton Validate PR / machinery | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...c565157536ec2030f34175f63ccb425a8c5274cf` | 1 |  |
| 51235125666 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
