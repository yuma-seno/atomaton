# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-25.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,842 | 5.2% | 85 | 4,724 | 8 | 9.0 |
| Last 30 days | 5,797 | 4.5% | 100 | 5,108 | 9 | 10.0 |
| Last year | 6,631 | 5% | 119 | 10,246 | 10 | 11.0 |
| All time | 6,631 | 5% | 119 | 10,246 | 10 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,300 |
| `failed` | 185 |
| `context_limit` | 105 |
| `stopped` | 41 |

## Last 7 days

843 sessions.

**Ran to an end without a report:** 233 of 826 sessions whose last run the core recorded as `completed` — 28.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**903,775,403 tokens** over 1,283 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.2% of that prompt was served from cache**, over the 1,268 of 1,283 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 424,823 | 1,544,936 | 4,279,520 | 9,592,390 | 903,775,403 |
| messages per session | 72 | 149 | 283 | 345 | 67,864 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 310 | 36.8% |
| `engineer` | 296 | 35.1% |
| `atomaton` | 188 | 22.3% |
| `architect` | 49 | 5.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,690 | 370 | 132 | 4.3% |
| `read` | 5,393 | 91 | 3 | 1.7% |
| `grep` | 3,178 | 253 | 6 | 8% |
| `check_merge_readiness` | 1,049 | 41 | 2 | 3.9% |
| `get_issue_comments` | 700 | 16 | 2 | 2.3% |
| `load_skill` | 689 | 13 | 2 | 1.9% |
| `edit` | 635 | 10 | 0 | 1.6% |
| `commit_and_push` | 628 | 61 | 4 | 9.7% |
| `merge_base_into_branch` | 509 | 63 | 9 | 12.4% |
| `get_issue` | 454 | 5 | 0 | 1.1% |
| `get_pr` | 446 | 9 | 1 | 2% |
| `list_workflow_runs` | 428 | 21 | 1 | 4.9% |
| `create_pr` | 427 | 101 | 2 | 23.7% |
| `get_pr_diff` | 397 | 2 | 0 | 0.5% |
| `get_job_log` | 332 | 6 | 1 | 1.8% |
| `get_workflow_run` | 312 | 9 | 3 | 2.9% |
| `search_issues` | 276 | 0 | 0 | 0% |
| `delegate` | 233 | 1 | 0 | 0.4% |
| `request_close_issue` | 233 | 4 | 0 | 1.7% |
| `get_check_runs` | 221 | 13 | 0 | 5.9% |
| `update_pr` | 204 | 6 | 0 | 2.9% |
| `fetch` | 192 | 11 | 0 | 5.7% |
| `get_branch` | 183 | 4 | 1 | 2.2% |
| `merge_pr` | 164 | 1 | 0 | 0.6% |
| `write` | 137 | 3 | 0 | 2.2% |
| `create_sub_issue` | 124 | 6 | 1 | 4.8% |
| `search_code` | 114 | 0 | 0 | 0% |
| `glob` | 103 | 2 | 0 | 1.9% |
| `delegate_large` | 99 | 0 | 0 | 0% |
| `launch_sub_agent` | 88 | 12 | 1 | 13.6% |
| `list_prs` | 88 | 0 | 1 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `delegate_readonly_large` | 84 | 0 | 0 | 0% |
| `list` | 54 | 2 | 0 | 3.7% |
| `get_pr_reviews` | 53 | 0 | 0 | 0% |
| `delegate_readonly` | 40 | 0 | 0 | 0% |
| `list_issues` | 30 | 0 | 0 | 0% |
| `reload_environment` | 28 | 7 | 0 | 25% |
| `sync_branch` | 28 | 4 | 0 | 14.3% |
| `get_issue_family` | 26 | 0 | 0 | 0% |
| `search_remote_code` | 15 | 4 | 0 | 26.7% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,903 | 67.9% |
| `edit` | 1,532 | 17.6% |
| `open` | 657 | 7.6% |
| `search` | 389 | 4.5% |
| `verify` | 209 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 424 | 61.5% |
| `conventions` | 199 | 28.9% |
| `invariant-shape` | 26 | 3.8% |
| `testing` | 20 | 2.9% |
| `object-design` | 13 | 1.9% |
| `screenshot` | 3 | 0.4% |
| `reference-repos` | 2 | 0.3% |
| `agent-prompt-surface` | 1 | 0.1% |
| `web-search` | 1 | 0.1% |

## Last 30 days

2,149 sessions.

**Ran to an end without a report:** 571 of 2,093 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,234,798,561 tokens** over 2,643 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.4% of that prompt was served from cache**, over the 2,618 of 2,643 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 574,908 | 2,801,899 | 9,186,465 | 35,882,108 | 3,234,798,561 |
| messages per session | 85 | 218 | 337 | 598 | 220,849 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 784 | 36.5% |
| `engineer` | 732 | 34.1% |
| `atomaton` | 538 | 25% |
| `architect` | 87 | 4% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,185 | 1,057 | 578 | 2.8% |
| `read` | 23,461 | 252 | 20 | 1.1% |
| `grep` | 12,198 | 390 | 26 | 3.2% |
| `edit` | 5,872 | 141 | 1 | 2.4% |
| `check_merge_readiness` | 1,997 | 51 | 2 | 2.6% |
| `load_skill` | 1,994 | 14 | 4 | 0.7% |
| `get_issue_comments` | 1,728 | 17 | 4 | 1% |
| `fetch` | 1,527 | 108 | 1 | 7.1% |
| `commit_and_push` | 1,484 | 122 | 5 | 8.2% |
| `get_pr` | 1,474 | 15 | 4 | 1% |
| `get_issue` | 1,322 | 6 | 2 | 0.5% |
| `get_check_runs` | 1,263 | 52 | 0 | 4.1% |
| `create_pr` | 1,078 | 200 | 3 | 18.6% |
| `get_pr_diff` | 932 | 3 | 0 | 0.3% |
| `write` | 825 | 13 | 0 | 1.6% |
| `get_branch` | 773 | 9 | 1 | 1.2% |
| `request_close_issue` | 674 | 8 | 0 | 1.2% |
| `glob` | 646 | 3 | 1 | 0.5% |
| `list` | 633 | 6 | 0 | 0.9% |
| `merge_base_into_branch` | 610 | 75 | 9 | 12.3% |
| `search_issues` | 586 | 1 | 0 | 0.2% |
| `merge_pr` | 558 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 503 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 455 | 21 | 1 | 4.6% |
| `update_pr` | 438 | 26 | 0 | 5.9% |
| `search_code` | 423 | 0 | 2 | 0% |
| `get_job_log` | 352 | 9 | 1 | 2.6% |
| `get_workflow_run` | 336 | 9 | 3 | 2.7% |
| `create_sub_issue` | 325 | 13 | 2 | 4% |
| `delegate` | 306 | 3 | 0 | 1% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `list_prs` | 210 | 0 | 5 | 0% |
| `launch_sub_agent` | 208 | 15 | 1 | 7.2% |
| `delegate_large` | 142 | 3 | 0 | 2.1% |
| `create_root_issue` | 137 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 126 | 0 | 0 | 0% |
| `search_remote_code` | 123 | 35 | 0 | 28.5% |
| `delegate_readonly` | 116 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 62 | 2 | 0 | 3.2% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `get_issue_family` | 26 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `read_public_thread` | 12 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,360 | 71.7% |
| `edit` | 4,679 | 12.3% |
| `search` | 3,000 | 7.9% |
| `open` | 1,895 | 5% |
| `verify` | 1,251 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 977 | 49% |
| `conventions` | 900 | 45.1% |
| `invariant-shape` | 42 | 2.1% |
| `testing` | 20 | 1% |
| `web-search` | 16 | 0.8% |
| `object-design` | 13 | 0.7% |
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

2,472 sessions.

**Ran to an end without a report:** 633 of 2,403 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,369,243,653 tokens** over 3,052 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 3,025 of 3,052 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,549 | 3,185,897 | 11,220,302 | 73,718,100 | 4,369,243,653 |
| messages per session | 90 | 232 | 397 | 731 | 274,410 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 919 | 37.2% |
| `engineer` | 839 | 33.9% |
| `atomaton` | 618 | 25% |
| `architect` | 88 | 3.6% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,762 | 1,229 | 701 | 2.6% |
| `read` | 29,953 | 286 | 20 | 1% |
| `grep` | 17,179 | 502 | 46 | 2.9% |
| `edit` | 8,105 | 179 | 1 | 2.2% |
| `fetch` | 2,588 | 206 | 1 | 8% |
| `check_merge_readiness` | 2,219 | 51 | 2 | 2.3% |
| `load_skill` | 2,095 | 23 | 4 | 1.1% |
| `get_issue_comments` | 2,090 | 17 | 14 | 0.8% |
| `get_pr` | 1,839 | 24 | 4 | 1.3% |
| `commit_and_push` | 1,692 | 132 | 5 | 7.8% |
| `get_issue` | 1,689 | 20 | 7 | 1.2% |
| `get_check_runs` | 1,618 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,260 | 258 | 3 | 20.5% |
| `get_pr_diff` | 1,075 | 6 | 0 | 0.6% |
| `write` | 1,030 | 15 | 0 | 1.5% |
| `list` | 1,025 | 11 | 0 | 1.1% |
| `get_branch` | 986 | 9 | 1 | 0.9% |
| `glob` | 978 | 4 | 2 | 0.4% |
| `request_close_issue` | 786 | 9 | 0 | 1.1% |
| `search_issues` | 720 | 1 | 3 | 0.1% |
| `merge_pr` | 629 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 615 | 75 | 9 | 12.2% |
| `get_pr_reviews` | 595 | 1 | 0 | 0.2% |
| `search_code` | 475 | 0 | 2 | 0% |
| `list_workflow_runs` | 455 | 21 | 1 | 4.6% |
| `update_pr` | 438 | 26 | 0 | 5.9% |
| `get_job_log` | 352 | 9 | 1 | 2.6% |
| `create_sub_issue` | 347 | 13 | 2 | 3.7% |
| `get_workflow_run` | 336 | 9 | 3 | 2.7% |
| `delegate` | 335 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 278 | 0 | 5 | 0% |
| `launch_sub_agent` | 234 | 17 | 1 | 7.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_large` | 150 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 145 | 0 | 0 | 0% |
| `delegate_readonly_large` | 133 | 0 | 3 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 79 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_issue_family` | 26 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `read_public_thread` | 12 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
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
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 34,207 | 73.2% |
| `edit` | 5,352 | 11.4% |
| `search` | 3,537 | 7.6% |
| `open` | 2,168 | 4.6% |
| `verify` | 1,498 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 977 | 42.4% |
| `conventions` | 900 | 39% |
| `project/conventions` | 241 | 10.5% |
| `invariant-shape` | 42 | 1.8% |
| `writing/japanese` | 33 | 1.4% |
| `testing` | 20 | 0.9% |
| `web-search` | 16 | 0.7% |
| `object-design` | 13 | 0.6% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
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

2,607 sessions.

**Ran to an end without a report:** 633 of 2,403 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 135 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,369,243,653 tokens** over 3,052 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 3,025 of 3,052 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,549 | 3,185,897 | 11,220,302 | 73,718,100 | 4,369,243,653 |
| messages per session | 85 | 229 | 394 | 731 | 275,035 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 936 | 35.9% |
| `reviewer` | 932 | 35.7% |
| `atomaton` | 642 | 24.6% |
| `architect` | 88 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,762 | 1,229 | 701 | 2.6% |
| `read` | 29,953 | 286 | 20 | 1% |
| `grep` | 17,179 | 502 | 46 | 2.9% |
| `edit` | 8,105 | 179 | 1 | 2.2% |
| `fetch` | 2,588 | 206 | 1 | 8% |
| `check_merge_readiness` | 2,219 | 51 | 2 | 2.3% |
| `load_skill` | 2,095 | 23 | 4 | 1.1% |
| `get_issue_comments` | 2,090 | 17 | 14 | 0.8% |
| `get_pr` | 1,839 | 24 | 4 | 1.3% |
| `commit_and_push` | 1,692 | 132 | 5 | 7.8% |
| `get_issue` | 1,689 | 20 | 7 | 1.2% |
| `get_check_runs` | 1,618 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,260 | 258 | 3 | 20.5% |
| `get_pr_diff` | 1,075 | 6 | 0 | 0.6% |
| `write` | 1,030 | 15 | 0 | 1.5% |
| `list` | 1,025 | 11 | 0 | 1.1% |
| `get_branch` | 986 | 9 | 1 | 0.9% |
| `glob` | 978 | 4 | 2 | 0.4% |
| `request_close_issue` | 786 | 9 | 0 | 1.1% |
| `search_issues` | 720 | 1 | 3 | 0.1% |
| `merge_pr` | 629 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 615 | 75 | 9 | 12.2% |
| `get_pr_reviews` | 595 | 1 | 0 | 0.2% |
| `search_code` | 475 | 0 | 2 | 0% |
| `list_workflow_runs` | 455 | 21 | 1 | 4.6% |
| `update_pr` | 438 | 26 | 0 | 5.9% |
| `get_job_log` | 352 | 9 | 1 | 2.6% |
| `create_sub_issue` | 347 | 13 | 2 | 3.7% |
| `get_workflow_run` | 336 | 9 | 3 | 2.7% |
| `delegate` | 335 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 278 | 0 | 5 | 0% |
| `launch_sub_agent` | 234 | 17 | 1 | 7.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_large` | 150 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 145 | 0 | 0 | 0% |
| `delegate_readonly_large` | 133 | 0 | 3 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 79 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_issue_family` | 26 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `read_public_thread` | 12 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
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
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 34,207 | 73.2% |
| `edit` | 5,352 | 11.4% |
| `search` | 3,537 | 7.6% |
| `open` | 2,168 | 4.6% |
| `verify` | 1,498 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 977 | 42.4% |
| `conventions` | 900 | 39% |
| `project/conventions` | 241 | 10.5% |
| `invariant-shape` | 42 | 1.8% |
| `writing/japanese` | 33 | 1.4% |
| `testing` | 20 | 0.9% |
| `web-search` | 16 | 0.7% |
| `object-design` | 13 | 0.6% |
| `delivery/pipeline-setup` | 10 | 0.4% |
| `research/web-search` | 10 | 0.4% |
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
| 2026-12-25 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-25 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-25 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-25 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-25 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-25 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-25 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `customer-doc`
- `diagram`
- `explainer-video`
- `gh-actions-surface`
- `project-bootstrap`
- `secrets-in-a-check`

## GitHub API calls

### By MCP tool, all records

A `@untrusted` row is counted from a file the run's shell commands can write.

| tool | times called | API calls | per call | by endpoint |
| --- | --- | --- | --- | --- |
| `atomaton-github-mcp/check_merge_readiness` | 20 | 212 | 10.6 | `pr view` 41, `api graphql` 24, `api repos/:repo/actions/runs` 20, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 20, `api repos/:repo/issues/:n/comments` 20, `api repos/:repo/pulls/:n/files` 20, `api repos/:repo/rules/branches/main` 20, `api repos/:repo/collaborators/yuma-seno/permission` 7, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 3, `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` 3, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 3, `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` 3, `api repos/:repo/commits/0404447a70644bdf2d5021a82bd6ec080009ff7e/check-runs` 2, `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` 2, `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` 2, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 2, `api repos/:repo/compare/main...0404447a70644bdf2d5021a82bd6ec080009ff7e` 2, `api repos/:repo/compare/main...38a49189dfaf8319abd04633cc9d68e2841b982c` 2, `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` 2, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 2, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/3aef8386971b8876ac46a72c2e05297899e57710/check-runs` 1, `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` 1, `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` 1, `api repos/:repo/commits/f3d72e83d391eace6c1b38c386fc9ac6a43dfe04/check-runs` 1, `api repos/:repo/commits/f3f00909a3ae76f83da802b8d198b1b3f862bb33/check-runs` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...3aef8386971b8876ac46a72c2e05297899e57710` 1, `api repos/:repo/compare/main...463388edb1cfe35929c337a3bac23d755715ba47` 1, `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` 1, `api repos/:repo/compare/main...f3d72e83d391eace6c1b38c386fc9ac6a43dfe04` 1, `api repos/:repo/compare/main...f3f00909a3ae76f83da802b8d198b1b3f862bb33` 1 |
| `atomaton-github-mcp/request_close_issue` | 6 | 127 | 21.2 | `api graphql` 81, `api repos/:repo/issues/:n` 12, `api repos/:repo/issues/:n/comments` 11, `issue comment` 7, `issue view` 6, `issue close` 2, `api repos/:repo/collaborators/yuma-seno/permission` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1603` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `workflow run` 1 |
| `atomaton-github-mcp/merge_pr` | 3 | 63 | 21.0 | `api graphql` 14, `api repos/:repo/issues/:n/comments` 11, `pr view` 7, `workflow run` 4, `api repos/:repo/actions/runs` 3, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 3, `api repos/:repo/issues/:n` 3, `api repos/:repo/pulls/:n/files` 3, `api repos/:repo/rules/branches/main` 3, `issue comment` 2, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2301` 1, `api repos/:repo/pulls` 1, `pr merge` 1, `workflow view` 1 |
| `atomaton-github-mcp/create_pr` | 4 | 37 | 9.3 | `api repos/:repo/issues/:n/comments` 9, `api graphql` 3, `api repos/:repo/collaborators` 3, `api repos/:repo/issues/:n` 3, `api repos/:repo/issues/comments/:n` 3, `api repos/:repo/pulls/:n/files` 3, `issue comment` 3, `pr create` 3, `run list` 3, `workflow run` 3, `api repos/:repo/actions/runs/:n/jobs` 1 |
| `atomaton-github-mcp/get_workflow_run` | 12 | 24 | 2.0 | `api repos/:repo/actions/runs/:n` 12, `api repos/:repo/actions/runs/:n/jobs` 12 |
| `atomaton-search-mcp/search_issues` | 8 | 23 | 2.9 | `api repos/:repo/issues/:n/comments` 15, `api repos/:repo/issues` 8 |
| `atomaton-github-mcp/get_issue_comments` | 6 | 23 | 3.8 | `api graphql` 17, `issue view` 6 |
| `atomaton-github-mcp/commit_and_push` | 5 | 19 | 3.8 | `pr list` 5, `api graphql` 3, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/pulls/:n/files` 2, `run list` 2, `workflow run` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1 |
| `atomaton-github-mcp/create_root_issue` | 1 | 17 | 17.0 | `api graphql` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues/:n` 2, `issue list` 2, `api repos/:repo/collaborators` 1, `issue create` 1, `workflow run` 1 |
| `atomaton-github-mcp/get_job_log` | 16 | 16 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 16 |
| `atomaton-github-mcp/merge_base_into_branch` | 2 | 13 | 6.5 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/pulls/:n/files` 2, `pr list` 2, `pr view` 2, `run list` 2, `workflow run` 2, `api repos/:repo/actions/runs/:n/jobs` 1 |
| `atomaton-github-mcp/get_pr` | 12 | 12 | 1.0 | `pr view` 12 |
| `atomaton-github-mcp/get_issue` | 3 | 12 | 4.0 | `api graphql` 9, `issue view` 3 |
| `atomaton-github-mcp/update_pr` | 2 | 10 | 5.0 | `api repos/:repo/collaborators` 2, `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `pr edit` 2, `pr view` 2 |
| `atomaton-github-mcp/get_pr_diff` | 9 | 9 | 1.0 | `api repos/:repo/pulls/:n` 9 |
| `atomaton-github-mcp/list_workflow_runs` | 9 | 9 | 1.0 | `api repos/:repo/actions/runs` 4, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 4, `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` 1 |
| `atomaton-github-mcp/open_base_edit_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/pulls/:n/files` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_prs` | 4 | 6 | 1.5 | `pr list` 4, `api graphql` 2 |
| `atomaton-github-public-mcp/read_public_thread` | 2 | 6 | 3.0 | `api repos/:repo/issues/:n` 2, `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/pulls/:n/reviews` 2 |
| `atomaton-github-mcp/get_check_runs` | 3 | 3 | 1.0 | `api repos/:repo/commits/af5cb668329237a66393c581151ac5bd7215be71/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2320/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1 |
| `atomaton-github-mcp/get_branch` | 2 | 2 | 1.0 | `api repos/:repo/branches/atomaton/issue-2320` 2 |
| `atomaton-github-public-mcp/search_public_issues` | 1 | 2 | 2.0 | `api rate_limit` 1, `api search/issues` 1 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-shell-mcp/bash@untrusted` | 154 | 0 | 0.0 |  |
| `atomaton-files-mcp/read` | 83 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 58 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 43 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 24 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 13 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 2 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 2 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 1 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 1 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly_large` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 1 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Patrol** | (all) | 308 |
| Atomaton Patrol | `api graphql` | 135 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 99 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 20 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 18 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| **Atomaton Manual Comment** | (all) | 103 |
| Atomaton Manual Comment | `api graphql` | 19 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 19 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 16 |
| Atomaton Manual Comment | `run list` | 12 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |
| Atomaton Manual Comment | `api repos/:repo/actions/jobs/:n/logs` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 4 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| Atomaton Manual Comment | `issue view` | 1 |
| Atomaton Manual Comment | `label create` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| **Atomaton Entry** | (all) | 89 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 24 |
| Atomaton Entry | `api graphql` | 22 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 18 |
| Atomaton Entry | `run list` | 12 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Entry | `api rate_limit` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` | 1 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Entry | `label create` | 1 |
| Atomaton Entry | `pr list` | 1 |
| Atomaton Entry | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 63 |
| Atomaton Validate PR | `pr view` | 10 |
| Atomaton Validate PR | `release download` | 10 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/b79ab9a629364fd7c649ee26078bbac24ba8fe68/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/compare/3c0dce26968fc0c5f14ff9768debdb4057246c1e...b79ab9a629364fd7c649ee26078bbac24ba8fe68` | 4 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/b79ab9a629364fd7c649ee26078bbac24ba8fe68/statuses` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `api rate_limit` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...b79ab9a629364fd7c649ee26078bbac24ba8fe68` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| Atomaton Validate PR | `workflow run` | 1 |
| Atomaton Validate PR | `workflow view` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 40 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 17 |
| Atomaton Sub-Issue Closed | `api graphql` | 11 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 6 |
| Atomaton Sub-Issue Closed | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Sub-Issue Closed | `pr list` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` | 1 |
| Atomaton Sub-Issue Closed | `issue comment` | 1 |
| **Atomaton Update** | (all) | 18 |
| Atomaton Update | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Update | `pr list` | 2 |
| Atomaton Update | `release download` | 2 |
| Atomaton Update | `api rate_limit` | 1 |
| Atomaton Update | `api repos/:repo` | 1 |
| Atomaton Update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |
| Atomaton Update | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Update | `api repos/:repo/releases/latest` | 1 |
| Atomaton Update | `api repos/:repo/statuses/b79ab9a629364fd7c649ee26078bbac24ba8fe68` | 1 |
| Atomaton Update | `issue comment` | 1 |
| Atomaton Update | `issue list` | 1 |
| Atomaton Update | `pr create` | 1 |
| Atomaton Update | `pr view` | 1 |
| Atomaton Update | `run list` | 1 |
| Atomaton Update | `workflow run` | 1 |
| **Atomaton PR Closed** | (all) | 9 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 2 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/b79ab9a629364fd7c649ee26078bbac24ba8fe68/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Check** | (all) | 8 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |
| Atomaton Check | `api repos/:repo/commits/b79ab9a629364fd7c649ee26078bbac24ba8fe68/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Check | `pr view` | 1 |
| Atomaton Check | `run list` | 1 |
| Atomaton Check | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 4 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/3c0dce26968fc0c5f14ff9768debdb4057246c1e...f30697d0351bead6bf84c92e070d713256371215` | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton New Release** | (all) | 4 |
| Atomaton New Release | `api rate_limit` | 1 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `pr list` | 1 |
| Atomaton New Release | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 647 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-25 04:00 | 14 | 929 | 270 | Atomaton Validate PR: 93, Atomaton Patrol: 532, Atomaton Check: 14, Atomaton Runner: 288, Atomaton New Release: 2 |
| 2026-12-25 05:00 | 24 | 1386 | 377 | Atomaton Validate PR: 154, Atomaton Runner: 592, Atomaton Check: 21, Atomaton Patrol: 617, Atomaton New Release: 2 |
| 2026-12-25 06:00 | 37 | 1862 | 470 | Atomaton Validate PR: 150, Atomaton Manual Comment: 30, Atomaton PR Closed: 48, Atomaton Deploy Entry: 2, Atomaton Deploy: 8, Atomaton Check: 21, Atomaton Runner: 920, Atomaton Patrol: 561, Atomaton Entry: 115, Atomaton New Release: 2, Atomaton PR Entry: 5 |
| 2026-12-25 07:00 | 30 | 1166 | 284 | Atomaton Validate PR: 158, Atomaton Check: 29, Atomaton Deploy: 14, Atomaton Patrol: 580, Atomaton Merge Queue: 71, Atomaton PR Closed: 7, Atomaton Deploy Entry: 1, Atomaton New Release: 4, Atomaton Update: 18, Atomaton Runner: 186, Atomaton Manual Comment: 98 |
| 2026-12-25 08:00 | 18 | 876 | 216 | Atomaton Validate PR: 92, Atomaton Patrol: 495, Atomaton Deploy: 11, Atomaton Check: 14, Atomaton PR Closed: 9, Atomaton Manual Comment: 103, Atomaton Deploy Entry: 1, Atomaton New Release: 4, Atomaton Update: 18, Atomaton Sub-Issue Closed: 40, Atomaton Entry: 89 |
| 2026-12-25 09:00 | 1 | 10 | 0 | Atomaton Patrol: 10 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-25 04:00 | 4913 / 5000 | 4934 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 05:00 | 4806 / 5000 | 4905 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 06:00 | 4663 / 5000 | 4873 / 5000 | 29 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 07:00 | 4758 / 5000 | 4810 / 5000 | 30 / 30 | 10 / 10 | 4912 / 5000 | 4953 / 5000 |
| 2026-12-25 08:00 | 4826 / 5000 | 4913 / 5000 | 30 / 30 | 10 / 10 | 4945 / 5000 | 4955 / 5000 |
| 2026-12-25 09:00 | 4995 / 5000 | 4943 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51750705288#1** |  |  | 6 | 0 |  |  |
| 51750705288 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51750705288 | Atomaton Check / signal-validation | `api repos/:repo/commits/10c132eb50e9a3709a53b8dd6175219c66221b65/check-runs` | 1 |  |  |  |
| 51750705288 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51750705288 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51750705288 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51750705288 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51750228500#1** |  |  | 89 | 21 | 51 | 31 |
| 51750228500 | Atomaton Runner / run | `api graphql` | 19 |  |  |  |
| 51750228500 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |  |  |
| 51750228500 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51750228500 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51750228500 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51750228500 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51750228500 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51750228500 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51750228500 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51750228500 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51750228500 | Atomaton Runner / run | `pr view` | 2 |  |  |  |
| 51750228500 | Atomaton Runner / run | `api repos/:repo/actions/jobs/:n/logs` | 1 |  |  |  |
| 51750228500 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51750228500 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51750228500 | Atomaton Runner / run | `api repos/:repo/commits/af5cb668329237a66393c581151ac5bd7215be71/check-runs` | 1 |  |  |  |
| 51750228500 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` | 1 |  |  |  |
| 51750228500 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51750228500 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51750228500 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51750228500 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51750228500 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| **51752193418#1** |  |  | 29 | 3 |  |  |
| 51752193418 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51752193418 | Atomaton Validate PR / validate | `api repos/:repo/commits/10c132eb50e9a3709a53b8dd6175219c66221b65/check-runs` | 2 |  |  |  |
| 51752193418 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51752193418 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51752193418 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51752193418 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51752193418 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51752193418 | Atomaton Validate PR / validate | `api repos/:repo/commits/10c132eb50e9a3709a53b8dd6175219c66221b65/statuses` | 1 |  |  |  |
| 51752193418 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51752193418 | Atomaton Validate PR / auto-merge | `pr view` | 3 |  |  |  |
| 51752193418 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51752193418 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51752193418 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/10c132eb50e9a3709a53b8dd6175219c66221b65/check-runs` | 1 |  |  |  |
| 51752193418 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/10c132eb50e9a3709a53b8dd6175219c66221b65/statuses` | 1 |  |  |  |
| 51752193418 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...10c132eb50e9a3709a53b8dd6175219c66221b65` | 1 |  |  |  |
| 51752193418 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51752193418 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls` | 1 |  |  |  |
| 51752193418 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51752193418 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51752193418 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| 51752193418 | Atomaton Validate PR / auto-merge | `workflow run` | 1 |  |  |  |
| 51752193418 | Atomaton Validate PR / auto-merge | `workflow view` | 1 |  |  |  |
| **51752620838#1** |  |  | 4 | 0 |  |  |
| 51752620838 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51752620838 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51752620838 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51752620838 | Atomaton Deploy / dispatch-new-tags | `workflow run` | 1 |  |  |  |
| **51752717406#1** |  |  | 3 | 0 |  |  |
| 51752717406 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/main...3c0dce26968fc0c5f14ff9768debdb4057246c1e` | 1 |  |  |  |
| 51752717406 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51752717406 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51753110798#1** |  |  | 297 | 73 | 70 | -59 |
| 51753110798 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51753110798 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 22 |  |  |  |
| 51753110798 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51753110798 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51753110798 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51753110798 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 93 |  |  |  |
| 51753110798 | Atomaton Patrol / patrol | `api graphql` | 37 |  |  |  |
| 51753110798 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51753110798 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51753110798 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51753110798 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51753110798 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51753110798 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51753110798 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51753110798 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51753110798 | Atomaton Patrol / patrol | `api repos/:repo/commits/5a52579730e4fecf5d17aef9046d85e5092b7199/check-runs` | 1 |  |  |  |
| 51753110798 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51753110798 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51753110798 | Atomaton Patrol / patrol | `pr view` | 1 |  |  |  |
| 51753110798 | Atomaton Patrol / dashboard | `api graphql` | 98 |  |  |  |
| 51753110798 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51753177008#1** |  |  | 4 | 0 |  |  |
| 51753177008 | Atomaton New Release / notify | `api rate_limit` | 1 |  |  |  |
| 51753177008 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51753177008 | Atomaton New Release / notify | `pr list` | 1 |  |  |  |
| 51753177008 | Atomaton New Release / notify | `workflow run` | 1 |  |  |  |
| **51753324612#1** |  |  | 18 | 0 |  |  |
| 51753324612 | Atomaton Update / update | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51753324612 | Atomaton Update / update | `pr list` | 2 |  |  |  |
| 51753324612 | Atomaton Update / update | `release download` | 2 |  |  |  |
| 51753324612 | Atomaton Update / update | `api rate_limit` | 1 |  |  |  |
| 51753324612 | Atomaton Update / update | `api repos/:repo` | 1 |  |  |  |
| 51753324612 | Atomaton Update / update | `api repos/:repo/contents/.github/workflows/atomaton-pr-entry.yml` | 1 |  |  |  |
| 51753324612 | Atomaton Update / update | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51753324612 | Atomaton Update / update | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51753324612 | Atomaton Update / update | `api repos/:repo/statuses/b79ab9a629364fd7c649ee26078bbac24ba8fe68` | 1 |  |  |  |
| 51753324612 | Atomaton Update / update | `issue comment` | 1 |  |  |  |
| 51753324612 | Atomaton Update / update | `issue list` | 1 |  |  |  |
| 51753324612 | Atomaton Update / update | `pr create` | 1 |  |  |  |
| 51753324612 | Atomaton Update / update | `pr view` | 1 |  |  |  |
| 51753324612 | Atomaton Update / update | `run list` | 1 |  |  |  |
| 51753324612 | Atomaton Update / update | `workflow run` | 1 |  |  |  |
| **51753365842#1** |  |  | 0 | 0 |  |  |
| **51753374911#1** |  |  | 18 | 1 |  |  |
| 51753374911 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51753374911 | Atomaton Validate PR / machinery | `api repos/:repo/compare/3c0dce26968fc0c5f14ff9768debdb4057246c1e...b79ab9a629364fd7c649ee26078bbac24ba8fe68` | 1 |  |  |  |
| 51753374911 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51753374911 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51753374911 | Atomaton Validate PR / validate | `api repos/:repo/commits/b79ab9a629364fd7c649ee26078bbac24ba8fe68/check-runs` | 2 |  |  |  |
| 51753374911 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51753374911 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51753374911 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51753374911 | Atomaton Validate PR / validate | `api repos/:repo/compare/3c0dce26968fc0c5f14ff9768debdb4057246c1e...b79ab9a629364fd7c649ee26078bbac24ba8fe68` | 1 |  |  |  |
| 51753374911 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51753374911 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51753374911 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51753374911 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51753752455#1** |  |  | 8 | 0 |  |  |
| 51753752455 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51753752455 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51753752455 | Atomaton Check / signal-validation | `api repos/:repo/commits/b79ab9a629364fd7c649ee26078bbac24ba8fe68/check-runs` | 1 |  |  |  |
| 51753752455 | Atomaton Check / signal-validation | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51753752455 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51753752455 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51753752455 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51753752455 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51755330169#1** |  |  | 45 | 5 |  |  |
| 51755330169 | Atomaton Validate PR / machinery | `release download` | 2 |  |  |  |
| 51755330169 | Atomaton Validate PR / machinery | `api repos/:repo/compare/3c0dce26968fc0c5f14ff9768debdb4057246c1e...b79ab9a629364fd7c649ee26078bbac24ba8fe68` | 1 |  |  |  |
| 51755330169 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 51755330169 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51755330169 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51755330169 | Atomaton Validate PR / validate | `release download` | 3 |  |  |  |
| 51755330169 | Atomaton Validate PR / validate | `api repos/:repo/commits/b79ab9a629364fd7c649ee26078bbac24ba8fe68/check-runs` | 2 |  |  |  |
| 51755330169 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51755330169 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51755330169 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51755330169 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51755330169 | Atomaton Validate PR / validate | `api repos/:repo/commits/b79ab9a629364fd7c649ee26078bbac24ba8fe68/statuses` | 1 |  |  |  |
| 51755330169 | Atomaton Validate PR / validate | `api repos/:repo/compare/3c0dce26968fc0c5f14ff9768debdb4057246c1e...b79ab9a629364fd7c649ee26078bbac24ba8fe68` | 1 |  |  |  |
| 51755330169 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51755330169 | Atomaton Validate PR / validate | `issue list` | 1 |  |  |  |
| 51755330169 | Atomaton Validate PR / auto-merge | `pr view` | 3 |  |  |  |
| 51755330169 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51755330169 | Atomaton Validate PR / auto-merge | `api rate_limit` | 1 |  |  |  |
| 51755330169 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51755330169 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51755330169 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/b79ab9a629364fd7c649ee26078bbac24ba8fe68/check-runs` | 1 |  |  |  |
| 51755330169 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/b79ab9a629364fd7c649ee26078bbac24ba8fe68/statuses` | 1 |  |  |  |
| 51755330169 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...b79ab9a629364fd7c649ee26078bbac24ba8fe68` | 1 |  |  |  |
| 51755330169 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51755330169 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51755330169 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls` | 1 |  |  |  |
| 51755330169 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51755330169 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51755330169 | Atomaton Validate PR / auto-merge | `issue comment` | 1 |  |  |  |
| 51755330169 | Atomaton Validate PR / auto-merge | `label create` | 1 |  |  |  |
| 51755330169 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| **51755809713#1** |  |  | 9 | 0 |  |  |
| 51755809713 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51755809713 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51755809713 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/b79ab9a629364fd7c649ee26078bbac24ba8fe68/check-runs` | 1 |  |  |  |
| 51755809713 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51755809713 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51755809713 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51755809713 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51755809713 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| **51755809237#1** |  |  | 1 | 0 |  |  |
| 51755809237 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51755815151#1** |  |  | 103 | 21 | 44 | 24 |
| 51755815151 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51755815151 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51755815151 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51755815151 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51755815151 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51755815151 | Atomaton Manual Comment / run | `api graphql` | 19 |  |  |  |
| 51755815151 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 17 |  |  |  |
| 51755815151 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51755815151 | Atomaton Manual Comment / run | `run list` | 8 |  |  |  |
| 51755815151 | Atomaton Manual Comment / run | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |  |  |  |
| 51755815151 | Atomaton Manual Comment / run | `api repos/:repo/actions/jobs/:n/logs` | 4 |  |  |  |
| 51755815151 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51755815151 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 51755815151 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51755815151 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51755815151 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` | 2 |  |  |  |
| 51755815151 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51755815151 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51755815151 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51755815151 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51755815151 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51755815151 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51755815151 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51755815151 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51755815151 | Atomaton Manual Comment / run | `issue comment` | 1 |  |  |  |
| 51755815151 | Atomaton Manual Comment / run | `issue view` | 1 |  |  |  |
| 51755815151 | Atomaton Manual Comment / run | `label create` | 1 |  |  |  |
| 51755815151 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| **51755839626#1** |  |  | 4 | 0 |  |  |
| 51755839626 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/3c0dce26968fc0c5f14ff9768debdb4057246c1e...f30697d0351bead6bf84c92e070d713256371215` | 1 |  |  |  |
| 51755839626 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51755839626 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51755839626 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51756219177#1** |  |  | 198 | 82 | 51 | 12 |
| 51756219177 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51756219177 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 17 |  |  |  |
| 51756219177 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51756219177 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51756219177 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51756219177 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 99 |  |  |  |
| 51756219177 | Atomaton Patrol / patrol | `api graphql` | 37 |  |  |  |
| 51756219177 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51756219177 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51756219177 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51756219177 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51756219177 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51756219177 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51756219177 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51756219177 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51756219177 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51756219177 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51756544949#1** |  |  | 40 | 7 |  |  |
| 51756544949 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` | 1 |  |  |  |
| 51756544949 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51756544949 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51756544949 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 7 |  |  |  |
| 51756544949 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51756544949 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51756544949 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 2 |  |  |  |
| 51756544949 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51756544949 | Atomaton Sub-Issue Closed / stop-run | `issue comment` | 1 |  |  |  |
| 51756544949 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51756544949 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51756544949 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51756544949 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 11 |  |  |  |
| 51756544949 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| 51756544949 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| **51757605957#1** |  |  | 89 | 24 | 18 | 7 |
| 51757605957 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51757605957 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51757605957 | Atomaton Entry / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 51757605957 | Atomaton Entry / run | `api graphql` | 22 |  |  |  |
| 51757605957 | Atomaton Entry / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51757605957 | Atomaton Entry / run | `run list` | 12 |  |  |  |
| 51757605957 | Atomaton Entry / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51757605957 | Atomaton Entry / run | `api rate_limit` | 2 |  |  |  |
| 51757605957 | Atomaton Entry / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51757605957 | Atomaton Entry / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51757605957 | Atomaton Entry / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` | 1 |  |  |  |
| 51757605957 | Atomaton Entry / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51757605957 | Atomaton Entry / run | `label create` | 1 |  |  |  |
| 51757605957 | Atomaton Entry / run | `pr list` | 1 |  |  |  |
| 51757605957 | Atomaton Entry / run | `workflow run` | 1 |  |  |  |
| **51760593072#1** |  |  | 10 | 0 | 5 | 0 |
| 51760593072 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51760593072 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51760593072 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 3 |  |  |  |
| 51760593072 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51760593072 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51760593072 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
