# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-25.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,937 | 5% | 82 | 4,724 | 8 | 9.0 |
| Last 30 days | 5,762 | 4.5% | 101 | 5,108 | 9 | 10.0 |
| Last year | 6,596 | 5% | 119 | 10,246 | 10 | 11.0 |
| All time | 6,596 | 5% | 119 | 10,246 | 10 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,265 |
| `failed` | 185 |
| `context_limit` | 105 |
| `stopped` | 41 |

## Last 7 days

893 sessions.

**Ran to an end without a report:** 232 of 876 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**912,719,806 tokens** over 1,334 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.2% of that prompt was served from cache**, over the 1,316 of 1,334 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 407,657 | 1,511,963 | 4,218,727 | 9,592,390 | 912,719,806 |
| messages per session | 68 | 146 | 283 | 345 | 69,479 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 327 | 36.6% |
| `engineer` | 314 | 35.2% |
| `atomaton` | 196 | 21.9% |
| `architect` | 56 | 6.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,923 | 374 | 138 | 4.2% |
| `read` | 5,450 | 98 | 3 | 1.8% |
| `grep` | 3,242 | 257 | 7 | 7.9% |
| `check_merge_readiness` | 1,066 | 41 | 2 | 3.8% |
| `get_issue_comments` | 699 | 16 | 2 | 2.3% |
| `load_skill` | 688 | 13 | 1 | 1.9% |
| `edit` | 651 | 10 | 0 | 1.5% |
| `commit_and_push` | 650 | 64 | 4 | 9.8% |
| `merge_base_into_branch` | 513 | 63 | 9 | 12.3% |
| `create_pr` | 467 | 118 | 2 | 25.3% |
| `get_issue` | 463 | 5 | 0 | 1.1% |
| `get_pr` | 447 | 9 | 1 | 2% |
| `list_workflow_runs` | 434 | 21 | 1 | 4.8% |
| `get_pr_diff` | 397 | 2 | 0 | 0.5% |
| `get_job_log` | 319 | 7 | 1 | 2.2% |
| `get_workflow_run` | 305 | 9 | 3 | 3% |
| `search_issues` | 280 | 0 | 0 | 0% |
| `request_close_issue` | 253 | 4 | 0 | 1.6% |
| `delegate` | 240 | 1 | 0 | 0.4% |
| `get_check_runs` | 225 | 13 | 0 | 5.8% |
| `update_pr` | 205 | 6 | 0 | 2.9% |
| `get_branch` | 191 | 5 | 1 | 2.6% |
| `merge_pr` | 187 | 2 | 0 | 1.1% |
| `fetch` | 180 | 11 | 0 | 6.1% |
| `write` | 143 | 3 | 0 | 2.1% |
| `create_sub_issue` | 137 | 7 | 1 | 5.1% |
| `search_code` | 127 | 0 | 0 | 0% |
| `glob` | 114 | 2 | 0 | 1.8% |
| `delegate_large` | 100 | 0 | 0 | 0% |
| `launch_sub_agent` | 93 | 13 | 1 | 14% |
| `delegate_readonly_large` | 88 | 0 | 0 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `list_prs` | 85 | 0 | 1 | 0% |
| `list` | 59 | 2 | 0 | 3.4% |
| `get_pr_reviews` | 53 | 0 | 0 | 0% |
| `delegate_readonly` | 44 | 0 | 0 | 0% |
| `list_issues` | 30 | 0 | 0 | 0% |
| `sync_branch` | 29 | 4 | 0 | 13.8% |
| `reload_environment` | 28 | 7 | 0 | 25% |
| `get_issue_family` | 25 | 0 | 0 | 0% |
| `search_remote_code` | 15 | 4 | 0 | 26.7% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,073 | 68.1% |
| `edit` | 1,571 | 17.6% |
| `open` | 657 | 7.4% |
| `search` | 404 | 4.5% |
| `verify` | 218 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 424 | 61.6% |
| `conventions` | 202 | 29.4% |
| `invariant-shape` | 26 | 3.8% |
| `testing` | 17 | 2.5% |
| `object-design` | 11 | 1.6% |
| `reference-repos` | 3 | 0.4% |
| `screenshot` | 3 | 0.4% |
| `agent-prompt-surface` | 1 | 0.1% |
| `web-search` | 1 | 0.1% |

## Last 30 days

2,136 sessions.

**Ran to an end without a report:** 565 of 2,080 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,220,529,951 tokens** over 2,626 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.4% of that prompt was served from cache**, over the 2,601 of 2,626 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 572,885 | 2,805,932 | 9,186,465 | 35,882,108 | 3,220,529,951 |
| messages per session | 85 | 218 | 337 | 598 | 219,855 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 779 | 36.5% |
| `engineer` | 728 | 34.1% |
| `atomaton` | 534 | 25% |
| `architect` | 87 | 4.1% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,061 | 1,049 | 577 | 2.8% |
| `read` | 23,393 | 252 | 20 | 1.1% |
| `grep` | 12,138 | 384 | 26 | 3.2% |
| `edit` | 5,871 | 141 | 1 | 2.4% |
| `check_merge_readiness` | 1,984 | 51 | 2 | 2.6% |
| `load_skill` | 1,978 | 14 | 3 | 0.7% |
| `get_issue_comments` | 1,722 | 17 | 4 | 1% |
| `fetch` | 1,514 | 108 | 1 | 7.1% |
| `commit_and_push` | 1,476 | 122 | 5 | 8.3% |
| `get_pr` | 1,463 | 15 | 4 | 1% |
| `get_issue` | 1,319 | 6 | 2 | 0.5% |
| `get_check_runs` | 1,261 | 52 | 0 | 4.1% |
| `create_pr` | 1,072 | 199 | 3 | 18.6% |
| `get_pr_diff` | 927 | 3 | 0 | 0.3% |
| `write` | 824 | 13 | 0 | 1.6% |
| `get_branch` | 771 | 9 | 1 | 1.2% |
| `request_close_issue` | 670 | 8 | 0 | 1.2% |
| `glob` | 645 | 3 | 1 | 0.5% |
| `list` | 633 | 6 | 0 | 0.9% |
| `merge_base_into_branch` | 610 | 75 | 9 | 12.3% |
| `search_issues` | 580 | 1 | 0 | 0.2% |
| `merge_pr` | 557 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 503 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 447 | 21 | 1 | 4.7% |
| `update_pr` | 435 | 26 | 0 | 6% |
| `search_code` | 423 | 0 | 2 | 0% |
| `get_job_log` | 334 | 9 | 1 | 2.7% |
| `create_sub_issue` | 325 | 13 | 2 | 4% |
| `get_workflow_run` | 322 | 9 | 3 | 2.8% |
| `delegate` | 305 | 3 | 0 | 1% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 208 | 15 | 1 | 7.2% |
| `list_prs` | 206 | 0 | 5 | 0% |
| `delegate_large` | 140 | 3 | 0 | 2.1% |
| `create_root_issue` | 135 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 124 | 0 | 0 | 0% |
| `search_remote_code` | 123 | 35 | 0 | 28.5% |
| `delegate_readonly` | 116 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 61 | 2 | 0 | 3.3% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `get_issue_family` | 25 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `read_public_thread` | 10 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,292 | 71.7% |
| `edit` | 4,655 | 12.2% |
| `search` | 2,993 | 7.9% |
| `open` | 1,872 | 4.9% |
| `verify` | 1,249 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 969 | 49% |
| `conventions` | 897 | 45.3% |
| `invariant-shape` | 42 | 2.1% |
| `testing` | 17 | 0.9% |
| `web-search` | 16 | 0.8% |
| `object-design` | 11 | 0.6% |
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

2,459 sessions.

**Ran to an end without a report:** 627 of 2,390 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,354,975,043 tokens** over 3,035 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 3,008 of 3,035 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,149 | 3,190,299 | 11,220,302 | 73,718,100 | 4,354,975,043 |
| messages per session | 89 | 233 | 397 | 731 | 273,416 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 914 | 37.2% |
| `engineer` | 835 | 34% |
| `atomaton` | 614 | 25% |
| `architect` | 88 | 3.6% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,638 | 1,221 | 700 | 2.6% |
| `read` | 29,885 | 286 | 20 | 1% |
| `grep` | 17,119 | 496 | 46 | 2.9% |
| `edit` | 8,104 | 179 | 1 | 2.2% |
| `fetch` | 2,575 | 206 | 1 | 8% |
| `check_merge_readiness` | 2,206 | 51 | 2 | 2.3% |
| `get_issue_comments` | 2,084 | 17 | 14 | 0.8% |
| `load_skill` | 2,079 | 23 | 3 | 1.1% |
| `get_pr` | 1,828 | 24 | 4 | 1.3% |
| `get_issue` | 1,686 | 20 | 7 | 1.2% |
| `commit_and_push` | 1,684 | 132 | 5 | 7.8% |
| `get_check_runs` | 1,616 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,254 | 257 | 3 | 20.5% |
| `get_pr_diff` | 1,070 | 6 | 0 | 0.6% |
| `write` | 1,029 | 15 | 0 | 1.5% |
| `list` | 1,025 | 11 | 0 | 1.1% |
| `get_branch` | 984 | 9 | 1 | 0.9% |
| `glob` | 977 | 4 | 2 | 0.4% |
| `request_close_issue` | 782 | 9 | 0 | 1.2% |
| `search_issues` | 714 | 1 | 3 | 0.1% |
| `merge_pr` | 628 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 615 | 75 | 9 | 12.2% |
| `get_pr_reviews` | 595 | 1 | 0 | 0.2% |
| `search_code` | 475 | 0 | 2 | 0% |
| `list_workflow_runs` | 447 | 21 | 1 | 4.7% |
| `update_pr` | 435 | 26 | 0 | 6% |
| `create_sub_issue` | 347 | 13 | 2 | 3.7% |
| `delegate` | 334 | 3 | 0 | 0.9% |
| `get_job_log` | 334 | 9 | 1 | 2.7% |
| `get_workflow_run` | 322 | 9 | 3 | 2.8% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 274 | 0 | 5 | 0% |
| `launch_sub_agent` | 234 | 17 | 1 | 7.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `delegate_large` | 148 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 145 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 131 | 0 | 3 | 0% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 78 | 2 | 0 | 2.6% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_issue_family` | 25 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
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
| `other` | 34,139 | 73.2% |
| `edit` | 5,328 | 11.4% |
| `search` | 3,530 | 7.6% |
| `open` | 2,145 | 4.6% |
| `verify` | 1,496 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 969 | 42.3% |
| `conventions` | 897 | 39.2% |
| `project/conventions` | 241 | 10.5% |
| `invariant-shape` | 42 | 1.8% |
| `writing/japanese` | 33 | 1.4% |
| `testing` | 17 | 0.7% |
| `web-search` | 16 | 0.7% |
| `object-design` | 11 | 0.5% |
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

2,593 sessions.

**Ran to an end without a report:** 627 of 2,390 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 134 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,354,975,043 tokens** over 3,035 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 3,008 of 3,035 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,149 | 3,190,299 | 11,220,302 | 73,718,100 | 4,354,975,043 |
| messages per session | 85 | 230 | 396 | 731 | 274,037 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 931 | 35.9% |
| `reviewer` | 927 | 35.8% |
| `atomaton` | 638 | 24.6% |
| `architect` | 88 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 46,638 | 1,221 | 700 | 2.6% |
| `read` | 29,885 | 286 | 20 | 1% |
| `grep` | 17,119 | 496 | 46 | 2.9% |
| `edit` | 8,104 | 179 | 1 | 2.2% |
| `fetch` | 2,575 | 206 | 1 | 8% |
| `check_merge_readiness` | 2,206 | 51 | 2 | 2.3% |
| `get_issue_comments` | 2,084 | 17 | 14 | 0.8% |
| `load_skill` | 2,079 | 23 | 3 | 1.1% |
| `get_pr` | 1,828 | 24 | 4 | 1.3% |
| `get_issue` | 1,686 | 20 | 7 | 1.2% |
| `commit_and_push` | 1,684 | 132 | 5 | 7.8% |
| `get_check_runs` | 1,616 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,254 | 257 | 3 | 20.5% |
| `get_pr_diff` | 1,070 | 6 | 0 | 0.6% |
| `write` | 1,029 | 15 | 0 | 1.5% |
| `list` | 1,025 | 11 | 0 | 1.1% |
| `get_branch` | 984 | 9 | 1 | 0.9% |
| `glob` | 977 | 4 | 2 | 0.4% |
| `request_close_issue` | 782 | 9 | 0 | 1.2% |
| `search_issues` | 714 | 1 | 3 | 0.1% |
| `merge_pr` | 628 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 615 | 75 | 9 | 12.2% |
| `get_pr_reviews` | 595 | 1 | 0 | 0.2% |
| `search_code` | 475 | 0 | 2 | 0% |
| `list_workflow_runs` | 447 | 21 | 1 | 4.7% |
| `update_pr` | 435 | 26 | 0 | 6% |
| `create_sub_issue` | 347 | 13 | 2 | 3.7% |
| `delegate` | 334 | 3 | 0 | 0.9% |
| `get_job_log` | 334 | 9 | 1 | 2.7% |
| `get_workflow_run` | 322 | 9 | 3 | 2.8% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 274 | 0 | 5 | 0% |
| `launch_sub_agent` | 234 | 17 | 1 | 7.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `create_root_issue` | 170 | 2 | 0 | 1.2% |
| `delegate_large` | 148 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 145 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 131 | 0 | 3 | 0% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 78 | 2 | 0 | 2.6% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_issue_family` | 25 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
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
| `other` | 34,139 | 73.2% |
| `edit` | 5,328 | 11.4% |
| `search` | 3,530 | 7.6% |
| `open` | 2,145 | 4.6% |
| `verify` | 1,496 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 969 | 42.3% |
| `conventions` | 897 | 39.2% |
| `project/conventions` | 241 | 10.5% |
| `invariant-shape` | 42 | 1.8% |
| `writing/japanese` | 33 | 1.4% |
| `testing` | 17 | 0.7% |
| `web-search` | 16 | 0.7% |
| `object-design` | 11 | 0.5% |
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
| `atomaton-github-mcp/request_close_issue` | 2 | 92 | 46.0 | `api graphql` 67, `api repos/:repo/issues/:n/comments` 10, `api repos/:repo/issues/:n` 5, `issue comment` 3, `issue view` 2, `api repos/:repo/collaborators/yuma-seno/permission` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` 1, `issue close` 1, `workflow run` 1 |
| `atomaton-github-mcp/check_merge_readiness` | 8 | 91 | 11.4 | `pr view` 16, `api graphql` 14, `api repos/:repo/actions/runs` 8, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 8, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/pulls/:n/files` 8, `api repos/:repo/rules/branches/main` 8, `api repos/:repo/collaborators/yuma-seno/permission` 5, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 3, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 3, `api repos/:repo/commits/0404447a70644bdf2d5021a82bd6ec080009ff7e/check-runs` 2, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 2, `api repos/:repo/compare/main...0404447a70644bdf2d5021a82bd6ec080009ff7e` 2, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 2, `api repos/:repo/commits/f3f00909a3ae76f83da802b8d198b1b3f862bb33/check-runs` 1, `api repos/:repo/compare/main...f3f00909a3ae76f83da802b8d198b1b3f862bb33` 1 |
| `atomaton-github-mcp/merge_pr` | 2 | 51 | 25.5 | `api graphql` 13, `api repos/:repo/issues/:n/comments` 10, `pr view` 5, `api repos/:repo/issues/:n` 3, `workflow run` 3, `api repos/:repo/actions/runs` 2, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 2, `api repos/:repo/pulls/:n/files` 2, `api repos/:repo/rules/branches/main` 2, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 1, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2301` 1, `api repos/:repo/pulls` 1, `issue comment` 1, `pr merge` 1, `workflow view` 1 |
| `atomaton-github-mcp/merge_base_into_branch` | 2 | 13 | 6.5 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/pulls/:n/files` 2, `pr list` 2, `pr view` 2, `run list` 2, `workflow run` 2, `api repos/:repo/actions/runs/:n/jobs` 1 |
| `atomaton-search-mcp/search_issues` | 3 | 9 | 3.0 | `api repos/:repo/issues/:n/comments` 6, `api repos/:repo/issues` 3 |
| `atomaton-github-mcp/open_base_edit_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/pulls/:n/files` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/get_pr_diff` | 4 | 4 | 1.0 | `api repos/:repo/pulls/:n` 4 |
| `atomaton-github-mcp/get_pr` | 2 | 2 | 1.0 | `pr view` 2 |
| `atomaton-github-mcp/get_check_runs` | 1 | 1 | 1.0 | `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1 |
| `atomaton-github-mcp/list_workflow_runs` | 1 | 1 | 1.0 | `api repos/:repo/actions/runs` 1 |
| `atomaton-files-mcp/read` | 13 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 10 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 9 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Patrol** | (all) | 401 |
| Atomaton Patrol | `api graphql` | 238 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 98 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 15 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 12 |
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
| Atomaton Patrol | `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` | 1 |
| Atomaton Patrol | `pr view` | 1 |
| **Atomaton Runner** | (all) | 259 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 48 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 31 |
| Atomaton Runner | `api graphql` | 26 |
| Atomaton Runner | `run list` | 25 |
| Atomaton Runner | `pr view` | 24 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 16 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 11 |
| Atomaton Runner | `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 8 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 7 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 7 |
| Atomaton Runner | `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` | 7 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 7 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 5 |
| Atomaton Runner | `api rate_limit` | 4 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Runner | `api repos/:repo/collaborators` | 3 |
| Atomaton Runner | `workflow run` | 3 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 2 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 2 |
| Atomaton Runner | `pr list` | 2 |
| Atomaton Runner | `api repos/:repo/commits/622587ece7897db4c8c12243e6656cea2bf58679/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/issues` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Runner | `issue comment` | 1 |
| Atomaton Runner | `label create` | 1 |
| Atomaton Runner | `pr create` | 1 |
| **Atomaton Validate PR** | (all) | 54 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 11 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 8 |
| Atomaton Validate PR | `pr view` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton Validate PR | `workflow run` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/622587ece7897db4c8c12243e6656cea2bf58679/check-runs` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api graphql` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 1 |
| **Atomaton Merge Queue** | (all) | 20 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton Merge Queue | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Merge Queue | `issue comment` | 2 |
| Atomaton Merge Queue | `pr view` | 2 |
| Atomaton Merge Queue | `api graphql` | 1 |
| Atomaton Merge Queue | `api repos/:repo/actions/runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` | 1 |
| Atomaton Merge Queue | `api repos/:repo/merges` | 1 |
| Atomaton Merge Queue | `api repos/:repo/pulls` | 1 |
| Atomaton Merge Queue | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Merge Queue | `run list` | 1 |
| Atomaton Merge Queue | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 14 |
| Atomaton Manual Comment | `run list` | 5 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Check** | (all) | 0 |

Total: 748 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-24 19:00 | 82 | 3633 | 787 | Atomaton Validate PR: 558, Atomaton Manual Comment: 86, Atomaton Check: 84, Atomaton Runner: 1978, Atomaton Patrol: 894, Atomaton Deploy: 7, Atomaton New Release: 2, Atomaton PR Closed: 23, Atomaton Deploy Entry: 1 |
| 2026-12-24 20:00 | 47 | 2295 | 550 | Atomaton Validate PR: 238, Atomaton Manual Comment: 55, Atomaton Patrol: 787, Atomaton Check: 31, Atomaton Runner: 1066, Atomaton PR Closed: 7, Atomaton Merge Queue: 56, Atomaton Deploy: 11, Atomaton Deploy Entry: 1, Atomaton New Release: 2, Atomaton Sub-Issue Closed: 41 |
| 2026-12-24 21:00 | 44 | 2273 | 515 | Atomaton Validate PR: 252, Atomaton Check: 34, Atomaton Patrol: 705, Atomaton PR Closed: 61, Atomaton Deploy: 8, Atomaton Runner: 1175, Atomaton Deploy Entry: 2, Atomaton Update: 18, Atomaton New Release: 4, Atomaton Manual Comment: 14 |
| 2026-12-24 22:00 | 15 | 1321 | 335 | Atomaton Validate PR: 94, Atomaton Runner: 606, Atomaton Patrol: 602, Atomaton Check: 14, Atomaton Deploy: 3, Atomaton New Release: 2 |
| 2026-12-24 23:00 | 3 | 476 | 164 | Atomaton Patrol: 474, Atomaton New Release: 2 |
| 2026-12-25 00:00 | 11 | 462 | 80 | Atomaton Manual Comment: 14, Atomaton Validate PR: 54, Atomaton Merge Queue: 20, Atomaton Patrol: 115, Atomaton Check: 0, Atomaton Runner: 259 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-24 19:00 | 4503 / 5000 | 4646 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-24 20:00 | 4402 / 5000 | 4783 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-24 21:00 | 4603 / 5000 | 4793 / 5000 | 30 / 30 | 10 / 10 | 4945 / 5000 | 4966 / 5000 |
| 2026-12-24 22:00 | 4597 / 5000 | 4781 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-24 23:00 | 4931 / 5000 | 4937 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 00:00 | 4912 / 5000 | 4918 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51676735569#1** |  |  | 3 | 0 |  |  |
| 51676735569 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51676735569 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51676735569 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51676617145#1** |  |  | 34 | 7 |  |  |
| 51676617145 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 8 |  |  |  |
| 51676617145 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51676617145 | Atomaton Validate PR / validate | `run list` | 4 |  |  |  |
| 51676617145 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51676617145 | Atomaton Validate PR / validate | `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` | 3 |  |  |  |
| 51676617145 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 51676617145 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 51676617145 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 2 |  |  |  |
| 51676617145 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51676617145 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51676617145 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51676617145 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51676617145 | Atomaton Validate PR / validate | `label create` | 1 |  |  |  |
| **51676097113#1** |  |  | 167 | 33 | 53 | 23 |
| 51676097113 | Atomaton Runner / run | `api graphql` | 35 |  |  |  |
| 51676097113 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 29 |  |  |  |
| 51676097113 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51676097113 | Atomaton Runner / run | `pr view` | 15 |  |  |  |
| 51676097113 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51676097113 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 51676097113 | Atomaton Runner / run | `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` | 7 |  |  |  |
| 51676097113 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 7 |  |  |  |
| 51676097113 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51676097113 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51676097113 | Atomaton Runner / run | `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` | 4 |  |  |  |
| 51676097113 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51676097113 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51676097113 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51676097113 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51676097113 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51676097113 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51676097113 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51676097113 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-2301` | 1 |  |  |  |
| 51676097113 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51676097113 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51676097113 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51676097113 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51676097113 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51676097113 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 51676097113 | Atomaton Runner / run | `workflow view` | 1 |  |  |  |
| **51676762726#1** |  |  | 170 | 16 | -362 | 38 |
| 51676762726 | Atomaton Runner / run | `api graphql` | 91 |  |  |  |
| 51676762726 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 28 |  |  |  |
| 51676762726 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51676762726 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51676762726 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51676762726 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 51676762726 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51676762726 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` | 2 |  |  |  |
| 51676762726 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51676762726 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 51676762726 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51676762726 | Atomaton Runner / run | `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` | 1 |  |  |  |
| 51676762726 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |  |  |  |
| 51676762726 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51676762726 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51676762726 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51676762726 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51676762726 | Atomaton Runner / run | `issue close` | 1 |  |  |  |
| 51676762726 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51676762726 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51676762726 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| 51676762726 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51677491751#1** |  |  | 132 | 20 | 25 | 24 |
| 51677491751 | Atomaton Runner / run | `api graphql` | 67 |  |  |  |
| 51677491751 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 16 |  |  |  |
| 51677491751 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51677491751 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51677491751 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |  |  |  |
| 51677491751 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51677491751 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51677491751 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |  |  |  |
| 51677491751 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51677491751 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51677491751 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51677491751 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51677491751 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51677491751 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51677491751 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51677491751 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51677491751 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51677491751 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51677491751 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51677491751 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| **51679499616#1** |  |  | 301 | 82 | 39 | 51 |
| 51679499616 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51679499616 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 16 |  |  |  |
| 51679499616 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51679499616 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51679499616 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51679499616 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 98 |  |  |  |
| 51679499616 | Atomaton Patrol / patrol | `api graphql` | 44 |  |  |  |
| 51679499616 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51679499616 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51679499616 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51679499616 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51679499616 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51679499616 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51679499616 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51679499616 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51679499616 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51679499616 | Atomaton Patrol / patrol | `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` | 1 |  |  |  |
| 51679499616 | Atomaton Patrol / patrol | `pr view` | 1 |  |  |  |
| 51679499616 | Atomaton Patrol / dashboard | `api graphql` | 97 |  |  |  |
| 51679499616 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51683755197#1** |  |  | 2 | 0 |  |  |
| 51683755197 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51683755197 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51683754133#1** |  |  | 188 | 82 | 9 | 9 |
| 51683754133 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51683754133 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51683754133 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 1 |  |  |  |
| 51683754133 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51683754133 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51683754133 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 98 |  |  |  |
| 51683754133 | Atomaton Patrol / patrol | `api graphql` | 44 |  |  |  |
| 51683754133 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51683754133 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51683754133 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51683754133 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51683754133 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51683754133 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51683754133 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51683754133 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51683754133 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51683754133 | Atomaton Patrol / patrol | `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` | 1 |  |  |  |
| 51683754133 | Atomaton Patrol / patrol | `pr view` | 1 |  |  |  |
| 51683754133 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51687260714#1** |  |  | 286 | 82 | 9 | -27 |
| 51687260714 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51687260714 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51687260714 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51687260714 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 2 |  |  |  |
| 51687260714 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51687260714 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 98 |  |  |  |
| 51687260714 | Atomaton Patrol / patrol | `api graphql` | 44 |  |  |  |
| 51687260714 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51687260714 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51687260714 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51687260714 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51687260714 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51687260714 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51687260714 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51687260714 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51687260714 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51687260714 | Atomaton Patrol / patrol | `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` | 1 |  |  |  |
| 51687260714 | Atomaton Patrol / patrol | `pr view` | 1 |  |  |  |
| 51687260714 | Atomaton Patrol / dashboard | `api graphql` | 97 |  |  |  |
| 51687260714 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51690561533#1** |  |  | 14 | 2 |  |  |
| 51690561533 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 51690561533 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51690561533 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51690561533 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51690561533 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51690561533 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51690561533 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 51690561533 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **51690602879#1** |  |  | 20 | 7 |  |  |
| 51690602879 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51690602879 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51690602879 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51690602879 | Atomaton Validate PR / validate | `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` | 2 |  |  |  |
| 51690602879 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51690602879 | Atomaton Validate PR / validate | `api graphql` | 1 |  |  |  |
| 51690602879 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51690602879 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51690602879 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51691680018#1** |  |  | 8 | 1 |  |  |
| 51691680018 | Atomaton Validate PR / validate | `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` | 2 |  |  |  |
| 51691680018 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51691680018 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51691680018 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51691680018 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51691680018 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51691680018 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51690903687#1** |  |  | 149 | 38 | 25 | 15 |
| 51690903687 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 31 |  |  |  |
| 51690903687 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51690903687 | Atomaton Runner / run | `api graphql` | 15 |  |  |  |
| 51690903687 | Atomaton Runner / run | `pr view` | 13 |  |  |  |
| 51690903687 | Atomaton Runner / run | `run list` | 13 |  |  |  |
| 51690903687 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 9 |  |  |  |
| 51690903687 | Atomaton Runner / run | `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` | 6 |  |  |  |
| 51690903687 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 6 |  |  |  |
| 51690903687 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51690903687 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51690903687 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51690903687 | Atomaton Runner / run | `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` | 4 |  |  |  |
| 51690903687 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51690903687 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51690903687 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 51690903687 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51690903687 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51690903687 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51690903687 | Atomaton Runner / run | `api repos/:repo/issues` | 1 |  |  |  |
| 51690903687 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51690903687 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51690903687 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51690903687 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51690903687 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51690903687 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 51690903687 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| **51691987622#1** |  |  | 0 | 0 |  |  |
| **51692594917#1** |  |  | 20 | 1 |  |  |
| 51692594917 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51692594917 | Atomaton Merge Queue / advance | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 51692594917 | Atomaton Merge Queue / advance | `issue comment` | 2 |  |  |  |
| 51692594917 | Atomaton Merge Queue / advance | `pr view` | 2 |  |  |  |
| 51692594917 | Atomaton Merge Queue / advance | `api graphql` | 1 |  |  |  |
| 51692594917 | Atomaton Merge Queue / advance | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51692594917 | Atomaton Merge Queue / advance | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51692594917 | Atomaton Merge Queue / advance | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51692594917 | Atomaton Merge Queue / advance | `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` | 1 |  |  |  |
| 51692594917 | Atomaton Merge Queue / advance | `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` | 1 |  |  |  |
| 51692594917 | Atomaton Merge Queue / advance | `api repos/:repo/merges` | 1 |  |  |  |
| 51692594917 | Atomaton Merge Queue / advance | `api repos/:repo/pulls` | 1 |  |  |  |
| 51692594917 | Atomaton Merge Queue / advance | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51692594917 | Atomaton Merge Queue / advance | `run list` | 1 |  |  |  |
| 51692594917 | Atomaton Merge Queue / advance | `workflow run` | 1 |  |  |  |
| **51691852057#1** |  |  | 110 | 23 | 25 | 11 |
| 51691852057 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 17 |  |  |  |
| 51691852057 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 12 |  |  |  |
| 51691852057 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51691852057 | Atomaton Runner / run | `api graphql` | 11 |  |  |  |
| 51691852057 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 51691852057 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 51691852057 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 51691852057 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51691852057 | Atomaton Runner / run | `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` | 4 |  |  |  |
| 51691852057 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51691852057 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51691852057 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51691852057 | Atomaton Runner / run | `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` | 3 |  |  |  |
| 51691852057 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51691852057 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51691852057 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51691852057 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51691852057 | Atomaton Runner / run | `api repos/:repo/commits/622587ece7897db4c8c12243e6656cea2bf58679/check-runs` | 1 |  |  |  |
| 51691852057 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51691852057 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51691852057 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51691852057 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51691852057 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51692650313#1** |  |  | 8 | 1 |  |  |
| 51692650313 | Atomaton Validate PR / validate | `api repos/:repo/commits/622587ece7897db4c8c12243e6656cea2bf58679/check-runs` | 2 |  |  |  |
| 51692650313 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51692650313 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51692650313 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51692650313 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51692650313 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51692650313 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51692916938#1** |  |  | 0 | 0 |  |  |
| **51693245361#1** |  |  | 115 | 0 | 15 | 21 |
| 51693245361 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51693245361 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 10 |  |  |  |
| 51693245361 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51693245361 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51693245361 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51693245361 | Atomaton Patrol / dashboard | `api graphql` | 97 |  |  |  |
| 51693245361 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51693584544#1** |  |  | 18 | 7 |  |  |
| 51693584544 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51693584544 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51693584544 | Atomaton Validate PR / validate | `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` | 2 |  |  |  |
| 51693584544 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51693584544 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51693584544 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51693584544 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51693584544 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51693584544 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
