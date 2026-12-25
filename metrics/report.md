# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-25.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,798 | 5.1% | 87 | 4,724 | 8 | 9.3 |
| Last 30 days | 5,855 | 4.4% | 100 | 5,108 | 9 | 10.0 |
| Last year | 6,689 | 4.9% | 118 | 10,246 | 10 | 11.0 |
| All time | 6,689 | 4.9% | 118 | 10,246 | 10 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 6,358 |
| `failed` | 185 |
| `context_limit` | 105 |
| `stopped` | 41 |

## Last 7 days

818 sessions.

**Ran to an end without a report:** 238 of 802 sessions whose last run the core recorded as `completed` — 29.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**899,459,221 tokens** over 1,259 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.1% of that prompt was served from cache**, over the 1,245 of 1,259 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 441,602 | 1,573,084 | 4,218,727 | 9,592,390 | 899,459,221 |
| messages per session | 76 | 150 | 283 | 345 | 67,282 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 304 | 37.2% |
| `engineer` | 289 | 35.3% |
| `atomaton` | 183 | 22.4% |
| `architect` | 42 | 5.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,628 | 367 | 125 | 4.3% |
| `read` | 5,379 | 88 | 3 | 1.6% |
| `grep` | 3,124 | 237 | 6 | 7.6% |
| `check_merge_readiness` | 1,049 | 41 | 2 | 3.9% |
| `load_skill` | 714 | 13 | 2 | 1.8% |
| `get_issue_comments` | 706 | 16 | 2 | 2.3% |
| `commit_and_push` | 622 | 61 | 3 | 9.8% |
| `edit` | 597 | 9 | 0 | 1.5% |
| `merge_base_into_branch` | 507 | 62 | 6 | 12.2% |
| `get_pr` | 453 | 9 | 0 | 2% |
| `get_issue` | 448 | 5 | 0 | 1.1% |
| `list_workflow_runs` | 429 | 21 | 1 | 4.9% |
| `create_pr` | 411 | 97 | 1 | 23.6% |
| `get_pr_diff` | 402 | 2 | 0 | 0.5% |
| `get_job_log` | 370 | 6 | 0 | 1.6% |
| `get_workflow_run` | 319 | 9 | 1 | 2.8% |
| `search_issues` | 265 | 0 | 0 | 0% |
| `delegate` | 231 | 1 | 0 | 0.4% |
| `request_close_issue` | 224 | 4 | 0 | 1.8% |
| `get_check_runs` | 220 | 13 | 0 | 5.9% |
| `update_pr` | 207 | 6 | 0 | 2.9% |
| `fetch` | 195 | 12 | 0 | 6.2% |
| `get_branch` | 185 | 4 | 1 | 2.2% |
| `merge_pr` | 153 | 1 | 0 | 0.7% |
| `write` | 140 | 3 | 0 | 2.1% |
| `create_sub_issue` | 124 | 5 | 1 | 4% |
| `search_code` | 103 | 0 | 0 | 0% |
| `delegate_large` | 101 | 0 | 0 | 0% |
| `glob` | 100 | 2 | 0 | 2% |
| `list_prs` | 89 | 0 | 1 | 0% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `launch_sub_agent` | 87 | 12 | 1 | 13.8% |
| `delegate_readonly_large` | 79 | 0 | 0 | 0% |
| `list` | 54 | 2 | 0 | 3.7% |
| `get_pr_reviews` | 52 | 0 | 0 | 0% |
| `delegate_readonly` | 35 | 0 | 0 | 0% |
| `get_issue_family` | 31 | 0 | 0 | 0% |
| `list_issues` | 31 | 0 | 0 | 0% |
| `reload_environment` | 28 | 7 | 0 | 25% |
| `sync_branch` | 27 | 4 | 0 | 14.8% |
| `search_remote_code` | 15 | 4 | 0 | 26.7% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `read_public_thread` | 9 | 0 | 0 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 0 | 0 | 0% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,849 | 67.8% |
| `edit` | 1,555 | 18% |
| `open` | 648 | 7.5% |
| `search` | 373 | 4.3% |
| `verify` | 203 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 435 | 60.9% |
| `conventions` | 203 | 28.4% |
| `invariant-shape` | 27 | 3.8% |
| `testing` | 26 | 3.6% |
| `object-design` | 16 | 2.2% |
| `screenshot` | 3 | 0.4% |
| `reference-repos` | 2 | 0.3% |
| `agent-prompt-surface` | 1 | 0.1% |
| `web-search` | 1 | 0.1% |

## Last 30 days

2,170 sessions.

**Ran to an end without a report:** 580 of 2,114 sessions whose last run the core recorded as `completed` — 27.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,255,350,538 tokens** over 2,668 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.4% of that prompt was served from cache**, over the 2,643 of 2,668 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,200 | 2,782,927 | 9,186,465 | 35,882,108 | 3,255,350,538 |
| messages per session | 85 | 217 | 337 | 598 | 222,561 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 793 | 36.5% |
| `engineer` | 740 | 34.1% |
| `atomaton` | 542 | 25% |
| `architect` | 87 | 4% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,435 | 1,061 | 578 | 2.8% |
| `read` | 23,588 | 253 | 20 | 1.1% |
| `grep` | 12,251 | 392 | 26 | 3.2% |
| `edit` | 5,874 | 141 | 1 | 2.4% |
| `load_skill` | 2,030 | 14 | 4 | 0.7% |
| `check_merge_readiness` | 2,020 | 51 | 2 | 2.5% |
| `get_issue_comments` | 1,745 | 17 | 4 | 1% |
| `fetch` | 1,536 | 109 | 1 | 7.1% |
| `commit_and_push` | 1,500 | 122 | 5 | 8.1% |
| `get_pr` | 1,490 | 15 | 4 | 1% |
| `get_issue` | 1,329 | 6 | 2 | 0.5% |
| `get_check_runs` | 1,271 | 52 | 0 | 4.1% |
| `create_pr` | 1,087 | 200 | 3 | 18.4% |
| `get_pr_diff` | 941 | 3 | 0 | 0.3% |
| `write` | 830 | 13 | 0 | 1.6% |
| `get_branch` | 781 | 9 | 1 | 1.2% |
| `request_close_issue` | 680 | 8 | 0 | 1.2% |
| `glob` | 646 | 3 | 1 | 0.5% |
| `list` | 634 | 6 | 0 | 0.9% |
| `merge_base_into_branch` | 613 | 75 | 9 | 12.2% |
| `search_issues` | 590 | 1 | 0 | 0.2% |
| `merge_pr` | 563 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 503 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 465 | 21 | 1 | 4.5% |
| `update_pr` | 442 | 26 | 0 | 5.9% |
| `search_code` | 425 | 0 | 2 | 0% |
| `get_job_log` | 404 | 9 | 1 | 2.2% |
| `get_workflow_run` | 350 | 9 | 3 | 2.6% |
| `create_sub_issue` | 331 | 13 | 2 | 3.9% |
| `delegate` | 310 | 3 | 0 | 1% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `launch_sub_agent` | 212 | 15 | 1 | 7.1% |
| `list_prs` | 211 | 0 | 5 | 0% |
| `delegate_large` | 144 | 3 | 0 | 2.1% |
| `create_root_issue` | 137 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly_large` | 126 | 0 | 0 | 0% |
| `search_remote_code` | 123 | 35 | 0 | 28.5% |
| `delegate_readonly` | 116 | 0 | 0 | 0% |
| `sync_branch` | 73 | 23 | 0 | 31.5% |
| `list_issues` | 63 | 2 | 0 | 3.2% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `get_issue_family` | 31 | 0 | 0 | 0% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `read_public_thread` | 15 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 11 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,520 | 71.6% |
| `edit` | 4,750 | 12.4% |
| `search` | 3,004 | 7.8% |
| `open` | 1,902 | 4.9% |
| `verify` | 1,259 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 995 | 49% |
| `conventions` | 907 | 44.7% |
| `invariant-shape` | 44 | 2.2% |
| `testing` | 26 | 1.3% |
| `object-design` | 16 | 0.8% |
| `web-search` | 16 | 0.8% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Last year

2,493 sessions.

**Ran to an end without a report:** 642 of 2,424 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,389,795,630 tokens** over 3,077 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 3,050 of 3,077 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,287 | 3,174,001 | 11,220,302 | 73,718,100 | 4,389,795,630 |
| messages per session | 89 | 232 | 397 | 731 | 276,122 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 928 | 37.2% |
| `engineer` | 847 | 34% |
| `atomaton` | 622 | 24.9% |
| `architect` | 88 | 3.5% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 47,012 | 1,233 | 701 | 2.6% |
| `read` | 30,080 | 287 | 20 | 1% |
| `grep` | 17,232 | 504 | 46 | 2.9% |
| `edit` | 8,107 | 179 | 1 | 2.2% |
| `fetch` | 2,597 | 207 | 1 | 8% |
| `check_merge_readiness` | 2,242 | 51 | 2 | 2.3% |
| `load_skill` | 2,131 | 23 | 4 | 1.1% |
| `get_issue_comments` | 2,107 | 17 | 14 | 0.8% |
| `get_pr` | 1,855 | 24 | 4 | 1.3% |
| `commit_and_push` | 1,708 | 132 | 5 | 7.7% |
| `get_issue` | 1,696 | 20 | 7 | 1.2% |
| `get_check_runs` | 1,626 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,269 | 258 | 3 | 20.3% |
| `get_pr_diff` | 1,084 | 6 | 0 | 0.6% |
| `write` | 1,035 | 15 | 0 | 1.4% |
| `list` | 1,026 | 11 | 0 | 1.1% |
| `get_branch` | 994 | 9 | 1 | 0.9% |
| `glob` | 978 | 4 | 2 | 0.4% |
| `request_close_issue` | 792 | 9 | 0 | 1.1% |
| `search_issues` | 724 | 1 | 3 | 0.1% |
| `merge_pr` | 634 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 618 | 75 | 9 | 12.1% |
| `get_pr_reviews` | 595 | 1 | 0 | 0.2% |
| `search_code` | 477 | 0 | 2 | 0% |
| `list_workflow_runs` | 465 | 21 | 1 | 4.5% |
| `update_pr` | 442 | 26 | 0 | 5.9% |
| `get_job_log` | 404 | 9 | 1 | 2.2% |
| `create_sub_issue` | 353 | 13 | 2 | 3.7% |
| `get_workflow_run` | 350 | 9 | 3 | 2.6% |
| `delegate` | 339 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 279 | 0 | 5 | 0% |
| `launch_sub_agent` | 238 | 17 | 1 | 7.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_large` | 152 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 145 | 0 | 0 | 0% |
| `delegate_readonly_large` | 133 | 0 | 3 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 80 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `get_issue_family` | 31 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `read_public_thread` | 15 | 0 | 0 | 0% |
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
| `close_sub_issue` | 4 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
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
| `other` | 34,367 | 73.1% |
| `edit` | 5,423 | 11.5% |
| `search` | 3,541 | 7.5% |
| `open` | 2,175 | 4.6% |
| `verify` | 1,506 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 995 | 42.5% |
| `conventions` | 907 | 38.7% |
| `project/conventions` | 241 | 10.3% |
| `invariant-shape` | 44 | 1.9% |
| `writing/japanese` | 33 | 1.4% |
| `testing` | 26 | 1.1% |
| `object-design` | 16 | 0.7% |
| `web-search` | 16 | 0.7% |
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

2,633 sessions.

**Ran to an end without a report:** 642 of 2,424 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 140 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,389,795,630 tokens** over 3,077 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 3,050 of 3,077 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 630,287 | 3,174,001 | 11,220,302 | 73,718,100 | 4,389,795,630 |
| messages per session | 85 | 229 | 394 | 731 | 276,765 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 948 | 36% |
| `reviewer` | 942 | 35.8% |
| `atomaton` | 646 | 24.5% |
| `architect` | 88 | 3.3% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 47,012 | 1,233 | 701 | 2.6% |
| `read` | 30,080 | 287 | 20 | 1% |
| `grep` | 17,232 | 504 | 46 | 2.9% |
| `edit` | 8,107 | 179 | 1 | 2.2% |
| `fetch` | 2,597 | 207 | 1 | 8% |
| `check_merge_readiness` | 2,242 | 51 | 2 | 2.3% |
| `load_skill` | 2,131 | 23 | 4 | 1.1% |
| `get_issue_comments` | 2,107 | 17 | 14 | 0.8% |
| `get_pr` | 1,855 | 24 | 4 | 1.3% |
| `commit_and_push` | 1,708 | 132 | 5 | 7.7% |
| `get_issue` | 1,696 | 20 | 7 | 1.2% |
| `get_check_runs` | 1,626 | 65 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,269 | 258 | 3 | 20.3% |
| `get_pr_diff` | 1,084 | 6 | 0 | 0.6% |
| `write` | 1,035 | 15 | 0 | 1.4% |
| `list` | 1,026 | 11 | 0 | 1.1% |
| `get_branch` | 994 | 9 | 1 | 0.9% |
| `glob` | 978 | 4 | 2 | 0.4% |
| `request_close_issue` | 792 | 9 | 0 | 1.1% |
| `search_issues` | 724 | 1 | 3 | 0.1% |
| `merge_pr` | 634 | 4 | 0 | 0.6% |
| `merge_base_into_branch` | 618 | 75 | 9 | 12.1% |
| `get_pr_reviews` | 595 | 1 | 0 | 0.2% |
| `search_code` | 477 | 0 | 2 | 0% |
| `list_workflow_runs` | 465 | 21 | 1 | 4.5% |
| `update_pr` | 442 | 26 | 0 | 5.9% |
| `get_job_log` | 404 | 9 | 1 | 2.2% |
| `create_sub_issue` | 353 | 13 | 2 | 3.7% |
| `get_workflow_run` | 350 | 9 | 3 | 2.6% |
| `delegate` | 339 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `list_prs` | 279 | 0 | 5 | 0% |
| `launch_sub_agent` | 238 | 17 | 1 | 7.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_large` | 152 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 145 | 0 | 0 | 0% |
| `delegate_readonly_large` | 133 | 0 | 3 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `sync_branch` | 89 | 30 | 0 | 33.7% |
| `list_issues` | 80 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `get_issue_family` | 31 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `read_public_thread` | 15 | 0 | 0 | 0% |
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
| `close_sub_issue` | 4 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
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
| `other` | 34,367 | 73.1% |
| `edit` | 5,423 | 11.5% |
| `search` | 3,541 | 7.5% |
| `open` | 2,175 | 4.6% |
| `verify` | 1,506 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 995 | 42.5% |
| `conventions` | 907 | 38.7% |
| `project/conventions` | 241 | 10.3% |
| `invariant-shape` | 44 | 1.9% |
| `writing/japanese` | 33 | 1.4% |
| `testing` | 26 | 1.1% |
| `object-design` | 16 | 0.7% |
| `web-search` | 16 | 0.7% |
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
| `atomaton-github-mcp/check_merge_readiness` | 43 | 456 | 10.6 | `pr view` 77, `api graphql` 66, `api repos/:repo/issues/:n/comments` 44, `api repos/:repo/actions/runs` 43, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 43, `api repos/:repo/pulls/:n/files` 43, `api repos/:repo/rules/branches/main` 39, `api repos/:repo/collaborators/yuma-seno/permission` 10, `api repos/:repo/rules/branches/atomaton/issue-1974` 4, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 3, `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` 3, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 3, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 3, `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` 3, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 3, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 3, `api repos/:repo/compare/main...08983a4eddc77f81a941755850dfd0b51e9018bb` 3, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 3, `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` 3, `api repos/:repo/commits/0404447a70644bdf2d5021a82bd6ec080009ff7e/check-runs` 2, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 2, `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` 2, `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` 2, `api repos/:repo/commits/aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69/check-runs` 2, `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` 2, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 2, `api repos/:repo/compare/main...0404447a70644bdf2d5021a82bd6ec080009ff7e` 2, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 2, `api repos/:repo/compare/main...3846ecf828f5f2eb79566e835b4c4882035b051c` 2, `api repos/:repo/compare/main...38a49189dfaf8319abd04633cc9d68e2841b982c` 2, `api repos/:repo/compare/main...aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69` 2, `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` 2, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 2, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/3aef8386971b8876ac46a72c2e05297899e57710/check-runs` 1, `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` 1, `api repos/:repo/commits/4fb13ddf38a74e77a9ed05b435411f432779301c/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` 1, `api repos/:repo/commits/7d43b2facbc6b0ff563a2cdd143801ae0fac9524/check-runs` 1, `api repos/:repo/commits/9209f920297efc6cf47269684ddbe92b362054e7/check-runs` 1, `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` 1, `api repos/:repo/commits/bad521ac1a68028322ef2c943485ef21ad809dbc/check-runs` 1, `api repos/:repo/commits/d6d0b9dceda25f60a30f914924284ffdf8dcd9df/check-runs` 1, `api repos/:repo/commits/f3d72e83d391eace6c1b38c386fc9ac6a43dfe04/check-runs` 1, `api repos/:repo/commits/f3f00909a3ae76f83da802b8d198b1b3f862bb33/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1974...bad521ac1a68028322ef2c943485ef21ad809dbc` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...3aef8386971b8876ac46a72c2e05297899e57710` 1, `api repos/:repo/compare/main...463388edb1cfe35929c337a3bac23d755715ba47` 1, `api repos/:repo/compare/main...4fb13ddf38a74e77a9ed05b435411f432779301c` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...70c7022cf4eac1eeca450403a3fda5417f2c304e` 1, `api repos/:repo/compare/main...7d43b2facbc6b0ff563a2cdd143801ae0fac9524` 1, `api repos/:repo/compare/main...9209f920297efc6cf47269684ddbe92b362054e7` 1, `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` 1, `api repos/:repo/compare/main...d6d0b9dceda25f60a30f914924284ffdf8dcd9df` 1, `api repos/:repo/compare/main...f3d72e83d391eace6c1b38c386fc9ac6a43dfe04` 1, `api repos/:repo/compare/main...f3f00909a3ae76f83da802b8d198b1b3f862bb33` 1, `run list` 1 |
| `atomaton-github-mcp/request_close_issue` | 12 | 277 | 23.1 | `api graphql` 162, `api repos/:repo/issues/:n/comments` 39, `api repos/:repo/issues/:n` 25, `issue comment` 16, `issue view` 12, `issue close` 5, `api repos/:repo/collaborators/yuma-seno/permission` 3, `workflow run` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1603` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1 |
| `atomaton-github-mcp/merge_pr` | 8 | 158 | 19.8 | `api graphql` 32, `api repos/:repo/issues/:n/comments` 27, `pr view` 16, `workflow run` 10, `api repos/:repo/actions/runs` 8, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 8, `api repos/:repo/issues/:n` 8, `api repos/:repo/pulls/:n/files` 8, `api repos/:repo/rules/branches/main` 7, `issue comment` 5, `api repos/:repo/pulls` 3, `pr merge` 3, `workflow view` 2, `api repos/:repo/collaborators/yuma-seno/permission` 1, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 1, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 1, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2347` 1, `api repos/:repo/rules/branches/atomaton/issue-1974` 1 |
| `atomaton-github-mcp/create_pr` | 11 | 130 | 11.8 | `api repos/:repo/issues/:n/comments` 30, `api graphql` 13, `api repos/:repo/collaborators` 10, `api repos/:repo/issues/:n` 10, `api repos/:repo/issues/comments/:n` 10, `api repos/:repo/pulls/:n/files` 10, `issue comment` 10, `pr create` 10, `run list` 10, `workflow run` 10, `api repos/:repo/pulls` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/actions/runs/:n/jobs` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 1 |
| `atomaton-github-mcp/get_issue_comments` | 25 | 105 | 4.2 | `api graphql` 80, `issue view` 25 |
| `atomaton-search-mcp/search_issues` | 11 | 96 | 8.7 | `api repos/:repo/issues/:n/comments` 60, `api repos/:repo/issues` 35, `api rate_limit` 1 |
| `atomaton-github-mcp/commit_and_push` | 19 | 82 | 4.3 | `pr list` 19, `api graphql` 14, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/pulls/:n/files` 8, `run list` 8, `workflow run` 8, `api repos/:repo/pulls` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/refs` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 2 | 72 | 36.0 | `api graphql` 32, `api repos/:repo/issues/:n/comments` 17, `api repos/:repo/issues/:n` 8, `issue edit` 3, `label create` 3, `workflow run` 3, `api repos/:repo/collaborators/yuma-seno/permission` 2, `issue comment` 2, `api repos/:repo/git/ref/heads/atomaton/issue-1974` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2055` 1 |
| `atomaton-github-mcp/get_job_log` | 62 | 62 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 62 |
| `atomaton-github-mcp/get_workflow_run` | 23 | 46 | 2.0 | `api repos/:repo/actions/runs/:n` 23, `api repos/:repo/actions/runs/:n/jobs` 23 |
| `atomaton-github-mcp/get_issue` | 10 | 43 | 4.3 | `api graphql` 33, `issue view` 10 |
| `atomaton-github-mcp/update_pr` | 7 | 35 | 5.0 | `api repos/:repo/collaborators` 7, `api repos/:repo/issues/:n` 7, `api repos/:repo/issues/:n/comments` 7, `pr edit` 7, `pr view` 7 |
| `atomaton-github-mcp/merge_base_into_branch` | 6 | 33 | 5.5 | `pr view` 6, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/pulls/:n/files` 5, `pr list` 5, `run list` 5, `workflow run` 5, `api repos/:repo/actions/runs/:n/jobs` 2 |
| `atomaton-github-mcp/get_pr` | 28 | 28 | 1.0 | `pr view` 28 |
| `atomaton-github-mcp/create_sub_issue` | 3 | 27 | 9.0 | `api graphql` 9, `api repos/:repo/collaborators` 3, `api repos/:repo/issues/:n` 3, `api repos/:repo/issues/:n/comments` 3, `issue create` 3, `issue list` 3, `label create` 3 |
| `atomaton-github-mcp/get_pr_diff` | 18 | 18 | 1.0 | `api repos/:repo/pulls/:n` 18 |
| `atomaton-github-mcp/list_workflow_runs` | 18 | 18 | 1.0 | `api repos/:repo/actions/runs` 9, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 5, `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` 3, `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` 1 |
| `atomaton-github-mcp/create_root_issue` | 1 | 17 | 17.0 | `api graphql` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues/:n` 2, `issue list` 2, `api repos/:repo/collaborators` 1, `issue create` 1, `workflow run` 1 |
| `atomaton-github-public-mcp/read_public_thread` | 5 | 15 | 3.0 | `api repos/:repo/issues/:n` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/pulls/:n/reviews` 5 |
| `atomaton-github-mcp/get_check_runs` | 9 | 9 | 1.0 | `api repos/:repo/commits/1696ef4f96d8c0160d11e5273c2ca692b0633e26/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/af5cb668329237a66393c581151ac5bd7215be71/check-runs` 1, `api repos/:repo/commits/atomaton/issue-1974/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2320/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2345/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/ebe3e343/check-runs` 1, `api repos/:repo/commits/ee514c09ac4ab723deddefa636085742d0211251/check-runs` 1 |
| `atomaton-github-mcp/get_branch` | 8 | 8 | 1.0 | `api repos/:repo/branches/atomaton/issue-2055` 3, `api repos/:repo/branches/atomaton/issue-2320` 2, `api repos/:repo/branches/atomaton/issue-1974` 1, `api repos/:repo/branches/atomaton/issue-2332` 1, `api repos/:repo/branches/main` 1 |
| `atomaton-github-mcp/open_base_edit_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/pulls/:n/files` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_prs` | 4 | 6 | 1.5 | `pr list` 4, `api graphql` 2 |
| `atomaton-github-public-mcp/search_public_issues` | 2 | 4 | 2.0 | `api rate_limit` 2, `api search/issues` 2 |
| `atomaton-github-mcp/list_issues` | 1 | 1 | 1.0 | `issue list` 1 |
| `atomaton-shell-mcp/bash@untrusted` | 504 | 0 | 0.0 |  |
| `atomaton-files-mcp/read` | 235 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 111 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 65 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 31 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 22 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 5 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 5 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 4 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 3 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 3 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 3 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 2 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 1 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly_large` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 1 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 1 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 1148 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 264 |
| Atomaton Runner | `api graphql` | 205 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 149 |
| Atomaton Runner | `run list` | 115 |
| Atomaton Runner | `pr view` | 65 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 31 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 26 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 23 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 23 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 22 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-1974` | 22 |
| Atomaton Runner | `api rate_limit` | 18 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 17 |
| Atomaton Runner | `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` | 16 |
| Atomaton Runner | `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` | 16 |
| Atomaton Runner | `workflow run` | 14 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 11 |
| Atomaton Runner | `api repos/:repo/collaborators` | 11 |
| Atomaton Runner | `pr list` | 11 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` | 10 |
| Atomaton Runner | `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` | 10 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 9 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 9 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 9 |
| Atomaton Runner | `api repos/:repo/commits/bad521ac1a68028322ef2c943485ef21ad809dbc/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1974...bad521ac1a68028322ef2c943485ef21ad809dbc` | 3 |
| Atomaton Runner | `api repos/:repo/pulls` | 3 |
| Atomaton Runner | `issue comment` | 3 |
| Atomaton Runner | `issue view` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` | 2 |
| Atomaton Runner | `pr edit` | 2 |
| Atomaton Runner | `pr merge` | 2 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/atomaton/issue-1974/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/ebe3e343/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2345` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2347` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Runner | `issue close` | 1 |
| Atomaton Runner | `label create` | 1 |
| Atomaton Runner | `workflow view` | 1 |
| **Atomaton Patrol** | (all) | 366 |
| Atomaton Patrol | `api graphql` | 151 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 99 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 56 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 14 |
| Atomaton Patrol | `api rate_limit` | 11 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `pr view` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` | 1 |
| **Atomaton Validate PR** | (all) | 230 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 39 |
| Atomaton Validate PR | `run list` | 28 |
| Atomaton Validate PR | `api graphql` | 27 |
| Atomaton Validate PR | `pr view` | 19 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 18 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 10 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 9 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 9 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 9 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` | 8 |
| Atomaton Validate PR | `workflow run` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/f11045281592940c4363ac4e9ca7756f88c643d5/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1974` | 4 |
| Atomaton Validate PR | `workflow view` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/bad521ac1a68028322ef2c943485ef21ad809dbc/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/f11045281592940c4363ac4e9ca7756f88c643d5/statuses` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...f11045281592940c4363ac4e9ca7756f88c643d5` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Check** | (all) | 28 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 4 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Check | `pr view` | 4 |
| Atomaton Check | `run list` | 4 |
| Atomaton Check | `workflow run` | 4 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Check | `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/f11045281592940c4363ac4e9ca7756f88c643d5/check-runs` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 25 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 12 |
| Atomaton Sub-Issue Closed | `api graphql` | 7 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 3 |
| Atomaton Sub-Issue Closed | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` | 1 |
| Atomaton Sub-Issue Closed | `pr list` | 1 |
| **Atomaton Deploy** | (all) | 10 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 5 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Deploy | `api repos/:repo/compare/main...836ff4fd3fa2508edb5b4a35c20fa7f35294906f` | 1 |
| Atomaton Deploy | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 1811 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-25 11:00 | 49 | 2764 | 633 | Atomaton Validate PR: 344, Atomaton PR Closed: 24, Atomaton Runner: 1222, Atomaton Deploy: 10, Atomaton Check: 49, Atomaton Deploy Entry: 1, Atomaton Entry: 108, Atomaton Patrol: 820, Atomaton Merge Queue: 170, Atomaton New Release: 2, Atomaton Manual Comment: 14 |
| 2026-12-25 12:00 | 44 | 1656 | 385 | Atomaton Merge Queue: 168, Atomaton Validate PR: 234, Atomaton Patrol: 797, Atomaton Check: 49, Atomaton Runner: 337, Atomaton Update: 18, Atomaton Deploy: 14, Atomaton Deploy Entry: 1, Atomaton New Release: 2, Atomaton PR Closed: 36 |
| 2026-12-25 13:00 | 29 | 1537 | 294 | Atomaton Validate PR: 116, Atomaton Merge Queue: 88, Atomaton Patrol: 542, Atomaton Check: 19, Atomaton Runner: 562, Atomaton PR Closed: 9, Atomaton Manual Comment: 141, Atomaton Deploy Entry: 1, Atomaton Deploy: 11, Atomaton New Release: 3, Atomaton Sub-Issue Closed: 45 |
| 2026-12-25 14:00 | 37 | 1405 | 288 | Atomaton Validate PR: 144, Atomaton Patrol: 451, Atomaton Update: 16, Atomaton Deploy: 11, Atomaton Check: 13, Atomaton New Release: 3, Atomaton Deploy Entry: 1, Atomaton Entry: 90, Atomaton Manual Comment: 223, Atomaton Sub-Issue Closed: 343, Atomaton PR Closed: 7, Atomaton Runner: 103 |
| 2026-12-25 15:00 | 30 | 1843 | 467 | Atomaton Sub-Issue Closed: 98, Atomaton Manual Comment: 130, Atomaton Runner: 946, Atomaton Patrol: 480, Atomaton Validate PR: 166, Atomaton Check: 21, Atomaton New Release: 2 |
| 2026-12-25 16:00 | 27 | 1451 | 301 | Atomaton Validate PR: 150, Atomaton Check: 21, Atomaton Runner: 875, Atomaton Patrol: 366, Atomaton Manual Comment: 2, Atomaton Sub-Issue Closed: 25, Atomaton Deploy: 10, Atomaton New Release: 2 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-25 11:00 | 4605 / 5000 | 4703 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 12:00 | 4659 / 5000 | 4791 / 5000 | 30 / 30 | 10 / 10 | 5000 / 5000 | 4969 / 5000 |
| 2026-12-25 13:00 | 4559 / 5000 | 4756 / 5000 | 30 / 30 | 10 / 10 | 4933 / 5000 | 4923 / 5000 |
| 2026-12-25 14:00 | 4791 / 5000 | 4897 / 5000 | 30 / 30 | 10 / 10 | 4872 / 5000 | 4919 / 5000 |
| 2026-12-25 15:00 | 4681 / 5000 | 4804 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-25 16:00 | 4724 / 5000 | 4809 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51811536282#1** |  |  | 7 | 0 |  |  |
| 51811536282 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51811536282 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51811536282 | Atomaton Check / signal-validation | `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` | 1 |  |  |  |
| 51811536282 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51811536282 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51811536282 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51811536282 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51812197808#1** |  |  | 330 | 96 | 73 | 52 |
| 51812197808 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51812197808 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 29 |  |  |  |
| 51812197808 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51812197808 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 51812197808 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51812197808 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 99 |  |  |  |
| 51812197808 | Atomaton Patrol / patrol | `api graphql` | 52 |  |  |  |
| 51812197808 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 14 |  |  |  |
| 51812197808 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 8 |  |  |  |
| 51812197808 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 51812197808 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 51812197808 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 51812197808 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 51812197808 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 51812197808 | Atomaton Patrol / patrol | `pr view` | 2 |  |  |  |
| 51812197808 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51812197808 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51812197808 | Atomaton Patrol / patrol | `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` | 1 |  |  |  |
| 51812197808 | Atomaton Patrol / patrol | `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` | 1 |  |  |  |
| 51812197808 | Atomaton Patrol / dashboard | `api graphql` | 99 |  |  |  |
| 51812197808 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **51812116342#1** |  |  | 39 | 10 |  |  |
| 51812116342 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51812116342 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51812116342 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51812116342 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51812116342 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51812116342 | Atomaton Validate PR / validate | `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` | 2 |  |  |  |
| 51812116342 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51812116342 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51812116342 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51812116342 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51812116342 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51812278538#1** |  |  | 2 | 0 |  |  |
| 51812278538 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 51812278538 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **51811412032#1** |  |  | 126 | 29 | 64 | 34 |
| 51811412032 | Atomaton Runner / run | `api graphql` | 22 |  |  |  |
| 51811412032 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 21 |  |  |  |
| 51811412032 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51811412032 | Atomaton Runner / run | `run list` | 13 |  |  |  |
| 51811412032 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51811412032 | Atomaton Runner / run | `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` | 6 |  |  |  |
| 51811412032 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-1974` | 6 |  |  |  |
| 51811412032 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 5 |  |  |  |
| 51811412032 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51811412032 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51811412032 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` | 4 |  |  |  |
| 51811412032 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51811412032 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51811412032 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51811412032 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51811412032 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51811412032 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51811412032 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51811412032 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51811412032 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51811412032 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51811412032 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51812283445#1** |  |  | 7 | 1 |  |  |
| 51812283445 | Atomaton Validate PR / validate | `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` | 2 |  |  |  |
| 51812283445 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51812283445 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51812283445 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51812283445 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-1974` | 1 |  |  |  |
| 51812283445 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| **51812992078#1** |  |  | 3 | 0 |  |  |
| 51812992078 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51812992078 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51812992078 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51812397302#1** |  |  | 127 | 27 | -243 | 45 |
| 51812397302 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |  |  |
| 51812397302 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 17 |  |  |  |
| 51812397302 | Atomaton Runner / run | `api graphql` | 15 |  |  |  |
| 51812397302 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51812397302 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51812397302 | Atomaton Runner / run | `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` | 7 |  |  |  |
| 51812397302 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 7 |  |  |  |
| 51812397302 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51812397302 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51812397302 | Atomaton Runner / run | `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` | 4 |  |  |  |
| 51812397302 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51812397302 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51812397302 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51812397302 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51812397302 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 51812397302 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51812397302 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51812397302 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-2345` | 1 |  |  |  |
| 51812397302 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51812397302 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51812397302 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51812397302 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51812397302 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51812397302 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 51812397302 | Atomaton Runner / run | `workflow view` | 1 |  |  |  |
| **51813157183#1** |  |  | 9 | 1 |  |  |
| 51813157183 | Atomaton Validate PR / validate | `api repos/:repo/commits/f11045281592940c4363ac4e9ca7756f88c643d5/check-runs` | 2 |  |  |  |
| 51813157183 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51813157183 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51813157183 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51813157183 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51813157183 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51813157183 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51813157183 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51813342865#1** |  |  | 45 | 10 |  |  |
| 51813342865 | Atomaton Validate PR / validate | `api graphql` | 10 |  |  |  |
| 51813342865 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 51813342865 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51813342865 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51813342865 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51813342865 | Atomaton Validate PR / validate | `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` | 2 |  |  |  |
| 51813342865 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51813342865 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51813342865 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51813342865 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51813342865 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-1974` | 1 |  |  |  |
| 51813342865 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51813503346#1** |  |  | 7 | 0 |  |  |
| 51813503346 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 51813503346 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51813503346 | Atomaton Check / signal-validation | `api repos/:repo/commits/f11045281592940c4363ac4e9ca7756f88c643d5/check-runs` | 1 |  |  |  |
| 51813503346 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51813503346 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 51813503346 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 51813503346 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **51813593899#1** |  |  | 25 | 1 |  |  |
| 51813593899 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` | 1 |  |  |  |
| 51813593899 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51813593899 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51813593899 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51813593899 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 3 |  |  |  |
| 51813593899 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51813593899 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51813593899 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 1 |  |  |  |
| 51813593899 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51813593899 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51813593899 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 51813593899 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| 51813593899 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| **51813593077#1** |  |  | 2 | 0 |  |  |
| 51813593077 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51813593077 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51813003800#1** |  |  | 77 | 15 | 34 | 25 |
| 51813003800 | Atomaton Runner / run | `api graphql` | 18 |  |  |  |
| 51813003800 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51813003800 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 15 |  |  |  |
| 51813003800 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51813003800 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51813003800 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51813003800 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` | 2 |  |  |  |
| 51813003800 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51813003800 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51813003800 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51813003800 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51813003800 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51813003800 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51813003800 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51813003800 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51813003800 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51813003800 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51813003800 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51813003800 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| **51813709371#1** |  |  | 148 | 27 | 30 | 19 |
| 51813709371 | Atomaton Runner / run | `api graphql` | 30 |  |  |  |
| 51813709371 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 27 |  |  |  |
| 51813709371 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51813709371 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51813709371 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 51813709371 | Atomaton Runner / run | `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` | 7 |  |  |  |
| 51813709371 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-1974` | 7 |  |  |  |
| 51813709371 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 51813709371 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 51813709371 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` | 4 |  |  |  |
| 51813709371 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 51813709371 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51813709371 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51813709371 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51813709371 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 51813709371 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51813709371 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51813709371 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-2347` | 1 |  |  |  |
| 51813709371 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51813709371 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51813709371 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51813709371 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51813709371 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51813709371 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51813709371 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 51813709371 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51814962257#1** |  |  | 28 | 3 |  |  |
| 51814962257 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 51814962257 | Atomaton Validate PR / validate | `api repos/:repo/commits/f11045281592940c4363ac4e9ca7756f88c643d5/check-runs` | 2 |  |  |  |
| 51814962257 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51814962257 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51814962257 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51814962257 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51814962257 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51814962257 | Atomaton Validate PR / validate | `api repos/:repo/commits/f11045281592940c4363ac4e9ca7756f88c643d5/statuses` | 1 |  |  |  |
| 51814962257 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51814962257 | Atomaton Validate PR / auto-merge | `pr view` | 2 |  |  |  |
| 51814962257 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 51814962257 | Atomaton Validate PR / auto-merge | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51814962257 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/f11045281592940c4363ac4e9ca7756f88c643d5/check-runs` | 1 |  |  |  |
| 51814962257 | Atomaton Validate PR / auto-merge | `api repos/:repo/commits/f11045281592940c4363ac4e9ca7756f88c643d5/statuses` | 1 |  |  |  |
| 51814962257 | Atomaton Validate PR / auto-merge | `api repos/:repo/compare/main...f11045281592940c4363ac4e9ca7756f88c643d5` | 1 |  |  |  |
| 51814962257 | Atomaton Validate PR / auto-merge | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51814962257 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls` | 1 |  |  |  |
| 51814962257 | Atomaton Validate PR / auto-merge | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 51814962257 | Atomaton Validate PR / auto-merge | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51814962257 | Atomaton Validate PR / auto-merge | `pr merge` | 1 |  |  |  |
| 51814962257 | Atomaton Validate PR / auto-merge | `workflow run` | 1 |  |  |  |
| 51814962257 | Atomaton Validate PR / auto-merge | `workflow view` | 1 |  |  |  |
| **51814352879#1** |  |  | 121 | 15 | 33 | -168 |
| 51814352879 | Atomaton Runner / run | `api graphql` | 45 |  |  |  |
| 51814352879 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |  |  |
| 51814352879 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 51814352879 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51814352879 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51814352879 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51814352879 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 51814352879 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` | 2 |  |  |  |
| 51814352879 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51814352879 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 51814352879 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51814352879 | Atomaton Runner / run | `api repos/:repo/commits/atomaton/issue-1974/check-runs` | 1 |  |  |  |
| 51814352879 | Atomaton Runner / run | `api repos/:repo/commits/ebe3e343/check-runs` | 1 |  |  |  |
| 51814352879 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` | 1 |  |  |  |
| 51814352879 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51814352879 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51814352879 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51814352879 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51814352879 | Atomaton Runner / run | `issue close` | 1 |  |  |  |
| 51814352879 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51814352879 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51814352879 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| 51814352879 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51815295311#1** |  |  | 4 | 0 |  |  |
| 51815295311 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51815295311 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51815295311 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51815295311 | Atomaton Deploy / dispatch-new-tags | `workflow run` | 1 |  |  |  |
| **51815395476#1** |  |  | 3 | 0 |  |  |
| 51815395476 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/main...836ff4fd3fa2508edb5b4a35c20fa7f35294906f` | 1 |  |  |  |
| 51815395476 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51815395476 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| **51815403466#1** |  |  | 36 | 0 | 33 | 4 |
| 51815403466 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 51815403466 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 27 |  |  |  |
| 51815403466 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 51815403466 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51815403466 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 51815403466 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
