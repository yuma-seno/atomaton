# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,244 | 2.1% | 45 | 4,724 | 6 | 8.0 |
| Last 30 days | 4,835 | 3.3% | 93 | 5,108 | 9 | 10.0 |
| Last year | 5,669 | 4.1% | 114 | 10,246 | 9 | 11.0 |
| All time | 5,669 | 4.1% | 114 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,437 |
| `failed` | 179 |
| `stopped` | 37 |
| `context_limit` | 16 |

## Last 7 days

834 sessions.

**Ran to an end without a report:** 195 of 823 sessions whose last run the core recorded as `completed` — 23.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**742,188,054 tokens** over 1,243 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the 1,221 of 1,243 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 355,083 | 1,323,135 | 3,600,761 | 9,592,390 | 742,188,054 |
| messages per session | 52 | 146 | 279 | 345 | 57,805 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 283 | 33.9% |
| `reviewer` | 280 | 33.6% |
| `atomaton` | 202 | 24.2% |
| `architect` | 69 | 8.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,659 | 335 | 119 | 4.4% |
| `read` | 4,167 | 102 | 3 | 2.4% |
| `grep` | 2,730 | 220 | 7 | 8.1% |
| `check_merge_readiness` | 881 | 43 | 1 | 4.9% |
| `edit` | 716 | 17 | 0 | 2.4% |
| `get_issue_comments` | 601 | 17 | 1 | 2.8% |
| `commit_and_push` | 579 | 65 | 1 | 11.2% |
| `load_skill` | 551 | 14 | 1 | 2.5% |
| `create_pr` | 471 | 133 | 2 | 28.2% |
| `merge_base_into_branch` | 397 | 68 | 9 | 17.1% |
| `get_issue` | 391 | 4 | 0 | 1% |
| `list_workflow_runs` | 370 | 19 | 0 | 5.1% |
| `get_pr` | 341 | 8 | 1 | 2.3% |
| `get_pr_diff` | 318 | 2 | 0 | 0.6% |
| `search_issues` | 277 | 0 | 0 | 0% |
| `request_close_issue` | 247 | 4 | 0 | 1.6% |
| `get_workflow_run` | 244 | 9 | 3 | 3.7% |
| `delegate` | 239 | 1 | 0 | 0.4% |
| `get_job_log` | 238 | 10 | 1 | 4.2% |
| `merge_pr` | 193 | 2 | 0 | 1% |
| `get_check_runs` | 192 | 12 | 0 | 6.3% |
| `fetch` | 174 | 7 | 0 | 4% |
| `get_branch` | 171 | 5 | 1 | 2.9% |
| `write` | 152 | 3 | 0 | 2% |
| `search_code` | 149 | 0 | 0 | 0% |
| `create_sub_issue` | 146 | 7 | 1 | 4.8% |
| `update_pr` | 144 | 6 | 0 | 4.2% |
| `glob` | 115 | 3 | 0 | 2.6% |
| `launch_sub_agent` | 100 | 15 | 1 | 15% |
| `create_root_issue` | 86 | 0 | 0 | 0% |
| `delegate_large` | 80 | 0 | 0 | 0% |
| `delegate_readonly_large` | 75 | 0 | 0 | 0% |
| `list` | 65 | 3 | 0 | 4.6% |
| `list_prs` | 58 | 0 | 0 | 0% |
| `get_pr_reviews` | 50 | 0 | 0 | 0% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 24 | 3 | 0 | 12.5% |
| `list_issues` | 16 | 0 | 0 | 0% |
| `search_remote_code` | 11 | 4 | 0 | 36.4% |
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `get_issue_family` | 3 | 0 | 0 | 0% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,196 | 67.8% |
| `edit` | 1,269 | 16.6% |
| `open` | 599 | 7.8% |
| `search` | 398 | 5.2% |
| `verify` | 197 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 348 | 63.2% |
| `conventions` | 172 | 31.2% |
| `invariant-shape` | 22 | 4% |
| `reference-repos` | 4 | 0.7% |
| `screenshot` | 2 | 0.4% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

1,979 sessions.

**Ran to an end without a report:** 522 of 1,929 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,995,301,648 tokens** over 2,388 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.7% of that prompt was served from cache**, over the 2,364 of 2,388 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,200 | 2,879,093 | 9,337,047 | 35,882,108 | 2,995,301,648 |
| messages per session | 82 | 223 | 340 | 598 | 203,569 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 699 | 35.3% |
| `engineer` | 668 | 33.8% |
| `atomaton` | 518 | 26.2% |
| `architect` | 86 | 4.3% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,255 | 982 | 550 | 2.7% |
| `read` | 21,775 | 247 | 20 | 1.1% |
| `grep` | 11,378 | 327 | 26 | 2.9% |
| `edit` | 5,836 | 141 | 1 | 2.4% |
| `load_skill` | 1,811 | 15 | 3 | 0.8% |
| `check_merge_readiness` | 1,737 | 53 | 1 | 3.1% |
| `get_issue_comments` | 1,618 | 18 | 3 | 1.1% |
| `fetch` | 1,487 | 103 | 1 | 6.9% |
| `commit_and_push` | 1,358 | 122 | 2 | 9% |
| `get_pr` | 1,342 | 14 | 4 | 1% |
| `get_issue` | 1,234 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,219 | 51 | 0 | 4.2% |
| `create_pr` | 1,020 | 196 | 3 | 19.2% |
| `get_pr_diff` | 831 | 3 | 0 | 0.4% |
| `write` | 814 | 13 | 0 | 1.6% |
| `get_branch` | 744 | 9 | 1 | 1.2% |
| `request_close_issue` | 632 | 8 | 0 | 1.3% |
| `glob` | 628 | 3 | 1 | 0.5% |
| `list` | 627 | 7 | 0 | 1.1% |
| `search_issues` | 547 | 1 | 0 | 0.2% |
| `merge_pr` | 534 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 499 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 490 | 80 | 9 | 16.3% |
| `search_code` | 417 | 0 | 2 | 0% |
| `list_workflow_runs` | 370 | 19 | 0 | 5.1% |
| `update_pr` | 370 | 26 | 0 | 7% |
| `create_sub_issue` | 319 | 12 | 2 | 3.8% |
| `delegate` | 302 | 3 | 0 | 1% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `get_workflow_run` | 244 | 9 | 3 | 3.7% |
| `get_job_log` | 238 | 10 | 1 | 4.2% |
| `launch_sub_agent` | 204 | 17 | 1 | 8.3% |
| `list_prs` | 177 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `create_root_issue` | 132 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
| `delegate_large` | 114 | 3 | 0 | 2.6% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate_readonly_large` | 103 | 0 | 0 | 0% |
| `sync_branch` | 68 | 22 | 0 | 32.4% |
| `list_issues` | 47 | 2 | 0 | 4.3% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 9 | 0 | 1 | 0% |
| `read_public_thread` | 8 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `get_issue_family` | 3 | 0 | 0 | 0% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 26,073 | 71.9% |
| `edit` | 4,258 | 11.7% |
| `search` | 2,941 | 8.1% |
| `open` | 1,772 | 4.9% |
| `verify` | 1,211 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 877 | 48.4% |
| `conventions` | 855 | 47.2% |
| `invariant-shape` | 38 | 2.1% |
| `web-search` | 16 | 0.9% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `screenshot` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,302 sessions.

**Ran to an end without a report:** 584 of 2,239 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,129,746,740 tokens** over 2,797 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,771 of 2,797 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 636,598 | 3,293,604 | 11,546,188 | 73,718,100 | 4,129,746,740 |
| messages per session | 87 | 235 | 398 | 731 | 257,130 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 834 | 36.2% |
| `engineer` | 775 | 33.7% |
| `atomaton` | 598 | 26% |
| `architect` | 87 | 3.8% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,832 | 1,154 | 673 | 2.6% |
| `read` | 28,267 | 281 | 20 | 1% |
| `grep` | 16,359 | 439 | 46 | 2.7% |
| `edit` | 8,069 | 179 | 1 | 2.2% |
| `fetch` | 2,548 | 201 | 1 | 7.9% |
| `get_issue_comments` | 1,980 | 18 | 13 | 0.9% |
| `check_merge_readiness` | 1,959 | 53 | 1 | 2.7% |
| `load_skill` | 1,912 | 24 | 3 | 1.3% |
| `get_pr` | 1,707 | 23 | 4 | 1.3% |
| `get_issue` | 1,601 | 19 | 7 | 1.2% |
| `get_check_runs` | 1,574 | 64 | 0 | 4.1% |
| `commit_and_push` | 1,566 | 132 | 2 | 8.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,202 | 254 | 3 | 21.1% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,019 | 15 | 0 | 1.5% |
| `get_pr_diff` | 974 | 6 | 0 | 0.6% |
| `glob` | 960 | 4 | 2 | 0.4% |
| `get_branch` | 957 | 9 | 1 | 0.9% |
| `request_close_issue` | 744 | 9 | 0 | 1.2% |
| `search_issues` | 681 | 1 | 3 | 0.1% |
| `merge_pr` | 605 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 495 | 80 | 9 | 16.2% |
| `search_code` | 469 | 0 | 2 | 0% |
| `list_workflow_runs` | 370 | 19 | 0 | 5.1% |
| `update_pr` | 370 | 26 | 0 | 7% |
| `create_sub_issue` | 341 | 12 | 2 | 3.5% |
| `delegate` | 331 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 245 | 0 | 4 | 0% |
| `get_workflow_run` | 244 | 9 | 3 | 3.7% |
| `get_job_log` | 238 | 10 | 1 | 4.2% |
| `launch_sub_agent` | 230 | 19 | 1 | 8.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 167 | 2 | 0 | 1.2% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 122 | 3 | 0 | 2.5% |
| `delegate_readonly_large` | 110 | 0 | 3 | 0% |
| `sync_branch` | 84 | 29 | 0 | 34.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 64 | 2 | 0 | 3.1% |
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
| `get_issue_family` | 3 | 0 | 0 | 0% |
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
| `other` | 32,920 | 73.4% |
| `edit` | 4,931 | 11% |
| `search` | 3,478 | 7.8% |
| `open` | 2,045 | 4.6% |
| `verify` | 1,458 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 877 | 41.3% |
| `conventions` | 855 | 40.3% |
| `project/conventions` | 241 | 11.4% |
| `invariant-shape` | 38 | 1.8% |
| `writing/japanese` | 33 | 1.6% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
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

2,430 sessions.

**Ran to an end without a report:** 584 of 2,239 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 128 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,129,746,740 tokens** over 2,797 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,771 of 2,797 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 636,598 | 3,293,604 | 11,546,188 | 73,718,100 | 4,129,746,740 |
| messages per session | 82 | 233 | 397 | 731 | 257,691 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 867 | 35.7% |
| `reviewer` | 845 | 34.8% |
| `atomaton` | 622 | 25.6% |
| `architect` | 87 | 3.6% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 44,832 | 1,154 | 673 | 2.6% |
| `read` | 28,267 | 281 | 20 | 1% |
| `grep` | 16,359 | 439 | 46 | 2.7% |
| `edit` | 8,069 | 179 | 1 | 2.2% |
| `fetch` | 2,548 | 201 | 1 | 7.9% |
| `get_issue_comments` | 1,980 | 18 | 13 | 0.9% |
| `check_merge_readiness` | 1,959 | 53 | 1 | 2.7% |
| `load_skill` | 1,912 | 24 | 3 | 1.3% |
| `get_pr` | 1,707 | 23 | 4 | 1.3% |
| `get_issue` | 1,601 | 19 | 7 | 1.2% |
| `get_check_runs` | 1,574 | 64 | 0 | 4.1% |
| `commit_and_push` | 1,566 | 132 | 2 | 8.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,202 | 254 | 3 | 21.1% |
| `list` | 1,019 | 12 | 0 | 1.2% |
| `write` | 1,019 | 15 | 0 | 1.5% |
| `get_pr_diff` | 974 | 6 | 0 | 0.6% |
| `glob` | 960 | 4 | 2 | 0.4% |
| `get_branch` | 957 | 9 | 1 | 0.9% |
| `request_close_issue` | 744 | 9 | 0 | 1.2% |
| `search_issues` | 681 | 1 | 3 | 0.1% |
| `merge_pr` | 605 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 495 | 80 | 9 | 16.2% |
| `search_code` | 469 | 0 | 2 | 0% |
| `list_workflow_runs` | 370 | 19 | 0 | 5.1% |
| `update_pr` | 370 | 26 | 0 | 7% |
| `create_sub_issue` | 341 | 12 | 2 | 3.5% |
| `delegate` | 331 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 245 | 0 | 4 | 0% |
| `get_workflow_run` | 244 | 9 | 3 | 3.7% |
| `get_job_log` | 238 | 10 | 1 | 4.2% |
| `launch_sub_agent` | 230 | 19 | 1 | 8.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 167 | 2 | 0 | 1.2% |
| `search_remote_code` | 166 | 51 | 0 | 30.7% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 122 | 3 | 0 | 2.5% |
| `delegate_readonly_large` | 110 | 0 | 3 | 0% |
| `sync_branch` | 84 | 29 | 0 | 34.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 64 | 2 | 0 | 3.1% |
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
| `get_issue_family` | 3 | 0 | 0 | 0% |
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
| `other` | 32,920 | 73.4% |
| `edit` | 4,931 | 11% |
| `search` | 3,478 | 7.8% |
| `open` | 2,045 | 4.6% |
| `verify` | 1,458 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 877 | 41.3% |
| `conventions` | 855 | 40.3% |
| `project/conventions` | 241 | 11.4% |
| `invariant-shape` | 38 | 1.8% |
| `writing/japanese` | 33 | 1.6% |
| `web-search` | 16 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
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
| 2026-12-23 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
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
| **Atomaton Check** | (all) | 4995 |
| Atomaton Check | `run list` | 1783 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1240 |
| Atomaton Check | `api graphql` | 489 |
| Atomaton Check | `api repos/:repo/issues/:n` | 304 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 260 |
| Atomaton Check | `issue list` | 252 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 100 |
| Atomaton Check | `pr list` | 96 |
| Atomaton Check | `api repos/:repo/collaborators` | 84 |
| Atomaton Check | `issue create` | 84 |
| Atomaton Check | `workflow run` | 35 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 33 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 24 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 24 |
| Atomaton Check | `pr view` | 24 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 12 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 12 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 12 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 12 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 12 |
| Atomaton Check | `issue close` | 12 |
| Atomaton Check | `issue comment` | 12 |
| Atomaton Check | `api rate_limit` | 11 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 11 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 11 |
| Atomaton Check | `release download` | 11 |
| Atomaton Check | `api user` | 9 |
| Atomaton Check | `api repos/:repo/commits/0038fc72a2bb764f03e797ed5aeb7072b6519f93/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/50d019962b24d018966d909cbbf7eb420781c376/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/6b8c864bd121d7989fabc646ac7671957509596a/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/77d785560fff0ef4c0b3fd10b90014046f38fcb6/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/84e831da6ca61bc345a0e0bbb52df74d69c3631e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/8b73c56b20f23da717cd343c913f6d7658cbb02f/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/9c68730e988a8129aab4e865b316306f757cd653/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/a2febb7d62303d4c9901ab8f2a86c8561d26cf68/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ad4c5795017fe88cb2c1ea48accc48dde2edefdd/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/dad64d855920153987c6b76bf4f3e3b1214292b2/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/e4cb7a79c54442d5564466f1d5f721ab78fc95f6/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ed13082095ec45f9c3ebec9f9330d592ec1e690f/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/f7b166fa5263c0be9ade85e8f1d14284fd9a00d3/check-runs` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 3720 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 3449 |
| Atomaton Sub-Issue Closed | `api graphql` | 144 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 68 |
| Atomaton Sub-Issue Closed | `pr list` | 25 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 14 |
| Atomaton Sub-Issue Closed | `issue comment` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1759` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1886` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1957` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2053` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2054` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2071` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2072` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2073` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2095` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2102` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2140` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2167` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2178` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2203` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2204` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2211` | 1 |
| **Atomaton Runner** | (all) | 2416 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 678 |
| Atomaton Runner | `api graphql` | 361 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 290 |
| Atomaton Runner | `run list` | 252 |
| Atomaton Runner | `pr view` | 155 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 63 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 54 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 52 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 46 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 39 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 39 |
| Atomaton Runner | `api rate_limit` | 38 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 32 |
| Atomaton Runner | `pr list` | 28 |
| Atomaton Runner | `api repos/:repo/collaborators` | 21 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 19 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 19 |
| Atomaton Runner | `workflow run` | 18 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 15 |
| Atomaton Runner | `label create` | 15 |
| Atomaton Runner | `issue view` | 14 |
| Atomaton Runner | `api repos/:repo/commits/84e831da6ca61bc345a0e0bbb52df74d69c3631e/check-runs` | 11 |
| Atomaton Runner | `api repos/:repo/commits/0038fc72a2bb764f03e797ed5aeb7072b6519f93/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/e4cb7a79c54442d5564466f1d5f721ab78fc95f6/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/commits/f7b166fa5263c0be9ade85e8f1d14284fd9a00d3/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 8 |
| Atomaton Runner | `api repos/:repo/commits/51cff499944af257b0044b7feac3df6e94750d53/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/compare/main...84e831da6ca61bc345a0e0bbb52df74d69c3631e` | 7 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 7 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2183` | 7 |
| Atomaton Runner | `api repos/:repo/commits/ed13082095ec45f9c3ebec9f9330d592ec1e690f/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/1e12b8f2226e539a13b2820afe4e4665dd674ba5/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/6b8c864bd121d7989fabc646ac7671957509596a/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...e4cb7a79c54442d5564466f1d5f721ab78fc95f6` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...f7b166fa5263c0be9ade85e8f1d14284fd9a00d3` | 5 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-1872` | 5 |
| Atomaton Runner | `issue comment` | 5 |
| Atomaton Runner | `api repos/:repo/commits/dad64d855920153987c6b76bf4f3e3b1214292b2/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...51cff499944af257b0044b7feac3df6e94750d53` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...0038fc72a2bb764f03e797ed5aeb7072b6519f93` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1872...6b8c864bd121d7989fabc646ac7671957509596a` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...1e12b8f2226e539a13b2820afe4e4665dd674ba5` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...ed13082095ec45f9c3ebec9f9330d592ec1e690f` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 3 |
| Atomaton Runner | `api repos/:repo/issues` | 3 |
| Atomaton Runner | `api repos/:repo/pulls` | 3 |
| Atomaton Runner | `api repos/:repo/commits/07bbda99d52c1456a92962addc00afd405d5de28/check-runs` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...dad64d855920153987c6b76bf4f3e3b1214292b2` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2073` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2123` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2190` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2195` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2206` | 2 |
| Atomaton Runner | `pr create` | 2 |
| Atomaton Runner | `api repos/:repo/branches/main` | 1 |
| Atomaton Runner | `api repos/:repo/commits/2b28ce2ec1d0fe13a9fd8d9b9a21b8e85e2913d3/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/4ffe94462048b8d0a5bdb4e92d703587ad2fbe09/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/50d019962b24d018966d909cbbf7eb420781c376/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...07bbda99d52c1456a92962addc00afd405d5de28` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...50d019962b24d018966d909cbbf7eb420781c376` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2247` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2190` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| **Atomaton Patrol** | (all) | 1133 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 356 |
| Atomaton Patrol | `api graphql` | 348 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 207 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 69 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 59 |
| Atomaton Patrol | `pr view` | 18 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 12 |
| Atomaton Patrol | `api rate_limit` | 9 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Patrol | `label create` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/commits/dad64d855920153987c6b76bf4f3e3b1214292b2/check-runs` | 3 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/84e831da6ca61bc345a0e0bbb52df74d69c3631e/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/34e61addc043fca3f8db0e9ecd4b80084c94c80f/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/3d1c68cb83df37c33bda6ee84a25b122f78c642b/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/60380149c1d0ab95d23c6cd3cfe69b897ed982e8/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/81cdbe3c1b651b4743a47cc528901a6d24982200/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/a2febb7d62303d4c9901ab8f2a86c8561d26cf68/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/ad4c5795017fe88cb2c1ea48accc48dde2edefdd/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/e4cb7a79c54442d5564466f1d5f721ab78fc95f6/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...dad64d855920153987c6b76bf4f3e3b1214292b2` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |
| **Atomaton Validate PR** | (all) | 548 |
| Atomaton Validate PR | `pr view` | 70 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 63 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 47 |
| Atomaton Validate PR | `api graphql` | 46 |
| Atomaton Validate PR | `run list` | 44 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 28 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 24 |
| Atomaton Validate PR | `workflow run` | 21 |
| Atomaton Validate PR | `release download` | 20 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 18 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 16 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 16 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 13 |
| Atomaton Validate PR | `workflow view` | 13 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/0038fc72a2bb764f03e797ed5aeb7072b6519f93/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/e4cb7a79c54442d5564466f1d5f721ab78fc95f6/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/f7b166fa5263c0be9ade85e8f1d14284fd9a00d3/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/77d785560fff0ef4c0b3fd10b90014046f38fcb6/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/8b73c56b20f23da717cd343c913f6d7658cbb02f/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/02998bb81e9e415666fa92cdba2e0b662027ba70/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/84e831da6ca61bc345a0e0bbb52df74d69c3631e/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/a2febb7d62303d4c9901ab8f2a86c8561d26cf68/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/ad4c5795017fe88cb2c1ea48accc48dde2edefdd/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/dad64d855920153987c6b76bf4f3e3b1214292b2/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/bb646254c4356abf4cf24967cdbd1342f90d9b3d...77d785560fff0ef4c0b3fd10b90014046f38fcb6` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...a2febb7d62303d4c9901ab8f2a86c8561d26cf68` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/d87fdb87699e4d990c0693e5e102d3fc43ad0eaa...dad64d855920153987c6b76bf4f3e3b1214292b2` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/b331bbc3c4eadbc3e0bb160e1e999218ef7a9931/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/compare/15428400a23369687916952caa3c41b658c33d9a...02998bb81e9e415666fa92cdba2e0b662027ba70` | 3 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1872` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/2cc2bc1a7d066f9396656f4f644092836e5ba47c/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/34e61addc043fca3f8db0e9ecd4b80084c94c80f/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/50d019962b24d018966d909cbbf7eb420781c376/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/6b8c864bd121d7989fabc646ac7671957509596a/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/c0468fed2489fb649f98f84ef58155b1f3ab874a/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/ed13082095ec45f9c3ebec9f9330d592ec1e690f/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/39c0abf2fe00c2ae0f18a88b95d04697b451f3ae...34e61addc043fca3f8db0e9ecd4b80084c94c80f` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...6b8c864bd121d7989fabc646ac7671957509596a` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2183` | 2 |
| Atomaton Validate PR | `issue comment` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `label create` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/77d785560fff0ef4c0b3fd10b90014046f38fcb6/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/6f2cd1d06f48711b63f944b3f1ed67f2cd9147b0...2cc2bc1a7d066f9396656f4f644092836e5ba47c` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/d87fdb87699e4d990c0693e5e102d3fc43ad0eaa...c0468fed2489fb649f98f84ef58155b1f3ab874a` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...77d785560fff0ef4c0b3fd10b90014046f38fcb6` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Manual Comment** | (all) | 234 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 53 |
| Atomaton Manual Comment | `api graphql` | 47 |
| Atomaton Manual Comment | `run list` | 33 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 27 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 20 |
| Atomaton Manual Comment | `issue view` | 11 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 5 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Manual Comment | `issue comment` | 3 |
| Atomaton Manual Comment | `pr list` | 3 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/jobs/:n/logs` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2054` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton PR Closed** | (all) | 104 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 26 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 20 |
| Atomaton PR Closed | `api graphql` | 19 |
| Atomaton PR Closed | `pr view` | 14 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 7 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton PR Closed | `workflow run` | 3 |
| Atomaton PR Closed | `issue comment` | 2 |
| Atomaton PR Closed | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/0038fc72a2bb764f03e797ed5aeb7072b6519f93/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/1e12b8f2226e539a13b2820afe4e4665dd674ba5/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/3a754113edb12da94b489ff60e7bb1493e80456d/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/77d785560fff0ef4c0b3fd10b90014046f38fcb6/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/84e831da6ca61bc345a0e0bbb52df74d69c3631e/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/8b73c56b20f23da717cd343c913f6d7658cbb02f/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/b331bbc3c4eadbc3e0bb160e1e999218ef7a9931/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| **Atomaton Deploy** | (all) | 28 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 13 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 7 |
| Atomaton Deploy | `api repos/:repo/compare/0c5972c75e77e2cfe98f5513dc508ec2faec02f0...7126dc600897be1d6e8feb9470105cb76f884acc` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/5c3f3aad8c4467a457d0efd4f7e71f733cd4b91c...bb646254c4356abf4cf24967cdbd1342f90d9b3d` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/6f2cd1d06f48711b63f944b3f1ed67f2cd9147b0...75e95516ae5892be371144d39439a2f11c18a4dd` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/7126dc600897be1d6e8feb9470105cb76f884acc...d87fdb87699e4d990c0693e5e102d3fc43ad0eaa` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/bb646254c4356abf4cf24967cdbd1342f90d9b3d...6f2cd1d06f48711b63f944b3f1ed67f2cd9147b0` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/d87fdb87699e4d990c0693e5e102d3fc43ad0eaa...5c3f3aad8c4467a457d0efd4f7e71f733cd4b91c` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/main...7126dc600897be1d6e8feb9470105cb76f884acc` | 1 |
| Atomaton Deploy | `workflow run` | 1 |
| **Atomaton Update** | (all) | 16 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/77d785560fff0ef4c0b3fd10b90014046f38fcb6` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 6 |
| Atomaton Deploy Entry | `workflow run` | 6 |
| **Atomaton PR Entry** | (all) | 5 |
| Atomaton PR Entry | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton PR Entry | `pr view` | 1 |
| Atomaton PR Entry | `run list` | 1 |
| Atomaton PR Entry | `workflow run` | 1 |
| **Atomaton New Release** | (all) | 3 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |

Total: 13208 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-23 19:00 | 140 | 9958 | 0 | Atomaton Validate PR: 1538, Atomaton Manual Comment: 480, Atomaton Run Watch: 218, Atomaton Runner: 2279, Atomaton Check: 4979, Atomaton Patrol: 239, Atomaton Deploy Entry: 3, Atomaton Sub-Issue Closed: 52, Atomaton PR Closed: 107, Atomaton Deploy: 43, Atomaton PR Entry: 18, Atomaton New Release: 2 |
| 2026-12-23 20:00 | 129 | 13020 | 0 | Atomaton Validate PR: 1349, Atomaton Check: 7115, Atomaton Deploy Entry: 0, Atomaton Runner: 4012, Atomaton New Release: 3, Atomaton Update: 18, Atomaton Deploy: 4, Atomaton Manual Comment: 104, Atomaton Patrol: 238, Atomaton Run Watch: 152, Atomaton PR Closed: 25 |
| 2026-12-23 21:00 | 129 | 12518 | 0 | Atomaton Validate PR: 2199, Atomaton Check: 5441, Atomaton Runner: 3529, Atomaton Patrol: 774, Atomaton PR Closed: 114, Atomaton Manual Comment: 407, Atomaton Deploy: 44, Atomaton Deploy Entry: 8, Atomaton New Release: 2 |
| 2026-12-23 22:00 | 168 | 17210 | 721 | Atomaton Validate PR: 1079, Atomaton Manual Comment: 555, Atomaton Check: 8921, Atomaton Runner: 4857, Atomaton Patrol: 1550, Atomaton PR Closed: 163, Atomaton Deploy Entry: 7, Atomaton Deploy: 30, Atomaton Update: 19, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 26 |
| 2026-12-23 23:00 | 157 | 16871 | 1874 | Atomaton Validate PR: 955, Atomaton PR Closed: 140, Atomaton Manual Comment: 529, Atomaton Check: 7565, Atomaton Deploy: 45, Atomaton Runner: 5231, Atomaton Deploy Entry: 9, Atomaton Patrol: 2376, Atomaton New Release: 3, Atomaton Update: 18 |
| 2026-12-24 00:00 | 109 | 11524 | 3803 | Atomaton Manual Comment: 96, Atomaton Sub-Issue Closed: 3720, Atomaton PR Closed: 73, Atomaton Validate PR: 424, Atomaton Check: 4147, Atomaton Runner: 1887, Atomaton Deploy: 16, Atomaton PR Entry: 5, Atomaton Deploy Entry: 4, Atomaton Patrol: 1133, Atomaton New Release: 3, Atomaton Update: 16 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51474375233#1** |  |  | 4 | 0 |  |  |
| 51474375233 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/bb646254c4356abf4cf24967cdbd1342f90d9b3d...6f2cd1d06f48711b63f944b3f1ed67f2cd9147b0` | 1 |  |  |  |
| 51474375233 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51474375233 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51474375233 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51474458651#1** |  |  | 0 | 0 |  |  |
| **51474486934#1** |  |  | 34 | 3 |  |  |
| 51474486934 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51474486934 | Atomaton Validate PR / machinery | `api repos/:repo/compare/bb646254c4356abf4cf24967cdbd1342f90d9b3d...77d785560fff0ef4c0b3fd10b90014046f38fcb6` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51474486934 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51474486934 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51474486934 | Atomaton Validate PR / validate | `api repos/:repo/commits/77d785560fff0ef4c0b3fd10b90014046f38fcb6/check-runs` | 2 |  |  |  |
| 51474486934 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / validate | `api repos/:repo/compare/bb646254c4356abf4cf24967cdbd1342f90d9b3d...77d785560fff0ef4c0b3fd10b90014046f38fcb6` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / auto-merge | `pr view` | 3 |  |  |  |
| 51474486934 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/77d785560fff0ef4c0b3fd10b90014046f38fcb6/check-runs` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/77d785560fff0ef4c0b3fd10b90014046f38fcb6/statuses` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...77d785560fff0ef4c0b3fd10b90014046f38fcb6` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51474486934 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| **51474565838#1** |  |  | 27 | 4 |  |  |
| 51474565838 | Atomaton Validate PR / machinery | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...a2febb7d62303d4c9901ab8f2a86c8561d26cf68` | 1 |  |  |  |
| 51474565838 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `api repos/:repo/commits/a2febb7d62303d4c9901ab8f2a86c8561d26cf68/check-runs` | 2 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...a2febb7d62303d4c9901ab8f2a86c8561d26cf68` | 1 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-1872` | 1 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51474565838 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51474755955#1** |  |  | 11 | 1 |  |  |
| 51474755955 | Atomaton Validate PR / validate | `api repos/:repo/commits/2cc2bc1a7d066f9396656f4f644092836e5ba47c/check-runs` | 2 |  |  |  |
| 51474755955 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51474755955 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51474755955 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51474755955 | Atomaton Validate PR / validate | `api repos/:repo/compare/6f2cd1d06f48711b63f944b3f1ed67f2cd9147b0...2cc2bc1a7d066f9396656f4f644092836e5ba47c` | 1 |  |  |  |
| 51474755955 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51474755955 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51474755955 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51474755955 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51474872468#1** |  |  | 13 | 1 |  |  |
| 51474872468 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51474872468 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51474872468 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51474872468 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51474872468 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51474872468 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51474872468 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51474872468 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51474948621#1** |  |  | 7 | 0 |  |  |
| 51474948621 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51474948621 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51474948621 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51474948621 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/77d785560fff0ef4c0b3fd10b90014046f38fcb6/check-runs` | 1 |  |  |  |
| 51474948621 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51474948621 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51474948621 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| **51474948294#1** |  |  | 1 | 0 |  |  |
| 51474948294 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51474982321#1** |  |  | 4 | 0 |  |  |
| 51474982321 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/6f2cd1d06f48711b63f944b3f1ed67f2cd9147b0...75e95516ae5892be371144d39439a2f11c18a4dd` | 1 |  |  |  |
| 51474982321 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51474982321 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51474982321 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51474919818#1** |  |  | 23 | 6 |  |  |
| 51474919818 | Atomaton Validate PR / machinery | `api repos/:repo/compare/39c0abf2fe00c2ae0f18a88b95d04697b451f3ae...34e61addc043fca3f8db0e9ecd4b80084c94c80f` | 1 |  |  |  |
| 51474919818 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51474919818 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51474919818 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51474919818 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51474919818 | Atomaton Validate PR / validate | `api repos/:repo/commits/34e61addc043fca3f8db0e9ecd4b80084c94c80f/check-runs` | 2 |  |  |  |
| 51474919818 | Atomaton Validate PR / validate | `api graphql` | 1 |  |  |  |
| 51474919818 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51474919818 | Atomaton Validate PR / validate | `api repos/:repo/compare/39c0abf2fe00c2ae0f18a88b95d04697b451f3ae...34e61addc043fca3f8db0e9ecd4b80084c94c80f` | 1 |  |  |  |
| 51474919818 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51474919818 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51474919818 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51475089894#1** |  |  | 16 | 2 |  |  |
| 51475089894 | Atomaton Manual Comment / parse | `run list` | 8 |  |  |  |
| 51475089894 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51475089894 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51475089894 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |  |
| **51474316214#1** |  |  | 103 | 26 | 123 | 66 |
| 51474316214 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |  |  |
| 51474316214 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51474316214 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51474316214 | Atomaton Runner / run | `api graphql` | 11 |  |  |  |
| 51474316214 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51474316214 | Atomaton Runner / run | `api repos/:repo/commits/e4cb7a79c54442d5564466f1d5f721ab78fc95f6/check-runs` | 5 |  |  |  |
| 51474316214 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51474316214 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51474316214 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51474316214 | Atomaton Runner / run | `api repos/:repo/compare/main...e4cb7a79c54442d5564466f1d5f721ab78fc95f6` | 3 |  |  |  |
| 51474316214 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51474316214 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51474316214 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51474316214 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51474316214 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51474316214 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51474316214 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51474316214 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51474316214 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51474316214 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51474316214 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51474316214 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51474389651#1** |  |  | 82 | 13 | 113 | 58 |
| 51474389651 | Atomaton Runner / run | `api graphql` | 22 |  |  |  |
| 51474389651 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51474389651 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 13 |  |  |  |
| 51474389651 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51474389651 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51474389651 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51474389651 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2206` | 2 |  |  |  |
| 51474389651 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |  |
| 51474389651 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51474389651 | Atomaton Runner / run | `issue view` | 2 |  |  |  |
| 51474389651 | Atomaton Runner / run | `label create` | 2 |  |  |  |
| 51474389651 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51474389651 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51474389651 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51474389651 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51474389651 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51474389651 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51474389651 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51474389651 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| **51475128076#1** |  |  | 0 | 0 |  |  |
| **51475197198#1** |  |  | 9 | 1 |  |  |
| 51475197198 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51475197198 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51475197198 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51475197198 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51475197198 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51475894599#1** |  |  | 70 | 0 | 72 | 5 |
| 51475894599 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 62 |  |  |  |
| 51475894599 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 5 |  |  |  |
| 51475894599 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51475894599 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| **51476268879#1** |  |  | 2 | 0 |  |  |
| 51476268879 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51476268879 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51476269613#1** |  |  | 28 | 2 |  |  |
| 51476269613 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1759` | 1 |  |  |  |
| 51476269613 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51476269613 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51476269613 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51476269613 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51476269613 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51476269613 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51476269613 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51476269613 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51476269613 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51476269613 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51476269613 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51476269613 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51476227703#1** |  |  | 29 | 5 |  |  |
| 51476227703 | Atomaton Validate PR / validate | `api graphql` | 6 |  |  |  |
| 51476227703 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |  |  |
| 51476227703 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51476227703 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51476227703 | Atomaton Validate PR / validate | `api repos/:repo/commits/02998bb81e9e415666fa92cdba2e0b662027ba70/check-runs` | 2 |  |  |  |
| 51476227703 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51476227703 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51476227703 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51476227703 | Atomaton Validate PR / validate | `api repos/:repo/compare/15428400a23369687916952caa3c41b658c33d9a...02998bb81e9e415666fa92cdba2e0b662027ba70` | 1 |  |  |  |
| 51476227703 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |  |  |  |
| 51476227703 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51476227703 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51476468277#1** |  |  | 11 | 1 |  |  |
| 51476468277 | Atomaton Validate PR / validate | `api repos/:repo/commits/c0468fed2489fb649f98f84ef58155b1f3ab874a/check-runs` | 2 |  |  |  |
| 51476468277 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51476468277 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51476468277 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51476468277 | Atomaton Validate PR / validate | `api repos/:repo/compare/d87fdb87699e4d990c0693e5e102d3fc43ad0eaa...c0468fed2489fb649f98f84ef58155b1f3ab874a` | 1 |  |  |  |
| 51476468277 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51476468277 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51476468277 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51476468277 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
