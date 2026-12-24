# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,676 | 4.1% | 61 | 4,724 | 7 | 8.8 |
| Last 30 days | 5,370 | 4.1% | 96 | 5,108 | 9 | 10.1 |
| Last year | 6,204 | 4.7% | 115 | 10,246 | 9 | 11.1 |
| All time | 6,204 | 4.7% | 115 | 10,246 | 9 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,911 |
| `failed` | 185 |
| `context_limit` | 67 |
| `stopped` | 41 |

## Last 7 days

880 sessions.

**Ran to an end without a report:** 216 of 863 sessions whose last run the core recorded as `completed` — 25%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**832,470,912 tokens** over 1,327 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.5% of that prompt was served from cache**, over the 1,304 of 1,327 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 381,331 | 1,377,127 | 3,909,043 | 9,592,390 | 832,470,912 |
| messages per session | 57 | 150 | 283 | 345 | 64,789 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 306 | 34.8% |
| `engineer` | 304 | 34.5% |
| `atomaton` | 204 | 23.2% |
| `architect` | 66 | 7.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,495 | 379 | 135 | 4.5% |
| `read` | 4,804 | 100 | 3 | 2.1% |
| `grep` | 3,004 | 239 | 7 | 8% |
| `check_merge_readiness` | 1,032 | 41 | 2 | 4% |
| `edit` | 708 | 16 | 0 | 2.3% |
| `get_issue_comments` | 645 | 16 | 2 | 2.5% |
| `commit_and_push` | 631 | 65 | 4 | 10.3% |
| `load_skill` | 625 | 13 | 1 | 2.1% |
| `create_pr` | 475 | 124 | 2 | 26.1% |
| `merge_base_into_branch` | 472 | 61 | 9 | 12.9% |
| `get_issue` | 447 | 4 | 0 | 0.9% |
| `list_workflow_runs` | 418 | 20 | 1 | 4.8% |
| `get_pr` | 404 | 9 | 1 | 2.2% |
| `get_pr_diff` | 379 | 2 | 0 | 0.5% |
| `search_issues` | 282 | 0 | 0 | 0% |
| `get_workflow_run` | 281 | 9 | 3 | 3.2% |
| `request_close_issue` | 256 | 4 | 0 | 1.6% |
| `get_job_log` | 246 | 7 | 1 | 2.8% |
| `delegate` | 238 | 1 | 0 | 0.4% |
| `get_check_runs` | 215 | 13 | 0 | 6% |
| `merge_pr` | 194 | 2 | 0 | 1% |
| `get_branch` | 188 | 5 | 1 | 2.7% |
| `update_pr` | 178 | 6 | 0 | 3.4% |
| `fetch` | 177 | 10 | 0 | 5.6% |
| `create_sub_issue` | 143 | 7 | 1 | 4.9% |
| `write` | 140 | 3 | 0 | 2.1% |
| `search_code` | 139 | 0 | 0 | 0% |
| `glob` | 120 | 3 | 0 | 2.5% |
| `delegate_large` | 99 | 0 | 0 | 0% |
| `launch_sub_agent` | 97 | 15 | 1 | 15.5% |
| `delegate_readonly_large` | 92 | 0 | 0 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `list_prs` | 77 | 0 | 1 | 0% |
| `list` | 59 | 2 | 0 | 3.4% |
| `get_pr_reviews` | 53 | 0 | 0 | 0% |
| `delegate_readonly` | 44 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 29 | 4 | 0 | 13.8% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `get_issue_family` | 18 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 5 | 0 | 35.7% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `read_public_thread` | 7 | 0 | 0 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,788 | 68.1% |
| `edit` | 1,466 | 17.3% |
| `open` | 631 | 7.4% |
| `search` | 396 | 4.7% |
| `verify` | 214 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 394 | 63% |
| `conventions` | 196 | 31.4% |
| `invariant-shape` | 26 | 4.2% |
| `reference-repos` | 4 | 0.6% |
| `screenshot` | 3 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,067 sessions.

**Ran to an end without a report:** 546 of 2,011 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,104,412,904 tokens** over 2,531 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.5% of that prompt was served from cache**, over the 2,506 of 2,531 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 570,388 | 2,801,899 | 9,217,315 | 35,882,108 | 3,104,412,904 |
| messages per session | 83 | 221 | 338 | 598 | 212,632 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 739 | 35.8% |
| `engineer` | 703 | 34% |
| `atomaton` | 530 | 25.6% |
| `architect` | 87 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,366 | 1,032 | 568 | 2.8% |
| `read` | 22,572 | 250 | 20 | 1.1% |
| `grep` | 11,762 | 355 | 26 | 3% |
| `edit` | 5,862 | 141 | 1 | 2.4% |
| `check_merge_readiness` | 1,911 | 51 | 2 | 2.7% |
| `load_skill` | 1,895 | 14 | 3 | 0.7% |
| `get_issue_comments` | 1,668 | 17 | 4 | 1% |
| `fetch` | 1,504 | 107 | 1 | 7.1% |
| `commit_and_push` | 1,430 | 122 | 5 | 8.5% |
| `get_pr` | 1,411 | 15 | 4 | 1.1% |
| `get_issue` | 1,296 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,246 | 52 | 0 | 4.2% |
| `create_pr` | 1,051 | 197 | 3 | 18.7% |
| `get_pr_diff` | 898 | 3 | 0 | 0.3% |
| `write` | 820 | 13 | 0 | 1.6% |
| `get_branch` | 763 | 9 | 1 | 1.2% |
| `request_close_issue` | 654 | 8 | 0 | 1.2% |
| `glob` | 639 | 3 | 1 | 0.5% |
| `list` | 631 | 6 | 0 | 1% |
| `merge_base_into_branch` | 566 | 73 | 9 | 12.9% |
| `search_issues` | 562 | 1 | 0 | 0.2% |
| `merge_pr` | 548 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 502 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 422 | 20 | 1 | 4.7% |
| `search_code` | 420 | 0 | 2 | 0% |
| `update_pr` | 405 | 26 | 0 | 6.4% |
| `create_sub_issue` | 321 | 12 | 2 | 3.7% |
| `delegate` | 303 | 3 | 0 | 1% |
| `get_workflow_run` | 288 | 9 | 3 | 3.1% |
| `get_job_log` | 252 | 9 | 1 | 3.6% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 206 | 17 | 1 | 8.3% |
| `list_prs` | 197 | 0 | 5 | 0% |
| `delegate_large` | 136 | 3 | 0 | 2.2% |
| `create_root_issue` | 135 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 123 | 0 | 0 | 0% |
| `search_remote_code` | 121 | 35 | 0 | 28.9% |
| `delegate_readonly` | 109 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 52 | 2 | 0 | 3.8% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `get_issue_family` | 18 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `read_public_thread` | 10 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 26,857 | 71.9% |
| `edit` | 4,492 | 12% |
| `search` | 2,961 | 7.9% |
| `open` | 1,821 | 4.9% |
| `verify` | 1,235 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 927 | 48.9% |
| `conventions` | 884 | 46.6% |
| `invariant-shape` | 42 | 2.2% |
| `web-search` | 16 | 0.8% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `screenshot` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,390 sessions.

**Ran to an end without a report:** 608 of 2,321 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,238,857,996 tokens** over 2,940 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 2,913 of 2,940 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,149 | 3,202,052 | 11,424,370 | 73,718,100 | 4,238,857,996 |
| messages per session | 88 | 234 | 398 | 731 | 266,193 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 874 | 36.6% |
| `engineer` | 810 | 33.9% |
| `atomaton` | 610 | 25.5% |
| `architect` | 88 | 3.7% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,943 | 1,204 | 691 | 2.6% |
| `read` | 29,064 | 284 | 20 | 1% |
| `grep` | 16,743 | 467 | 46 | 2.8% |
| `edit` | 8,095 | 179 | 1 | 2.2% |
| `fetch` | 2,565 | 205 | 1 | 8% |
| `check_merge_readiness` | 2,133 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,030 | 17 | 14 | 0.8% |
| `load_skill` | 1,996 | 23 | 3 | 1.2% |
| `get_pr` | 1,776 | 24 | 4 | 1.4% |
| `get_issue` | 1,663 | 19 | 7 | 1.1% |
| `commit_and_push` | 1,638 | 132 | 5 | 8.1% |
| `get_check_runs` | 1,601 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,233 | 255 | 3 | 20.7% |
| `get_pr_diff` | 1,041 | 6 | 0 | 0.6% |
| `write` | 1,025 | 15 | 0 | 1.5% |
| `list` | 1,023 | 11 | 0 | 1.1% |
| `get_branch` | 976 | 9 | 1 | 0.9% |
| `glob` | 971 | 4 | 2 | 0.4% |
| `request_close_issue` | 766 | 9 | 0 | 1.2% |
| `search_issues` | 696 | 1 | 3 | 0.1% |
| `merge_pr` | 619 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 571 | 73 | 9 | 12.8% |
| `search_code` | 472 | 0 | 2 | 0% |
| `list_workflow_runs` | 422 | 20 | 1 | 4.7% |
| `update_pr` | 405 | 26 | 0 | 6.4% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 288 | 9 | 3 | 3.1% |
| `list_prs` | 265 | 0 | 5 | 0% |
| `get_job_log` | 252 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `search_remote_code` | 169 | 52 | 0 | 30.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 144 | 3 | 0 | 2.1% |
| `delegate_readonly` | 138 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 130 | 0 | 3 | 0% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `get_issue_family` | 18 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `read_public_thread` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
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
| `other` | 33,704 | 73.4% |
| `edit` | 5,165 | 11.2% |
| `search` | 3,498 | 7.6% |
| `open` | 2,094 | 4.6% |
| `verify` | 1,482 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 927 | 42% |
| `conventions` | 884 | 40.1% |
| `project/conventions` | 241 | 10.9% |
| `invariant-shape` | 42 | 1.9% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,520 sessions.

**Ran to an end without a report:** 608 of 2,321 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 130 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,238,857,996 tokens** over 2,940 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 2,913 of 2,940 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,149 | 3,202,052 | 11,424,370 | 73,718,100 | 4,238,857,996 |
| messages per session | 83 | 232 | 396 | 731 | 266,786 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 903 | 35.8% |
| `reviewer` | 886 | 35.2% |
| `atomaton` | 634 | 25.2% |
| `architect` | 88 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,943 | 1,204 | 691 | 2.6% |
| `read` | 29,064 | 284 | 20 | 1% |
| `grep` | 16,743 | 467 | 46 | 2.8% |
| `edit` | 8,095 | 179 | 1 | 2.2% |
| `fetch` | 2,565 | 205 | 1 | 8% |
| `check_merge_readiness` | 2,133 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,030 | 17 | 14 | 0.8% |
| `load_skill` | 1,996 | 23 | 3 | 1.2% |
| `get_pr` | 1,776 | 24 | 4 | 1.4% |
| `get_issue` | 1,663 | 19 | 7 | 1.1% |
| `commit_and_push` | 1,638 | 132 | 5 | 8.1% |
| `get_check_runs` | 1,601 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,233 | 255 | 3 | 20.7% |
| `get_pr_diff` | 1,041 | 6 | 0 | 0.6% |
| `write` | 1,025 | 15 | 0 | 1.5% |
| `list` | 1,023 | 11 | 0 | 1.1% |
| `get_branch` | 976 | 9 | 1 | 0.9% |
| `glob` | 971 | 4 | 2 | 0.4% |
| `request_close_issue` | 766 | 9 | 0 | 1.2% |
| `search_issues` | 696 | 1 | 3 | 0.1% |
| `merge_pr` | 619 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 571 | 73 | 9 | 12.8% |
| `search_code` | 472 | 0 | 2 | 0% |
| `list_workflow_runs` | 422 | 20 | 1 | 4.7% |
| `update_pr` | 405 | 26 | 0 | 6.4% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 288 | 9 | 3 | 3.1% |
| `list_prs` | 265 | 0 | 5 | 0% |
| `get_job_log` | 252 | 9 | 1 | 3.6% |
| `launch_sub_agent` | 232 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `search_remote_code` | 169 | 52 | 0 | 30.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_large` | 144 | 3 | 0 | 2.1% |
| `delegate_readonly` | 138 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 130 | 0 | 3 | 0% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `get_issue_family` | 18 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `read_public_thread` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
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
| `other` | 33,704 | 73.4% |
| `edit` | 5,165 | 11.2% |
| `search` | 3,498 | 7.6% |
| `open` | 2,094 | 4.6% |
| `verify` | 1,482 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 927 | 42% |
| `conventions` | 884 | 40.1% |
| `project/conventions` | 241 | 10.9% |
| `invariant-shape` | 42 | 1.9% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-24 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-24 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-24 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-24 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-24 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-24 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-24 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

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
| **Atomaton Check** | (all) | 5095 |
| Atomaton Check | `run list` | 1856 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1302 |
| Atomaton Check | `api graphql` | 434 |
| Atomaton Check | `api repos/:repo/issues/:n` | 312 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 264 |
| Atomaton Check | `issue list` | 252 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 98 |
| Atomaton Check | `pr list` | 96 |
| Atomaton Check | `api repos/:repo/collaborators` | 84 |
| Atomaton Check | `issue create` | 84 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 36 |
| Atomaton Check | `workflow run` | 36 |
| Atomaton Check | `pr view` | 25 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 24 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 24 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 13 |
| Atomaton Check | `api rate_limit` | 12 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 12 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 12 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 12 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 12 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 12 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 12 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 12 |
| Atomaton Check | `issue close` | 12 |
| Atomaton Check | `issue comment` | 12 |
| Atomaton Check | `release download` | 12 |
| Atomaton Check | `api user` | 10 |
| Atomaton Check | `api repos/:repo/commits/4874da22db6381b3b6595966f18c991bfe221c7b/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/49b12d57af78091459db39017ac06ed2660842bb/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/4cdf881780d7b7c23821162873586ee74321d600/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/52d3bd7bca9595fadbfc674d1b64f3fc34558d67/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/5e1f5c2c7dbc31998da86cda3dbc988bdf6be4d5/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/6d8e3b42120df9c61997ad4011526be0628bc015/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/8019f2fef0a1a76eaf3c07c139fd25484a2f3a53/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/a8ad208f29db261ec1017ed7957cdae5f4ca2a40/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/b0df72d5af7b8805625c4378cc240300df62b4fd/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/bae58bfcb0d7fca84c613df4246720e1d51c3c82/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ef40a3ab357ddd4b29efa0bc520aca8dfdeec924/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/f150e6b4c491c5334da386d46cf7ee10eab56c4c/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/f25d9afe1c1e6a9a7bdc1ab4531acd16bfefef43/check-runs` | 1 |
| **Atomaton Runner** | (all) | 2112 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 525 |
| Atomaton Runner | `api graphql` | 336 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 253 |
| Atomaton Runner | `run list` | 217 |
| Atomaton Runner | `pr view` | 155 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 59 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 51 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 49 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 37 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 37 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 35 |
| Atomaton Runner | `api rate_limit` | 33 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 29 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 25 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 25 |
| Atomaton Runner | `pr list` | 22 |
| Atomaton Runner | `api repos/:repo/collaborators` | 20 |
| Atomaton Runner | `workflow run` | 19 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2055` | 16 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2183` | 13 |
| Atomaton Runner | `issue view` | 11 |
| Atomaton Runner | `api repos/:repo/commits/4874da22db6381b3b6595966f18c991bfe221c7b/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/b0df72d5af7b8805625c4378cc240300df62b4fd/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/5e1f5c2c7dbc31998da86cda3dbc988bdf6be4d5/check-runs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/52d3bd7bca9595fadbfc674d1b64f3fc34558d67/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2055...b0df72d5af7b8805625c4378cc240300df62b4fd` | 7 |
| Atomaton Runner | `api repos/:repo/commits/6d8e3b42120df9c61997ad4011526be0628bc015/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...4874da22db6381b3b6595966f18c991bfe221c7b` | 6 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 6 |
| Atomaton Runner | `label create` | 6 |
| Atomaton Runner | `search code` | 6 |
| Atomaton Runner | `api repos/:repo/commits/49b12d57af78091459db39017ac06ed2660842bb/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/8019f2fef0a1a76eaf3c07c139fd25484a2f3a53/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/ef40a3ab357ddd4b29efa0bc520aca8dfdeec924/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/f25d9afe1c1e6a9a7bdc1ab4531acd16bfefef43/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...52d3bd7bca9595fadbfc674d1b64f3fc34558d67` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...5e1f5c2c7dbc31998da86cda3dbc988bdf6be4d5` | 5 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2055...6d8e3b42120df9c61997ad4011526be0628bc015` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...49b12d57af78091459db39017ac06ed2660842bb` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...ef40a3ab357ddd4b29efa0bc520aca8dfdeec924` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...f25d9afe1c1e6a9a7bdc1ab4531acd16bfefef43` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...8019f2fef0a1a76eaf3c07c139fd25484a2f3a53` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2274` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2293` | 2 |
| Atomaton Runner | `api repos/:repo/issues` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Runner | `issue comment` | 2 |
| Atomaton Runner | `pr create` | 2 |
| Atomaton Runner | `pr edit` | 2 |
| Atomaton Runner | `api repos/:repo/branches/main` | 1 |
| Atomaton Runner | `api repos/:repo/commits/999ee46efdcd16497f595197dd7629000b2c8f91/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2285` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2285` | 1 |
| Atomaton Runner | `pr merge` | 1 |
| Atomaton Runner | `workflow view` | 1 |
| **Atomaton Patrol** | (all) | 1139 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 440 |
| Atomaton Patrol | `api graphql` | 330 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 133 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 76 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 60 |
| Atomaton Patrol | `api rate_limit` | 14 |
| Atomaton Patrol | `pr view` | 12 |
| Atomaton Patrol | `run list` | 12 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 8 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/commits/8019f2fef0a1a76eaf3c07c139fd25484a2f3a53/check-runs` | 3 |
| Atomaton Patrol | `api repos/:repo/commits/f25d9afe1c1e6a9a7bdc1ab4531acd16bfefef43/check-runs` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Patrol | `label create` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/ef40a3ab357ddd4b29efa0bc520aca8dfdeec924/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Patrol | `workflow run` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/49b12d57af78091459db39017ac06ed2660842bb/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/5e1f5c2c7dbc31998da86cda3dbc988bdf6be4d5/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/6d8e3b42120df9c61997ad4011526be0628bc015/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/999ee46efdcd16497f595197dd7629000b2c8f91/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |
| **Atomaton Validate PR** | (all) | 633 |
| Atomaton Validate PR | `pr view` | 87 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 74 |
| Atomaton Validate PR | `api graphql` | 62 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 52 |
| Atomaton Validate PR | `run list` | 44 |
| Atomaton Validate PR | `release download` | 27 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 26 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 23 |
| Atomaton Validate PR | `workflow run` | 23 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 22 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 19 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 19 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 13 |
| Atomaton Validate PR | `workflow view` | 13 |
| Atomaton Validate PR | `api repos/:repo/commits/49b12d57af78091459db39017ac06ed2660842bb/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/4874da22db6381b3b6595966f18c991bfe221c7b/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/52d3bd7bca9595fadbfc674d1b64f3fc34558d67/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/5e1f5c2c7dbc31998da86cda3dbc988bdf6be4d5/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/b0df72d5af7b8805625c4378cc240300df62b4fd/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/ef40a3ab357ddd4b29efa0bc520aca8dfdeec924/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/f25d9afe1c1e6a9a7bdc1ab4531acd16bfefef43/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/16a165fc6712a685e7ea32f7b54feb3365ce544a...ef40a3ab357ddd4b29efa0bc520aca8dfdeec924` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...49b12d57af78091459db39017ac06ed2660842bb` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...b0df72d5af7b8805625c4378cc240300df62b4fd` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/38e705207e8ff857fa4f0a4ce252f960b9a79fea...52d3bd7bca9595fadbfc674d1b64f3fc34558d67` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/f150e6b4c491c5334da386d46cf7ee10eab56c4c/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2055` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/4cdf881780d7b7c23821162873586ee74321d600/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/6d8e3b42120df9c61997ad4011526be0628bc015/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/a8ad208f29db261ec1017ed7957cdae5f4ca2a40/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/16a165fc6712a685e7ea32f7b54feb3365ce544a...a8ad208f29db261ec1017ed7957cdae5f4ca2a40` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...f150e6b4c491c5334da386d46cf7ee10eab56c4c` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2183` | 4 |
| Atomaton Validate PR | `issue comment` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/717e0a2157bdb08fa0e8a6f05db1b8ec1ec3c2de/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/8019f2fef0a1a76eaf3c07c139fd25484a2f3a53/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/b5746a05386f4d886efd9261447b0f4ecd93cf9d/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/bae58bfcb0d7fca84c613df4246720e1d51c3c82/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/f150e6b4c491c5334da386d46cf7ee10eab56c4c/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...5e1f5c2c7dbc31998da86cda3dbc988bdf6be4d5` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/38e705207e8ff857fa4f0a4ce252f960b9a79fea...8019f2fef0a1a76eaf3c07c139fd25484a2f3a53` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...6d8e3b42120df9c61997ad4011526be0628bc015` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...f150e6b4c491c5334da386d46cf7ee10eab56c4c` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Manual Comment** | (all) | 385 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 134 |
| Atomaton Manual Comment | `api graphql` | 94 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 32 |
| Atomaton Manual Comment | `run list` | 30 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 12 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 10 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 8 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 6 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 4 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 4 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 4 |
| Atomaton Manual Comment | `pr list` | 4 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls` | 3 |
| Atomaton Manual Comment | `label create` | 3 |
| Atomaton Manual Comment | `workflow run` | 3 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2057` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `issue comment` | 2 |
| Atomaton Manual Comment | `issue list` | 2 |
| Atomaton Manual Comment | `issue view` | 2 |
| Atomaton Manual Comment | `pr view` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/actions/workflows/atomaton-deploy.yml/runs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/actions/workflows/atomaton-update.yml/runs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/refs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Manual Comment | `issue create` | 1 |
| Atomaton Manual Comment | `pr create` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 166 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 69 |
| Atomaton Sub-Issue Closed | `api graphql` | 64 |
| Atomaton Sub-Issue Closed | `pr list` | 17 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 11 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2214` | 1 |
| Atomaton Sub-Issue Closed | `issue comment` | 1 |
| **Atomaton Update** | (all) | 15 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/f150e6b4c491c5334da386d46cf7ee10eab56c4c` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton PR Entry** | (all) | 9 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton PR Entry | `pr view` | 2 |
| Atomaton PR Entry | `run list` | 2 |
| Atomaton PR Entry | `workflow run` | 2 |
| Atomaton PR Entry | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| **Atomaton Deploy** | (all) | 7 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 4 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...16a165fc6712a685e7ea32f7b54feb3365ce544a` | 1 |
| **Atomaton PR Closed** | (all) | 7 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/f150e6b4c491c5334da386d46cf7ee10eab56c4c/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 9569 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 06:00 | 108 | 12159 | 1260 | Atomaton Manual Comment: 122, Atomaton Validate PR: 641, Atomaton Runner: 3461, Atomaton Check: 6239, Atomaton Entry: 102, Atomaton Patrol: 1509, Atomaton PR Closed: 67, Atomaton Deploy: 14, Atomaton Deploy Entry: 2, Atomaton New Release: 2 |
| 2026-12-24 07:00 | 81 | 8553 | 901 | Atomaton Validate PR: 445, Atomaton Runner: 2036, Atomaton Check: 4631, Atomaton Patrol: 1256, Atomaton PR Closed: 93, Atomaton Deploy: 24, Atomaton Deploy Entry: 5, Atomaton New Release: 2, Atomaton Manual Comment: 15, Atomaton Sub-Issue Closed: 46 |
| 2026-12-24 08:00 | 92 | 6057 | 595 | Atomaton PR Closed: 57, Atomaton Validate PR: 318, Atomaton Patrol: 1006, Atomaton Deploy: 19, Atomaton Runner: 1044, Atomaton Check: 2981, Atomaton Deploy Entry: 3, Atomaton Manual Comment: 357, Atomaton Sub-Issue Closed: 243, Atomaton Update: 18, Atomaton New Release: 3, Atomaton PR Entry: 8 |
| 2026-12-24 09:00 | 61 | 4713 | 656 | Atomaton Validate PR: 221, Atomaton PR Closed: 16, Atomaton Patrol: 931, Atomaton Check: 2141, Atomaton Deploy: 10, Atomaton Deploy Entry: 2, Atomaton Runner: 725, Atomaton Entry: 174, Atomaton Manual Comment: 146, Atomaton Sub-Issue Closed: 327, Atomaton Update: 17, Atomaton New Release: 3 |
| 2026-12-24 10:00 | 82 | 9605 | 1027 | Atomaton Validate PR: 558, Atomaton Manual Comment: 627, Atomaton Check: 5103, Atomaton Deploy: 9, Atomaton Runner: 2029, Atomaton Patrol: 1107, Atomaton Sub-Issue Closed: 137, Atomaton PR Closed: 7, Atomaton PR Entry: 9, Atomaton Deploy Entry: 1, Atomaton New Release: 3, Atomaton Update: 15 |
| 2026-12-24 11:00 | 16 | 1041 | 101 | Atomaton Validate PR: 140, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 29, Atomaton Runner: 357, Atomaton Check: 431, Atomaton Deploy: 3, Atomaton Patrol: 79 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51568943204#1** |  |  | 119 | 31 | 77 | 27 |
| 51568943204 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |  |  |
| 51568943204 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51568943204 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 51568943204 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51568943204 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51568943204 | Atomaton Runner / run | `api repos/:repo/commits/ef40a3ab357ddd4b29efa0bc520aca8dfdeec924/check-runs` | 5 |  |  |  |
| 51568943204 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51568943204 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51568943204 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51568943204 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51568943204 | Atomaton Runner / run | `api repos/:repo/compare/main...ef40a3ab357ddd4b29efa0bc520aca8dfdeec924` | 3 |  |  |  |
| 51568943204 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51568943204 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51568943204 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51568943204 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51568943204 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51568943204 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51568943204 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51568943204 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51568943204 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51568934367#1** |  |  | 134 | 27 | 85 | 31 |
| 51568934367 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51568934367 | Atomaton Runner / run | `api graphql` | 20 |  |  |  |
| 51568934367 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51568934367 | Atomaton Runner / run | `run list` | 13 |  |  |  |
| 51568934367 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51568934367 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 9 |  |  |  |
| 51568934367 | Atomaton Runner / run | `api repos/:repo/commits/52d3bd7bca9595fadbfc674d1b64f3fc34558d67/check-runs` | 5 |  |  |  |
| 51568934367 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2183` | 5 |  |  |  |
| 51568934367 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 4 |  |  |  |
| 51568934367 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51568934367 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 4 |  |  |  |
| 51568934367 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51568934367 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51568934367 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51568934367 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2183...52d3bd7bca9595fadbfc674d1b64f3fc34558d67` | 3 |  |  |  |
| 51568934367 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51568934367 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51568934367 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51568934367 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51568934367 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51568934367 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51570026447#1** |  |  | 19 | 3 |  |  |
| 51570026447 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51570026447 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51570026447 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51570026447 | Atomaton Validate PR / validate | `api repos/:repo/commits/4cdf881780d7b7c23821162873586ee74321d600/check-runs` | 2 |  |  |  |
| 51570026447 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51570026447 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51570026447 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51570026447 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51570026447 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51570026447 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51570000299#1** |  |  | 12 | 1 |  |  |
| 51570000299 | Atomaton Validate PR / machinery | `api repos/:repo/compare/38e705207e8ff857fa4f0a4ce252f960b9a79fea...52d3bd7bca9595fadbfc674d1b64f3fc34558d67` | 1 |  |  |  |
| 51570000299 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51570000299 | Atomaton Validate PR / validate | `api repos/:repo/commits/52d3bd7bca9595fadbfc674d1b64f3fc34558d67/check-runs` | 2 |  |  |  |
| 51570000299 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51570000299 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51570000299 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51570000299 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51570000299 | Atomaton Validate PR / validate | `api repos/:repo/compare/38e705207e8ff857fa4f0a4ce252f960b9a79fea...52d3bd7bca9595fadbfc674d1b64f3fc34558d67` | 1 |  |  |  |
| 51570000299 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |  |  |  |
| 51570000299 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51569141338#1** |  |  | 129 | 28 | 78 | 31 |
| 51569141338 | Atomaton Runner / run | `api graphql` | 24 |  |  |  |
| 51569141338 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 19 |  |  |  |
| 51569141338 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51569141338 | Atomaton Runner / run | `pr view` | 14 |  |  |  |
| 51569141338 | Atomaton Runner / run | `run list` | 13 |  |  |  |
| 51569141338 | Atomaton Runner / run | `api repos/:repo/commits/b0df72d5af7b8805625c4378cc240300df62b4fd/check-runs` | 6 |  |  |  |
| 51569141338 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2055` | 6 |  |  |  |
| 51569141338 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51569141338 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51569141338 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51569141338 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2055...b0df72d5af7b8805625c4378cc240300df62b4fd` | 4 |  |  |  |
| 51569141338 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51569141338 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51569141338 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51569141338 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51569141338 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51569141338 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51569141338 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51569141338 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51569141338 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51570137446#1** |  |  | 12 | 1 |  |  |
| 51570137446 | Atomaton Validate PR / machinery | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...b0df72d5af7b8805625c4378cc240300df62b4fd` | 1 |  |  |  |
| 51570137446 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51570137446 | Atomaton Validate PR / validate | `api repos/:repo/commits/b0df72d5af7b8805625c4378cc240300df62b4fd/check-runs` | 2 |  |  |  |
| 51570137446 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51570137446 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51570137446 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51570137446 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51570137446 | Atomaton Validate PR / validate | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...b0df72d5af7b8805625c4378cc240300df62b4fd` | 1 |  |  |  |
| 51570137446 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2055` | 1 |  |  |  |
| 51570137446 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51570199699#1** |  |  | 38 | 9 |  |  |
| 51570199699 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 51570199699 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51570199699 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51570199699 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51570199699 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51570199699 | Atomaton Validate PR / validate | `api repos/:repo/commits/4874da22db6381b3b6595966f18c991bfe221c7b/check-runs` | 2 |  |  |  |
| 51570199699 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51570199699 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51570199699 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51570199699 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51570199699 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51570788366#1** |  |  | 48 | 9 |  |  |
| 51570788366 | Atomaton Validate PR / machinery | `api repos/:repo/compare/38e705207e8ff857fa4f0a4ce252f960b9a79fea...52d3bd7bca9595fadbfc674d1b64f3fc34558d67` | 1 |  |  |  |
| 51570788366 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51570788366 | Atomaton Validate PR / validate | `api graphql` | 10 |  |  |  |
| 51570788366 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51570788366 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51570788366 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51570788366 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51570788366 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51570788366 | Atomaton Validate PR / validate | `api repos/:repo/commits/52d3bd7bca9595fadbfc674d1b64f3fc34558d67/check-runs` | 2 |  |  |  |
| 51570788366 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51570788366 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51570788366 | Atomaton Validate PR / validate | `api repos/:repo/compare/38e705207e8ff857fa4f0a4ce252f960b9a79fea...52d3bd7bca9595fadbfc674d1b64f3fc34558d67` | 1 |  |  |  |
| 51570788366 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |  |  |  |
| 51570788366 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51570788366 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51570801674#1** |  |  | 26 | 5 |  |  |
| 51570801674 | Atomaton Validate PR / machinery | `api repos/:repo/compare/16a165fc6712a685e7ea32f7b54feb3365ce544a...a8ad208f29db261ec1017ed7957cdae5f4ca2a40` | 1 |  |  |  |
| 51570801674 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51570801674 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51570801674 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51570801674 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51570801674 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51570801674 | Atomaton Validate PR / validate | `api repos/:repo/commits/a8ad208f29db261ec1017ed7957cdae5f4ca2a40/check-runs` | 2 |  |  |  |
| 51570801674 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51570801674 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51570801674 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51570801674 | Atomaton Validate PR / validate | `api repos/:repo/compare/16a165fc6712a685e7ea32f7b54feb3365ce544a...a8ad208f29db261ec1017ed7957cdae5f4ca2a40` | 1 |  |  |  |
| 51570801674 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51570801674 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51570801674 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51570791124#1** |  |  | 8 | 1 |  |  |
| 51570791124 | Atomaton Validate PR / validate | `api repos/:repo/commits/b5746a05386f4d886efd9261447b0f4ecd93cf9d/check-runs` | 2 |  |  |  |
| 51570791124 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51570791124 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51570791124 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51570791124 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51570791124 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51570791124 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51571015974#1** |  |  | 49 | 9 |  |  |
| 51571015974 | Atomaton Validate PR / machinery | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...b0df72d5af7b8805625c4378cc240300df62b4fd` | 1 |  |  |  |
| 51571015974 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51571015974 | Atomaton Validate PR / validate | `api graphql` | 11 |  |  |  |
| 51571015974 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51571015974 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51571015974 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51571015974 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51571015974 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51571015974 | Atomaton Validate PR / validate | `api repos/:repo/commits/b0df72d5af7b8805625c4378cc240300df62b4fd/check-runs` | 2 |  |  |  |
| 51571015974 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51571015974 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51571015974 | Atomaton Validate PR / validate | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...b0df72d5af7b8805625c4378cc240300df62b4fd` | 1 |  |  |  |
| 51571015974 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2055` | 1 |  |  |  |
| 51571015974 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 51571015974 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51571179897#1** |  |  | 0 | 0 |  |  |
| **51571275416#1** |  |  | 3 | 0 |  |  |
| 51571275416 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51571275416 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51571275416 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51570581803#1** |  |  | 135 | 27 | 91 | 42 |
| 51570581803 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51570581803 | Atomaton Runner / run | `api graphql` | 17 |  |  |  |
| 51570581803 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51570581803 | Atomaton Runner / run | `pr view` | 15 |  |  |  |
| 51570581803 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51570581803 | Atomaton Runner / run | `api repos/:repo/commits/4874da22db6381b3b6595966f18c991bfe221c7b/check-runs` | 7 |  |  |  |
| 51570581803 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 7 |  |  |  |
| 51570581803 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51570581803 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51570581803 | Atomaton Runner / run | `api repos/:repo/compare/main...4874da22db6381b3b6595966f18c991bfe221c7b` | 4 |  |  |  |
| 51570581803 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51570581803 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51570581803 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51570581803 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51570581803 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51570581803 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51570581803 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51570581803 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-2285` | 1 |  |  |  |
| 51570581803 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51570581803 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51570581803 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51570581803 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51570581803 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 51570581803 | Atomaton Runner / run | `workflow view` | 1 |  |  |  |
| **51571549326#1** |  |  | 29 | 4 |  |  |
| 51571549326 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2214` | 1 |  |  |  |
| 51571549326 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51571549326 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51571549326 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51571549326 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51571549326 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51571549326 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51571549326 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51571549326 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51571549326 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51571549326 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51571549326 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 12 |  |  |  |
| 51571549326 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51571548474#1** |  |  | 2 | 0 |  |  |
| 51571548474 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51571548474 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51570035549#1** |  |  | 127 | 24 | 175 | 76 |
| 51570035549 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 32 |  |  |  |
| 51570035549 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51570035549 | Atomaton Runner / run | `pr view` | 14 |  |  |  |
| 51570035549 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51570035549 | Atomaton Runner / run | `search code` | 6 |  |  |  |
| 51570035549 | Atomaton Runner / run | `api repos/:repo/commits/49b12d57af78091459db39017ac06ed2660842bb/check-runs` | 5 |  |  |  |
| 51570035549 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51570035549 | Atomaton Runner / run | `api graphql` | 4 |  |  |  |
| 51570035549 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 4 |  |  |  |
| 51570035549 | Atomaton Runner / run | `api rate_limit` | 3 |  |  |  |
| 51570035549 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51570035549 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51570035549 | Atomaton Runner / run | `api repos/:repo/compare/main...49b12d57af78091459db39017ac06ed2660842bb` | 3 |  |  |  |
| 51570035549 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51570035549 | Atomaton Runner / run | `api repos/:repo/issues` | 2 |  |  |  |
| 51570035549 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |  |  |
| 51570035549 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51570035549 | Atomaton Runner / run | `label create` | 2 |  |  |  |
| 51570035549 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51570035549 | Atomaton Runner / run | `api repos/:repo/branches/main` | 1 |  |  |  |
| 51570035549 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51570035549 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51570035549 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51570035549 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51570035549 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51570035549 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51571792520#1** |  |  | 9 | 1 |  |  |
| 51571792520 | Atomaton Validate PR / validate | `api repos/:repo/commits/717e0a2157bdb08fa0e8a6f05db1b8ec1ec3c2de/check-runs` | 2 |  |  |  |
| 51571792520 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51571792520 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51571792520 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51571792520 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51571792520 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51571792520 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51571792520 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51572151077#1** |  |  | 79 | 0 | 93 | 27 |
| 51572151077 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51572151077 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51572151077 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 70 |  |  |  |
| 51572151077 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |  |  |
| 51572151077 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51572151077 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| **51571296432#1** |  |  | 95 | 21 | 115 | 60 |
| 51571296432 | Atomaton Runner / run | `api graphql` | 31 |  |  |  |
| 51571296432 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |  |  |
| 51571296432 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51571296432 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51571296432 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51571296432 | Atomaton Runner / run | `issue view` | 3 |  |  |  |
| 51571296432 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51571296432 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51571296432 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51571296432 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51571296432 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2285` | 1 |  |  |  |
| 51571296432 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51571296432 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51571296432 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51571296432 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51571296432 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51571296432 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51571296432 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
