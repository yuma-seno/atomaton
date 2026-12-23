# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,079 | 2.2% | 43 | 4,724 | 6 | 8.0 |
| Last 30 days | 4,665 | 3.4% | 93 | 5,108 | 9 | 10.0 |
| Last year | 5,499 | 4.2% | 115 | 10,246 | 9 | 11.0 |
| All time | 5,499 | 4.2% | 115 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,270 |
| `failed` | 178 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

807 sessions.

**Ran to an end without a report:** 181 of 796 sessions whose last run the core recorded as `completed` — 22.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**685,701,811 tokens** over 1,173 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 1,151 of 1,173 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 342,463 | 1,298,037 | 3,909,043 | 9,592,390 | 685,701,811 |
| messages per session | 50 | 139 | 265 | 345 | 53,680 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 270 | 33.5% |
| `reviewer` | 270 | 33.5% |
| `atomaton` | 198 | 24.5% |
| `architect` | 69 | 8.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,072 | 319 | 107 | 4.5% |
| `read` | 3,900 | 102 | 2 | 2.6% |
| `grep` | 2,563 | 212 | 7 | 8.3% |
| `check_merge_readiness` | 799 | 42 | 1 | 5.3% |
| `edit` | 710 | 16 | 0 | 2.3% |
| `commit_and_push` | 541 | 64 | 1 | 11.8% |
| `get_issue_comments` | 514 | 15 | 1 | 2.9% |
| `load_skill` | 496 | 14 | 1 | 2.8% |
| `create_pr` | 457 | 135 | 2 | 29.5% |
| `merge_base_into_branch` | 350 | 68 | 9 | 19.4% |
| `get_issue` | 345 | 5 | 0 | 1.4% |
| `list_workflow_runs` | 337 | 18 | 0 | 5.3% |
| `get_pr` | 295 | 8 | 1 | 2.7% |
| `get_pr_diff` | 276 | 2 | 0 | 0.7% |
| `search_issues` | 259 | 0 | 0 | 0% |
| `delegate` | 233 | 1 | 0 | 0.4% |
| `get_job_log` | 233 | 10 | 1 | 4.3% |
| `get_workflow_run` | 230 | 7 | 3 | 3% |
| `request_close_issue` | 228 | 4 | 0 | 1.8% |
| `merge_pr` | 187 | 2 | 0 | 1.1% |
| `get_check_runs` | 165 | 10 | 0 | 6.1% |
| `get_branch` | 159 | 5 | 0 | 3.1% |
| `fetch` | 158 | 7 | 0 | 4.4% |
| `search_code` | 150 | 0 | 0 | 0% |
| `create_sub_issue` | 146 | 7 | 1 | 4.8% |
| `write` | 142 | 3 | 0 | 2.1% |
| `update_pr` | 127 | 6 | 0 | 4.7% |
| `glob` | 114 | 3 | 0 | 2.6% |
| `launch_sub_agent` | 99 | 16 | 1 | 16.2% |
| `create_root_issue` | 82 | 4 | 0 | 4.9% |
| `delegate_readonly_large` | 74 | 0 | 0 | 0% |
| `delegate_large` | 73 | 0 | 0 | 0% |
| `list` | 65 | 3 | 0 | 4.6% |
| `list_prs` | 49 | 0 | 0 | 0% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `get_pr_reviews` | 41 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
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
| `other` | 4,822 | 68.2% |
| `edit` | 1,149 | 16.2% |
| `open` | 548 | 7.7% |
| `search` | 380 | 5.4% |
| `verify` | 173 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 309 | 62.3% |
| `conventions` | 160 | 32.3% |
| `invariant-shape` | 19 | 3.8% |
| `reference-repos` | 3 | 0.6% |
| `screenshot` | 2 | 0.4% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,948 sessions.

**Ran to an end without a report:** 507 of 1,898 sessions whose last run the core recorded as `completed` — 26.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,938,532,924 tokens** over 2,316 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.7% of that prompt was served from cache**, over the 2,292 of 2,316 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 571,954 | 2,958,694 | 9,337,047 | 35,882,108 | 2,938,532,924 |
| messages per session | 81 | 223 | 340 | 598 | 199,259 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 687 | 35.3% |
| `engineer` | 655 | 33.6% |
| `atomaton` | 512 | 26.3% |
| `architect` | 86 | 4.4% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 35,639 | 966 | 537 | 2.7% |
| `read` | 21,481 | 247 | 19 | 1.1% |
| `grep` | 11,203 | 318 | 26 | 2.8% |
| `edit` | 5,826 | 140 | 1 | 2.4% |
| `load_skill` | 1,756 | 15 | 3 | 0.9% |
| `check_merge_readiness` | 1,653 | 52 | 1 | 3.1% |
| `get_issue_comments` | 1,530 | 16 | 3 | 1% |
| `fetch` | 1,471 | 103 | 1 | 7% |
| `commit_and_push` | 1,318 | 121 | 2 | 9.2% |
| `get_pr` | 1,296 | 14 | 4 | 1.1% |
| `get_check_runs` | 1,191 | 49 | 0 | 4.1% |
| `get_issue` | 1,188 | 6 | 2 | 0.5% |
| `create_pr` | 1,002 | 196 | 3 | 19.6% |
| `write` | 804 | 13 | 0 | 1.6% |
| `get_pr_diff` | 789 | 3 | 0 | 0.4% |
| `get_branch` | 732 | 9 | 0 | 1.2% |
| `glob` | 627 | 3 | 1 | 0.5% |
| `list` | 627 | 7 | 0 | 1.1% |
| `request_close_issue` | 612 | 8 | 0 | 1.3% |
| `search_issues` | 529 | 1 | 0 | 0.2% |
| `merge_pr` | 528 | 4 | 0 | 0.8% |
| `get_pr_reviews` | 490 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 443 | 80 | 9 | 18.1% |
| `search_code` | 416 | 0 | 2 | 0% |
| `update_pr` | 353 | 26 | 0 | 7.4% |
| `list_workflow_runs` | 337 | 18 | 0 | 5.3% |
| `create_sub_issue` | 319 | 12 | 2 | 3.8% |
| `delegate` | 296 | 3 | 0 | 1% |
| `list_pr_review_comments` | 248 | 0 | 1 | 0% |
| `get_job_log` | 233 | 10 | 1 | 4.3% |
| `get_workflow_run` | 230 | 7 | 3 | 3% |
| `launch_sub_agent` | 203 | 18 | 1 | 8.9% |
| `list_prs` | 168 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `create_root_issue` | 128 | 5 | 0 | 3.9% |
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
| `other` | 25,677 | 72% |
| `edit` | 4,131 | 11.6% |
| `search` | 2,923 | 8.2% |
| `open` | 1,721 | 4.8% |
| `verify` | 1,187 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 843 | 48% |
| `japanese` | 838 | 47.7% |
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

2,271 sessions.

**Ran to an end without a report:** 569 of 2,208 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,072,978,016 tokens** over 2,725 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.4% of that prompt was served from cache**, over the 2,699 of 2,725 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 638,042 | 3,332,584 | 11,546,188 | 73,718,100 | 4,072,978,016 |
| messages per session | 87 | 236 | 400 | 731 | 252,820 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 822 | 36.2% |
| `engineer` | 762 | 33.6% |
| `atomaton` | 592 | 26.1% |
| `architect` | 87 | 3.8% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,216 | 1,138 | 660 | 2.6% |
| `read` | 27,973 | 281 | 19 | 1% |
| `grep` | 16,184 | 430 | 46 | 2.7% |
| `edit` | 8,059 | 178 | 1 | 2.2% |
| `fetch` | 2,532 | 201 | 1 | 7.9% |
| `get_issue_comments` | 1,892 | 16 | 13 | 0.8% |
| `check_merge_readiness` | 1,875 | 52 | 1 | 2.8% |
| `load_skill` | 1,857 | 24 | 3 | 1.3% |
| `get_pr` | 1,661 | 23 | 4 | 1.4% |
| `get_issue` | 1,555 | 20 | 7 | 1.3% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,546 | 62 | 0 | 4% |
| `commit_and_push` | 1,526 | 131 | 2 | 8.6% |
| `create_pr` | 1,184 | 254 | 3 | 21.5% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,009 | 15 | 0 | 1.5% |
| `glob` | 959 | 4 | 2 | 0.4% |
| `get_branch` | 945 | 9 | 0 | 1% |
| `get_pr_diff` | 932 | 6 | 0 | 0.6% |
| `request_close_issue` | 724 | 9 | 0 | 1.2% |
| `search_issues` | 663 | 1 | 3 | 0.2% |
| `merge_pr` | 599 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 582 | 1 | 0 | 0.2% |
| `search_code` | 468 | 0 | 2 | 0% |
| `merge_base_into_branch` | 448 | 80 | 9 | 17.9% |
| `update_pr` | 353 | 26 | 0 | 7.4% |
| `create_sub_issue` | 341 | 12 | 2 | 3.5% |
| `list_workflow_runs` | 337 | 18 | 0 | 5.3% |
| `delegate` | 325 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `list_prs` | 236 | 0 | 4 | 0% |
| `get_job_log` | 233 | 10 | 1 | 4.3% |
| `get_workflow_run` | 230 | 7 | 3 | 3% |
| `launch_sub_agent` | 229 | 20 | 1 | 8.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `create_root_issue` | 163 | 6 | 0 | 3.7% |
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
| `other` | 32,524 | 73.6% |
| `edit` | 4,804 | 10.9% |
| `search` | 3,460 | 7.8% |
| `open` | 1,994 | 4.5% |
| `verify` | 1,434 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 843 | 40.8% |
| `japanese` | 838 | 40.5% |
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

2,395 sessions.

**Ran to an end without a report:** 569 of 2,208 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 124 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,072,978,016 tokens** over 2,725 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.4% of that prompt was served from cache**, over the 2,699 of 2,725 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 638,042 | 3,332,584 | 11,546,188 | 73,718,100 | 4,072,978,016 |
| messages per session | 82 | 233 | 398 | 731 | 253,335 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 852 | 35.6% |
| `reviewer` | 831 | 34.7% |
| `atomaton` | 616 | 25.7% |
| `architect` | 87 | 3.6% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,216 | 1,138 | 660 | 2.6% |
| `read` | 27,973 | 281 | 19 | 1% |
| `grep` | 16,184 | 430 | 46 | 2.7% |
| `edit` | 8,059 | 178 | 1 | 2.2% |
| `fetch` | 2,532 | 201 | 1 | 7.9% |
| `get_issue_comments` | 1,892 | 16 | 13 | 0.8% |
| `check_merge_readiness` | 1,875 | 52 | 1 | 2.8% |
| `load_skill` | 1,857 | 24 | 3 | 1.3% |
| `get_pr` | 1,661 | 23 | 4 | 1.4% |
| `get_issue` | 1,555 | 20 | 7 | 1.3% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,546 | 62 | 0 | 4% |
| `commit_and_push` | 1,526 | 131 | 2 | 8.6% |
| `create_pr` | 1,184 | 254 | 3 | 21.5% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,009 | 15 | 0 | 1.5% |
| `glob` | 959 | 4 | 2 | 0.4% |
| `get_branch` | 945 | 9 | 0 | 1% |
| `get_pr_diff` | 932 | 6 | 0 | 0.6% |
| `request_close_issue` | 724 | 9 | 0 | 1.2% |
| `search_issues` | 663 | 1 | 3 | 0.2% |
| `merge_pr` | 599 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 582 | 1 | 0 | 0.2% |
| `search_code` | 468 | 0 | 2 | 0% |
| `merge_base_into_branch` | 448 | 80 | 9 | 17.9% |
| `update_pr` | 353 | 26 | 0 | 7.4% |
| `create_sub_issue` | 341 | 12 | 2 | 3.5% |
| `list_workflow_runs` | 337 | 18 | 0 | 5.3% |
| `delegate` | 325 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 317 | 0 | 1 | 0% |
| `list_prs` | 236 | 0 | 4 | 0% |
| `get_job_log` | 233 | 10 | 1 | 4.3% |
| `get_workflow_run` | 230 | 7 | 3 | 3% |
| `launch_sub_agent` | 229 | 20 | 1 | 8.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `create_root_issue` | 163 | 6 | 0 | 3.7% |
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
| `other` | 32,524 | 73.6% |
| `edit` | 4,804 | 10.9% |
| `search` | 3,460 | 7.8% |
| `open` | 1,994 | 4.5% |
| `verify` | 1,434 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 843 | 40.8% |
| `japanese` | 838 | 40.5% |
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
| 2026-12-23 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-23 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-23 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-23 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-23 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-23 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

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
| **Atomaton Check** | (all) | 4598 |
| Atomaton Check | `run list` | 1664 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1149 |
| Atomaton Check | `api graphql` | 455 |
| Atomaton Check | `api repos/:repo/issues/:n` | 286 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 242 |
| Atomaton Check | `issue list` | 231 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 89 |
| Atomaton Check | `pr list` | 88 |
| Atomaton Check | `api repos/:repo/collaborators` | 77 |
| Atomaton Check | `issue create` | 77 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 33 |
| Atomaton Check | `workflow run` | 26 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 22 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 22 |
| Atomaton Check | `pr view` | 15 |
| Atomaton Check | `api rate_limit` | 11 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 11 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 11 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 11 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 11 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 11 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 11 |
| Atomaton Check | `issue close` | 11 |
| Atomaton Check | `issue comment` | 11 |
| Atomaton Check | `release download` | 11 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 4 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Check | `api repos/:repo/commits/2e503f273c0ddb9fb097c4bb9a1905ed234a2672/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/676ef22c69606cd241302af99b6d18e2291019dd/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/6e622ea59adaa497cf8ec19c311f289d0756765f/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/71cb96107045f4b3c7db1326b82daba759348fdb/check-runs` | 1 |
| **Atomaton Runner** | (all) | 2298 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 456 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 334 |
| Atomaton Runner | `api graphql` | 330 |
| Atomaton Runner | `run list` | 241 |
| Atomaton Runner | `pr view` | 184 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 72 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 66 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 45 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 45 |
| Atomaton Runner | `api rate_limit` | 44 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 36 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 32 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 32 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 32 |
| Atomaton Runner | `label create` | 32 |
| Atomaton Runner | `pr list` | 26 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 21 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 21 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 21 |
| Atomaton Runner | `api repos/:repo/collaborators` | 19 |
| Atomaton Runner | `workflow run` | 17 |
| Atomaton Runner | `api repos/:repo/commits/540ff23a191ffd900ff358fec98025d4764c70b1/check-runs` | 16 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 16 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 14 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2183` | 12 |
| Atomaton Runner | `issue view` | 12 |
| Atomaton Runner | `api repos/:repo/compare/main...540ff23a191ffd900ff358fec98025d4764c70b1` | 8 |
| Atomaton Runner | `issue comment` | 8 |
| Atomaton Runner | `api repos/:repo/commits/5a11b16279b57e0efcea1f538c4874e684a67cac/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/a4e720d00021b5f1e742125df4d512a75e1d1ec6/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/dc7d6ef3c6f0ad653b53d4251be916c5614a31be/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/eaf065ab8c3be8a340d0eba977de402e395e1f3f/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/fb8000f54ae50a452f03eb54f290d27cc31c7b1b/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/30dc880af2f03e3fede7df70e08fc7130492eecb/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/42fef9233749486b69b1628566398db856b1172b/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/676ef22c69606cd241302af99b6d18e2291019dd/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/6e622ea59adaa497cf8ec19c311f289d0756765f/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/commits/71cb96107045f4b3c7db1326b82daba759348fdb/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...fb8000f54ae50a452f03eb54f290d27cc31c7b1b` | 4 |
| Atomaton Runner | `api repos/:repo/pulls` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...5a11b16279b57e0efcea1f538c4874e684a67cac` | 3 |
| Atomaton Runner | `api repos/:repo/commits/33b94320188a3c92dabbc3e2864f4312b97ad802/check-runs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...a4e720d00021b5f1e742125df4d512a75e1d1ec6` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...30dc880af2f03e3fede7df70e08fc7130492eecb` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...42fef9233749486b69b1628566398db856b1172b` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...676ef22c69606cd241302af99b6d18e2291019dd` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...6e622ea59adaa497cf8ec19c311f289d0756765f` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...71cb96107045f4b3c7db1326b82daba759348fdb` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...dc7d6ef3c6f0ad653b53d4251be916c5614a31be` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...eaf065ab8c3be8a340d0eba977de402e395e1f3f` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2196` | 2 |
| Atomaton Runner | `api repos/:repo/merges` | 2 |
| Atomaton Runner | `pr edit` | 2 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2203` | 1 |
| Atomaton Runner | `api repos/:repo/branches/main` | 1 |
| Atomaton Runner | `api repos/:repo/commits/0d64cca5fb8bf0e7febb963a207f7c8bc1cd8405/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/2a640fc12e3ab8fc5f28a6e2948518e07ad63c41/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/76730c9fc564a56ffaf7383a7d09c242f4a683be/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/92a3f4308dc88a09949af73defa5b654791958e0/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/e6cc76a10c7636413d8f5b5555b3ae9a07aa2662/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...33b94320188a3c92dabbc3e2864f4312b97ad802` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1898` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1911` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2071` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2199` | 1 |
| Atomaton Runner | `api repos/:repo/issues` | 1 |
| **Atomaton Validate PR** | (all) | 2120 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1478 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 95 |
| Atomaton Validate PR | `pr view` | 82 |
| Atomaton Validate PR | `run list` | 72 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 66 |
| Atomaton Validate PR | `api graphql` | 46 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 45 |
| Atomaton Validate PR | `workflow run` | 31 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 25 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 19 |
| Atomaton Validate PR | `workflow view` | 18 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 14 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 13 |
| Atomaton Validate PR | `release download` | 12 |
| Atomaton Validate PR | `api repos/:repo/commits/6e622ea59adaa497cf8ec19c311f289d0756765f/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/42fef9233749486b69b1628566398db856b1172b/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/676ef22c69606cd241302af99b6d18e2291019dd/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/71cb96107045f4b3c7db1326b82daba759348fdb/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/fb8000f54ae50a452f03eb54f290d27cc31c7b1b/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/2e503f273c0ddb9fb097c4bb9a1905ed234a2672/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/ba2ce6015f4088b0eeffcb5dd9297cdc550885b7/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/4b84e4cca0619fd5d4f5b2e67383b73f1e033bd0/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/bb02afd9e811ea506450c3706f4ebeaeb293ab18/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/797cf63fd412af64d96759ad46895e0704ac6bf8...fb8000f54ae50a452f03eb54f290d27cc31c7b1b` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2183` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/30dc880af2f03e3fede7df70e08fc7130492eecb/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/540ff23a191ffd900ff358fec98025d4764c70b1/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `label create` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/233eaaf6af5e2d0e40818c854374c2c73a8c0a69/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/2a18aa724990f30d087dd0556e3a5f89fb811fc8/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/e8ee9e2cbf482281cea3a6b13c7cfba543ba7471/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/46a9a0e2cc841de89073c20b2c575d851aac549a...30dc880af2f03e3fede7df70e08fc7130492eecb` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/5f407e8f9d7a521e77157684fd9bf7bc266beb6d...4b84e4cca0619fd5d4f5b2e67383b73f1e033bd0` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/5f407e8f9d7a521e77157684fd9bf7bc266beb6d...540ff23a191ffd900ff358fec98025d4764c70b1` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d2437854f0e72e27f1a322e02a463a148c1ed087...ba2ce6015f4088b0eeffcb5dd9297cdc550885b7` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/2a18aa724990f30d087dd0556e3a5f89fb811fc8/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/5a11b16279b57e0efcea1f538c4874e684a67cac/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/92a3f4308dc88a09949af73defa5b654791958e0/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/a4e720d00021b5f1e742125df4d512a75e1d1ec6/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/dc7d6ef3c6f0ad653b53d4251be916c5614a31be/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/eaf065ab8c3be8a340d0eba977de402e395e1f3f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/5f407e8f9d7a521e77157684fd9bf7bc266beb6d...2a18aa724990f30d087dd0556e3a5f89fb811fc8` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...2a18aa724990f30d087dd0556e3a5f89fb811fc8` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Patrol** | (all) | 272 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 167 |
| Atomaton Patrol | `api graphql` | 80 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 10 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 3 |
| Atomaton Patrol | `api repos/:repo/issues` | 1 |
| **Atomaton Manual Comment** | (all) | 257 |
| Atomaton Manual Comment | `api graphql` | 61 |
| Atomaton Manual Comment | `run list` | 59 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 38 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 29 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 26 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 10 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |
| Atomaton Manual Comment | `workflow run` | 4 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Manual Comment | `issue comment` | 3 |
| Atomaton Manual Comment | `pr view` | 3 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1898` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1911` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| **Atomaton PR Closed** | (all) | 114 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 32 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 24 |
| Atomaton PR Closed | `api graphql` | 16 |
| Atomaton PR Closed | `pr view` | 16 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 8 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton PR Closed | `workflow run` | 4 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/2a18aa724990f30d087dd0556e3a5f89fb811fc8/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/2e503f273c0ddb9fb097c4bb9a1905ed234a2672/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/540ff23a191ffd900ff358fec98025d4764c70b1/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/57bf621c2a9f38fdcb4570d8c9c3b1845f94624c/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/676ef22c69606cd241302af99b6d18e2291019dd/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/6e622ea59adaa497cf8ec19c311f289d0756765f/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/71cb96107045f4b3c7db1326b82daba759348fdb/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/eadd7a1ac97ba12526bdfec126216a8c0729290c/check-runs` | 1 |
| **Atomaton Deploy** | (all) | 36 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 13 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 7 |
| Atomaton Deploy | `run view` | 6 |
| Atomaton Deploy | `run list` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/1cacada3f588466900420167e2156523ceaf325b...6e6148cec8fcc1b0a1e68c170cb4790ad24522aa` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/642aef6dd43948481de945563028396c1d349bff...e58ebab346bfa661a43d2cbfeb4b608819c25c30` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/6e6148cec8fcc1b0a1e68c170cb4790ad24522aa...866847f58b43fcccf41fbb56a1980e8961ec843f` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/866847f58b43fcccf41fbb56a1980e8961ec843f...b9d44053e1eb68c877f4b5f2d25383d4d1c8c651` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/b9d44053e1eb68c877f4b5f2d25383d4d1c8c651...642aef6dd43948481de945563028396c1d349bff` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/d2437854f0e72e27f1a322e02a463a148c1ed087...1cacada3f588466900420167e2156523ceaf325b` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/main...b9d44053e1eb68c877f4b5f2d25383d4d1c8c651` | 1 |
| Atomaton Deploy | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 6 |
| Atomaton Deploy Entry | `workflow run` | 6 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |

Total: 9703 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 16:00 | 122 | 9158 | Atomaton Validate PR: 1091, Atomaton Manual Comment: 514, Atomaton Sub-Issue Closed: 24, Atomaton Run Watch: 489, Atomaton Runner: 2475, Atomaton Check: 4325, Atomaton Patrol: 223, Atomaton PR Entry: 15, Atomaton Deploy Entry: 0, Atomaton New Release: 2 |
| 2026-12-23 17:00 | 25 | 4098 | Atomaton Validate PR: 1000, Atomaton Check: 1894, Atomaton Runner: 1045, Atomaton Patrol: 157, Atomaton New Release: 2 |
| 2026-12-23 18:00 | 128 | 9024 | Atomaton PR Closed: 64, Atomaton PR Entry: 9, Atomaton Deploy: 12, Atomaton Deploy Entry: 3, Atomaton Validate PR: 862, Atomaton Manual Comment: 445, Atomaton Patrol: 159, Atomaton Run Watch: 476, Atomaton Entry: 1, Atomaton Runner: 2529, Atomaton Check: 4462, Atomaton New Release: 2 |
| 2026-12-23 19:00 | 140 | 9958 | Atomaton Validate PR: 1538, Atomaton Manual Comment: 480, Atomaton Run Watch: 218, Atomaton Runner: 2279, Atomaton Check: 4979, Atomaton Patrol: 239, Atomaton Deploy Entry: 3, Atomaton Sub-Issue Closed: 52, Atomaton PR Closed: 107, Atomaton Deploy: 43, Atomaton PR Entry: 18, Atomaton New Release: 2 |
| 2026-12-23 20:00 | 129 | 13020 | Atomaton Validate PR: 1349, Atomaton Check: 7115, Atomaton Deploy Entry: 0, Atomaton Runner: 4012, Atomaton New Release: 3, Atomaton Update: 18, Atomaton Deploy: 4, Atomaton Manual Comment: 104, Atomaton Patrol: 238, Atomaton Run Watch: 152, Atomaton PR Closed: 25 |
| 2026-12-23 21:00 | 103 | 7656 | Atomaton Validate PR: 2116, Atomaton Check: 2938, Atomaton Runner: 1915, Atomaton Patrol: 272, Atomaton PR Closed: 114, Atomaton Manual Comment: 257, Atomaton Deploy: 36, Atomaton Deploy Entry: 6, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- |
| **51440298194#1** |  |  | 144 | 404 | 192 |
| 51440298194 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 40 |  |  |
| 51440298194 | Atomaton Runner / run | `run list` | 17 |  |  |
| 51440298194 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |
| 51440298194 | Atomaton Runner / run | `pr view` | 11 |  |  |
| 51440298194 | Atomaton Runner / run | `api graphql` | 10 |  |  |
| 51440298194 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |
| 51440298194 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |
| 51440298194 | Atomaton Runner / run | `api repos/:repo/commits/42fef9233749486b69b1628566398db856b1172b/check-runs` | 4 |  |  |
| 51440298194 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |
| 51440298194 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |
| 51440298194 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 3 |  |  |
| 51440298194 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |
| 51440298194 | Atomaton Runner / run | `pr list` | 3 |  |  |
| 51440298194 | Atomaton Runner / run | `workflow run` | 3 |  |  |
| 51440298194 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |
| 51440298194 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |
| 51440298194 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |
| 51440298194 | Atomaton Runner / run | `api repos/:repo/compare/main...42fef9233749486b69b1628566398db856b1172b` | 2 |  |  |
| 51440298194 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |
| 51440298194 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |
| 51440298194 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |
| 51440298194 | Atomaton Runner / run | `label create` | 2 |  |  |
| 51440298194 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |
| 51440298194 | Atomaton Runner / run | `api repos/:repo/commits/eaf065ab8c3be8a340d0eba977de402e395e1f3f/check-runs` | 1 |  |  |
| **51439962495#1** |  |  | 187 | 475 | 225 |
| 51439962495 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 49 |  |  |
| 51439962495 | Atomaton Runner / run | `run list` | 25 |  |  |
| 51439962495 | Atomaton Runner / run | `api graphql` | 22 |  |  |
| 51439962495 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |
| 51439962495 | Atomaton Runner / run | `pr view` | 16 |  |  |
| 51439962495 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2183` | 7 |  |  |
| 51439962495 | Atomaton Runner / run | `api repos/:repo/commits/fb8000f54ae50a452f03eb54f290d27cc31c7b1b/check-runs` | 6 |  |  |
| 51439962495 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 6 |  |  |
| 51439962495 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |
| 51439962495 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |
| 51439962495 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |
| 51439962495 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2183...fb8000f54ae50a452f03eb54f290d27cc31c7b1b` | 4 |  |  |
| 51439962495 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |
| 51439962495 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |
| 51439962495 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |
| 51439962495 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |
| 51439962495 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |
| 51439962495 | Atomaton Runner / run | `label create` | 2 |  |  |
| 51439962495 | Atomaton Runner / run | `pr list` | 2 |  |  |
| 51439962495 | Atomaton Runner / run | `workflow run` | 2 |  |  |
| 51439962495 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51439962495 | Atomaton Runner / run | `api repos/:repo/commits/a4e720d00021b5f1e742125df4d512a75e1d1ec6/check-runs` | 1 |  |  |
| 51439962495 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |
| 51439962495 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |
| 51439962495 | Atomaton Runner / run | `pr edit` | 1 |  |  |
| **51443356592#1** |  |  | 34 |  |  |
| 51443356592 | Atomaton Validate PR / validate | `run list` | 8 |  |  |
| 51443356592 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |
| 51443356592 | Atomaton Validate PR / validate | `api graphql` | 5 |  |  |
| 51443356592 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |
| 51443356592 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |
| 51443356592 | Atomaton Validate PR / validate | `api repos/:repo/commits/71cb96107045f4b3c7db1326b82daba759348fdb/check-runs` | 2 |  |  |
| 51443356592 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |
| 51443356592 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51443356592 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51443356592 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51443356592 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| **51443475082#1** |  |  | 0 |  |  |
| **51443389911#1** |  |  | 7 |  |  |
| 51443389911 | Atomaton Validate PR / validate | `api repos/:repo/commits/42fef9233749486b69b1628566398db856b1172b/check-runs` | 2 |  |  |
| 51443389911 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51443389911 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51443389911 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51443389911 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51443389911 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |
| **51443541763#1** |  |  | 179 | 158 | 50 |
| 51443541763 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 88 |  |  |
| 51443541763 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 5 |  |  |
| 51443541763 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |
| 51443541763 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 2 |  |  |
| 51443541763 | Atomaton Patrol / dashboard | `api graphql` | 80 |  |  |
| 51443541763 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |
| **51443453238#1** |  |  | 10 |  |  |
| 51443453238 | Atomaton Validate PR / validate | `api repos/:repo/commits/fb8000f54ae50a452f03eb54f290d27cc31c7b1b/check-runs` | 2 |  |  |
| 51443453238 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |
| 51443453238 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51443453238 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51443453238 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51443453238 | Atomaton Validate PR / validate | `api repos/:repo/compare/797cf63fd412af64d96759ad46895e0704ac6bf8...fb8000f54ae50a452f03eb54f290d27cc31c7b1b` | 1 |  |  |
| 51443453238 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |  |  |
| 51443453238 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| **51443680269#1** |  |  | 11 |  |  |
| 51443680269 | Atomaton Validate PR / validate | `api repos/:repo/commits/ba2ce6015f4088b0eeffcb5dd9297cdc550885b7/check-runs` | 2 |  |  |
| 51443680269 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |
| 51443680269 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51443680269 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |
| 51443680269 | Atomaton Validate PR / validate | `api repos/:repo/compare/d2437854f0e72e27f1a322e02a463a148c1ed087...ba2ce6015f4088b0eeffcb5dd9297cdc550885b7` | 1 |  |  |
| 51443680269 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51443680269 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| 51443680269 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| 51443680269 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |
| **51443971142#1** |  |  | 22 |  |  |
| 51443971142 | Atomaton Manual Comment / parse | `run list` | 8 |  |  |
| 51443971142 | Atomaton Manual Comment / parse | `api graphql` | 4 |  |  |
| 51443971142 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 4 |  |  |
| 51443971142 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 2 |  |  |
| 51443971142 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |
| 51443971142 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |
| 51443971142 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |
| **51443957407#1** |  |  | 11 |  |  |
| 51443957407 | Atomaton Validate PR / validate | `api repos/:repo/commits/4b84e4cca0619fd5d4f5b2e67383b73f1e033bd0/check-runs` | 2 |  |  |
| 51443957407 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |
| 51443957407 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51443957407 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |
| 51443957407 | Atomaton Validate PR / validate | `api repos/:repo/compare/5f407e8f9d7a521e77157684fd9bf7bc266beb6d...4b84e4cca0619fd5d4f5b2e67383b73f1e033bd0` | 1 |  |  |
| 51443957407 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51443957407 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| 51443957407 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| 51443957407 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |
| **51444773081#1** |  |  | 20 |  |  |
| 51444773081 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |
| 51444773081 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/71cb96107045f4b3c7db1326b82daba759348fdb/check-runs` | 1 |  |  |
| 51444773081 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |
| 51444773081 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51444773081 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |
| 51444773081 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |  |
| 51444773081 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 3 |  |  |
| 51444773081 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |
| 51444773081 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |
| 51444773081 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |
| 51444773081 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |
| 51444773081 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |
| **51444550052#1** |  |  | 8 |  |  |
| 51444550052 | Atomaton Validate PR / validate | `api repos/:repo/commits/bb02afd9e811ea506450c3706f4ebeaeb293ab18/check-runs` | 2 |  |  |
| 51444550052 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51444550052 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |
| 51444550052 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51444550052 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |
| 51444550052 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| 51444550052 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |
| **51444909598#1** |  |  | 7 |  |  |
| 51444909598 | Atomaton Validate PR / validate | `api repos/:repo/commits/bb02afd9e811ea506450c3706f4ebeaeb293ab18/check-runs` | 2 |  |  |
| 51444909598 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51444909598 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51444909598 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51444909598 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51444909598 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |
| **51445434616#1** |  |  | 20 |  |  |
| 51445434616 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |
| 51445434616 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |
| 51445434616 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/676ef22c69606cd241302af99b6d18e2291019dd/check-runs` | 1 |  |  |
| 51445434616 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |
| 51445434616 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51445434616 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |
| 51445434616 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |  |
| 51445434616 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 3 |  |  |
| 51445434616 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |
| 51445434616 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |
| 51445434616 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |
| 51445434616 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |
| **51445057524#1** |  |  | 27 |  |  |
| 51445057524 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |  |
| 51445057524 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |
| 51445057524 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |
| 51445057524 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |
| 51445057524 | Atomaton Validate PR / validate | `api repos/:repo/commits/fb8000f54ae50a452f03eb54f290d27cc31c7b1b/check-runs` | 2 |  |  |
| 51445057524 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |
| 51445057524 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51445057524 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51445057524 | Atomaton Validate PR / validate | `api repos/:repo/compare/797cf63fd412af64d96759ad46895e0704ac6bf8...fb8000f54ae50a452f03eb54f290d27cc31c7b1b` | 1 |  |  |
| 51445057524 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |  |  |
| 51445057524 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| 51445057524 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| **51445537258#1** |  |  | 34 |  |  |
| 51445537258 | Atomaton Validate PR / validate | `run list` | 8 |  |  |
| 51445537258 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |
| 51445537258 | Atomaton Validate PR / validate | `api graphql` | 5 |  |  |
| 51445537258 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |
| 51445537258 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |
| 51445537258 | Atomaton Validate PR / validate | `api repos/:repo/commits/42fef9233749486b69b1628566398db856b1172b/check-runs` | 2 |  |  |
| 51445537258 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |
| 51445537258 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51445537258 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51445537258 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51445537258 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| **51446043834#1** |  |  | 17 |  |  |
| 51446043834 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |
| 51446043834 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |  |
| 51446043834 | Atomaton Manual Comment / parse | `api graphql` | 2 |  |  |
| 51446043834 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |  |
| 51446043834 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |
| 51446043834 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |
| 51446043834 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |
| 51446043834 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |
| 51446043834 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |
| 51446043834 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |
| **51445839762#1** |  |  | 8 |  |  |
| 51445839762 | Atomaton Validate PR / validate | `api repos/:repo/commits/e8ee9e2cbf482281cea3a6b13c7cfba543ba7471/check-runs` | 2 |  |  |
| 51445839762 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51445839762 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |
| 51445839762 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51445839762 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |
| 51445839762 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |
| 51445839762 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |
| **51446082514#1** |  |  | 30 |  |  |
| 51446082514 | Atomaton Validate PR / validate | `pr view` | 4 |  |  |
| 51446082514 | Atomaton Validate PR / validate | `run list` | 4 |  |  |
| 51446082514 | Atomaton Validate PR / validate | `api repos/:repo/commits/ba2ce6015f4088b0eeffcb5dd9297cdc550885b7/check-runs` | 3 |  |  |
| 51446082514 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |  |
| 51446082514 | Atomaton Validate PR / validate | `api graphql` | 2 |  |  |
| 51446082514 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |
| 51446082514 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |
| 51446082514 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |  |
| 51446082514 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |  |
| 51446082514 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |
| 51446082514 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51446082514 | Atomaton Validate PR / validate | `api repos/:repo/compare/d2437854f0e72e27f1a322e02a463a148c1ed087...ba2ce6015f4088b0eeffcb5dd9297cdc550885b7` | 1 |  |  |
| 51446082514 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |  |
| 51446082514 | Atomaton Validate PR / validate | `label create` | 1 |  |  |
| 51446082514 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
| **51446160989#1** |  |  | 20 |  |  |
| 51446160989 | Atomaton Validate PR / validate | `run list` | 4 |  |  |
| 51446160989 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |
| 51446160989 | Atomaton Validate PR / validate | `api graphql` | 2 |  |  |
| 51446160989 | Atomaton Validate PR / validate | `api repos/:repo/commits/4b84e4cca0619fd5d4f5b2e67383b73f1e033bd0/check-runs` | 2 |  |  |
| 51446160989 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |
| 51446160989 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |
| 51446160989 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |
| 51446160989 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |
| 51446160989 | Atomaton Validate PR / validate | `api repos/:repo/compare/5f407e8f9d7a521e77157684fd9bf7bc266beb6d...4b84e4cca0619fd5d4f5b2e67383b73f1e033bd0` | 1 |  |  |
| 51446160989 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |
| 51446160989 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |
| 51446160989 | Atomaton Validate PR / validate | `release download` | 1 |  |  |
