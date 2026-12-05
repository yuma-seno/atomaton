# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-05.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 843 | 3.9% | 232 | 4,828 | 15 | 13.1 |
| Last 30 days | 1,252 | 8.4% | 241 | 6,099 | 14 | 14.3 |
| Last year | 1,790 | 7.4% | 243 | 10,246 | 14 | 15.3 |
| All time | 1,790 | 7.4% | 243 | 10,246 | 14 | 15.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,658 |
| `failed` | 116 |
| `stopped` | 13 |
| `context_limit` | 3 |

## Last 7 days

400 sessions.

**Ran to an end without a report:** 113 of 389 sessions whose last run the core recorded as `completed` — 29%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**749,808,356 tokens** over 371 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.2% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,268,343 | 4,376,923 | 9,217,315 | 12,578,255 | 749,808,356 |
| messages per session | 111 | 246 | 458 | 598 | 53,416 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 163 | 40.8% |
| `engineer` | 121 | 30.3% |
| `atomaton` | 113 | 28.3% |
| `architect` | 2 | 0.5% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,634 | 210 | 173 | 2.2% |
| `read` | 7,043 | 60 | 9 | 0.9% |
| `grep` | 3,446 | 38 | 11 | 1.1% |
| `edit` | 2,118 | 45 | 0 | 2.1% |
| `fetch` | 566 | 33 | 0 | 5.8% |
| `load_skill` | 541 | 0 | 0 | 0% |
| `get_check_runs` | 424 | 14 | 0 | 3.3% |
| `get_issue_comments` | 403 | 1 | 1 | 0.2% |
| `get_pr` | 399 | 1 | 2 | 0.3% |
| `get_issue` | 359 | 1 | 2 | 0.3% |
| `list` | 347 | 2 | 0 | 0.6% |
| `check_merge_readiness` | 323 | 4 | 0 | 1.2% |
| `glob` | 279 | 0 | 0 | 0% |
| `commit_and_push` | 270 | 16 | 0 | 5.9% |
| `get_branch` | 255 | 0 | 0 | 0% |
| `write` | 220 | 4 | 0 | 1.8% |
| `create_pr` | 199 | 21 | 0 | 10.6% |
| `get_pr_reviews` | 187 | 0 | 0 | 0% |
| `get_pr_diff` | 162 | 0 | 0 | 0% |
| `request_close_issue` | 135 | 1 | 0 | 0.7% |
| `merge_pr` | 128 | 0 | 0 | 0% |
| `search_issues` | 128 | 0 | 0 | 0% |
| `list_pr_review_comments` | 101 | 0 | 0 | 0% |
| `search_code` | 92 | 0 | 2 | 0% |
| `search_remote_code` | 66 | 19 | 0 | 28.8% |
| `list_prs` | 63 | 0 | 4 | 0% |
| `create_sub_issue` | 57 | 3 | 0 | 5.3% |
| `update_pr` | 54 | 4 | 0 | 7.4% |
| `merge_base_into_branch` | 42 | 2 | 0 | 4.8% |
| `launch_sub_agent` | 35 | 0 | 0 | 0% |
| `create_root_issue` | 30 | 1 | 0 | 3.3% |
| `delegate_readonly` | 29 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 18 | 1 | 0 | 5.6% |
| `list_issues` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 16 | 2 | 0 | 12.5% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate_large` | 10 | 1 | 0 | 10% |
| `delegate_readonly_large` | 10 | 0 | 0 | 0% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,152 | 74.2% |
| `search` | 955 | 9.9% |
| `edit` | 797 | 8.3% |
| `verify` | 379 | 3.9% |
| `open` | 351 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 286 | 52.9% |
| `japanese` | 239 | 44.2% |
| `web-search` | 7 | 1.3% |
| `invariant-shape` | 3 | 0.6% |
| `pipeline-setup` | 3 | 0.6% |
| `environment` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

547 sessions.

**Ran to an end without a report:** 144 of 529 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,258,737,971 tokens** over 552 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 550 of 552 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,268,343 | 5,813,909 | 13,477,611 | 29,805,044 | 1,258,737,971 |
| messages per session | 115 | 269 | 425 | 598 | 77,523 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 221 | 40.4% |
| `engineer` | 177 | 32.4% |
| `atomaton` | 145 | 26.5% |
| `architect` | 3 | 0.5% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 14,206 | 304 | 227 | 2.1% |
| `read` | 9,822 | 76 | 9 | 0.8% |
| `grep` | 5,791 | 85 | 25 | 1.5% |
| `edit` | 2,938 | 68 | 0 | 2.3% |
| `fetch` | 1,166 | 88 | 0 | 7.5% |
| `load_skill` | 688 | 6 | 0 | 0.9% |
| `get_check_runs` | 572 | 17 | 0 | 3% |
| `get_pr` | 548 | 1 | 2 | 0.2% |
| `get_issue_comments` | 536 | 1 | 1 | 0.2% |
| `list` | 514 | 5 | 0 | 1% |
| `get_issue` | 473 | 2 | 2 | 0.4% |
| `glob` | 430 | 0 | 0 | 0% |
| `check_merge_readiness` | 422 | 4 | 0 | 0.9% |
| `commit_and_push` | 368 | 19 | 0 | 5.2% |
| `write` | 320 | 4 | 0 | 1.3% |
| `get_branch` | 319 | 0 | 0 | 0% |
| `create_pr` | 286 | 49 | 0 | 17.1% |
| `get_pr_reviews` | 248 | 0 | 0 | 0% |
| `get_pr_diff` | 213 | 0 | 0 | 0% |
| `request_close_issue` | 187 | 1 | 0 | 0.5% |
| `search_issues` | 170 | 0 | 0 | 0% |
| `merge_pr` | 168 | 0 | 0 | 0% |
| `search_code` | 149 | 0 | 2 | 0% |
| `list_pr_review_comments` | 145 | 0 | 0 | 0% |
| `search_remote_code` | 92 | 32 | 0 | 34.8% |
| `list_prs` | 89 | 0 | 4 | 0% |
| `create_sub_issue` | 63 | 3 | 0 | 4.8% |
| `update_pr` | 54 | 4 | 0 | 7.4% |
| `delegate_readonly` | 45 | 0 | 0 | 0% |
| `merge_base_into_branch` | 45 | 2 | 0 | 4.4% |
| `create_root_issue` | 40 | 1 | 0 | 2.5% |
| `launch_sub_agent` | 38 | 0 | 0 | 0% |
| `delegate` | 27 | 1 | 0 | 3.7% |
| `list_issues` | 21 | 2 | 0 | 9.5% |
| `render` | 21 | 0 | 0 | 0% |
| `sync_branch` | 21 | 5 | 0 | 23.8% |
| `atoma_builtin__load_skill` | 20 | 1 | 0 | 5% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 10,979 | 77.3% |
| `edit` | 1,220 | 8.6% |
| `search` | 1,117 | 7.9% |
| `open` | 479 | 3.4% |
| `verify` | 411 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 313 | 44.2% |
| `japanese` | 259 | 36.6% |
| `project/conventions` | 73 | 10.3% |
| `writing/japanese` | 33 | 4.7% |
| `web-search` | 8 | 1.1% |
| `research/web-search` | 7 | 1% |
| `delivery/pipeline-setup` | 3 | 0.4% |
| `invariant-shape` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `engineering/secrets-in-a-check` | 2 | 0.3% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

764 sessions.

**Ran to an end without a report:** 188 of 739 sessions whose last run the core recorded as `completed` — 25.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,957,799,893 tokens** over 826 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 824 of 826 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,266,684 | 5,490,451 | 16,895,165 | 73,718,100 | 1,957,799,893 |
| messages per session | 115 | 284 | 543 | 731 | 111,860 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 311 | 40.7% |
| `engineer` | 242 | 31.7% |
| `atomaton` | 207 | 27.1% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 19,032 | 400 | 304 | 2.1% |
| `read` | 14,141 | 99 | 9 | 0.7% |
| `grep` | 8,786 | 162 | 32 | 1.8% |
| `edit` | 4,556 | 95 | 0 | 2.1% |
| `fetch` | 1,678 | 132 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 807 | 28 | 0 | 3.5% |
| `get_issue_comments` | 803 | 1 | 11 | 0.1% |
| `get_pr` | 790 | 10 | 2 | 1.3% |
| `list` | 781 | 8 | 0 | 1% |
| `get_issue` | 754 | 15 | 7 | 2% |
| `load_skill` | 691 | 9 | 0 | 1.3% |
| `glob` | 630 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 568 | 4 | 0 | 0.7% |
| `commit_and_push` | 501 | 27 | 0 | 5.4% |
| `get_branch` | 477 | 0 | 0 | 0% |
| `write` | 446 | 6 | 0 | 1.3% |
| `create_pr` | 405 | 86 | 0 | 21.2% |
| `get_pr_diff` | 320 | 3 | 0 | 0.9% |
| `get_pr_reviews` | 295 | 0 | 0 | 0% |
| `search_issues` | 280 | 0 | 3 | 0% |
| `request_close_issue` | 264 | 2 | 0 | 0.8% |
| `merge_pr` | 212 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 181 | 0 | 0 | 0% |
| `search_code` | 174 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 137 | 0 | 4 | 0% |
| `search_remote_code` | 116 | 38 | 0 | 32.8% |
| `create_sub_issue` | 79 | 3 | 0 | 3.8% |
| `delegate_readonly` | 69 | 0 | 0 | 0% |
| `create_root_issue` | 68 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 61 | 2 | 0 | 3.3% |
| `update_pr` | 54 | 4 | 0 | 7.4% |
| `delegate` | 48 | 1 | 0 | 2.1% |
| `merge_base_into_branch` | 47 | 2 | 0 | 4.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `sync_branch` | 34 | 10 | 0 | 29.4% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
| `delegate_large` | 19 | 1 | 0 | 5.3% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `publish_draft` | 17 | 5 | 0 | 29.4% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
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
| `reload_environment` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 14,592 | 76.7% |
| `edit` | 1,617 | 8.5% |
| `search` | 1,536 | 8.1% |
| `open` | 645 | 3.4% |
| `verify` | 642 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 313 | 34.7% |
| `japanese` | 259 | 28.7% |
| `project/conventions` | 241 | 26.7% |
| `writing/japanese` | 33 | 3.7% |
| `delivery/pipeline-setup` | 10 | 1.1% |
| `research/web-search` | 10 | 1.1% |
| `web-search` | 8 | 0.9% |
| `engineering/environment` | 7 | 0.8% |
| `engineering/secrets-in-a-check` | 6 | 0.7% |
| `docs/customer-doc` | 3 | 0.3% |
| `invariant-shape` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

803 sessions.

**Ran to an end without a report:** 188 of 739 sessions whose last run the core recorded as `completed` — 25.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 39 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,957,799,893 tokens** over 826 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 824 of 826 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,266,684 | 5,490,451 | 16,895,165 | 73,718,100 | 1,957,799,893 |
| messages per session | 111 | 279 | 528 | 731 | 112,052 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 318 | 39.6% |
| `engineer` | 268 | 33.4% |
| `atomaton` | 213 | 26.5% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 19,032 | 400 | 304 | 2.1% |
| `read` | 14,141 | 99 | 9 | 0.7% |
| `grep` | 8,786 | 162 | 32 | 1.8% |
| `edit` | 4,556 | 95 | 0 | 2.1% |
| `fetch` | 1,678 | 132 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 807 | 28 | 0 | 3.5% |
| `get_issue_comments` | 803 | 1 | 11 | 0.1% |
| `get_pr` | 790 | 10 | 2 | 1.3% |
| `list` | 781 | 8 | 0 | 1% |
| `get_issue` | 754 | 15 | 7 | 2% |
| `load_skill` | 691 | 9 | 0 | 1.3% |
| `glob` | 630 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 568 | 4 | 0 | 0.7% |
| `commit_and_push` | 501 | 27 | 0 | 5.4% |
| `get_branch` | 477 | 0 | 0 | 0% |
| `write` | 446 | 6 | 0 | 1.3% |
| `create_pr` | 405 | 86 | 0 | 21.2% |
| `get_pr_diff` | 320 | 3 | 0 | 0.9% |
| `get_pr_reviews` | 295 | 0 | 0 | 0% |
| `search_issues` | 280 | 0 | 3 | 0% |
| `request_close_issue` | 264 | 2 | 0 | 0.8% |
| `merge_pr` | 212 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 181 | 0 | 0 | 0% |
| `search_code` | 174 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 137 | 0 | 4 | 0% |
| `search_remote_code` | 116 | 38 | 0 | 32.8% |
| `create_sub_issue` | 79 | 3 | 0 | 3.8% |
| `delegate_readonly` | 69 | 0 | 0 | 0% |
| `create_root_issue` | 68 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 61 | 2 | 0 | 3.3% |
| `update_pr` | 54 | 4 | 0 | 7.4% |
| `delegate` | 48 | 1 | 0 | 2.1% |
| `merge_base_into_branch` | 47 | 2 | 0 | 4.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `sync_branch` | 34 | 10 | 0 | 29.4% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
| `delegate_large` | 19 | 1 | 0 | 5.3% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `publish_draft` | 17 | 5 | 0 | 29.4% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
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
| `reload_environment` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 14,592 | 76.7% |
| `edit` | 1,617 | 8.5% |
| `search` | 1,536 | 8.1% |
| `open` | 645 | 3.4% |
| `verify` | 642 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 313 | 34.7% |
| `japanese` | 259 | 28.7% |
| `project/conventions` | 241 | 26.7% |
| `writing/japanese` | 33 | 3.7% |
| `delivery/pipeline-setup` | 10 | 1.1% |
| `research/web-search` | 10 | 1.1% |
| `web-search` | 8 | 0.9% |
| `engineering/environment` | 7 | 0.8% |
| `engineering/secrets-in-a-check` | 6 | 0.7% |
| `docs/customer-doc` | 3 | 0.3% |
| `invariant-shape` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-05 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-05 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
