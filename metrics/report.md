# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,069 | 2.2% | 43 | 4,724 | 6 | 8.0 |
| Last 30 days | 4,653 | 3.4% | 93 | 5,108 | 9 | 10.0 |
| Last year | 5,487 | 4.2% | 116 | 10,246 | 9 | 11.0 |
| All time | 5,487 | 4.2% | 116 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,258 |
| `failed` | 178 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

808 sessions.

**Ran to an end without a report:** 177 of 797 sessions whose last run the core recorded as `completed` — 22.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**667,342,540 tokens** over 1,146 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.9% of that prompt was served from cache**, over the 1,124 of 1,146 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 342,012 | 1,298,086 | 3,909,043 | 9,592,390 | 667,342,540 |
| messages per session | 50 | 138 | 265 | 345 | 53,538 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 271 | 33.5% |
| `engineer` | 270 | 33.4% |
| `atomaton` | 198 | 24.5% |
| `architect` | 69 | 8.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,048 | 314 | 111 | 4.5% |
| `read` | 3,898 | 102 | 2 | 2.6% |
| `grep` | 2,554 | 212 | 7 | 8.3% |
| `check_merge_readiness` | 796 | 41 | 1 | 5.2% |
| `edit` | 710 | 16 | 0 | 2.3% |
| `commit_and_push` | 541 | 64 | 1 | 11.8% |
| `get_issue_comments` | 511 | 15 | 1 | 2.9% |
| `load_skill` | 495 | 14 | 2 | 2.8% |
| `create_pr` | 457 | 135 | 2 | 29.5% |
| `merge_base_into_branch` | 349 | 67 | 9 | 19.2% |
| `get_issue` | 342 | 4 | 0 | 1.2% |
| `list_workflow_runs` | 337 | 18 | 0 | 5.3% |
| `get_pr` | 291 | 8 | 1 | 2.7% |
| `get_pr_diff` | 273 | 2 | 0 | 0.7% |
| `search_issues` | 255 | 0 | 0 | 0% |
| `delegate` | 233 | 1 | 0 | 0.4% |
| `get_job_log` | 233 | 10 | 1 | 4.3% |
| `get_workflow_run` | 230 | 7 | 3 | 3% |
| `request_close_issue` | 226 | 4 | 0 | 1.8% |
| `merge_pr` | 187 | 2 | 0 | 1.1% |
| `get_check_runs` | 164 | 10 | 0 | 6.1% |
| `fetch` | 157 | 7 | 0 | 4.5% |
| `get_branch` | 155 | 5 | 0 | 3.2% |
| `search_code` | 150 | 0 | 0 | 0% |
| `create_sub_issue` | 145 | 7 | 1 | 4.8% |
| `write` | 142 | 3 | 0 | 2.1% |
| `update_pr` | 128 | 6 | 0 | 4.7% |
| `glob` | 114 | 3 | 0 | 2.6% |
| `launch_sub_agent` | 98 | 16 | 1 | 16.3% |
| `create_root_issue` | 76 | 0 | 0 | 0% |
| `delegate_readonly_large` | 74 | 0 | 0 | 0% |
| `delegate_large` | 73 | 0 | 0 | 0% |
| `list` | 65 | 3 | 0 | 4.6% |
| `list_prs` | 48 | 0 | 0 | 0% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `get_pr_reviews` | 41 | 0 | 0 | 0% |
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
| `other` | 4,804 | 68.2% |
| `edit` | 1,147 | 16.3% |
| `open` | 547 | 7.8% |
| `search` | 376 | 5.3% |
| `verify` | 174 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 308 | 62.2% |
| `conventions` | 160 | 32.3% |
| `invariant-shape` | 19 | 3.8% |
| `reference-repos` | 3 | 0.6% |
| `screenshot` | 2 | 0.4% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,947 sessions.

**Ran to an end without a report:** 502 of 1,897 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,919,927,623 tokens** over 2,288 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the 2,264 of 2,288 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 571,954 | 2,990,728 | 9,427,728 | 35,882,108 | 2,919,927,623 |
| messages per session | 80 | 222 | 340 | 598 | 199,002 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 687 | 35.3% |
| `engineer` | 654 | 33.6% |
| `atomaton` | 512 | 26.3% |
| `architect` | 86 | 4.4% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 35,597 | 961 | 539 | 2.7% |
| `read` | 21,477 | 247 | 19 | 1.2% |
| `grep` | 11,194 | 318 | 26 | 2.8% |
| `edit` | 5,826 | 140 | 1 | 2.4% |
| `load_skill` | 1,754 | 15 | 3 | 0.9% |
| `check_merge_readiness` | 1,648 | 51 | 1 | 3.1% |
| `get_issue_comments` | 1,527 | 16 | 3 | 1% |
| `fetch` | 1,470 | 103 | 1 | 7% |
| `commit_and_push` | 1,316 | 121 | 2 | 9.2% |
| `get_pr` | 1,291 | 14 | 4 | 1.1% |
| `get_check_runs` | 1,190 | 49 | 0 | 4.1% |
| `get_issue` | 1,185 | 5 | 2 | 0.4% |
| `create_pr` | 1,001 | 196 | 3 | 19.6% |
| `write` | 804 | 13 | 0 | 1.6% |
| `get_pr_diff` | 786 | 3 | 0 | 0.4% |
| `get_branch` | 728 | 9 | 0 | 1.2% |
| `glob` | 627 | 3 | 1 | 0.5% |
| `list` | 627 | 7 | 0 | 1.1% |
| `request_close_issue` | 609 | 8 | 0 | 1.3% |
| `merge_pr` | 527 | 4 | 0 | 0.8% |
| `search_issues` | 525 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 490 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 442 | 79 | 9 | 17.9% |
| `search_code` | 416 | 0 | 2 | 0% |
| `update_pr` | 353 | 26 | 0 | 7.4% |
| `list_workflow_runs` | 337 | 18 | 0 | 5.3% |
| `create_sub_issue` | 318 | 12 | 2 | 3.8% |
| `delegate` | 296 | 3 | 0 | 1% |
| `list_pr_review_comments` | 248 | 0 | 1 | 0% |
| `get_job_log` | 233 | 10 | 1 | 4.3% |
| `get_workflow_run` | 230 | 7 | 3 | 3% |
| `launch_sub_agent` | 202 | 18 | 1 | 8.9% |
| `list_prs` | 167 | 0 | 4 | 0% |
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
| `other` | 25,648 | 72.1% |
| `edit` | 4,125 | 11.6% |
| `search` | 2,919 | 8.2% |
| `open` | 1,719 | 4.8% |
| `verify` | 1,186 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 842 | 48% |
| `japanese` | 837 | 47.7% |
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

2,270 sessions.

**Ran to an end without a report:** 564 of 2,207 sessions whose last run the core recorded as `completed` — 25.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,054,372,715 tokens** over 2,697 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.4% of that prompt was served from cache**, over the 2,671 of 2,697 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 638,185 | 3,366,622 | 11,772,980 | 73,718,100 | 4,054,372,715 |
| messages per session | 87 | 236 | 400 | 731 | 252,563 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 822 | 36.2% |
| `engineer` | 761 | 33.5% |
| `atomaton` | 592 | 26.1% |
| `architect` | 87 | 3.8% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,174 | 1,133 | 662 | 2.6% |
| `read` | 27,969 | 281 | 19 | 1% |
| `grep` | 16,175 | 430 | 46 | 2.7% |
| `edit` | 8,059 | 178 | 1 | 2.2% |
| `fetch` | 2,531 | 201 | 1 | 7.9% |
| `get_issue_comments` | 1,889 | 16 | 13 | 0.8% |
| `check_merge_readiness` | 1,870 | 51 | 1 | 2.7% |
| `load_skill` | 1,855 | 24 | 3 | 1.3% |
| `get_pr` | 1,656 | 23 | 4 | 1.4% |
| `get_issue` | 1,552 | 19 | 7 | 1.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,545 | 62 | 0 | 4% |
| `commit_and_push` | 1,524 | 131 | 2 | 8.6% |
| `create_pr` | 1,183 | 254 | 3 | 21.5% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,009 | 15 | 0 | 1.5% |
| `glob` | 959 | 4 | 2 | 0.4% |
| `get_branch` | 941 | 9 | 0 | 1% |
| `get_pr_diff` | 929 | 6 | 0 | 0.6% |
| `request_close_issue` | 721 | 9 | 0 | 1.2% |
| `search_issues` | 659 | 1 | 3 | 0.2% |
| `merge_pr` | 598 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 582 | 1 | 0 | 0.2% |
| `search_code` | 468 | 0 | 2 | 0% |
| `merge_base_into_branch` | 447 | 79 | 9 | 17.7% |
| `update_pr` | 353 | 26 | 0 | 7.4% |
| `create_sub_issue` | 340 | 12 | 2 | 3.5% |
| `list_workflow_runs` | 337 | 18 | 0 | 5.3% |
| `delegate` | 325 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `list_prs` | 235 | 0 | 4 | 0% |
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
| `other` | 32,495 | 73.6% |
| `edit` | 4,798 | 10.9% |
| `search` | 3,456 | 7.8% |
| `open` | 1,992 | 4.5% |
| `verify` | 1,433 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 842 | 40.8% |
| `japanese` | 837 | 40.5% |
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

2,394 sessions.

**Ran to an end without a report:** 564 of 2,207 sessions whose last run the core recorded as `completed` — 25.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 124 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,054,372,715 tokens** over 2,697 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.4% of that prompt was served from cache**, over the 2,671 of 2,697 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 638,185 | 3,366,622 | 11,772,980 | 73,718,100 | 4,054,372,715 |
| messages per session | 82 | 233 | 398 | 731 | 253,078 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 851 | 35.5% |
| `reviewer` | 831 | 34.7% |
| `atomaton` | 616 | 25.7% |
| `architect` | 87 | 3.6% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,174 | 1,133 | 662 | 2.6% |
| `read` | 27,969 | 281 | 19 | 1% |
| `grep` | 16,175 | 430 | 46 | 2.7% |
| `edit` | 8,059 | 178 | 1 | 2.2% |
| `fetch` | 2,531 | 201 | 1 | 7.9% |
| `get_issue_comments` | 1,889 | 16 | 13 | 0.8% |
| `check_merge_readiness` | 1,870 | 51 | 1 | 2.7% |
| `load_skill` | 1,855 | 24 | 3 | 1.3% |
| `get_pr` | 1,656 | 23 | 4 | 1.4% |
| `get_issue` | 1,552 | 19 | 7 | 1.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,545 | 62 | 0 | 4% |
| `commit_and_push` | 1,524 | 131 | 2 | 8.6% |
| `create_pr` | 1,183 | 254 | 3 | 21.5% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,009 | 15 | 0 | 1.5% |
| `glob` | 959 | 4 | 2 | 0.4% |
| `get_branch` | 941 | 9 | 0 | 1% |
| `get_pr_diff` | 929 | 6 | 0 | 0.6% |
| `request_close_issue` | 721 | 9 | 0 | 1.2% |
| `search_issues` | 659 | 1 | 3 | 0.2% |
| `merge_pr` | 598 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 582 | 1 | 0 | 0.2% |
| `search_code` | 468 | 0 | 2 | 0% |
| `merge_base_into_branch` | 447 | 79 | 9 | 17.7% |
| `update_pr` | 353 | 26 | 0 | 7.4% |
| `create_sub_issue` | 340 | 12 | 2 | 3.5% |
| `list_workflow_runs` | 337 | 18 | 0 | 5.3% |
| `delegate` | 325 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `list_prs` | 235 | 0 | 4 | 0% |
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
| `other` | 32,495 | 73.6% |
| `edit` | 4,798 | 10.9% |
| `search` | 3,456 | 7.8% |
| `open` | 1,992 | 4.5% |
| `verify` | 1,433 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 842 | 40.8% |
| `japanese` | 837 | 40.5% |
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
| **Atomaton Check** | (all) | 3330 |
| Atomaton Check | `run list` | 1215 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 834 |
| Atomaton Check | `api graphql` | 329 |
| Atomaton Check | `api repos/:repo/issues/:n` | 208 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 176 |
| Atomaton Check | `issue list` | 168 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 64 |
| Atomaton Check | `pr list` | 64 |
| Atomaton Check | `api repos/:repo/collaborators` | 56 |
| Atomaton Check | `issue create` | 56 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 24 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 16 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 16 |
| Atomaton Check | `workflow run` | 16 |
| Atomaton Check | `api rate_limit` | 8 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 8 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 8 |
| Atomaton Check | `issue close` | 8 |
| Atomaton Check | `issue comment` | 8 |
| Atomaton Check | `pr view` | 8 |
| Atomaton Check | `release download` | 8 |
| **Atomaton Runner** | (all) | 2282 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 403 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 357 |
| Atomaton Runner | `api graphql` | 312 |
| Atomaton Runner | `run list` | 223 |
| Atomaton Runner | `pr view` | 201 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 80 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 77 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 54 |
| Atomaton Runner | `api rate_limit` | 48 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 44 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 33 |
| Atomaton Runner | `label create` | 33 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 32 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 31 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 31 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 27 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 27 |
| Atomaton Runner | `pr list` | 23 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 21 |
| Atomaton Runner | `api repos/:repo/collaborators` | 20 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 18 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 14 |
| Atomaton Runner | `workflow run` | 12 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 8 |
| Atomaton Runner | `issue comment` | 8 |
| Atomaton Runner | `api repos/:repo/commits/0d64cca5fb8bf0e7febb963a207f7c8bc1cd8405/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/3b3fedb94ff7a57b1cdf8bb5a44b1e6d4d43d559/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/635f639a2b2e241e05fd59c0878117d2c8470bfb/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/9afd27ca9e84dab7e65a691fdb12a947d4beafb3/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/e6cc76a10c7636413d8f5b5555b3ae9a07aa2662/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/pulls` | 6 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2196` | 6 |
| Atomaton Runner | `api repos/:repo/commits/9c4cec5a8023538ae9cb8a44d5b02949a34f1b9f/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/d2e319b1d302c882dba040a5a901597aad7dbf6b/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/3c394836b890f74d317d8f3f38f583d0c928ac62/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/4b84e4cca0619fd5d4f5b2e67383b73f1e033bd0/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/540ff23a191ffd900ff358fec98025d4764c70b1/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/62ad65d242be45629fe6eedb9c35166705d82a17/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/8a040ec359f24f105b19ea4eaf782c85fed6ce31/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/9a5bcf990ff808ae4f84d16e8ea615bd927cd81e/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/ba2ce6015f4088b0eeffcb5dd9297cdc550885b7/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/d01ea43e92318ed4f86ef5fc0ddfe4e556484294/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2071` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2196` | 3 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton/business-docs/images/:n/desktop.png` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton/business-docs/images/:n/phone.png` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton/business-docs/images/:n/tree-800.png` | 2 |
| Atomaton Runner | `api https://raw.githubusercontent.com/yuma-seno/atomaton/business-docs/images/:n/tree.png` | 2 |
| Atomaton Runner | `api repos/:repo/commits/33b94320188a3c92dabbc3e2864f4312b97ad802/check-runs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2196...9afd27ca9e84dab7e65a691fdb12a947d4beafb3` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...0d64cca5fb8bf0e7febb963a207f7c8bc1cd8405` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...3b3fedb94ff7a57b1cdf8bb5a44b1e6d4d43d559` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...3c394836b890f74d317d8f3f38f583d0c928ac62` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...4b84e4cca0619fd5d4f5b2e67383b73f1e033bd0` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...540ff23a191ffd900ff358fec98025d4764c70b1` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...62ad65d242be45629fe6eedb9c35166705d82a17` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...635f639a2b2e241e05fd59c0878117d2c8470bfb` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...8a040ec359f24f105b19ea4eaf782c85fed6ce31` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...9a5bcf990ff808ae4f84d16e8ea615bd927cd81e` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...9c4cec5a8023538ae9cb8a44d5b02949a34f1b9f` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ba2ce6015f4088b0eeffcb5dd9297cdc550885b7` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...d01ea43e92318ed4f86ef5fc0ddfe4e556484294` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...d2e319b1d302c882dba040a5a901597aad7dbf6b` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...e6cc76a10c7636413d8f5b5555b3ae9a07aa2662` | 2 |
| Atomaton Runner | `api repos/:repo/merges` | 2 |
| Atomaton Runner | `api repos/:repo/commits/2356e613115db59a1f91606e1d9ea3def3bd9dc3/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/2a640fc12e3ab8fc5f28a6e2948518e07ad63c41/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/4e15766b27aea3f990247b4d5ad7a2d986b46701/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/58e88e1f50e1265fdd1514cebd5317a6485d0e80/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/728d3e9a50ba65b711a46c08236099e38b697ee4/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/76730c9fc564a56ffaf7383a7d09c242f4a683be/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/7f2303fab8484b09d6f3b45b88ecb18899250826/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/84df614e5fa86d58a2cc0af3ed1220a6a370f198/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/d488e1423d31e37c1561e71bcaaacc3a699e0bfb/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...33b94320188a3c92dabbc3e2864f4312b97ad802` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2088` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2199` | 1 |
| **Atomaton Validate PR** | (all) | 2184 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1669 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 97 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 66 |
| Atomaton Validate PR | `pr view` | 63 |
| Atomaton Validate PR | `run list` | 56 |
| Atomaton Validate PR | `api graphql` | 39 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 37 |
| Atomaton Validate PR | `workflow run` | 28 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 16 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 16 |
| Atomaton Validate PR | `workflow view` | 14 |
| Atomaton Validate PR | `api repos/:repo/commits/6e622ea59adaa497cf8ec19c311f289d0756765f/check-runs` | 7 |
| Atomaton Validate PR | `release download` | 7 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/2e503f273c0ddb9fb097c4bb9a1905ed234a2672/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/676ef22c69606cd241302af99b6d18e2291019dd/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/71cb96107045f4b3c7db1326b82daba759348fdb/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/30dc880af2f03e3fede7df70e08fc7130492eecb/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/540ff23a191ffd900ff358fec98025d4764c70b1/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/233eaaf6af5e2d0e40818c854374c2c73a8c0a69/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/2a18aa724990f30d087dd0556e3a5f89fb811fc8/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/fb8000f54ae50a452f03eb54f290d27cc31c7b1b/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2183` | 2 |
| Atomaton Validate PR | `label create` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/0d64cca5fb8bf0e7febb963a207f7c8bc1cd8405/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2a18aa724990f30d087dd0556e3a5f89fb811fc8/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5a11b16279b57e0efcea1f538c4874e684a67cac/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/635f639a2b2e241e05fd59c0878117d2c8470bfb/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/92a3f4308dc88a09949af73defa5b654791958e0/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/9c4cec5a8023538ae9cb8a44d5b02949a34f1b9f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/a4e720d00021b5f1e742125df4d512a75e1d1ec6/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/d2e319b1d302c882dba040a5a901597aad7dbf6b/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/dc7d6ef3c6f0ad653b53d4251be916c5614a31be/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/e6cc76a10c7636413d8f5b5555b3ae9a07aa2662/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/eaf065ab8c3be8a340d0eba977de402e395e1f3f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/46a9a0e2cc841de89073c20b2c575d851aac549a...30dc880af2f03e3fede7df70e08fc7130492eecb` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/5f407e8f9d7a521e77157684fd9bf7bc266beb6d...2a18aa724990f30d087dd0556e3a5f89fb811fc8` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/5f407e8f9d7a521e77157684fd9bf7bc266beb6d...540ff23a191ffd900ff358fec98025d4764c70b1` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/797cf63fd412af64d96759ad46895e0704ac6bf8...fb8000f54ae50a452f03eb54f290d27cc31c7b1b` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b82b9a099310a73313273e7c64bb57f88cba77b6...e6cc76a10c7636413d8f5b5555b3ae9a07aa2662` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...2a18aa724990f30d087dd0556e3a5f89fb811fc8` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Patrol** | (all) | 138 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 117 |
| Atomaton Patrol | `api rate_limit` | 10 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 9 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| **Atomaton Manual Comment** | (all) | 113 |
| Atomaton Manual Comment | `run list` | 39 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 23 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 12 |
| Atomaton Manual Comment | `api graphql` | 8 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 6 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 5 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Manual Comment | `pr view` | 3 |
| Atomaton Manual Comment | `workflow run` | 3 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Manual Comment | `issue comment` | 2 |
| **Atomaton PR Closed** | (all) | 99 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 27 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 21 |
| Atomaton PR Closed | `api graphql` | 16 |
| Atomaton PR Closed | `pr view` | 14 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 6 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton PR Closed | `workflow run` | 3 |
| Atomaton PR Closed | `api repos/:repo/commits/2a18aa724990f30d087dd0556e3a5f89fb811fc8/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/2e503f273c0ddb9fb097c4bb9a1905ed234a2672/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/540ff23a191ffd900ff358fec98025d4764c70b1/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/57bf621c2a9f38fdcb4570d8c9c3b1845f94624c/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/6e622ea59adaa497cf8ec19c311f289d0756765f/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/9afd27ca9e84dab7e65a691fdb12a947d4beafb3/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/eadd7a1ac97ba12526bdfec126216a8c0729290c/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/atomaton/issue-2196` | 1 |
| **Atomaton Run Watch** | (all) | 25 |
| Atomaton Run Watch | `run list` | 8 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 4 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton Run Watch | `api graphql` | 2 |
| Atomaton Run Watch | `api rate_limit` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/9c4cec5a8023538ae9cb8a44d5b02949a34f1b9f/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Run Watch | `label create` | 1 |
| Atomaton Run Watch | `pr view` | 1 |
| **Atomaton Deploy** | (all) | 3 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy Entry** | (all) | 0 |

Total: 8174 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 16:00 | 122 | 9158 | Atomaton Validate PR: 1091, Atomaton Manual Comment: 514, Atomaton Sub-Issue Closed: 24, Atomaton Run Watch: 489, Atomaton Runner: 2475, Atomaton Check: 4325, Atomaton Patrol: 223, Atomaton PR Entry: 15, Atomaton Deploy Entry: 0, Atomaton New Release: 2 |
| 2026-12-23 17:00 | 25 | 4098 | Atomaton Validate PR: 1000, Atomaton Check: 1894, Atomaton Runner: 1045, Atomaton Patrol: 157, Atomaton New Release: 2 |
| 2026-12-23 18:00 | 128 | 9024 | Atomaton PR Closed: 64, Atomaton PR Entry: 9, Atomaton Deploy: 12, Atomaton Deploy Entry: 3, Atomaton Validate PR: 862, Atomaton Manual Comment: 445, Atomaton Patrol: 159, Atomaton Run Watch: 476, Atomaton Entry: 1, Atomaton Runner: 2529, Atomaton Check: 4462, Atomaton New Release: 2 |
| 2026-12-23 19:00 | 140 | 9958 | Atomaton Validate PR: 1538, Atomaton Manual Comment: 480, Atomaton Run Watch: 218, Atomaton Runner: 2279, Atomaton Check: 4979, Atomaton Patrol: 239, Atomaton Deploy Entry: 3, Atomaton Sub-Issue Closed: 52, Atomaton PR Closed: 107, Atomaton Deploy: 43, Atomaton PR Entry: 18, Atomaton New Release: 2 |
| 2026-12-23 20:00 | 129 | 13020 | Atomaton Validate PR: 1349, Atomaton Check: 7115, Atomaton Deploy Entry: 0, Atomaton Runner: 4012, Atomaton New Release: 3, Atomaton Update: 18, Atomaton Deploy: 4, Atomaton Manual Comment: 104, Atomaton Patrol: 238, Atomaton Run Watch: 152, Atomaton PR Closed: 25 |
| 2026-12-23 21:00 | 48 | 3035 | Atomaton Validate PR: 1861, Atomaton Check: 834, Atomaton Runner: 80, Atomaton Patrol: 89, Atomaton PR Closed: 74, Atomaton Manual Comment: 97 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- |
| **51439215174#1** |  |  | 9 |  |  |
| 51439215174 | Atomaton Validate PR / validate | `api repos/:repo/commits/2e503f273c0ddb9fb097c4bb9a1905ed234a2672/check-runs` | 2 |  |  |
| 51439215174 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51439215174 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |
| 51439215174 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51439215174 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |
| 51439215174 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |
| 51439215174 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| 51439215174 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |
| **51439591315#1** |  |  | 31 |  |  |
| 51439591315 | Atomaton Validate PR / validate | `run list` | 8 |  |  |
| 51439591315 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |
| 51439591315 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |
| 51439591315 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |
| 51439591315 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |
| 51439591315 | Atomaton Validate PR / validate | `api repos/:repo/commits/540ff23a191ffd900ff358fec98025d4764c70b1/check-runs` | 2 |  |  |
| 51439591315 | Atomaton Validate PR / validate | `api graphql` | 1 |  |  |
| 51439591315 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51439591315 | Atomaton Validate PR / validate | `api repos/:repo/compare/5f407e8f9d7a521e77157684fd9bf7bc266beb6d...540ff23a191ffd900ff358fec98025d4764c70b1` | 1 |  |  |
| 51439591315 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51439591315 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| 51439591315 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| **51439796535#1** |  |  | 8 |  |  |
| 51439796535 | Atomaton Validate PR / validate | `api repos/:repo/commits/6e622ea59adaa497cf8ec19c311f289d0756765f/check-runs` | 2 |  |  |
| 51439796535 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51439796535 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |
| 51439796535 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51439796535 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |
| 51439796535 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| 51439796535 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |
| **51440137908#1** |  |  | 7 |  |  |
| 51440137908 | Atomaton Validate PR / validate | `api repos/:repo/commits/6e622ea59adaa497cf8ec19c311f289d0756765f/check-runs` | 2 |  |  |
| 51440137908 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51440137908 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51440137908 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51440137908 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51440137908 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |
| **51440857184#1** |  |  | 8 |  |  |
| 51440857184 | Atomaton Validate PR / validate | `api repos/:repo/commits/676ef22c69606cd241302af99b6d18e2291019dd/check-runs` | 2 |  |  |
| 51440857184 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51440857184 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |
| 51440857184 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51440857184 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |
| 51440857184 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| 51440857184 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |
| **51441337559#1** |  |  | 22 |  |  |
| 51441337559 | Atomaton Manual Comment / parse | `run list` | 8 |  |  |
| 51441337559 | Atomaton Manual Comment / parse | `api graphql` | 4 |  |  |
| 51441337559 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 4 |  |  |
| 51441337559 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 2 |  |  |
| 51441337559 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |
| 51441337559 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |
| 51441337559 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |
| **51441156926#1** |  |  | 8 |  |  |
| 51441156926 | Atomaton Validate PR / validate | `api repos/:repo/commits/71cb96107045f4b3c7db1326b82daba759348fdb/check-runs` | 2 |  |  |
| 51441156926 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51441156926 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |
| 51441156926 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51441156926 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |
| 51441156926 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| 51441156926 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |
| **51441183688#1** |  |  | 7 |  |  |
| 51441183688 | Atomaton Validate PR / validate | `api repos/:repo/commits/676ef22c69606cd241302af99b6d18e2291019dd/check-runs` | 2 |  |  |
| 51441183688 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51441183688 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51441183688 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51441183688 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51441183688 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |
| **51441536893#1** |  |  | 7 |  |  |
| 51441536893 | Atomaton Validate PR / validate | `api repos/:repo/commits/71cb96107045f4b3c7db1326b82daba759348fdb/check-runs` | 2 |  |  |
| 51441536893 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51441536893 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51441536893 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51441536893 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51441536893 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |
| **51441835951#1** |  |  | 15 |  |  |
| 51441835951 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |
| 51441835951 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |  |
| 51441835951 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |
| 51441835951 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |
| 51441835951 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |
| 51441835951 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |
| 51441835951 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |
| 51441835951 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |
| **51441432240#1** |  |  | 8 |  |  |
| 51441432240 | Atomaton Validate PR / validate | `api repos/:repo/commits/233eaaf6af5e2d0e40818c854374c2c73a8c0a69/check-runs` | 2 |  |  |
| 51441432240 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51441432240 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |
| 51441432240 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51441432240 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |
| 51441432240 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| 51441432240 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |
| **51441907389#1** |  |  | 22 |  |  |
| 51441907389 | Atomaton Manual Comment / parse | `run list` | 8 |  |  |
| 51441907389 | Atomaton Manual Comment / parse | `api graphql` | 4 |  |  |
| 51441907389 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 4 |  |  |
| 51441907389 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 2 |  |  |
| 51441907389 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |
| 51441907389 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |
| 51441907389 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |
| **51441748352#1** |  |  | 18 |  |  |
| 51441748352 | Atomaton Validate PR / validate | `api repos/:repo/commits/2e503f273c0ddb9fb097c4bb9a1905ed234a2672/check-runs` | 3 |  |  |
| 51441748352 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |
| 51441748352 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |
| 51441748352 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |
| 51441748352 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |  |
| 51441748352 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |
| 51441748352 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51441748352 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51441748352 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |  |
| 51441748352 | Atomaton Validate PR / validate | `label create` | 1 |  |  |
| **51442269066#1** |  |  | 9 |  |  |
| 51442269066 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |
| 51442269066 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |
| 51442269066 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |
| 51442269066 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |
| 51442269066 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/2e503f273c0ddb9fb097c4bb9a1905ed234a2672/check-runs` | 1 |  |  |
| 51442269066 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |
| 51442269066 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51442269066 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |
| **51441892619#1** |  |  | 21 |  |  |
| 51441892619 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |
| 51441892619 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |
| 51441892619 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |
| 51441892619 | Atomaton Validate PR / validate | `api repos/:repo/commits/30dc880af2f03e3fede7df70e08fc7130492eecb/check-runs` | 2 |  |  |
| 51441892619 | Atomaton Validate PR / validate | `api graphql` | 1 |  |  |
| 51441892619 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51441892619 | Atomaton Validate PR / validate | `api repos/:repo/compare/46a9a0e2cc841de89073c20b2c575d851aac549a...30dc880af2f03e3fede7df70e08fc7130492eecb` | 1 |  |  |
| 51441892619 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51441892619 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| 51441892619 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| **51441930523#1** |  |  | 34 |  |  |
| 51441930523 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |
| 51441930523 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |
| 51441930523 | Atomaton Validate PR / validate | `run list` | 4 |  |  |
| 51441930523 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |
| 51441930523 | Atomaton Validate PR / validate | `api repos/:repo/commits/6e622ea59adaa497cf8ec19c311f289d0756765f/check-runs` | 3 |  |  |
| 51441930523 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 3 |  |  |
| 51441930523 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |
| 51441930523 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |
| 51441930523 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |  |
| 51441930523 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51441930523 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51441930523 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |  |
| 51441930523 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |
| 51441930523 | Atomaton Validate PR / validate | `label create` | 1 |  |  |
| **51442650315#1** |  |  | 11 |  |  |
| 51442650315 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |
| 51442650315 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |  |
| 51442650315 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |  |
| 51442650315 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |
| 51442650315 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |
| 51442650315 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |
| **51442755999#1** |  |  | 20 |  |  |
| 51442755999 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |
| 51442755999 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/6e622ea59adaa497cf8ec19c311f289d0756765f/check-runs` | 1 |  |  |
| 51442755999 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |
| 51442755999 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51442755999 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |
| 51442755999 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |
| 51442755999 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |  |
| 51442755999 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 3 |  |  |
| 51442755999 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |
| 51442755999 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |
| 51442755999 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |
| 51442755999 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |
| **51442849836#1** |  |  | 20 |  |  |
| 51442849836 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |
| 51442849836 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |  |
| 51442849836 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 3 |  |  |
| 51442849836 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |
| 51442849836 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |
| 51442849836 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |
| 51442849836 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |
| 51442849836 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/540ff23a191ffd900ff358fec98025d4764c70b1/check-runs` | 1 |  |  |
| 51442849836 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |
| 51442849836 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51442849836 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |
| 51442849836 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |
| **51442722363#1** |  |  | 11 |  |  |
| 51442722363 | Atomaton Validate PR / validate | `api repos/:repo/commits/fb8000f54ae50a452f03eb54f290d27cc31c7b1b/check-runs` | 2 |  |  |
| 51442722363 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |
| 51442722363 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51442722363 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |
| 51442722363 | Atomaton Validate PR / validate | `api repos/:repo/compare/797cf63fd412af64d96759ad46895e0704ac6bf8...fb8000f54ae50a452f03eb54f290d27cc31c7b1b` | 1 |  |  |
| 51442722363 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |  |  |
| 51442722363 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| 51442722363 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| 51442722363 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |
