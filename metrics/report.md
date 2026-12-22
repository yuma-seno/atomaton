# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-22.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,576 | 0.8% | 34 | 4,323 | 6 | 7.0 |
| Last 30 days | 4,012 | 3.3% | 89 | 5,108 | 9 | 10.0 |
| Last year | 4,817 | 4.1% | 118 | 10,246 | 10 | 11.1 |
| All time | 4,817 | 4.1% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,620 |
| `failed` | 146 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

676 sessions.

**Ran to an end without a report:** 148 of 673 sessions whose last run the core recorded as `completed` — 22%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**455,557,795 tokens** over 897 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92% of that prompt was served from cache**, over the 877 of 897 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 267,592 | 1,099,153 | 4,006,545 | 9,592,390 | 455,557,795 |
| messages per session | 41 | 116 | 237 | 345 | 36,405 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 227 | 33.6% |
| `engineer` | 222 | 32.8% |
| `atomaton` | 164 | 24.3% |
| `architect` | 62 | 9.2% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,262 | 232 | 98 | 4.4% |
| `read` | 2,222 | 88 | 5 | 4% |
| `grep` | 1,548 | 146 | 6 | 9.4% |
| `edit` | 694 | 19 | 1 | 2.7% |
| `check_merge_readiness` | 438 | 11 | 1 | 2.5% |
| `create_pr` | 410 | 125 | 3 | 30.5% |
| `commit_and_push` | 383 | 24 | 2 | 6.3% |
| `request_close_issue` | 228 | 2 | 0 | 0.9% |
| `load_skill` | 207 | 6 | 3 | 2.9% |
| `merge_pr` | 188 | 1 | 0 | 0.5% |
| `get_pr` | 181 | 7 | 2 | 3.9% |
| `get_issue` | 164 | 2 | 0 | 1.2% |
| `get_issue_comments` | 164 | 7 | 2 | 4.3% |
| `create_sub_issue` | 151 | 7 | 2 | 4.6% |
| `write` | 150 | 3 | 0 | 2% |
| `merge_base_into_branch` | 149 | 40 | 9 | 26.8% |
| `search_code` | 141 | 0 | 0 | 0% |
| `get_pr_diff` | 125 | 1 | 0 | 0.8% |
| `fetch` | 122 | 3 | 0 | 2.5% |
| `get_job_log` | 122 | 7 | 1 | 5.7% |
| `get_branch` | 116 | 3 | 0 | 2.6% |
| `search_issues` | 116 | 1 | 0 | 0.9% |
| `get_workflow_run` | 114 | 1 | 3 | 0.9% |
| `list_workflow_runs` | 103 | 2 | 0 | 1.9% |
| `launch_sub_agent` | 101 | 12 | 1 | 11.9% |
| `get_check_runs` | 100 | 3 | 0 | 3% |
| `delegate` | 98 | 1 | 0 | 1% |
| `glob` | 73 | 2 | 0 | 2.7% |
| `update_pr` | 68 | 3 | 0 | 4.4% |
| `delegate_readonly_large` | 58 | 0 | 0 | 0% |
| `delegate_large` | 53 | 0 | 0 | 0% |
| `list` | 47 | 1 | 0 | 2.1% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `sync_branch` | 21 | 7 | 0 | 33.3% |
| `create_root_issue` | 18 | 0 | 0 | 0% |
| `reload_environment` | 17 | 0 | 0 | 0% |
| `search_remote_code` | 13 | 6 | 0 | 46.2% |
| `get_pr_reviews` | 9 | 1 | 0 | 11.1% |
| `render` | 9 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `publish_draft` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,655 | 69.5% |
| `edit` | 840 | 16% |
| `open` | 336 | 6.4% |
| `search` | 297 | 5.6% |
| `verify` | 134 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 99 | 47.8% |
| `japanese` | 94 | 45.4% |
| `invariant-shape` | 6 | 2.9% |
| `reference-repos` | 3 | 1.4% |
| `web-search` | 2 | 1% |
| `agent-prompt-surface` | 1 | 0.5% |
| `environment` | 1 | 0.5% |
| `vector-design` | 1 | 0.5% |

## Last 30 days

1,756 sessions.

**Ran to an end without a report:** 470 of 1,714 sessions whose last run the core recorded as `completed` — 27.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,667,526,918 tokens** over 1,954 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 1,933 of 1,954 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,883 | 3,202,052 | 10,378,153 | 35,882,108 | 2,667,526,918 |
| messages per session | 78 | 224 | 340 | 598 | 178,764 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 624 | 35.5% |
| `engineer` | 589 | 33.5% |
| `atomaton` | 462 | 26.3% |
| `architect` | 73 | 4.2% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 33,301 | 840 | 507 | 2.5% |
| `read` | 19,740 | 225 | 19 | 1.1% |
| `grep` | 10,165 | 245 | 25 | 2.4% |
| `edit` | 5,769 | 141 | 1 | 2.4% |
| `load_skill` | 1,449 | 6 | 3 | 0.4% |
| `fetch` | 1,401 | 99 | 1 | 7.1% |
| `check_merge_readiness` | 1,258 | 21 | 1 | 1.7% |
| `get_pr` | 1,162 | 12 | 4 | 1% |
| `get_issue_comments` | 1,156 | 8 | 3 | 0.7% |
| `commit_and_push` | 1,125 | 77 | 2 | 6.8% |
| `get_check_runs` | 1,106 | 40 | 0 | 3.6% |
| `get_issue` | 995 | 3 | 2 | 0.3% |
| `create_pr` | 922 | 180 | 3 | 19.5% |
| `write` | 758 | 13 | 0 | 1.7% |
| `get_branch` | 662 | 7 | 0 | 1.1% |
| `get_pr_diff` | 623 | 2 | 0 | 0.3% |
| `list` | 608 | 5 | 0 | 0.8% |
| `request_close_issue` | 589 | 6 | 0 | 1% |
| `glob` | 581 | 2 | 1 | 0.3% |
| `merge_pr` | 513 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 464 | 1 | 0 | 0.2% |
| `search_code` | 397 | 0 | 2 | 0% |
| `search_issues` | 380 | 1 | 0 | 0.3% |
| `create_sub_issue` | 301 | 12 | 2 | 4% |
| `update_pr` | 283 | 22 | 0 | 7.8% |
| `list_pr_review_comments` | 248 | 0 | 0 | 0% |
| `merge_base_into_branch` | 231 | 45 | 9 | 19.5% |
| `launch_sub_agent` | 187 | 14 | 1 | 7.5% |
| `delegate` | 153 | 3 | 0 | 2% |
| `list_prs` | 136 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `get_job_log` | 122 | 7 | 1 | 5.7% |
| `search_remote_code` | 117 | 34 | 0 | 29.1% |
| `get_workflow_run` | 114 | 1 | 3 | 0.9% |
| `list_workflow_runs` | 103 | 2 | 0 | 1.9% |
| `delegate_readonly` | 96 | 0 | 0 | 0% |
| `delegate_large` | 82 | 3 | 0 | 3.7% |
| `delegate_readonly_large` | 75 | 0 | 0 | 0% |
| `create_root_issue` | 64 | 1 | 0 | 1.6% |
| `sync_branch` | 56 | 21 | 0 | 37.5% |
| `list_issues` | 33 | 2 | 0 | 6.1% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `reload_environment` | 19 | 0 | 0 | 0% |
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
| `other` | 24,225 | 72.7% |
| `edit` | 3,744 | 11.2% |
| `search` | 2,762 | 8.3% |
| `open` | 1,437 | 4.3% |
| `verify` | 1,133 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 765 | 52.8% |
| `japanese` | 616 | 42.5% |
| `invariant-shape` | 21 | 1.4% |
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

2,067 sessions.

**Ran to an end without a report:** 526 of 2,012 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,796,369,795 tokens** over 2,353 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,330 of 2,353 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 662,180 | 3,669,745 | 12,553,063 | 73,718,100 | 3,796,369,795 |
| messages per session | 86 | 239 | 402 | 731 | 231,333 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 753 | 36.4% |
| `engineer` | 690 | 33.4% |
| `atomaton` | 542 | 26.2% |
| `architect` | 74 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 41,711 | 1,011 | 629 | 2.4% |
| `read` | 26,100 | 259 | 19 | 1% |
| `grep` | 15,074 | 357 | 45 | 2.4% |
| `edit` | 7,964 | 176 | 1 | 2.2% |
| `fetch` | 2,455 | 197 | 1 | 8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,540 | 15 | 3 | 1% |
| `get_pr` | 1,518 | 21 | 4 | 1.4% |
| `get_issue_comments` | 1,514 | 8 | 13 | 0.5% |
| `check_merge_readiness` | 1,471 | 21 | 1 | 1.4% |
| `get_check_runs` | 1,454 | 53 | 0 | 3.6% |
| `get_issue` | 1,360 | 17 | 7 | 1.3% |
| `commit_and_push` | 1,325 | 87 | 2 | 6.6% |
| `create_pr` | 1,096 | 236 | 3 | 21.5% |
| `list` | 995 | 10 | 0 | 1% |
| `write` | 958 | 15 | 0 | 1.6% |
| `glob` | 905 | 3 | 2 | 0.3% |
| `get_branch` | 872 | 7 | 0 | 0.8% |
| `get_pr_diff` | 763 | 5 | 0 | 0.7% |
| `request_close_issue` | 695 | 7 | 0 | 1% |
| `merge_pr` | 581 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 549 | 1 | 0 | 0.2% |
| `search_issues` | 512 | 1 | 3 | 0.2% |
| `search_code` | 449 | 0 | 2 | 0% |
| `create_sub_issue` | 323 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 283 | 22 | 0 | 7.8% |
| `merge_base_into_branch` | 235 | 45 | 9 | 19.1% |
| `launch_sub_agent` | 213 | 16 | 1 | 7.5% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 203 | 0 | 4 | 0% |
| `delegate` | 182 | 3 | 0 | 1.6% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_job_log` | 122 | 7 | 1 | 5.7% |
| `get_workflow_run` | 114 | 1 | 3 | 0.9% |
| `list_workflow_runs` | 103 | 2 | 0 | 1.9% |
| `create_root_issue` | 98 | 2 | 0 | 2% |
| `delegate_large` | 90 | 3 | 0 | 3.3% |
| `delegate_readonly_large` | 82 | 0 | 3 | 0% |
| `sync_branch` | 72 | 28 | 0 | 38.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 50 | 2 | 0 | 4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 20 | 0 | 0 | 0% |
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
| `other` | 30,933 | 74.2% |
| `edit` | 4,400 | 10.5% |
| `search` | 3,295 | 7.9% |
| `open` | 1,705 | 4.1% |
| `verify` | 1,378 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 765 | 43.7% |
| `japanese` | 616 | 35.2% |
| `project/conventions` | 241 | 13.8% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 21 | 1.2% |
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

2,188 sessions.

**Ran to an end without a report:** 526 of 2,012 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 121 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,796,369,795 tokens** over 2,353 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,330 of 2,353 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 662,180 | 3,669,745 | 12,553,063 | 73,718,100 | 3,796,369,795 |
| messages per session | 80 | 235 | 401 | 731 | 231,839 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 777 | 35.5% |
| `reviewer` | 762 | 34.8% |
| `atomaton` | 566 | 25.9% |
| `architect` | 74 | 3.4% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 41,711 | 1,011 | 629 | 2.4% |
| `read` | 26,100 | 259 | 19 | 1% |
| `grep` | 15,074 | 357 | 45 | 2.4% |
| `edit` | 7,964 | 176 | 1 | 2.2% |
| `fetch` | 2,455 | 197 | 1 | 8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,540 | 15 | 3 | 1% |
| `get_pr` | 1,518 | 21 | 4 | 1.4% |
| `get_issue_comments` | 1,514 | 8 | 13 | 0.5% |
| `check_merge_readiness` | 1,471 | 21 | 1 | 1.4% |
| `get_check_runs` | 1,454 | 53 | 0 | 3.6% |
| `get_issue` | 1,360 | 17 | 7 | 1.3% |
| `commit_and_push` | 1,325 | 87 | 2 | 6.6% |
| `create_pr` | 1,096 | 236 | 3 | 21.5% |
| `list` | 995 | 10 | 0 | 1% |
| `write` | 958 | 15 | 0 | 1.6% |
| `glob` | 905 | 3 | 2 | 0.3% |
| `get_branch` | 872 | 7 | 0 | 0.8% |
| `get_pr_diff` | 763 | 5 | 0 | 0.7% |
| `request_close_issue` | 695 | 7 | 0 | 1% |
| `merge_pr` | 581 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 549 | 1 | 0 | 0.2% |
| `search_issues` | 512 | 1 | 3 | 0.2% |
| `search_code` | 449 | 0 | 2 | 0% |
| `create_sub_issue` | 323 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 283 | 22 | 0 | 7.8% |
| `merge_base_into_branch` | 235 | 45 | 9 | 19.1% |
| `launch_sub_agent` | 213 | 16 | 1 | 7.5% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 203 | 0 | 4 | 0% |
| `delegate` | 182 | 3 | 0 | 1.6% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_job_log` | 122 | 7 | 1 | 5.7% |
| `get_workflow_run` | 114 | 1 | 3 | 0.9% |
| `list_workflow_runs` | 103 | 2 | 0 | 1.9% |
| `create_root_issue` | 98 | 2 | 0 | 2% |
| `delegate_large` | 90 | 3 | 0 | 3.3% |
| `delegate_readonly_large` | 82 | 0 | 3 | 0% |
| `sync_branch` | 72 | 28 | 0 | 38.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 50 | 2 | 0 | 4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 20 | 0 | 0 | 0% |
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
| `other` | 30,933 | 74.2% |
| `edit` | 4,400 | 10.5% |
| `search` | 3,295 | 7.9% |
| `open` | 1,705 | 4.1% |
| `verify` | 1,378 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 765 | 43.7% |
| `japanese` | 616 | 35.2% |
| `project/conventions` | 241 | 13.8% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 21 | 1.2% |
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
| **Atomaton Runner** | (all) | 1423 |
| Atomaton Runner | `api graphql` | 661 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 317 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 93 |
| Atomaton Runner | `run list` | 92 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 90 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 17 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 16 |
| Atomaton Runner | `pr view` | 16 |
| Atomaton Runner | `api rate_limit` | 14 |
| Atomaton Runner | `label create` | 14 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 13 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 10 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 8 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 7 |
| Atomaton Runner | `pr list` | 7 |
| Atomaton Runner | `api repos/:repo/collaborators` | 6 |
| Atomaton Runner | `api repos/:repo/commits/86de8e883de478a8c3dbe034f11786da4d14789f/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 4 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 4 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-1991` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 3 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1991...86de8e883de478a8c3dbe034f11786da4d14789f` | 2 |
| Atomaton Runner | `api repos/:repo/pulls` | 2 |
| Atomaton Runner | `api repos/:repo/commits/6fad205d11aa0f865101ffd66c06bd13a996c45a/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/compare/main...6fad205d11aa0f865101ffd66c06bd13a996c45a` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1957` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2052` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2053` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2056` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2060` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Runner | `api repos/:repo/merges` | 1 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| **Atomaton Manual Comment** | (all) | 1123 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts/:n/zip` | 631 |
| Atomaton Manual Comment | `api graphql` | 311 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 43 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 43 |
| Atomaton Manual Comment | `run list` | 32 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 13 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts` | 9 |
| Atomaton Manual Comment | `api rate_limit` | 6 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 6 |
| Atomaton Manual Comment | `label create` | 6 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 5 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments` | 3 |
| Atomaton Manual Comment | `pr list` | 3 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1866` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1886` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2037` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| **Atomaton Validate PR** | (all) | 265 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 217 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 8 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 5 |
| Atomaton Validate PR | `pr view` | 5 |
| Atomaton Validate PR | `run list` | 4 |
| Atomaton Validate PR | `workflow run` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Validate PR | `api graphql` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/42e40f4ed350ea6d77342fcce266ebfc682d3bdf/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/f62fbd1a1e12aeb7b9bb5083fa2acdeac8c7c529/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| **Atomaton Run Watch** | (all) | 226 |
| Atomaton Run Watch | `run list` | 72 |
| Atomaton Run Watch | `api graphql` | 45 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 37 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 30 |
| Atomaton Run Watch | `api rate_limit` | 22 |
| Atomaton Run Watch | `label create` | 7 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Run Watch | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Run Watch | `issue comment` | 1 |
| **Atomaton Entry** | (all) | 11 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 8 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| **Atomaton Patrol** | (all) | 11 |
| Atomaton Patrol | `api rate_limit` | 5 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 1 |
| **Atomaton PR Entry** | (all) | 5 |
| Atomaton PR Entry | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton PR Entry | `pr view` | 1 |
| Atomaton PR Entry | `run list` | 1 |
| Atomaton PR Entry | `workflow run` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Check** | (all) | 0 |
| **Atomaton Deploy Entry** | (all) | 0 |

Total: 3066 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 11:00 | 3 | 920 | Atomaton Patrol: 918, Atomaton New Release: 2 |
| 2026-12-22 12:00 | 31 | 4410 | Atomaton Check: 673, Atomaton Run Watch: 179, Atomaton Validate PR: 400, Atomaton Patrol: 929, Atomaton Manual Comment: 986, Atomaton Runner: 897, Atomaton Deploy: 22, Atomaton PR Closed: 16, Atomaton Update: 298, Atomaton Deploy Entry: 2, Atomaton PR Entry: 6, Atomaton New Release: 2 |
| 2026-12-22 13:00 | 45 | 8418 | Atomaton Validate PR: 316, Atomaton Runner: 4870, Atomaton Check: 1349, Atomaton Deploy: 3, Atomaton Patrol: 1060, Atomaton Run Watch: 290, Atomaton Manual Comment: 528, Atomaton New Release: 2 |
| 2026-12-22 14:00 | 64 | 10664 | Atomaton Runner: 5480, Atomaton Validate PR: 830, Atomaton Check: 2375, Atomaton Run Watch: 141, Atomaton Manual Comment: 691, Atomaton Patrol: 6, Atomaton Entry: 1139, Atomaton New Release: 2 |
| 2026-12-22 15:00 | 65 | 11198 | Atomaton Check: 1014, Atomaton Run Watch: 448, Atomaton Entry: 441, Atomaton Manual Comment: 3113, Atomaton Runner: 4915, Atomaton Validate PR: 453, Atomaton Sub-Issue Closed: 146, Atomaton Patrol: 663, Atomaton Deploy: 3, Atomaton New Release: 2 |
| 2026-12-22 16:00 | 28 | 389 | Atomaton Check: 0, Atomaton Entry: 8, Atomaton Patrol: 11, Atomaton Deploy Entry: 0, Atomaton Validate PR: 0, Atomaton PR Entry: 5, Atomaton Run Watch: 48, Atomaton Manual Comment: 5, Atomaton Runner: 310, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51057787376#1** |  |  | 8 |  |
| 51057787376 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51057787376 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |
| 51057787376 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51057787376 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51057787376 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/6624e587d462718a567691402584e23e5aba37e5/check-runs` | 1 |  |
| 51057787376 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |
| 51057787376 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |
| **51053951150#1** |  |  | 298 |  |
| 51053951150 | Atomaton Update / update | `release download` | 176 |  |
| 51053951150 | Atomaton Update / update | `pr view` | 104 |  |
| 51053951150 | Atomaton Update / update | `pr list` | 2 |  |
| 51053951150 | Atomaton Update / update | `api repos/:repo` | 1 |  |
| 51053951150 | Atomaton Update / update | `api repos/:repo/actions/runs` | 1 |  |
| 51053951150 | Atomaton Update / update | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51053951150 | Atomaton Update / update | `api repos/:repo/commits/6624e587d462718a567691402584e23e5aba37e5/check-runs` | 1 |  |
| 51053951150 | Atomaton Update / update | `api repos/:repo/compare/main...6624e587d462718a567691402584e23e5aba37e5` | 1 |  |
| 51053951150 | Atomaton Update / update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |  |
| 51053951150 | Atomaton Update / update | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51053951150 | Atomaton Update / update | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51053951150 | Atomaton Update / update | `api repos/:repo/releases` | 1 |  |
| 51053951150 | Atomaton Update / update | `api repos/:repo/releases/latest` | 1 |  |
| 51053951150 | Atomaton Update / update | `api repos/:repo/rules/branches/main` | 1 |  |
| 51053951150 | Atomaton Update / update | `api user` | 1 |  |
| 51053951150 | Atomaton Update / update | `issue list` | 1 |  |
| 51053951150 | Atomaton Update / update | `pr checks` | 1 |  |
| 51053951150 | Atomaton Update / update | `pr create` | 1 |  |
| 51053951150 | Atomaton Update / update | `pr merge` | 1 |  |
| **51054766868#1** |  |  | 336 |  |
| 51054766868 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 51054766868 | Atomaton Check / checks-w1 | `issue list` | 20 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51054766868 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51054766868 | Atomaton Check / checks-w1 | `issue create` | 6 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51054766868 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51054766868 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51054766868 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51054766868 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| **51057785049#1** |  |  | 1 |  |
| 51057785049 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |
| **51057621961#1** |  |  | 15 |  |
| 51057621961 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51057621961 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51057621961 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51057621961 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51057621961 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51057621961 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51057621961 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51057621961 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51053211139#1** |  |  | 8 |  |
| 51053211139 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 51053211139 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 1 |  |
| 51053211139 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |
| 51053211139 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |
| 51053211139 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51053211139 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51053211139 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |
| **51052540362#1** |  |  | 459 | 2 |
| 51052540362 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 209 |  |
| 51052540362 | Atomaton Patrol / patrol | `api graphql` | 188 |  |
| 51052540362 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 24 |  |
| 51052540362 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 6 |  |
| 51052540362 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51052540362 | Atomaton Patrol / patrol | `pr view` | 4 |  |
| 51052540362 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51052540362 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51052540362 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 3 |  |
| 51052540362 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51052540362 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51052540362 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51052540362 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51052540362 | Atomaton Patrol / patrol | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 1 |  |
| 51052540362 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 51052540362 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 51052540362 | Atomaton Patrol / patrol | `api repos/:repo/compare/main...c50a0da96cc10be6ef26536be99e407100e68215` | 1 |  |
| 51052540362 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| 51052540362 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 1 |  |
| **51053259883#1** |  |  | 15 |  |
| 51053259883 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/bc42d7f43563aca436356b383559d0a09801d90a...dbd366931ef252d0efc83a32df469359ffe7e98e` | 1 |  |
| 51053259883 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| 51053259883 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |
| 51053259883 | Atomaton Deploy / dispatch-new-tags | `run view` | 8 |  |
| 51053259883 | Atomaton Deploy / dispatch-new-tags | `run list` | 2 |  |
| 51053259883 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| 51053259883 | Atomaton Deploy / dispatch-new-tags | `workflow run` | 1 |  |
| **51057753443#1** |  |  | 25 | 46 |
| 51057753443 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51057753443 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51057753443 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51057753443 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51057753443 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51057753443 | Atomaton Run Watch / watch | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 1 |  |
| 51057753443 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51057753443 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51057753443 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51057753443 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51057753443 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51053210245#1** |  |  | 1 |  |
| 51053210245 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |
| **51057686748#1** |  |  | 24 |  |
| 51057686748 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51057686748 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51057686748 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51057686748 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51057686748 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51057686748 | Atomaton Validate PR / validate | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 1 |  |
| 51057686748 | Atomaton Validate PR / validate | `api repos/:repo/compare/bc42d7f43563aca436356b383559d0a09801d90a...ccfb3ca57adb38bd521fa35e0417d0d29bcc8946` | 1 |  |
| 51057686748 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51057686748 | Atomaton Validate PR / validate | `release download` | 1 |  |
| 51057686748 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51054340774#1** |  |  | 6 |  |
| 51054340774 | Atomaton PR Entry / hand-off | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51054340774 | Atomaton PR Entry / hand-off | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51054340774 | Atomaton PR Entry / hand-off | `issue comment` | 1 |  |
| 51054340774 | Atomaton PR Entry / hand-off | `pr view` | 1 |  |
| 51054340774 | Atomaton PR Entry / hand-off | `run list` | 1 |  |
| 51054340774 | Atomaton PR Entry / hand-off | `workflow run` | 1 |  |
| **51053202191#1** |  |  | 5 |  |
| 51053202191 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51053202191 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51053202191 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51054359347#1** |  |  | 2 |  |
| 51054359347 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51054359347 | Atomaton New Release / notify | `pr list` | 1 |  |
| **51053508500#1** |  |  | 3 |  |
| 51053508500 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/main...dbd366931ef252d0efc83a32df469359ffe7e98e` | 1 |  |
| 51053508500 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| 51053508500 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |
| **51054328741#1** |  |  | 0 |  |
| **51046593239#1** |  |  | 459 | -4 |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 209 |  |
| 51046593239 | Atomaton Patrol / patrol | `api graphql` | 188 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 24 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 6 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51046593239 | Atomaton Patrol / patrol | `pr view` | 4 |  |
| 51046593239 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51046593239 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 3 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51046593239 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 1 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/compare/main...c50a0da96cc10be6ef26536be99e407100e68215` | 1 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| 51046593239 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 1 |  |
| **51053264889#1** |  |  | 17 | 1 |
| 51053264889 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51053264889 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51053264889 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51053264889 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51053264889 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51053264889 | Atomaton Run Watch / watch | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 1 |  |
| 51053264889 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51053264889 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51042060357#1** |  |  | 2 |  |
| 51042060357 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51042060357 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51040763588#1** |  |  | 459 | 2 |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 209 |  |
| 51040763588 | Atomaton Patrol / patrol | `api graphql` | 188 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 24 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 6 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 51040763588 | Atomaton Patrol / patrol | `pr view` | 4 |  |
| 51040763588 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 51040763588 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 3 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51040763588 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 1 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/compare/main...c50a0da96cc10be6ef26536be99e407100e68215` | 1 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| 51040763588 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 1 |  |
