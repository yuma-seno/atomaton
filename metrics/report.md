# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,690 | 4.1% | 61 | 4,724 | 7 | 8.8 |
| Last 30 days | 5,391 | 4.1% | 96 | 5,108 | 9 | 10.1 |
| Last year | 6,225 | 4.7% | 115 | 10,246 | 9 | 11.1 |
| All time | 6,225 | 4.7% | 115 | 10,246 | 9 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,930 |
| `failed` | 185 |
| `context_limit` | 69 |
| `stopped` | 41 |

## Last 7 days

882 sessions.

**Ran to an end without a report:** 215 of 865 sessions whose last run the core recorded as `completed` — 24.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**835,020,811 tokens** over 1,327 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.5% of that prompt was served from cache**, over the 1,304 of 1,327 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 382,743 | 1,377,127 | 3,909,043 | 9,592,390 | 835,020,811 |
| messages per session | 58 | 149 | 283 | 345 | 65,161 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 308 | 34.9% |
| `engineer` | 305 | 34.6% |
| `atomaton` | 203 | 23% |
| `architect` | 66 | 7.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,531 | 380 | 134 | 4.5% |
| `read` | 4,822 | 100 | 3 | 2.1% |
| `grep` | 3,024 | 239 | 7 | 7.9% |
| `check_merge_readiness` | 1,036 | 41 | 2 | 4% |
| `edit` | 708 | 16 | 0 | 2.3% |
| `get_issue_comments` | 657 | 16 | 2 | 2.4% |
| `commit_and_push` | 633 | 65 | 4 | 10.3% |
| `load_skill` | 626 | 13 | 1 | 2.1% |
| `merge_base_into_branch` | 478 | 61 | 9 | 12.8% |
| `create_pr` | 477 | 124 | 2 | 26% |
| `get_issue` | 452 | 4 | 0 | 0.9% |
| `list_workflow_runs` | 418 | 20 | 1 | 4.8% |
| `get_pr` | 409 | 9 | 1 | 2.2% |
| `get_pr_diff` | 380 | 2 | 0 | 0.5% |
| `search_issues` | 282 | 0 | 0 | 0% |
| `get_workflow_run` | 281 | 9 | 3 | 3.2% |
| `request_close_issue` | 258 | 4 | 0 | 1.6% |
| `get_job_log` | 246 | 7 | 1 | 2.8% |
| `delegate` | 238 | 1 | 0 | 0.4% |
| `get_check_runs` | 217 | 13 | 0 | 6% |
| `merge_pr` | 194 | 2 | 0 | 1% |
| `get_branch` | 190 | 5 | 1 | 2.6% |
| `update_pr` | 179 | 6 | 0 | 3.4% |
| `fetch` | 177 | 10 | 0 | 5.6% |
| `create_sub_issue` | 143 | 7 | 1 | 4.9% |
| `write` | 140 | 3 | 0 | 2.1% |
| `search_code` | 139 | 0 | 0 | 0% |
| `glob` | 120 | 3 | 0 | 2.5% |
| `delegate_large` | 99 | 0 | 0 | 0% |
| `launch_sub_agent` | 97 | 15 | 1 | 15.5% |
| `delegate_readonly_large` | 92 | 0 | 0 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `list_prs` | 78 | 0 | 1 | 0% |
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
| `other` | 5,810 | 68.1% |
| `edit` | 1,480 | 17.3% |
| `open` | 631 | 7.4% |
| `search` | 396 | 4.6% |
| `verify` | 214 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 394 | 62.9% |
| `conventions` | 197 | 31.5% |
| `invariant-shape` | 26 | 4.2% |
| `reference-repos` | 4 | 0.6% |
| `screenshot` | 3 | 0.5% |
| `agent-prompt-surface` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,070 sessions.

**Ran to an end without a report:** 546 of 2,014 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,112,618,391 tokens** over 2,537 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.5% of that prompt was served from cache**, over the 2,512 of 2,537 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 568,952 | 2,803,923 | 9,217,315 | 35,882,108 | 3,112,618,391 |
| messages per session | 84 | 221 | 338 | 598 | 213,010 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 741 | 35.8% |
| `engineer` | 704 | 34% |
| `atomaton` | 530 | 25.6% |
| `architect` | 87 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,402 | 1,033 | 567 | 2.8% |
| `read` | 22,590 | 250 | 20 | 1.1% |
| `grep` | 11,782 | 355 | 26 | 3% |
| `edit` | 5,862 | 141 | 1 | 2.4% |
| `check_merge_readiness` | 1,915 | 51 | 2 | 2.7% |
| `load_skill` | 1,896 | 14 | 3 | 0.7% |
| `get_issue_comments` | 1,680 | 17 | 4 | 1% |
| `fetch` | 1,504 | 107 | 1 | 7.1% |
| `commit_and_push` | 1,432 | 122 | 5 | 8.5% |
| `get_pr` | 1,416 | 15 | 4 | 1.1% |
| `get_issue` | 1,301 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,248 | 52 | 0 | 4.2% |
| `create_pr` | 1,053 | 197 | 3 | 18.7% |
| `get_pr_diff` | 899 | 3 | 0 | 0.3% |
| `write` | 820 | 13 | 0 | 1.6% |
| `get_branch` | 765 | 9 | 1 | 1.2% |
| `request_close_issue` | 657 | 8 | 0 | 1.2% |
| `glob` | 639 | 3 | 1 | 0.5% |
| `list` | 631 | 6 | 0 | 1% |
| `merge_base_into_branch` | 572 | 73 | 9 | 12.8% |
| `search_issues` | 562 | 1 | 0 | 0.2% |
| `merge_pr` | 548 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 502 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 422 | 20 | 1 | 4.7% |
| `search_code` | 420 | 0 | 2 | 0% |
| `update_pr` | 406 | 26 | 0 | 6.4% |
| `create_sub_issue` | 321 | 12 | 2 | 3.7% |
| `delegate` | 303 | 3 | 0 | 1% |
| `get_workflow_run` | 288 | 9 | 3 | 3.1% |
| `get_job_log` | 252 | 9 | 1 | 3.6% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 206 | 17 | 1 | 8.3% |
| `list_prs` | 198 | 0 | 5 | 0% |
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
| `other` | 26,879 | 71.9% |
| `edit` | 4,506 | 12% |
| `search` | 2,961 | 7.9% |
| `open` | 1,821 | 4.9% |
| `verify` | 1,235 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 927 | 48.9% |
| `conventions` | 885 | 46.7% |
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

2,393 sessions.

**Ran to an end without a report:** 608 of 2,324 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,247,063,483 tokens** over 2,946 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 2,919 of 2,946 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 629,553 | 3,202,052 | 11,424,370 | 73,718,100 | 4,247,063,483 |
| messages per session | 88 | 234 | 398 | 731 | 266,571 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 876 | 36.6% |
| `engineer` | 811 | 33.9% |
| `atomaton` | 610 | 25.5% |
| `architect` | 88 | 3.7% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,979 | 1,205 | 690 | 2.6% |
| `read` | 29,082 | 284 | 20 | 1% |
| `grep` | 16,763 | 467 | 46 | 2.8% |
| `edit` | 8,095 | 179 | 1 | 2.2% |
| `fetch` | 2,565 | 205 | 1 | 8% |
| `check_merge_readiness` | 2,137 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,042 | 17 | 14 | 0.8% |
| `load_skill` | 1,997 | 23 | 3 | 1.2% |
| `get_pr` | 1,781 | 24 | 4 | 1.3% |
| `get_issue` | 1,668 | 19 | 7 | 1.1% |
| `commit_and_push` | 1,640 | 132 | 5 | 8% |
| `get_check_runs` | 1,603 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,235 | 255 | 3 | 20.6% |
| `get_pr_diff` | 1,042 | 6 | 0 | 0.6% |
| `write` | 1,025 | 15 | 0 | 1.5% |
| `list` | 1,023 | 11 | 0 | 1.1% |
| `get_branch` | 978 | 9 | 1 | 0.9% |
| `glob` | 971 | 4 | 2 | 0.4% |
| `request_close_issue` | 769 | 9 | 0 | 1.2% |
| `search_issues` | 696 | 1 | 3 | 0.1% |
| `merge_pr` | 619 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 577 | 73 | 9 | 12.7% |
| `search_code` | 472 | 0 | 2 | 0% |
| `list_workflow_runs` | 422 | 20 | 1 | 4.7% |
| `update_pr` | 406 | 26 | 0 | 6.4% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 288 | 9 | 3 | 3.1% |
| `list_prs` | 266 | 0 | 5 | 0% |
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
| `other` | 33,726 | 73.4% |
| `edit` | 5,179 | 11.3% |
| `search` | 3,498 | 7.6% |
| `open` | 2,094 | 4.6% |
| `verify` | 1,482 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 927 | 42% |
| `conventions` | 885 | 40.1% |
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

2,523 sessions.

**Ran to an end without a report:** 608 of 2,324 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 130 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,247,063,483 tokens** over 2,946 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 2,919 of 2,946 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 629,553 | 3,202,052 | 11,424,370 | 73,718,100 | 4,247,063,483 |
| messages per session | 84 | 231 | 396 | 731 | 267,164 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 904 | 35.8% |
| `reviewer` | 888 | 35.2% |
| `atomaton` | 634 | 25.1% |
| `architect` | 88 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,979 | 1,205 | 690 | 2.6% |
| `read` | 29,082 | 284 | 20 | 1% |
| `grep` | 16,763 | 467 | 46 | 2.8% |
| `edit` | 8,095 | 179 | 1 | 2.2% |
| `fetch` | 2,565 | 205 | 1 | 8% |
| `check_merge_readiness` | 2,137 | 51 | 2 | 2.4% |
| `get_issue_comments` | 2,042 | 17 | 14 | 0.8% |
| `load_skill` | 1,997 | 23 | 3 | 1.2% |
| `get_pr` | 1,781 | 24 | 4 | 1.3% |
| `get_issue` | 1,668 | 19 | 7 | 1.1% |
| `commit_and_push` | 1,640 | 132 | 5 | 8% |
| `get_check_runs` | 1,603 | 65 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,235 | 255 | 3 | 20.6% |
| `get_pr_diff` | 1,042 | 6 | 0 | 0.6% |
| `write` | 1,025 | 15 | 0 | 1.5% |
| `list` | 1,023 | 11 | 0 | 1.1% |
| `get_branch` | 978 | 9 | 1 | 0.9% |
| `glob` | 971 | 4 | 2 | 0.4% |
| `request_close_issue` | 769 | 9 | 0 | 1.2% |
| `search_issues` | 696 | 1 | 3 | 0.1% |
| `merge_pr` | 619 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 594 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 577 | 73 | 9 | 12.7% |
| `search_code` | 472 | 0 | 2 | 0% |
| `list_workflow_runs` | 422 | 20 | 1 | 4.7% |
| `update_pr` | 406 | 26 | 0 | 6.4% |
| `create_sub_issue` | 343 | 12 | 2 | 3.5% |
| `delegate` | 332 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 288 | 9 | 3 | 3.1% |
| `list_prs` | 266 | 0 | 5 | 0% |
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
| `other` | 33,726 | 73.4% |
| `edit` | 5,179 | 11.3% |
| `search` | 3,498 | 7.6% |
| `open` | 2,094 | 4.6% |
| `verify` | 1,482 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 927 | 42% |
| `conventions` | 885 | 40.1% |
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
| **Atomaton Check** | (all) | 4255 |
| Atomaton Check | `run list` | 1553 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1087 |
| Atomaton Check | `api graphql` | 357 |
| Atomaton Check | `api repos/:repo/issues/:n` | 260 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 220 |
| Atomaton Check | `issue list` | 210 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 81 |
| Atomaton Check | `pr list` | 80 |
| Atomaton Check | `api repos/:repo/collaborators` | 70 |
| Atomaton Check | `issue create` | 70 |
| Atomaton Check | `workflow run` | 31 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 30 |
| Atomaton Check | `pr view` | 22 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 20 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 20 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 12 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 11 |
| Atomaton Check | `api rate_limit` | 10 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 10 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 10 |
| Atomaton Check | `issue close` | 10 |
| Atomaton Check | `issue comment` | 10 |
| Atomaton Check | `release download` | 10 |
| Atomaton Check | `api user` | 9 |
| Atomaton Check | `api repos/:repo/commits/4874da22db6381b3b6595966f18c991bfe221c7b/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/49b12d57af78091459db39017ac06ed2660842bb/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/4cdf881780d7b7c23821162873586ee74321d600/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/52d3bd7bca9595fadbfc674d1b64f3fc34558d67/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/717e0a2157bdb08fa0e8a6f05db1b8ec1ec3c2de/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/857e50ce3970a8f1dc8c44f77ef80f4142c66b24/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/a8ad208f29db261ec1017ed7957cdae5f4ca2a40/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ad912bef24aedc57d94c258e5f64e6cc95fe0e50/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/b0df72d5af7b8805625c4378cc240300df62b4fd/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/b47d3f677984881978fb13520ab642c1c599f9fd/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/b5746a05386f4d886efd9261447b0f4ecd93cf9d/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ef40a3ab357ddd4b29efa0bc520aca8dfdeec924/check-runs` | 1 |
| **Atomaton Runner** | (all) | 2798 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 704 |
| Atomaton Runner | `api graphql` | 472 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 332 |
| Atomaton Runner | `run list` | 274 |
| Atomaton Runner | `pr view` | 200 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 76 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 66 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 61 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 48 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 47 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 47 |
| Atomaton Runner | `api rate_limit` | 43 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 34 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 34 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 32 |
| Atomaton Runner | `pr list` | 31 |
| Atomaton Runner | `workflow run` | 28 |
| Atomaton Runner | `api repos/:repo/collaborators` | 26 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2055` | 18 |
| Atomaton Runner | `api repos/:repo/commits/b0df72d5af7b8805625c4378cc240300df62b4fd/check-runs` | 17 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2183` | 16 |
| Atomaton Runner | `api repos/:repo/commits/52d3bd7bca9595fadbfc674d1b64f3fc34558d67/check-runs` | 15 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2055...b0df72d5af7b8805625c4378cc240300df62b4fd` | 11 |
| Atomaton Runner | `api repos/:repo/commits/4874da22db6381b3b6595966f18c991bfe221c7b/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...52d3bd7bca9595fadbfc674d1b64f3fc34558d67` | 9 |
| Atomaton Runner | `api repos/:repo/commits/b5746a05386f4d886efd9261447b0f4ecd93cf9d/check-runs` | 8 |
| Atomaton Runner | `issue view` | 8 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 7 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 7 |
| Atomaton Runner | `label create` | 7 |
| Atomaton Runner | `api repos/:repo/commits/5e1f5c2c7dbc31998da86cda3dbc988bdf6be4d5/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/a8ad208f29db261ec1017ed7957cdae5f4ca2a40/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/ef40a3ab357ddd4b29efa0bc520aca8dfdeec924/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...4874da22db6381b3b6595966f18c991bfe221c7b` | 6 |
| Atomaton Runner | `search code` | 6 |
| Atomaton Runner | `api repos/:repo/commits/49b12d57af78091459db39017ac06ed2660842bb/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...b5746a05386f4d886efd9261447b0f4ecd93cf9d` | 5 |
| Atomaton Runner | `issue comment` | 5 |
| Atomaton Runner | `pr edit` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/857e50ce3970a8f1dc8c44f77ef80f4142c66b24/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/commits/f0d6034e2448fe8a28ff9286ea2e0e90ef249379/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...49b12d57af78091459db39017ac06ed2660842bb` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...5e1f5c2c7dbc31998da86cda3dbc988bdf6be4d5` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...a8ad208f29db261ec1017ed7957cdae5f4ca2a40` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...ef40a3ab357ddd4b29efa0bc520aca8dfdeec924` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Runner | `api repos/:repo/pulls` | 3 |
| Atomaton Runner | `pr merge` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...857e50ce3970a8f1dc8c44f77ef80f4142c66b24` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...f0d6034e2448fe8a28ff9286ea2e0e90ef249379` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2057` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2190` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2293` | 2 |
| Atomaton Runner | `api repos/:repo/issues` | 2 |
| Atomaton Runner | `issue close` | 2 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2055` | 1 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2183` | 1 |
| Atomaton Runner | `api repos/:repo/branches/main` | 1 |
| Atomaton Runner | `api repos/:repo/commits/52d3bd7b/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/6d8e3b42120df9c61997ad4011526be0628bc015/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/8019f2fef0a1a76eaf3c07c139fd25484a2f3a53/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/b6b32dbcd66868ea42a1a08e33bb88f637b29397/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/f25d9afe1c1e6a9a7bdc1ab4531acd16bfefef43/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2285` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2057` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2190` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2285` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `workflow view` | 1 |
| **Atomaton Patrol** | (all) | 1123 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 434 |
| Atomaton Patrol | `api graphql` | 318 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 129 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 77 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 61 |
| Atomaton Patrol | `api rate_limit` | 14 |
| Atomaton Patrol | `pr view` | 14 |
| Atomaton Patrol | `run list` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 8 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Patrol | `label create` | 3 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/b47d3f677984881978fb13520ab642c1c599f9fd/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/ef40a3ab357ddd4b29efa0bc520aca8dfdeec924/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/49b12d57af78091459db39017ac06ed2660842bb/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/4cdf881780d7b7c23821162873586ee74321d600/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/5e1f5c2c7dbc31998da86cda3dbc988bdf6be4d5/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/6d8e3b42120df9c61997ad4011526be0628bc015/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/717e0a2157bdb08fa0e8a6f05db1b8ec1ec3c2de/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/8019f2fef0a1a76eaf3c07c139fd25484a2f3a53/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/a8ad208f29db261ec1017ed7957cdae5f4ca2a40/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/b47d3f677984881978fb13520ab642c1c599f9fd` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/b5746a05386f4d886efd9261447b0f4ecd93cf9d/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/f25d9afe1c1e6a9a7bdc1ab4531acd16bfefef43/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...b47d3f677984881978fb13520ab642c1c599f9fd` | 1 |
| Atomaton Patrol | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 582 |
| Atomaton Validate PR | `pr view` | 76 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 74 |
| Atomaton Validate PR | `api graphql` | 56 |
| Atomaton Validate PR | `run list` | 52 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 45 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 27 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 24 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 21 |
| Atomaton Validate PR | `workflow run` | 21 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 17 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 17 |
| Atomaton Validate PR | `release download` | 14 |
| Atomaton Validate PR | `workflow view` | 13 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 12 |
| Atomaton Validate PR | `api repos/:repo/commits/4874da22db6381b3b6595966f18c991bfe221c7b/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/52d3bd7bca9595fadbfc674d1b64f3fc34558d67/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/857e50ce3970a8f1dc8c44f77ef80f4142c66b24/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/b0df72d5af7b8805625c4378cc240300df62b4fd/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/b5746a05386f4d886efd9261447b0f4ecd93cf9d/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...b0df72d5af7b8805625c4378cc240300df62b4fd` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/38e705207e8ff857fa4f0a4ce252f960b9a79fea...52d3bd7bca9595fadbfc674d1b64f3fc34558d67` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/49b12d57af78091459db39017ac06ed2660842bb/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/717e0a2157bdb08fa0e8a6f05db1b8ec1ec3c2de/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/4cdf881780d7b7c23821162873586ee74321d600/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/a8ad208f29db261ec1017ed7957cdae5f4ca2a40/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/b47d3f677984881978fb13520ab642c1c599f9fd/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/ef40a3ab357ddd4b29efa0bc520aca8dfdeec924/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/f0d6034e2448fe8a28ff9286ea2e0e90ef249379/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/16a165fc6712a685e7ea32f7b54feb3365ce544a...a8ad208f29db261ec1017ed7957cdae5f4ca2a40` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/16a165fc6712a685e7ea32f7b54feb3365ce544a...ef40a3ab357ddd4b29efa0bc520aca8dfdeec924` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...49b12d57af78091459db39017ac06ed2660842bb` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...b47d3f677984881978fb13520ab642c1c599f9fd` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2055` | 3 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2183` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/717e0a2157bdb08fa0e8a6f05db1b8ec1ec3c2de/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/ad912bef24aedc57d94c258e5f64e6cc95fe0e50/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/c3a62350f27fe8e43c6ca30c5176bfecfd974540/check-runs` | 2 |
| Atomaton Validate PR | `issue comment` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...717e0a2157bdb08fa0e8a6f05db1b8ec1ec3c2de` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 29 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 15 |
| Atomaton Sub-Issue Closed | `api graphql` | 7 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2214` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Sub-Issue Closed | `pr list` | 1 |
| **Atomaton Manual Comment** | (all) | 15 |
| Atomaton Manual Comment | `run list` | 5 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 10 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 5 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Deploy | `api repos/:repo/compare/main...6e124c6cd343e2e1183c2bf2a47dac14731deea4` | 1 |
| Atomaton Deploy | `workflow run` | 1 |
| **Atomaton PR Entry** | (all) | 4 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton PR Entry | `pr view` | 1 |
| Atomaton PR Entry | `run list` | 1 |
| Atomaton PR Entry | `workflow run` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy Entry** | (all) | 0 |

Total: 8818 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 06:00 | 108 | 12159 | 1260 | Atomaton Manual Comment: 122, Atomaton Validate PR: 641, Atomaton Runner: 3461, Atomaton Check: 6239, Atomaton Entry: 102, Atomaton Patrol: 1509, Atomaton PR Closed: 67, Atomaton Deploy: 14, Atomaton Deploy Entry: 2, Atomaton New Release: 2 |
| 2026-12-24 07:00 | 81 | 8553 | 901 | Atomaton Validate PR: 445, Atomaton Runner: 2036, Atomaton Check: 4631, Atomaton Patrol: 1256, Atomaton PR Closed: 93, Atomaton Deploy: 24, Atomaton Deploy Entry: 5, Atomaton New Release: 2, Atomaton Manual Comment: 15, Atomaton Sub-Issue Closed: 46 |
| 2026-12-24 08:00 | 92 | 6057 | 595 | Atomaton PR Closed: 57, Atomaton Validate PR: 318, Atomaton Patrol: 1006, Atomaton Deploy: 19, Atomaton Runner: 1044, Atomaton Check: 2981, Atomaton Deploy Entry: 3, Atomaton Manual Comment: 357, Atomaton Sub-Issue Closed: 243, Atomaton Update: 18, Atomaton New Release: 3, Atomaton PR Entry: 8 |
| 2026-12-24 09:00 | 61 | 4713 | 656 | Atomaton Validate PR: 221, Atomaton PR Closed: 16, Atomaton Patrol: 931, Atomaton Check: 2141, Atomaton Deploy: 10, Atomaton Deploy Entry: 2, Atomaton Runner: 725, Atomaton Entry: 174, Atomaton Manual Comment: 146, Atomaton Sub-Issue Closed: 327, Atomaton Update: 17, Atomaton New Release: 3 |
| 2026-12-24 10:00 | 82 | 9605 | 1027 | Atomaton Validate PR: 558, Atomaton Manual Comment: 627, Atomaton Check: 5103, Atomaton Deploy: 9, Atomaton Runner: 2029, Atomaton Patrol: 1107, Atomaton Sub-Issue Closed: 137, Atomaton PR Closed: 7, Atomaton PR Entry: 9, Atomaton Deploy Entry: 1, Atomaton New Release: 3, Atomaton Update: 15 |
| 2026-12-24 11:00 | 51 | 4862 | 576 | Atomaton Validate PR: 358, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 29, Atomaton Runner: 1752, Atomaton Check: 2135, Atomaton Deploy: 10, Atomaton Patrol: 570, Atomaton PR Entry: 4, Atomaton New Release: 2, Atomaton Deploy Entry: 0 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51573096838#1** |  |  | 8 | 1 |  |  |
| 51573096838 | Atomaton Validate PR / validate | `api repos/:repo/commits/857e50ce3970a8f1dc8c44f77ef80f4142c66b24/check-runs` | 2 |  |  |  |
| 51573096838 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51573096838 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51573096838 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51573096838 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51573096838 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51573096838 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51566625357#1** |  |  | 190 | 28 | 763 | 378 |
| 51566625357 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 92 |  |  |  |
| 51566625357 | Atomaton Runner / run | `run list` | 21 |  |  |  |
| 51566625357 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51566625357 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51566625357 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51566625357 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 6 |  |  |  |
| 51566625357 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51566625357 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51566625357 | Atomaton Runner / run | `api repos/:repo/commits/857e50ce3970a8f1dc8c44f77ef80f4142c66b24/check-runs` | 3 |  |  |  |
| 51566625357 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51566625357 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51566625357 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51566625357 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51566625357 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51566625357 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51566625357 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51566625357 | Atomaton Runner / run | `api repos/:repo/compare/main...857e50ce3970a8f1dc8c44f77ef80f4142c66b24` | 2 |  |  |  |
| 51566625357 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51566625357 | Atomaton Runner / run | `api repos/:repo/commits/f25d9afe1c1e6a9a7bdc1ab4531acd16bfefef43/check-runs` | 1 |  |  |  |
| 51566625357 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51566625357 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51566625357 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51573339131#1** |  |  | 8 | 1 |  |  |
| 51573339131 | Atomaton Validate PR / validate | `api repos/:repo/commits/ad912bef24aedc57d94c258e5f64e6cc95fe0e50/check-runs` | 2 |  |  |  |
| 51573339131 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51573339131 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51573339131 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51573339131 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51573339131 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51573339131 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51573321535#1** |  |  | 7 | 1 |  |  |
| 51573321535 | Atomaton Validate PR / validate | `api repos/:repo/commits/857e50ce3970a8f1dc8c44f77ef80f4142c66b24/check-runs` | 2 |  |  |  |
| 51573321535 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51573321535 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51573321535 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51573321535 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51573321535 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51573466279#1** |  |  | 440 | 0 |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `run list` | 171 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 106 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `api graphql` | 35 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 26 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 22 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `issue list` | 21 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `pr list` | 8 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `issue create` | 7 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `api repos/:repo/rules/branches/main` | 3 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `api rate_limit` | 1 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `api user` | 1 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `issue close` | 1 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `pr view` | 1 |  |  |  |
| 51573466279 | Atomaton Check / checks-w1 | `release download` | 1 |  |  |  |
| 51573466279 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51573466279 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51573466279 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51573466279 | Atomaton Check / signal-validation | `api repos/:repo/commits/857e50ce3970a8f1dc8c44f77ef80f4142c66b24/check-runs` | 1 |  |  |  |
| 51573466279 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51573466279 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51573466279 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51573466279 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51573661706#1** |  |  | 3 | 0 |  |  |
| 51573661706 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51573661706 | Atomaton Check / signal-validation | `api repos/:repo/commits/ad912bef24aedc57d94c258e5f64e6cc95fe0e50/check-runs` | 1 |  |  |  |
| 51573661706 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| **51574025355#1** |  |  | 26 | 2 |  |  |
| 51574025355 | Atomaton Validate PR / validate | `api repos/:repo/commits/717e0a2157bdb08fa0e8a6f05db1b8ec1ec3c2de/check-runs` | 2 |  |  |  |
| 51574025355 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51574025355 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51574025355 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51574025355 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51574025355 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51574025355 | Atomaton Validate PR / validate | `api repos/:repo/commits/717e0a2157bdb08fa0e8a6f05db1b8ec1ec3c2de/statuses` | 1 |  |  |  |
| 51574025355 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51574025355 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51574025355 | Atomaton Validate PR / auto-merge | `pr view` | 3 |  |  |  |
| 51574025355 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51574025355 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51574025355 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/717e0a2157bdb08fa0e8a6f05db1b8ec1ec3c2de/check-runs` | 1 |  |  |  |
| 51574025355 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/717e0a2157bdb08fa0e8a6f05db1b8ec1ec3c2de/statuses` | 1 |  |  |  |
| 51574025355 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...717e0a2157bdb08fa0e8a6f05db1b8ec1ec3c2de` | 1 |  |  |  |
| 51574025355 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51574025355 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51574025355 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51574025355 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| 51574025355 | Atomaton Validate PR / auto-merge | `workflow run` | 1 |  |  |  |
| 51574025355 | Atomaton Validate PR / auto-merge | `workflow view` | 1 |  |  |  |
| **51573195476#1** |  |  | 117 | 30 | -924 | -480 |
| 51573195476 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51573195476 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51573195476 | Atomaton Runner / run | `api graphql` | 14 |  |  |  |
| 51573195476 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51573195476 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51573195476 | Atomaton Runner / run | `api repos/:repo/commits/b5746a05386f4d886efd9261447b0f4ecd93cf9d/check-runs` | 5 |  |  |  |
| 51573195476 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 5 |  |  |  |
| 51573195476 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51573195476 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51573195476 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51573195476 | Atomaton Runner / run | `api repos/:repo/compare/main...b5746a05386f4d886efd9261447b0f4ecd93cf9d` | 3 |  |  |  |
| 51573195476 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51573195476 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51573195476 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51573195476 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 2 |  |  |  |
| 51573195476 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 2 |  |  |  |
| 51573195476 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51573195476 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51573195476 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51573195476 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51572911400#1** |  |  | 120 | 26 | -889 | -455 |
| 51572911400 | Atomaton Runner / run | `api graphql` | 51 |  |  |  |
| 51572911400 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 51572911400 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51572911400 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51572911400 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51572911400 | Atomaton Runner / run | `issue view` | 3 |  |  |  |
| 51572911400 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51572911400 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51572911400 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51572911400 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51572911400 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 1 |  |  |  |
| 51572911400 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51572911400 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| 51572911400 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51574422321#1** |  |  | 4 | 0 |  |  |
| 51574422321 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51574422321 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51574422321 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51574422321 | Atomaton Deploy / dispatch-new-tags | `workflow run` | 1 |  |  |  |
| **51574509091#1** |  |  | 16 | 2 |  |  |
| 51574509091 | Atomaton Validate PR / machinery | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...b47d3f677984881978fb13520ab642c1c599f9fd` | 1 |  |  |  |
| 51574509091 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51574509091 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51574509091 | Atomaton Validate PR / validate | `api repos/:repo/commits/b47d3f677984881978fb13520ab642c1c599f9fd/check-runs` | 2 |  |  |  |
| 51574509091 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51574509091 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51574509091 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51574509091 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51574509091 | Atomaton Validate PR / validate | `api repos/:repo/compare/218f337c1f96ad028e39814cb8a802fe826dbd3f...b47d3f677984881978fb13520ab642c1c599f9fd` | 1 |  |  |  |
| 51574509091 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51574509091 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51574509091 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **51574598720#1** |  |  | 3 | 0 |  |  |
| 51574598720 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/main...6e124c6cd343e2e1183c2bf2a47dac14731deea4` | 1 |  |  |  |
| 51574598720 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51574598720 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51575108990#1** |  |  | 8 | 1 |  |  |
| 51575108990 | Atomaton Validate PR / validate | `api repos/:repo/commits/c3a62350f27fe8e43c6ca30c5176bfecfd974540/check-runs` | 2 |  |  |  |
| 51575108990 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51575108990 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51575108990 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51575108990 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51575108990 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51575108990 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51575087376#1** |  |  | 8 | 1 |  |  |
| 51575087376 | Atomaton Validate PR / validate | `api repos/:repo/commits/f0d6034e2448fe8a28ff9286ea2e0e90ef249379/check-runs` | 2 |  |  |  |
| 51575087376 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51575087376 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51575087376 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51575087376 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51575087376 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51575087376 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51575231224#1** |  |  | 39 | 9 |  |  |
| 51575231224 | Atomaton Validate PR / validate | `api graphql` | 8 |  |  |  |
| 51575231224 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 51575231224 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51575231224 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51575231224 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51575231224 | Atomaton Validate PR / validate | `api repos/:repo/commits/857e50ce3970a8f1dc8c44f77ef80f4142c66b24/check-runs` | 2 |  |  |  |
| 51575231224 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51575231224 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51575231224 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51575231224 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51575231224 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51572166288#1** |  |  | 142 | 27 | -762 | -361 |
| 51572166288 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 47 |  |  |  |
| 51572166288 | Atomaton Runner / run | `run list` | 18 |  |  |  |
| 51572166288 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51572166288 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51572166288 | Atomaton Runner / run | `api graphql` | 10 |  |  |  |
| 51572166288 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 6 |  |  |  |
| 51572166288 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51572166288 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51572166288 | Atomaton Runner / run | `api repos/:repo/commits/f0d6034e2448fe8a28ff9286ea2e0e90ef249379/check-runs` | 3 |  |  |  |
| 51572166288 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51572166288 | Atomaton Runner / run | `pr list` | 3 |  |  |  |
| 51572166288 | Atomaton Runner / run | `workflow run` | 3 |  |  |  |
| 51572166288 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51572166288 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51572166288 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51572166288 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51572166288 | Atomaton Runner / run | `api repos/:repo/compare/main...f0d6034e2448fe8a28ff9286ea2e0e90ef249379` | 2 |  |  |  |
| 51572166288 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51572166288 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51572166288 | Atomaton Runner / run | `api repos/:repo/commits/a8ad208f29db261ec1017ed7957cdae5f4ca2a40/check-runs` | 1 |  |  |  |
| 51572166288 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51572166288 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51572166288 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **51575401543#1** |  |  | 0 | 0 |  |  |
| **51575313272#1** |  |  | 7 | 1 |  |  |
| 51575313272 | Atomaton Validate PR / validate | `api repos/:repo/commits/f0d6034e2448fe8a28ff9286ea2e0e90ef249379/check-runs` | 2 |  |  |  |
| 51575313272 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51575313272 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51575313272 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51575313272 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51575313272 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51575432309#1** |  |  | 0 | 0 |  |  |
| **51576572454#1** |  |  | 68 | 0 | 69 | 7 |
| 51576572454 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51576572454 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51576572454 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 59 |  |  |  |
| 51576572454 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |  |  |
| 51576572454 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51576572454 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
