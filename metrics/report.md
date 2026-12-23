# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,706 | 0.8% | 36 | 4,724 | 6 | 7.0 |
| Last 30 days | 4,171 | 3.1% | 91 | 5,108 | 9 | 10.0 |
| Last year | 4,990 | 4% | 118 | 10,246 | 10 | 11.1 |
| All time | 4,990 | 4% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,792 |
| `failed` | 147 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

742 sessions.

**Ran to an end without a report:** 161 of 739 sessions whose last run the core recorded as `completed` — 21.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**518,288,471 tokens** over 970 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the 948 of 970 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 287,437 | 1,190,057 | 3,909,043 | 9,592,390 | 518,288,471 |
| messages per session | 43 | 121 | 237 | 345 | 42,681 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 245 | 33% |
| `reviewer` | 245 | 33% |
| `atomaton` | 187 | 25.2% |
| `architect` | 65 | 8.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,978 | 267 | 115 | 4.5% |
| `read` | 2,890 | 98 | 4 | 3.4% |
| `grep` | 1,946 | 178 | 7 | 9.1% |
| `edit` | 720 | 17 | 0 | 2.4% |
| `check_merge_readiness` | 511 | 24 | 1 | 4.7% |
| `commit_and_push` | 443 | 40 | 1 | 9% |
| `create_pr` | 442 | 138 | 2 | 31.2% |
| `load_skill` | 321 | 12 | 2 | 3.7% |
| `get_issue_comments` | 259 | 11 | 1 | 4.2% |
| `get_issue` | 236 | 2 | 0 | 0.8% |
| `request_close_issue` | 228 | 2 | 0 | 0.9% |
| `get_pr` | 208 | 8 | 2 | 3.8% |
| `merge_base_into_branch` | 190 | 57 | 9 | 30% |
| `merge_pr` | 189 | 1 | 0 | 0.5% |
| `delegate` | 181 | 1 | 0 | 0.6% |
| `list_workflow_runs` | 170 | 6 | 0 | 3.5% |
| `get_job_log` | 166 | 10 | 1 | 6% |
| `search_issues` | 164 | 1 | 0 | 0.6% |
| `create_sub_issue` | 161 | 7 | 2 | 4.3% |
| `get_workflow_run` | 158 | 6 | 3 | 3.8% |
| `get_pr_diff` | 152 | 4 | 0 | 2.6% |
| `search_code` | 148 | 0 | 0 | 0% |
| `fetch` | 142 | 5 | 0 | 3.5% |
| `write` | 142 | 3 | 0 | 2.1% |
| `get_branch` | 140 | 4 | 0 | 2.9% |
| `get_check_runs` | 123 | 9 | 0 | 7.3% |
| `launch_sub_agent` | 110 | 15 | 1 | 13.6% |
| `glob` | 88 | 3 | 0 | 3.4% |
| `update_pr` | 84 | 3 | 0 | 3.6% |
| `delegate_large` | 61 | 0 | 0 | 0% |
| `list` | 61 | 2 | 0 | 3.3% |
| `delegate_readonly_large` | 56 | 0 | 0 | 0% |
| `create_root_issue` | 44 | 0 | 0 | 0% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `list_prs` | 32 | 0 | 0 | 0% |
| `reload_environment` | 24 | 5 | 0 | 20.8% |
| `sync_branch` | 22 | 7 | 0 | 31.8% |
| `get_pr_reviews` | 19 | 1 | 0 | 5.3% |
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
| `other` | 4,157 | 69.5% |
| `edit` | 945 | 15.8% |
| `open` | 411 | 6.9% |
| `search` | 323 | 5.4% |
| `verify` | 142 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 175 | 54.5% |
| `conventions` | 127 | 39.6% |
| `invariant-shape` | 13 | 4% |
| `reference-repos` | 2 | 0.6% |
| `web-search` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `environment` | 1 | 0.3% |

## Last 30 days

1,835 sessions.

**Ran to an end without a report:** 484 of 1,793 sessions whose last run the core recorded as `completed` — 27%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,735,801,707 tokens** over 2,043 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 2,020 of 2,043 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,522 | 3,142,793 | 9,765,436 | 35,882,108 | 2,735,801,707 |
| messages per session | 78 | 222 | 340 | 598 | 185,885 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 646 | 35.2% |
| `engineer` | 615 | 33.5% |
| `atomaton` | 488 | 26.6% |
| `architect` | 78 | 4.3% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,204 | 883 | 529 | 2.6% |
| `read` | 20,421 | 238 | 19 | 1.2% |
| `grep` | 10,552 | 277 | 26 | 2.6% |
| `edit` | 5,797 | 138 | 1 | 2.4% |
| `load_skill` | 1,569 | 12 | 3 | 0.8% |
| `fetch` | 1,426 | 101 | 1 | 7.1% |
| `check_merge_readiness` | 1,338 | 34 | 1 | 2.5% |
| `get_issue_comments` | 1,258 | 12 | 3 | 1% |
| `commit_and_push` | 1,190 | 93 | 2 | 7.8% |
| `get_pr` | 1,190 | 13 | 4 | 1.1% |
| `get_check_runs` | 1,131 | 46 | 0 | 4.1% |
| `get_issue` | 1,071 | 3 | 2 | 0.3% |
| `create_pr` | 961 | 194 | 3 | 20.2% |
| `write` | 777 | 13 | 0 | 1.7% |
| `get_branch` | 685 | 8 | 0 | 1.2% |
| `get_pr_diff` | 654 | 5 | 0 | 0.8% |
| `list` | 624 | 6 | 0 | 1% |
| `glob` | 599 | 3 | 1 | 0.5% |
| `request_close_issue` | 594 | 6 | 0 | 1% |
| `merge_pr` | 518 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 471 | 1 | 0 | 0.2% |
| `search_issues` | 430 | 1 | 0 | 0.2% |
| `search_code` | 406 | 0 | 2 | 0% |
| `create_sub_issue` | 313 | 12 | 2 | 3.8% |
| `update_pr` | 301 | 22 | 0 | 7.3% |
| `merge_base_into_branch` | 274 | 64 | 9 | 23.4% |
| `list_pr_review_comments` | 250 | 0 | 1 | 0% |
| `delegate` | 237 | 3 | 0 | 1.3% |
| `launch_sub_agent` | 197 | 17 | 1 | 8.6% |
| `list_workflow_runs` | 170 | 6 | 0 | 3.5% |
| `get_job_log` | 166 | 10 | 1 | 6% |
| `get_workflow_run` | 158 | 6 | 3 | 3.8% |
| `list_prs` | 146 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `delegate_readonly` | 101 | 0 | 0 | 0% |
| `delegate_large` | 92 | 3 | 0 | 3.3% |
| `create_root_issue` | 91 | 1 | 0 | 1.1% |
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
| `other` | 24,871 | 72.7% |
| `edit` | 3,862 | 11.3% |
| `search` | 2,809 | 8.2% |
| `open` | 1,520 | 4.4% |
| `verify` | 1,142 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 799 | 50.9% |
| `japanese` | 699 | 44.6% |
| `invariant-shape` | 28 | 1.8% |
| `web-search` | 16 | 1% |
| `project/conventions` | 6 | 0.4% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,150 sessions.

**Ran to an end without a report:** 542 of 2,095 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,868,624,563 tokens** over 2,446 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,421 of 2,446 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,615,800 | 11,979,849 | 73,718,100 | 3,868,624,563 |
| messages per session | 85 | 237 | 401 | 731 | 238,816 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 777 | 36.1% |
| `engineer` | 718 | 33.4% |
| `atomaton` | 568 | 26.4% |
| `architect` | 79 | 3.7% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,660 | 1,054 | 651 | 2.5% |
| `read` | 26,837 | 272 | 19 | 1% |
| `grep` | 15,500 | 389 | 46 | 2.5% |
| `edit` | 8,008 | 176 | 1 | 2.2% |
| `fetch` | 2,480 | 199 | 1 | 8% |
| `load_skill` | 1,664 | 21 | 3 | 1.3% |
| `get_issue_comments` | 1,619 | 12 | 13 | 0.7% |
| `check_merge_readiness` | 1,553 | 34 | 1 | 2.2% |
| `get_pr` | 1,550 | 22 | 4 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,482 | 59 | 0 | 4% |
| `get_issue` | 1,436 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,393 | 103 | 2 | 7.4% |
| `create_pr` | 1,137 | 250 | 3 | 22% |
| `list` | 1,011 | 11 | 0 | 1.1% |
| `write` | 978 | 15 | 0 | 1.5% |
| `glob` | 926 | 4 | 2 | 0.4% |
| `get_branch` | 898 | 8 | 0 | 0.9% |
| `get_pr_diff` | 795 | 8 | 0 | 1% |
| `request_close_issue` | 702 | 7 | 0 | 1% |
| `merge_pr` | 587 | 3 | 0 | 0.5% |
| `search_issues` | 562 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 559 | 1 | 0 | 0.2% |
| `search_code` | 458 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 301 | 22 | 0 | 7.3% |
| `merge_base_into_branch` | 278 | 64 | 9 | 23% |
| `delegate` | 266 | 3 | 0 | 1.1% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_prs` | 213 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_workflow_runs` | 170 | 6 | 0 | 3.5% |
| `get_job_log` | 166 | 10 | 1 | 6% |
| `search_remote_code` | 165 | 51 | 0 | 30.9% |
| `get_workflow_run` | 158 | 6 | 3 | 3.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 130 | 0 | 0 | 0% |
| `create_root_issue` | 125 | 2 | 0 | 1.6% |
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
| `other` | 31,612 | 74.1% |
| `edit` | 4,525 | 10.6% |
| `search` | 3,344 | 7.8% |
| `open` | 1,792 | 4.2% |
| `verify` | 1,387 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 799 | 42.6% |
| `japanese` | 699 | 37.3% |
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

2,273 sessions.

**Ran to an end without a report:** 542 of 2,095 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,868,624,563 tokens** over 2,446 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,421 of 2,446 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,615,800 | 11,979,849 | 73,718,100 | 3,868,624,563 |
| messages per session | 79 | 234 | 400 | 731 | 239,328 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 807 | 35.5% |
| `reviewer` | 786 | 34.6% |
| `atomaton` | 592 | 26% |
| `architect` | 79 | 3.5% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,660 | 1,054 | 651 | 2.5% |
| `read` | 26,837 | 272 | 19 | 1% |
| `grep` | 15,500 | 389 | 46 | 2.5% |
| `edit` | 8,008 | 176 | 1 | 2.2% |
| `fetch` | 2,480 | 199 | 1 | 8% |
| `load_skill` | 1,664 | 21 | 3 | 1.3% |
| `get_issue_comments` | 1,619 | 12 | 13 | 0.7% |
| `check_merge_readiness` | 1,553 | 34 | 1 | 2.2% |
| `get_pr` | 1,550 | 22 | 4 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,482 | 59 | 0 | 4% |
| `get_issue` | 1,436 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,393 | 103 | 2 | 7.4% |
| `create_pr` | 1,137 | 250 | 3 | 22% |
| `list` | 1,011 | 11 | 0 | 1.1% |
| `write` | 978 | 15 | 0 | 1.5% |
| `glob` | 926 | 4 | 2 | 0.4% |
| `get_branch` | 898 | 8 | 0 | 0.9% |
| `get_pr_diff` | 795 | 8 | 0 | 1% |
| `request_close_issue` | 702 | 7 | 0 | 1% |
| `merge_pr` | 587 | 3 | 0 | 0.5% |
| `search_issues` | 562 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 559 | 1 | 0 | 0.2% |
| `search_code` | 458 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 301 | 22 | 0 | 7.3% |
| `merge_base_into_branch` | 278 | 64 | 9 | 23% |
| `delegate` | 266 | 3 | 0 | 1.1% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_prs` | 213 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_workflow_runs` | 170 | 6 | 0 | 3.5% |
| `get_job_log` | 166 | 10 | 1 | 6% |
| `search_remote_code` | 165 | 51 | 0 | 30.9% |
| `get_workflow_run` | 158 | 6 | 3 | 3.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 130 | 0 | 0 | 0% |
| `create_root_issue` | 125 | 2 | 0 | 1.6% |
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
| `other` | 31,612 | 74.1% |
| `edit` | 4,525 | 10.6% |
| `search` | 3,344 | 7.8% |
| `open` | 1,792 | 4.2% |
| `verify` | 1,387 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 799 | 42.6% |
| `japanese` | 699 | 37.3% |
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
| **Atomaton Runner** | (all) | 3870 |
| Atomaton Runner | `api graphql` | 1911 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 356 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 319 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 261 |
| Atomaton Runner | `run list` | 224 |
| Atomaton Runner | `pr view` | 151 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 61 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 52 |
| Atomaton Runner | `api rate_limit` | 42 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 37 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 36 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 32 |
| Atomaton Runner | `label create` | 32 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 24 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 24 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 24 |
| Atomaton Runner | `pr list` | 22 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 21 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 21 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 18 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 18 |
| Atomaton Runner | `api repos/:repo/collaborators` | 17 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 13 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 13 |
| Atomaton Runner | `workflow run` | 12 |
| Atomaton Runner | `api repos/:repo/commits/02fa4422f901a671ade6a71bbc43248b0ee4a93d/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 8 |
| Atomaton Runner | `api repos/:repo/commits/0b1896d509672227b7c9839193c75c9628af238f/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/6493f69c6b11d5d75a764263eef1207152eace99/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/6ca58029c6f31858af0c9c7c92d184195f33429b/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/c565157536ec2030f34175f63ccb425a8c5274cf/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/f6779a36c8e631f947ea5d1b41c62cf7487c53f0/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/pulls` | 6 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2133` | 6 |
| Atomaton Runner | `api repos/:repo/commits/1f5036fcaec72778d36c195c5c25b7e1a10a33d0/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/7161e7ca35e09f50a94b43ca9f38fa91a29eb772/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/6ed64674d661e5fa4877a229ea57e8a8697cbcbe/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...02fa4422f901a671ade6a71bbc43248b0ee4a93d` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2133` | 4 |
| Atomaton Runner | `issue comment` | 4 |
| Atomaton Runner | `api repos/:repo/merges` | 3 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Runner | `api repos/:repo/commits/9116a06edb20ccf103c9539f990df5413f7458d2/check-runs` | 2 |
| Atomaton Runner | `api repos/:repo/commits/adbfb3246e7011bf61385b8f3ac85af1a08ee69f/check-runs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2133...0b1896d509672227b7c9839193c75c9628af238f` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...1f5036fcaec72778d36c195c5c25b7e1a10a33d0` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...6493f69c6b11d5d75a764263eef1207152eace99` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...6ca58029c6f31858af0c9c7c92d184195f33429b` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...6ed64674d661e5fa4877a229ea57e8a8697cbcbe` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...7161e7ca35e09f50a94b43ca9f38fa91a29eb772` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...c565157536ec2030f34175f63ccb425a8c5274cf` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...f6779a36c8e631f947ea5d1b41c62cf7487c53f0` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2071` | 2 |
| Atomaton Runner | `api repos/:repo/commits/0ef82e4613da0195db27ca2ee09b194cf1ff129d/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/2e0f6542f0e0b22d24404773a49e513d11bffdbd/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...9116a06edb20ccf103c9539f990df5413f7458d2` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...adbfb3246e7011bf61385b8f3ac85af1a08ee69f` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2085` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2087` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2135` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2147` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2149` | 1 |
| **Atomaton Check** | (all) | 3048 |
| Atomaton Check | `run list` | 1098 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 799 |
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
| Atomaton Check | `issue close` | 9 |
| Atomaton Check | `issue comment` | 9 |
| Atomaton Check | `api repos/:repo/releases/latest` | 8 |
| **Atomaton Validate PR** | (all) | 880 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 645 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 50 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 32 |
| Atomaton Validate PR | `run list` | 32 |
| Atomaton Validate PR | `pr view` | 30 |
| Atomaton Validate PR | `api graphql` | 19 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 11 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 10 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 9 |
| Atomaton Validate PR | `workflow run` | 9 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Validate PR | `release download` | 5 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...02fa4422f901a671ade6a71bbc43248b0ee4a93d` | 3 |
| Atomaton Validate PR | `workflow view` | 3 |
| Atomaton Validate PR | `api repos/:repo/compare/1f448eb4c4513a62fd3106ac8ab664f7503e7171...6493f69c6b11d5d75a764263eef1207152eace99` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...5d3a92bca2b65ecc1cb221437c222496cfe0a197` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...c565157536ec2030f34175f63ccb425a8c5274cf` | 2 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/02fa4422f901a671ade6a71bbc43248b0ee4a93d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/1f5036fcaec72778d36c195c5c25b7e1a10a33d0/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/6493f69c6b11d5d75a764263eef1207152eace99/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/6ca58029c6f31858af0c9c7c92d184195f33429b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/6ed64674d661e5fa4877a229ea57e8a8697cbcbe/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/7161e7ca35e09f50a94b43ca9f38fa91a29eb772/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/adbfb3246e7011bf61385b8f3ac85af1a08ee69f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/c565157536ec2030f34175f63ccb425a8c5274cf/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/f6779a36c8e631f947ea5d1b41c62cf7487c53f0/check-runs` | 1 |
| **Atomaton Manual Comment** | (all) | 239 |
| Atomaton Manual Comment | `api graphql` | 63 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 57 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 32 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 21 |
| Atomaton Manual Comment | `pr list` | 16 |
| Atomaton Manual Comment | `run list` | 16 |
| Atomaton Manual Comment | `issue comment` | 10 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 6 |
| Atomaton Manual Comment | `label create` | 6 |
| Atomaton Manual Comment | `run cancel` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| **Atomaton Run Watch** | (all) | 238 |
| Atomaton Run Watch | `api graphql` | 96 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 55 |
| Atomaton Run Watch | `run list` | 32 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 28 |
| Atomaton Run Watch | `api rate_limit` | 14 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 6 |
| Atomaton Run Watch | `label create` | 6 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 1 |
| **Atomaton PR Closed** | (all) | 26 |
| Atomaton PR Closed | `api graphql` | 8 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 7 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 5 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/6f7d8490371e5b49e7c889f2c3289982154fff6f/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/atomaton/issue-2071` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 6 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 4 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Patrol** | (all) | 2 |
| Atomaton Patrol | `api rate_limit` | 2 |
| **Atomaton Entry** | (all) | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 1 |
| **Atomaton Deploy Entry** | (all) | 0 |

Total: 8312 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 23:00 | 24 | 3905 | Atomaton Runner: 2907, Atomaton Patrol: 6, Atomaton Validate PR: 153, Atomaton Check: 337, Atomaton Entry: 326, Atomaton Sub-Issue Closed: 118, Atomaton New Release: 1, Atomaton Run Watch: 39, Atomaton Manual Comment: 18 |
| 2026-12-23 00:00 | 68 | 9631 | Atomaton Validate PR: 606, Atomaton Run Watch: 121, Atomaton Check: 3390, Atomaton Manual Comment: 368, Atomaton Patrol: 6, Atomaton Entry: 329, Atomaton Runner: 4752, Atomaton New Release: 2, Atomaton Deploy: 3, Atomaton Sub-Issue Closed: 54 |
| 2026-12-23 01:00 | 111 | 6421 | Atomaton Patrol: 4, Atomaton Check: 1356, Atomaton Validate PR: 926, Atomaton New Release: 2, Atomaton Runner: 2855, Atomaton Entry: 376, Atomaton Sub-Issue Closed: 193, Atomaton PR Closed: 42, Atomaton Deploy: 8, Atomaton Deploy Entry: 2, Atomaton Run Watch: 344, Atomaton Manual Comment: 313 |
| 2026-12-23 02:00 | 108 | 9020 | Atomaton Run Watch: 362, Atomaton Runner: 3728, Atomaton Check: 3052, Atomaton Manual Comment: 1031, Atomaton Validate PR: 651, Atomaton Sub-Issue Closed: 187, Atomaton Patrol: 6, Atomaton Entry: 1, Atomaton New Release: 2 |
| 2026-12-23 03:00 | 74 | 8999 | Atomaton Check: 3048, Atomaton Patrol: 2, Atomaton Validate PR: 1553, Atomaton Run Watch: 254, Atomaton Entry: 2, Atomaton Runner: 3870, Atomaton Manual Comment: 239, Atomaton New Release: 2, Atomaton PR Closed: 26, Atomaton Deploy: 3, Atomaton Deploy Entry: 0 |
| 2026-12-23 04:00 | 3 | 351 | Atomaton Deploy: 3, Atomaton Validate PR: 348 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51237259894#1** |  |  | 0 |  |
| **51237271247#1** |  |  | 81 |  |
| 51237271247 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 57 |  |
| 51237271247 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51237271247 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51237271247 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51237271247 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51237271247 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51237271247 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51237271247 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51237271247 | Atomaton Validate PR / validate | `api repos/:repo/commits/7161e7ca35e09f50a94b43ca9f38fa91a29eb772/check-runs` | 1 |  |
| 51237271247 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51237271247 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51236741058#1** |  |  | 116 | 101 |
| 51236741058 | Atomaton Runner / run | `api graphql` | 56 |  |
| 51236741058 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 17 |  |
| 51236741058 | Atomaton Runner / run | `run list` | 16 |  |
| 51236741058 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 11 |  |
| 51236741058 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51236741058 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51236741058 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51236741058 | Atomaton Runner / run | `label create` | 2 |  |
| 51236741058 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51236741058 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2147` | 1 |  |
| 51236741058 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51236741058 | Atomaton Runner / run | `pr list` | 1 |  |
| **51237517580#1** |  |  | 339 |  |
| 51237517580 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 51237517580 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 51237517580 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 51237517580 | Atomaton Check / checks-w1 | `issue list` | 21 |  |
| 51237517580 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 51237517580 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51237517580 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51237517580 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51237517580 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51237517580 | Atomaton Check / checks-w1 | `issue create` | 7 |  |
| 51237517580 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51237517580 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51237517580 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51237517580 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51237517580 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51237517580 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51237517580 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51237517580 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51237517580 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51237517580 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51237517580 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| 51237517580 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51236302685#1** |  |  | 206 | 236 |
| 51236302685 | Atomaton Runner / run | `api graphql` | 95 |  |
| 51236302685 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |
| 51236302685 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51236302685 | Atomaton Runner / run | `run list` | 15 |  |
| 51236302685 | Atomaton Runner / run | `pr view` | 11 |  |
| 51236302685 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 9 |  |
| 51236302685 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51236302685 | Atomaton Runner / run | `api repos/:repo/commits/6ed64674d661e5fa4877a229ea57e8a8697cbcbe/check-runs` | 4 |  |
| 51236302685 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51236302685 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |
| 51236302685 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51236302685 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51236302685 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51236302685 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51236302685 | Atomaton Runner / run | `api repos/:repo/compare/main...6ed64674d661e5fa4877a229ea57e8a8697cbcbe` | 2 |  |
| 51236302685 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51236302685 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51236302685 | Atomaton Runner / run | `label create` | 2 |  |
| 51236302685 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51236302685 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51236302685 | Atomaton Runner / run | `api repos/:repo/commits/c565157536ec2030f34175f63ccb425a8c5274cf/check-runs` | 1 |  |
| 51236302685 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51236302685 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51236302685 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51236302685 | Atomaton Runner / run | `issue comment` | 1 |  |
| 51236302685 | Atomaton Runner / run | `pr list` | 1 |  |
| 51236302685 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51237945920#1** |  |  | 195 |  |
| 51237945920 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 171 |  |
| 51237945920 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51237945920 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51237945920 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51237945920 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51237945920 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51237945920 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51237945920 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51237945920 | Atomaton Validate PR / validate | `api repos/:repo/commits/6ed64674d661e5fa4877a229ea57e8a8697cbcbe/check-runs` | 1 |  |
| 51237945920 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51237945920 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51236776876#1** |  |  | 198 | 149 |
| 51236776876 | Atomaton Runner / run | `api graphql` | 96 |  |
| 51236776876 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |
| 51236776876 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51236776876 | Atomaton Runner / run | `run list` | 12 |  |
| 51236776876 | Atomaton Runner / run | `pr view` | 11 |  |
| 51236776876 | Atomaton Runner / run | `api repos/:repo/commits/6ca58029c6f31858af0c9c7c92d184195f33429b/check-runs` | 5 |  |
| 51236776876 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51236776876 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51236776876 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51236776876 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51236776876 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51236776876 | Atomaton Runner / run | `api repos/:repo/compare/main...6ca58029c6f31858af0c9c7c92d184195f33429b` | 2 |  |
| 51236776876 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51236776876 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51236776876 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51236776876 | Atomaton Runner / run | `label create` | 2 |  |
| 51236776876 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51236776876 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |
| 51236776876 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51236776876 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51236776876 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51236776876 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51236776876 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51236776876 | Atomaton Runner / run | `pr list` | 1 |  |
| 51236776876 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51237177441#1** |  |  | 205 | 98 |
| 51237177441 | Atomaton Runner / run | `api graphql` | 96 |  |
| 51237177441 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 23 |  |
| 51237177441 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51237177441 | Atomaton Runner / run | `run list` | 12 |  |
| 51237177441 | Atomaton Runner / run | `pr view` | 11 |  |
| 51237177441 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 5 |  |
| 51237177441 | Atomaton Runner / run | `api repos/:repo/commits/02fa4422f901a671ade6a71bbc43248b0ee4a93d/check-runs` | 5 |  |
| 51237177441 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51237177441 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51237177441 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51237177441 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51237177441 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51237177441 | Atomaton Runner / run | `api repos/:repo/compare/main...02fa4422f901a671ade6a71bbc43248b0ee4a93d` | 2 |  |
| 51237177441 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51237177441 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51237177441 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51237177441 | Atomaton Runner / run | `label create` | 2 |  |
| 51237177441 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51237177441 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51237177441 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51237177441 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51237177441 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51237177441 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51237177441 | Atomaton Runner / run | `issue comment` | 1 |  |
| 51237177441 | Atomaton Runner / run | `pr list` | 1 |  |
| 51237177441 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51239338873#1** |  |  | 0 |  |
| **51239424831#1** |  |  | 153 |  |
| 51239424831 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 123 |  |
| 51239424831 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51239424831 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51239424831 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51239424831 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51239424831 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51239424831 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51239424831 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51239424831 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51239424831 | Atomaton Validate PR / validate | `api repos/:repo/commits/adbfb3246e7011bf61385b8f3ac85af1a08ee69f/check-runs` | 1 |  |
| 51239424831 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51239424831 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| 51239424831 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51239717251#1** |  |  | 339 |  |
| 51239717251 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 51239717251 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 51239717251 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 51239717251 | Atomaton Check / checks-w1 | `issue list` | 21 |  |
| 51239717251 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 51239717251 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51239717251 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51239717251 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51239717251 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51239717251 | Atomaton Check / checks-w1 | `issue create` | 7 |  |
| 51239717251 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51239717251 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51239717251 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51239717251 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51239717251 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51239717251 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51239717251 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51239717251 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51239717251 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51239717251 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51239717251 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| 51239717251 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51239671607#1** |  |  | 2 |  |
| 51239671607 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51239671607 | Atomaton Validate PR / validate | `pr view` | 1 |  |
| **51239744030#1** |  |  | 29 |  |
| 51239744030 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51239744030 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 5 |  |
| 51239744030 | Atomaton Manual Comment / parse | `api graphql` | 4 |  |
| 51239744030 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51239744030 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51239744030 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51239744030 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51239744030 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |
| 51239744030 | Atomaton Manual Comment / parse | `label create` | 1 |  |
| 51239744030 | Atomaton Manual Comment / parse | `pr list` | 1 |  |
| 51239744030 | Atomaton Manual Comment / parse | `run cancel` | 1 |  |
| **51239846920#1** |  |  | 18 | 5 |
| 51239846920 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 51239846920 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51239846920 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51239846920 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51239846920 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51239846920 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51239846920 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51238651552#1** |  |  | 179 | 190 |
| 51238651552 | Atomaton Runner / run | `api graphql` | 93 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 14 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51238651552 | Atomaton Runner / run | `pr view` | 8 |  |
| 51238651552 | Atomaton Runner / run | `run list` | 5 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 3 |  |
| 51238651552 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/commits/9116a06edb20ccf103c9539f990df5413f7458d2/check-runs` | 2 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/commits/02fa4422f901a671ade6a71bbc43248b0ee4a93d/check-runs` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/compare/main...9116a06edb20ccf103c9539f990df5413f7458d2` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51238651552 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51238651552 | Atomaton Runner / run | `label create` | 1 |  |
| 51238651552 | Atomaton Runner / run | `pr list` | 1 |  |
| **51238315521#1** |  |  | 179 | 212 |
| 51238315521 | Atomaton Runner / run | `api graphql` | 93 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 14 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51238315521 | Atomaton Runner / run | `pr view` | 8 |  |
| 51238315521 | Atomaton Runner / run | `run list` | 5 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 3 |  |
| 51238315521 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/commits/adbfb3246e7011bf61385b8f3ac85af1a08ee69f/check-runs` | 2 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/commits/6ca58029c6f31858af0c9c7c92d184195f33429b/check-runs` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/compare/main...adbfb3246e7011bf61385b8f3ac85af1a08ee69f` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51238315521 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51238315521 | Atomaton Runner / run | `label create` | 1 |  |
| 51238315521 | Atomaton Runner / run | `pr list` | 1 |  |
| **51239637706#1** |  |  | 86 | 107 |
| 51239637706 | Atomaton Runner / run | `api graphql` | 50 |  |
| 51239637706 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 14 |  |
| 51239637706 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 8 |  |
| 51239637706 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51239637706 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51239637706 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51239637706 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2149` | 1 |  |
| 51239637706 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51239637706 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51239637706 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51239637706 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51239637706 | Atomaton Runner / run | `pr list` | 1 |  |
| **51239194685#1** |  |  | 153 | 150 |
| 51239194685 | Atomaton Runner / run | `api graphql` | 92 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51239194685 | Atomaton Runner / run | `pr view` | 6 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51239194685 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 2 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/commits/1f5036fcaec72778d36c195c5c25b7e1a10a33d0/check-runs` | 1 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51239194685 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51239194685 | Atomaton Runner / run | `issue comment` | 1 |  |
| 51239194685 | Atomaton Runner / run | `label create` | 1 |  |
| 51239194685 | Atomaton Runner / run | `pr list` | 1 |  |
| **51239418847#1** |  |  | 167 | 160 |
| 51239418847 | Atomaton Runner / run | `api graphql` | 92 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 6 |  |
| 51239418847 | Atomaton Runner / run | `pr view` | 6 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 4 |  |
| 51239418847 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 2 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/commits/7161e7ca35e09f50a94b43ca9f38fa91a29eb772/check-runs` | 1 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51239418847 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51239418847 | Atomaton Runner / run | `label create` | 1 |  |
| 51239418847 | Atomaton Runner / run | `pr list` | 1 |  |
| **51243698856#1** |  |  | 3 |  |
| 51243698856 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| 51243698856 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |
| 51243698856 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |
