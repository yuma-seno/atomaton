# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-22.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,545 | 0.6% | 33 | 2,965 | 6 | 6.8 |
| Last 30 days | 3,954 | 3.3% | 88 | 5,108 | 9 | 10.0 |
| Last year | 4,754 | 4.1% | 118 | 10,246 | 10 | 11.1 |
| All time | 4,754 | 4.1% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,560 |
| `failed` | 146 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

660 sessions.

**Ran to an end without a report:** 146 of 659 sessions whose last run the core recorded as `completed` — 22.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**434,484,736 tokens** over 882 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92% of that prompt was served from cache**, over the 861 of 882 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 259,952 | 1,040,992 | 4,006,545 | 9,592,390 | 434,484,736 |
| messages per session | 38 | 112 | 242 | 345 | 34,245 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 228 | 34.5% |
| `engineer` | 212 | 32.1% |
| `atomaton` | 156 | 23.6% |
| `architect` | 63 | 9.5% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,796 | 215 | 94 | 4.5% |
| `read` | 2,088 | 86 | 5 | 4.1% |
| `grep` | 1,452 | 137 | 6 | 9.4% |
| `edit` | 701 | 19 | 1 | 2.7% |
| `check_merge_readiness` | 421 | 6 | 1 | 1.4% |
| `create_pr` | 405 | 128 | 3 | 31.6% |
| `commit_and_push` | 364 | 23 | 2 | 6.3% |
| `request_close_issue` | 229 | 2 | 0 | 0.9% |
| `merge_pr` | 188 | 1 | 0 | 0.5% |
| `get_pr` | 170 | 7 | 2 | 4.1% |
| `load_skill` | 169 | 5 | 3 | 3% |
| `create_sub_issue` | 156 | 7 | 2 | 4.5% |
| `get_issue` | 145 | 2 | 0 | 1.4% |
| `search_code` | 140 | 0 | 0 | 0% |
| `write` | 139 | 3 | 0 | 2.2% |
| `merge_base_into_branch` | 135 | 36 | 9 | 26.7% |
| `get_issue_comments` | 131 | 6 | 2 | 4.6% |
| `get_pr_diff` | 118 | 0 | 0 | 0% |
| `get_branch` | 112 | 3 | 0 | 2.7% |
| `search_issues` | 106 | 1 | 0 | 0.9% |
| `launch_sub_agent` | 103 | 10 | 1 | 9.7% |
| `get_job_log` | 102 | 7 | 1 | 6.9% |
| `get_check_runs` | 99 | 3 | 0 | 3% |
| `get_workflow_run` | 95 | 1 | 3 | 1.1% |
| `list_workflow_runs` | 95 | 1 | 0 | 1.1% |
| `delegate` | 81 | 1 | 0 | 1.2% |
| `fetch` | 78 | 1 | 0 | 1.3% |
| `glob` | 74 | 2 | 0 | 2.7% |
| `update_pr` | 66 | 3 | 0 | 4.5% |
| `delegate_readonly_large` | 57 | 0 | 0 | 0% |
| `delegate_readonly` | 44 | 0 | 0 | 0% |
| `list` | 44 | 0 | 0 | 0% |
| `delegate_large` | 37 | 0 | 0 | 0% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `sync_branch` | 20 | 7 | 0 | 35% |
| `reload_environment` | 16 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 5 | 0 | 41.7% |
| `create_root_issue` | 11 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 1 | 0 | 11.1% |
| `render` | 9 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 5 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |
| `publish_draft` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,317 | 69.2% |
| `edit` | 783 | 16.3% |
| `open` | 293 | 6.1% |
| `search` | 274 | 5.7% |
| `verify` | 129 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 85 | 50.3% |
| `japanese` | 70 | 41.4% |
| `invariant-shape` | 6 | 3.6% |
| `reference-repos` | 3 | 1.8% |
| `web-search` | 2 | 1.2% |
| `agent-prompt-surface` | 1 | 0.6% |
| `environment` | 1 | 0.6% |
| `vector-design` | 1 | 0.6% |

## Last 30 days

1,724 sessions.

**Ran to an end without a report:** 468 of 1,684 sessions whose last run the core recorded as `completed` — 27.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,643,266,466 tokens** over 1,924 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 1,903 of 1,924 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,522 | 3,242,947 | 10,378,153 | 35,882,108 | 2,643,266,466 |
| messages per session | 79 | 225 | 340 | 598 | 175,913 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 619 | 35.9% |
| `engineer` | 575 | 33.4% |
| `atomaton` | 449 | 26% |
| `architect` | 73 | 4.2% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 32,708 | 822 | 500 | 2.5% |
| `read` | 19,575 | 221 | 19 | 1.1% |
| `grep` | 10,070 | 235 | 25 | 2.3% |
| `edit` | 5,759 | 141 | 1 | 2.4% |
| `load_skill` | 1,410 | 5 | 3 | 0.4% |
| `fetch` | 1,357 | 97 | 1 | 7.1% |
| `check_merge_readiness` | 1,235 | 16 | 1 | 1.3% |
| `get_pr` | 1,151 | 12 | 4 | 1% |
| `get_issue_comments` | 1,118 | 7 | 3 | 0.6% |
| `get_check_runs` | 1,105 | 40 | 0 | 3.6% |
| `commit_and_push` | 1,100 | 76 | 2 | 6.9% |
| `get_issue` | 971 | 3 | 2 | 0.3% |
| `create_pr` | 909 | 180 | 3 | 19.8% |
| `write` | 744 | 13 | 0 | 1.7% |
| `get_branch` | 658 | 7 | 0 | 1.1% |
| `get_pr_diff` | 613 | 1 | 0 | 0.2% |
| `list` | 603 | 4 | 0 | 0.7% |
| `request_close_issue` | 586 | 6 | 0 | 1% |
| `glob` | 578 | 2 | 1 | 0.3% |
| `merge_pr` | 511 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 463 | 1 | 0 | 0.2% |
| `search_code` | 394 | 0 | 2 | 0% |
| `search_issues` | 369 | 1 | 0 | 0.3% |
| `create_sub_issue` | 299 | 12 | 2 | 4% |
| `update_pr` | 281 | 22 | 0 | 7.8% |
| `list_pr_review_comments` | 248 | 0 | 0 | 0% |
| `merge_base_into_branch` | 217 | 41 | 9 | 18.9% |
| `launch_sub_agent` | 183 | 11 | 1 | 6% |
| `delegate` | 135 | 3 | 0 | 2.2% |
| `list_prs` | 135 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 116 | 33 | 0 | 28.4% |
| `get_job_log` | 102 | 7 | 1 | 6.9% |
| `delegate_readonly` | 96 | 0 | 0 | 0% |
| `get_workflow_run` | 95 | 1 | 3 | 1.1% |
| `list_workflow_runs` | 95 | 1 | 0 | 1.1% |
| `delegate_readonly_large` | 74 | 0 | 0 | 0% |
| `delegate_large` | 66 | 3 | 0 | 4.5% |
| `create_root_issue` | 57 | 1 | 0 | 1.8% |
| `sync_branch` | 55 | 21 | 0 | 38.2% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 16 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 5 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 23,780 | 72.7% |
| `edit` | 3,667 | 11.2% |
| `search` | 2,742 | 8.4% |
| `open` | 1,391 | 4.3% |
| `verify` | 1,128 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 750 | 53.2% |
| `japanese` | 591 | 41.9% |
| `invariant-shape` | 21 | 1.5% |
| `web-search` | 16 | 1.1% |
| `project/conventions` | 11 | 0.8% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,033 sessions.

**Ran to an end without a report:** 524 of 1,980 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,771,874,679 tokens** over 2,322 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,299 of 2,322 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 663,589 | 3,715,983 | 12,553,063 | 73,718,100 | 3,771,874,679 |
| messages per session | 86 | 241 | 402 | 731 | 228,318 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 747 | 36.7% |
| `engineer` | 675 | 33.2% |
| `atomaton` | 529 | 26% |
| `architect` | 74 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 41,103 | 992 | 622 | 2.4% |
| `read` | 25,909 | 254 | 19 | 1% |
| `grep` | 14,945 | 347 | 45 | 2.3% |
| `edit` | 7,944 | 176 | 1 | 2.2% |
| `fetch` | 2,411 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,506 | 21 | 4 | 1.4% |
| `load_skill` | 1,500 | 14 | 3 | 0.9% |
| `get_issue_comments` | 1,476 | 7 | 13 | 0.5% |
| `get_check_runs` | 1,453 | 53 | 0 | 3.6% |
| `check_merge_readiness` | 1,447 | 16 | 1 | 1.1% |
| `get_issue` | 1,336 | 17 | 7 | 1.3% |
| `commit_and_push` | 1,299 | 86 | 2 | 6.6% |
| `create_pr` | 1,082 | 236 | 3 | 21.8% |
| `list` | 990 | 9 | 0 | 0.9% |
| `write` | 944 | 15 | 0 | 1.6% |
| `glob` | 902 | 3 | 2 | 0.3% |
| `get_branch` | 867 | 7 | 0 | 0.8% |
| `get_pr_diff` | 753 | 4 | 0 | 0.5% |
| `request_close_issue` | 691 | 7 | 0 | 1% |
| `merge_pr` | 578 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 548 | 1 | 0 | 0.2% |
| `search_issues` | 501 | 1 | 3 | 0.2% |
| `search_code` | 446 | 0 | 2 | 0% |
| `create_sub_issue` | 321 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 281 | 22 | 0 | 7.8% |
| `merge_base_into_branch` | 221 | 41 | 9 | 18.6% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `launch_sub_agent` | 209 | 13 | 1 | 6.2% |
| `list_prs` | 202 | 0 | 4 | 0% |
| `delegate` | 164 | 3 | 0 | 1.8% |
| `search_remote_code` | 163 | 50 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_job_log` | 102 | 7 | 1 | 6.9% |
| `get_workflow_run` | 95 | 1 | 3 | 1.1% |
| `list_workflow_runs` | 95 | 1 | 0 | 1.1% |
| `create_root_issue` | 91 | 2 | 0 | 2.2% |
| `delegate_readonly_large` | 81 | 0 | 3 | 0% |
| `delegate_large` | 74 | 3 | 0 | 4.1% |
| `sync_branch` | 71 | 28 | 0 | 39.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 17 | 0 | 0 | 0% |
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
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 5 | 0 | 1 | 0% |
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
| `other` | 30,484 | 74.2% |
| `edit` | 4,323 | 10.5% |
| `search` | 3,269 | 8% |
| `open` | 1,657 | 4% |
| `verify` | 1,370 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 750 | 43.9% |
| `japanese` | 591 | 34.6% |
| `project/conventions` | 241 | 14.1% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 21 | 1.2% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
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

2,152 sessions.

**Ran to an end without a report:** 524 of 1,980 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 119 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,771,874,679 tokens** over 2,322 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,299 of 2,322 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 663,589 | 3,715,983 | 12,553,063 | 73,718,100 | 3,771,874,679 |
| messages per session | 80 | 236 | 401 | 731 | 228,818 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 760 | 35.3% |
| `reviewer` | 756 | 35.1% |
| `atomaton` | 553 | 25.7% |
| `architect` | 74 | 3.4% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 41,103 | 992 | 622 | 2.4% |
| `read` | 25,909 | 254 | 19 | 1% |
| `grep` | 14,945 | 347 | 45 | 2.3% |
| `edit` | 7,944 | 176 | 1 | 2.2% |
| `fetch` | 2,411 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,506 | 21 | 4 | 1.4% |
| `load_skill` | 1,500 | 14 | 3 | 0.9% |
| `get_issue_comments` | 1,476 | 7 | 13 | 0.5% |
| `get_check_runs` | 1,453 | 53 | 0 | 3.6% |
| `check_merge_readiness` | 1,447 | 16 | 1 | 1.1% |
| `get_issue` | 1,336 | 17 | 7 | 1.3% |
| `commit_and_push` | 1,299 | 86 | 2 | 6.6% |
| `create_pr` | 1,082 | 236 | 3 | 21.8% |
| `list` | 990 | 9 | 0 | 0.9% |
| `write` | 944 | 15 | 0 | 1.6% |
| `glob` | 902 | 3 | 2 | 0.3% |
| `get_branch` | 867 | 7 | 0 | 0.8% |
| `get_pr_diff` | 753 | 4 | 0 | 0.5% |
| `request_close_issue` | 691 | 7 | 0 | 1% |
| `merge_pr` | 578 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 548 | 1 | 0 | 0.2% |
| `search_issues` | 501 | 1 | 3 | 0.2% |
| `search_code` | 446 | 0 | 2 | 0% |
| `create_sub_issue` | 321 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 281 | 22 | 0 | 7.8% |
| `merge_base_into_branch` | 221 | 41 | 9 | 18.6% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `launch_sub_agent` | 209 | 13 | 1 | 6.2% |
| `list_prs` | 202 | 0 | 4 | 0% |
| `delegate` | 164 | 3 | 0 | 1.8% |
| `search_remote_code` | 163 | 50 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_job_log` | 102 | 7 | 1 | 6.9% |
| `get_workflow_run` | 95 | 1 | 3 | 1.1% |
| `list_workflow_runs` | 95 | 1 | 0 | 1.1% |
| `create_root_issue` | 91 | 2 | 0 | 2.2% |
| `delegate_readonly_large` | 81 | 0 | 3 | 0% |
| `delegate_large` | 74 | 3 | 0 | 4.1% |
| `sync_branch` | 71 | 28 | 0 | 39.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 17 | 0 | 0 | 0% |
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
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 5 | 0 | 1 | 0% |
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
| `other` | 30,484 | 74.2% |
| `edit` | 4,323 | 10.5% |
| `search` | 3,269 | 8% |
| `open` | 1,657 | 4% |
| `verify` | 1,370 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 750 | 43.9% |
| `japanese` | 591 | 34.6% |
| `project/conventions` | 241 | 14.1% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 21 | 1.2% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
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
| **Atomaton Runner** | (all) | 2497 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 950 |
| Atomaton Runner | `api graphql` | 926 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 170 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 136 |
| Atomaton Runner | `run list` | 84 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 29 |
| Atomaton Runner | `pr view` | 22 |
| Atomaton Runner | `api rate_limit` | 16 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 16 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 16 |
| Atomaton Runner | `label create` | 16 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 13 |
| Atomaton Runner | `api repos/:repo/pulls` | 12 |
| Atomaton Runner | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 10 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 9 |
| Atomaton Runner | `api repos/:repo/collaborators` | 8 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 8 |
| Atomaton Runner | `pr list` | 8 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 4 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...ccfb3ca57adb38bd521fa35e0417d0d29bcc8946` | 4 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Runner | `workflow run` | 4 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 3 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2035` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2037` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2042` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2043` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| **Atomaton Manual Comment** | (all) | 1104 |
| Atomaton Manual Comment | `api graphql` | 401 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts/:n/zip` | 341 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 113 |
| Atomaton Manual Comment | `run list` | 66 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 62 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 36 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 10 |
| Atomaton Manual Comment | `pr list` | 10 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 7 |
| Atomaton Manual Comment | `label create` | 7 |
| Atomaton Manual Comment | `api rate_limit` | 6 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 6 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 4 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 4 |
| Atomaton Manual Comment | `workflow run` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments` | 3 |
| Atomaton Manual Comment | `issue comment` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2035` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2037` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 1 |
| **Atomaton Patrol** | (all) | 975 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 446 |
| Atomaton Patrol | `api graphql` | 388 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 57 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 18 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `run list` | 8 |
| Atomaton Patrol | `api rate_limit` | 6 |
| Atomaton Patrol | `pr view` | 6 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 5 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Patrol | `label create` | 3 |
| Atomaton Patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/3cd75a6f5631359c9c320dbc708ff5eefc5d2467/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...3cd75a6f5631359c9c320dbc708ff5eefc5d2467` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Check** | (all) | 673 |
| Atomaton Check | `run list` | 244 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 177 |
| Atomaton Check | `api graphql` | 54 |
| Atomaton Check | `issue list` | 40 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 36 |
| Atomaton Check | `api repos/:repo/issues/:n` | 36 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 16 |
| Atomaton Check | `pr list` | 16 |
| Atomaton Check | `api repos/:repo/collaborators` | 14 |
| Atomaton Check | `issue create` | 12 |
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
| **Atomaton Validate PR** | (all) | 422 |
| Atomaton Validate PR | `release download` | 180 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 157 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 19 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 16 |
| Atomaton Validate PR | `pr view` | 14 |
| Atomaton Validate PR | `api graphql` | 6 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 6 |
| Atomaton Validate PR | `workflow run` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/bc42d7f43563aca436356b383559d0a09801d90a...ccfb3ca57adb38bd521fa35e0417d0d29bcc8946` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/3cd75a6f5631359c9c320dbc708ff5eefc5d2467/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/6624e587d462718a567691402584e23e5aba37e5/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/dbd366931ef252d0efc83a32df469359ffe7e98e...6624e587d462718a567691402584e23e5aba37e5` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/releases` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| Atomaton Validate PR | `issue list` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| **Atomaton Run Watch** | (all) | 367 |
| Atomaton Run Watch | `api graphql` | 144 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 94 |
| Atomaton Run Watch | `run list` | 56 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 32 |
| Atomaton Run Watch | `api rate_limit` | 16 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 7 |
| Atomaton Run Watch | `label create` | 7 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Run Watch | `pr view` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| **Atomaton Update** | (all) | 298 |
| Atomaton Update | `release download` | 176 |
| Atomaton Update | `pr view` | 104 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/actions/runs` | 1 |
| Atomaton Update | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Update | `api repos/:repo/commits/6624e587d462718a567691402584e23e5aba37e5/check-runs` | 1 |
| Atomaton Update | `api repos/:repo/compare/main...6624e587d462718a567691402584e23e5aba37e5` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Update | `api user` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr checks` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr merge` | 1 |
| **Atomaton PR Closed** | (all) | 8 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 2 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/6624e587d462718a567691402584e23e5aba37e5/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy** | (all) | 4 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/dbd366931ef252d0efc83a32df469359ffe7e98e...11ff9c88f6dd1d1bf806232502fafeb3053ce865` | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 6351 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 08:00 | 8 | 2048 | Atomaton Patrol: 939, Atomaton Runner: 621, Atomaton Validate PR: 149, Atomaton Check: 337, Atomaton New Release: 2 |
| 2026-12-22 09:00 | 3 | 920 | Atomaton Patrol: 918, Atomaton New Release: 2 |
| 2026-12-22 10:00 | 3 | 920 | Atomaton Patrol: 918, Atomaton New Release: 2 |
| 2026-12-22 11:00 | 3 | 920 | Atomaton Patrol: 918, Atomaton New Release: 2 |
| 2026-12-22 12:00 | 31 | 4410 | Atomaton Check: 673, Atomaton Run Watch: 179, Atomaton Validate PR: 400, Atomaton Patrol: 929, Atomaton Manual Comment: 986, Atomaton Runner: 897, Atomaton Deploy: 22, Atomaton PR Closed: 16, Atomaton Update: 298, Atomaton Deploy Entry: 2, Atomaton PR Entry: 6, Atomaton New Release: 2 |
| 2026-12-22 13:00 | 22 | 2461 | Atomaton Check: 0, Atomaton Manual Comment: 123, Atomaton Validate PR: 26, Atomaton New Release: 2, Atomaton Run Watch: 205, Atomaton Runner: 1600, Atomaton Patrol: 505 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51002471706#1** |  |  | 105 |  |
| 51002471706 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 87 |  |
| 51002471706 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 3 |  |
| 51002471706 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51002471706 | Atomaton Validate PR / validate | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 2 |  |
| 51002471706 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51002471706 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |
| 51002471706 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51002471706 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51002471706 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51002471706 | Atomaton Validate PR / validate | `label create` | 1 |  |
| 51002471706 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| 51002471706 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51006535094#1** |  |  | 309 | 151 |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 107 |  |
| 51006535094 | Atomaton Runner / run | `api graphql` | 105 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |
| 51006535094 | Atomaton Runner / run | `run list` | 12 |  |
| 51006535094 | Atomaton Runner / run | `pr view` | 11 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 5 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51006535094 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/compare/main...ccfb3ca57adb38bd521fa35e0417d0d29bcc8946` | 2 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51006535094 | Atomaton Runner / run | `label create` | 2 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51006535094 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51006535094 | Atomaton Runner / run | `pr list` | 1 |  |
| **51003541007#1** |  |  | 277 | 133 |
| 51003541007 | Atomaton Runner / run | `api graphql` | 116 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 97 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51003541007 | Atomaton Runner / run | `run list` | 12 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51003541007 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51003541007 | Atomaton Runner / run | `label create` | 2 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2035` | 1 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51003541007 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51003541007 | Atomaton Runner / run | `pr list` | 1 |  |
| **51002776762#1** |  |  | 336 |  |
| 51002776762 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 51002776762 | Atomaton Check / checks-w1 | `issue list` | 20 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51002776762 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51002776762 | Atomaton Check / checks-w1 | `issue create` | 6 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51002776762 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51002776762 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51002776762 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51002776762 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| **51001928526#1** |  |  | 279 | 772 |
| 51001928526 | Atomaton Runner / run | `api graphql` | 117 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 91 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |
| 51001928526 | Atomaton Runner / run | `run list` | 12 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51001928526 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51001928526 | Atomaton Runner / run | `label create` | 2 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2035` | 1 |  |
| 51001928526 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51001928526 | Atomaton Runner / run | `pr list` | 1 |  |
| 51001928526 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51002379379#1** |  |  | 351 | 652 |
| 51002379379 | Atomaton Runner / run | `api graphql` | 159 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 93 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 50 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51002379379 | Atomaton Runner / run | `run list` | 12 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51002379379 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51002379379 | Atomaton Runner / run | `label create` | 2 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51002379379 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51002379379 | Atomaton Runner / run | `pr list` | 1 |  |
| **51002328590#1** |  |  | 17 |  |
| 51002328590 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51002328590 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |
| 51002328590 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 1 |  |
| 51002328590 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |
| 51002328590 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |
| 51002328590 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |
| 51002328590 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51002328590 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51002328590 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/5eed3b7a5c9956bcb6b358463618e1630e2689c6/check-runs` | 1 |  |
| 51002328590 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51002328590 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |
| 51002328590 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |
| **51001284205#1** |  |  | 266 | 318 |
| 51001284205 | Atomaton Runner / run | `api graphql` | 93 |  |
| 51001284205 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 80 |  |
| 51001284205 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51001284205 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |
| 51001284205 | Atomaton Runner / run | `pr view` | 12 |  |
| 51001284205 | Atomaton Runner / run | `run list` | 12 |  |
| 51001284205 | Atomaton Runner / run | `api repos/:repo/commits/5eed3b7a5c9956bcb6b358463618e1630e2689c6/check-runs` | 6 |  |
| 51001284205 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 6 |  |
| 51001284205 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51001284205 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51001284205 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51001284205 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51001284205 | Atomaton Runner / run | `api repos/:repo/compare/main...5eed3b7a5c9956bcb6b358463618e1630e2689c6` | 2 |  |
| 51001284205 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51001284205 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51001284205 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51001284205 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51001284205 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51001284205 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51001284205 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51001284205 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51001284205 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51001284205 | Atomaton Runner / run | `label create` | 1 |  |
| 51001284205 | Atomaton Runner / run | `pr list` | 1 |  |
| **51002780377#1** |  |  | 129 |  |
| 51002780377 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 107 |  |
| 51002780377 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51002780377 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |
| 51002780377 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51002780377 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51002780377 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51002780377 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51002780377 | Atomaton Validate PR / validate | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 1 |  |
| 51002780377 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51002780377 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51000862060#1** |  |  | 296 | 319 |
| 51000862060 | Atomaton Manual Comment / run | `api graphql` | 132 |  |
| 51000862060 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts/:n/zip` | 74 |  |
| 51000862060 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 37 |  |
| 51000862060 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 13 |  |
| 51000862060 | Atomaton Manual Comment / run | `run list` | 8 |  |
| 51000862060 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51000862060 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |
| 51000862060 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51000862060 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51000862060 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51000862060 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51000862060 | Atomaton Manual Comment / run | `label create` | 2 |  |
| 51000862060 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |
| 51000862060 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |  |
| 51000862060 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments` | 1 |  |
| 51000862060 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51000862060 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51000862060 | Atomaton Manual Comment / run | `pr list` | 1 |  |
| 51000862060 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51000862060 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51000862060 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51000862060 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51000862060 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| **51002331023#1** |  |  | 1 |  |
| 51002331023 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |
| **51001973261#1** |  |  | 271 | 756 |
| 51001973261 | Atomaton Runner / run | `api graphql` | 116 |  |
| 51001973261 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 91 |  |
| 51001973261 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |
| 51001973261 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51001973261 | Atomaton Runner / run | `run list` | 12 |  |
| 51001973261 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51001973261 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51001973261 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51001973261 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |  |
| 51001973261 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51001973261 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51001973261 | Atomaton Runner / run | `label create` | 2 |  |
| 51001973261 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51001973261 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51001973261 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2037` | 1 |  |
| 51001973261 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51001973261 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51001973261 | Atomaton Runner / run | `pr list` | 1 |  |
| **51002704069#1** |  |  | 78 | 21 |
| 51002704069 | Atomaton Run Watch / watch | `api graphql` | 38 |  |
| 51002704069 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 23 |  |
| 51002704069 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51002704069 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51002704069 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51002704069 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51002704069 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51002704069 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51002362518#1** |  |  | 4 |  |
| 51002362518 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| 51002362518 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/7d5dbd1a6e9fbc7aa9b2997c8c7793250bbd08eb...bc42d7f43563aca436356b383559d0a09801d90a` | 1 |  |
| 51002362518 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| 51002362518 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |
| **51001951877#1** |  |  | 253 | 665 |
| 51001951877 | Atomaton Runner / run | `api graphql` | 109 |  |
| 51001951877 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 90 |  |
| 51001951877 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51001951877 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 12 |  |
| 51001951877 | Atomaton Runner / run | `run list` | 8 |  |
| 51001951877 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51001951877 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51001951877 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51001951877 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |  |
| 51001951877 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51001951877 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51001951877 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2036` | 1 |  |
| 51001951877 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51001951877 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51001951877 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51001951877 | Atomaton Runner / run | `label create` | 1 |  |
| 51001951877 | Atomaton Runner / run | `pr list` | 1 |  |
| **51001905127#1** |  |  | 256 | 782 |
| 51001905127 | Atomaton Runner / run | `api graphql` | 109 |  |
| 51001905127 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 91 |  |
| 51001905127 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |
| 51001905127 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 12 |  |
| 51001905127 | Atomaton Runner / run | `run list` | 8 |  |
| 51001905127 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51001905127 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51001905127 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 2 |  |
| 51001905127 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51001905127 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |  |
| 51001905127 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51001905127 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51001905127 | Atomaton Runner / run | `label create` | 2 |  |
| 51001905127 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51001905127 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2034` | 1 |  |
| 51001905127 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51001905127 | Atomaton Runner / run | `pr list` | 1 |  |
| **50998017123#1** |  |  | 336 |  |
| 50998017123 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 50998017123 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 50998017123 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 50998017123 | Atomaton Check / checks-w1 | `issue list` | 20 |  |
| 50998017123 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 50998017123 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 50998017123 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 50998017123 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 50998017123 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 50998017123 | Atomaton Check / checks-w1 | `issue create` | 6 |  |
| 50998017123 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 50998017123 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 50998017123 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 50998017123 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 50998017123 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 50998017123 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 50998017123 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 50998017123 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 50998017123 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 50998017123 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 50998017123 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| **51000814954#1** |  |  | 15 |  |
| 51000814954 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51000814954 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51000814954 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51000814954 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51000814954 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51000814954 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51000814954 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51000814954 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **50998457776#1** |  |  | 88 |  |
| 50998457776 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 59 |  |
| 50998457776 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |
| 50998457776 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 50998457776 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 50998457776 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 50998457776 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 50998457776 | Atomaton Validate PR / validate | `api repos/:repo/commits/5eed3b7a5c9956bcb6b358463618e1630e2689c6/check-runs` | 2 |  |
| 50998457776 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |
| 50998457776 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 50998457776 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 50998457776 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |
| 50998457776 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 50998457776 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |
| 50998457776 | Atomaton Validate PR / validate | `label create` | 1 |  |
| **51000928095#1** |  |  | 415 | 35 |
| 51000928095 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 187 |  |
| 51000928095 | Atomaton Patrol / patrol | `api graphql` | 166 |  |
| 51000928095 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 24 |  |
| 51000928095 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 5 |  |
| 51000928095 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51000928095 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51000928095 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51000928095 | Atomaton Patrol / patrol | `pr view` | 3 |  |
| 51000928095 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 2 |  |
| 51000928095 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51000928095 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51000928095 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |  |
| 51000928095 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51000928095 | Atomaton Patrol / patrol | `label create` | 2 |  |
| 51000928095 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51000928095 | Atomaton Patrol / patrol | `api repos/:repo/commits/5eed3b7a5c9956bcb6b358463618e1630e2689c6/check-runs` | 1 |  |
| 51000928095 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 51000928095 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 51000928095 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51000928095 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| 51000928095 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 1 |  |
