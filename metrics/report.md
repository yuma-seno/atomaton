# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-07.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 758 | 6.7% | 262 | 4,828 | 16 | 13.8 |
| Last 30 days | 1,344 | 9.4% | 238 | 5,064 | 14 | 14.0 |
| Last year | 1,971 | 8% | 246 | 10,246 | 14 | 15.3 |
| All time | 1,971 | 8% | 246 | 10,246 | 14 | 15.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,813 |
| `failed` | 125 |
| `stopped` | 30 |
| `context_limit` | 3 |

## Last 7 days

379 sessions.

**Ran to an end without a report:** 102 of 351 sessions whose last run the core recorded as `completed` — 29.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**738,487,450 tokens** over 331 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.4% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,399,663 | 5,062,615 | 11,546,188 | 22,942,755 | 738,487,450 |
| messages per session | 111 | 245 | 458 | 598 | 50,781 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 141 | 37.2% |
| `atomaton` | 126 | 33.2% |
| `engineer` | 109 | 28.8% |
| `architect` | 2 | 0.5% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,137 | 195 | 159 | 2.1% |
| `read` | 6,991 | 68 | 9 | 1% |
| `grep` | 3,240 | 33 | 11 | 1% |
| `edit` | 1,876 | 44 | 0 | 2.3% |
| `load_skill` | 478 | 0 | 0 | 0% |
| `fetch` | 476 | 33 | 0 | 6.9% |
| `get_issue_comments` | 366 | 1 | 1 | 0.3% |
| `get_check_runs` | 352 | 10 | 0 | 2.8% |
| `get_pr` | 328 | 0 | 2 | 0% |
| `get_issue` | 317 | 0 | 2 | 0% |
| `check_merge_readiness` | 288 | 4 | 0 | 1.4% |
| `list` | 262 | 0 | 0 | 0% |
| `get_branch` | 234 | 0 | 0 | 0% |
| `commit_and_push` | 231 | 14 | 0 | 6.1% |
| `glob` | 221 | 0 | 0 | 0% |
| `write` | 210 | 5 | 0 | 2.4% |
| `create_pr` | 165 | 14 | 0 | 8.5% |
| `get_pr_reviews` | 162 | 0 | 0 | 0% |
| `get_pr_diff` | 159 | 0 | 0 | 0% |
| `search_issues` | 123 | 0 | 0 | 0% |
| `request_close_issue` | 113 | 2 | 0 | 1.8% |
| `merge_pr` | 112 | 0 | 0 | 0% |
| `search_code` | 91 | 0 | 2 | 0% |
| `list_pr_review_comments` | 87 | 0 | 0 | 0% |
| `create_sub_issue` | 60 | 3 | 0 | 5% |
| `search_remote_code` | 60 | 15 | 0 | 25% |
| `update_pr` | 60 | 4 | 0 | 6.7% |
| `list_prs` | 54 | 0 | 4 | 0% |
| `merge_base_into_branch` | 36 | 0 | 0 | 0% |
| `launch_sub_agent` | 34 | 0 | 0 | 0% |
| `create_root_issue` | 21 | 1 | 0 | 4.8% |
| `render` | 21 | 0 | 0 | 0% |
| `list_issues` | 17 | 2 | 0 | 11.8% |
| `delegate` | 16 | 1 | 0 | 6.3% |
| `delegate_readonly` | 16 | 0 | 0 | 0% |
| `sync_branch` | 16 | 3 | 0 | 18.8% |
| `open_base_edit_pr` | 12 | 12 | 0 | 100% |
| `delegate_large` | 10 | 1 | 0 | 10% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,442 | 70.5% |
| `search` | 1,070 | 11.7% |
| `edit` | 702 | 7.7% |
| `open` | 485 | 5.3% |
| `verify` | 438 | 4.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 265 | 55.4% |
| `japanese` | 195 | 40.8% |
| `web-search` | 8 | 1.7% |
| `invariant-shape` | 5 | 1% |
| `pipeline-setup` | 2 | 0.4% |
| `environment` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

610 sessions.

**Ran to an end without a report:** 165 of 577 sessions whose last run the core recorded as `completed` — 28.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,187,788,593 tokens** over 579 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.5% of that prompt was served from cache**, over the 577 of 579 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,249,680 | 4,879,775 | 11,772,980 | 22,942,755 | 1,187,788,593 |
| messages per session | 111 | 251 | 398 | 598 | 81,243 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 238 | 39% |
| `engineer` | 186 | 30.5% |
| `atomaton` | 182 | 29.8% |
| `architect` | 3 | 0.5% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 14,661 | 313 | 243 | 2.1% |
| `read` | 10,677 | 91 | 9 | 0.9% |
| `grep` | 5,927 | 70 | 27 | 1.2% |
| `edit` | 3,040 | 72 | 0 | 2.4% |
| `fetch` | 1,047 | 85 | 0 | 8.1% |
| `load_skill` | 786 | 0 | 0 | 0% |
| `get_check_runs` | 587 | 18 | 0 | 3.1% |
| `get_issue_comments` | 576 | 1 | 1 | 0.2% |
| `get_pr` | 556 | 1 | 2 | 0.2% |
| `list` | 525 | 5 | 0 | 1% |
| `get_issue` | 513 | 2 | 2 | 0.4% |
| `check_merge_readiness` | 446 | 4 | 0 | 0.9% |
| `glob` | 428 | 0 | 0 | 0% |
| `commit_and_push` | 383 | 22 | 0 | 5.7% |
| `get_branch` | 343 | 0 | 0 | 0% |
| `write` | 333 | 6 | 0 | 1.8% |
| `create_pr` | 298 | 44 | 0 | 14.8% |
| `get_pr_reviews` | 266 | 0 | 0 | 0% |
| `get_pr_diff` | 242 | 0 | 0 | 0% |
| `request_close_issue` | 204 | 2 | 0 | 1% |
| `search_code` | 189 | 0 | 2 | 0% |
| `merge_pr` | 182 | 0 | 0 | 0% |
| `search_issues` | 176 | 0 | 0 | 0% |
| `list_pr_review_comments` | 154 | 0 | 0 | 0% |
| `list_prs` | 85 | 0 | 4 | 0% |
| `create_sub_issue` | 81 | 3 | 0 | 3.7% |
| `search_remote_code` | 79 | 27 | 0 | 34.2% |
| `update_pr` | 60 | 4 | 0 | 6.7% |
| `launch_sub_agent` | 46 | 0 | 0 | 0% |
| `merge_base_into_branch` | 46 | 2 | 0 | 4.3% |
| `delegate_readonly` | 45 | 0 | 0 | 0% |
| `create_root_issue` | 39 | 1 | 0 | 2.6% |
| `delegate` | 27 | 1 | 0 | 3.7% |
| `list_issues` | 22 | 2 | 0 | 9.1% |
| `sync_branch` | 22 | 5 | 0 | 22.7% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `atoma_builtin__load_skill` | 1 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 10,745 | 73.3% |
| `search` | 1,424 | 9.7% |
| `edit` | 1,289 | 8.8% |
| `open` | 647 | 4.4% |
| `verify` | 556 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 385 | 48.9% |
| `japanese` | 295 | 37.5% |
| `project/conventions` | 45 | 5.7% |
| `writing/japanese` | 33 | 4.2% |
| `web-search` | 9 | 1.1% |
| `research/web-search` | 7 | 0.9% |
| `invariant-shape` | 5 | 0.6% |
| `pipeline-setup` | 3 | 0.4% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

863 sessions.

**Ran to an end without a report:** 214 of 820 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,111,127,754 tokens** over 900 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 898 of 900 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,401 | 5,246,133 | 17,629,142 | 73,718,100 | 2,111,127,754 |
| messages per session | 113 | 276 | 528 | 731 | 123,080 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 341 | 39.5% |
| `engineer` | 268 | 31.1% |
| `atomaton` | 250 | 29% |
| `architect` | 3 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 21,105 | 448 | 340 | 2.1% |
| `read` | 15,707 | 116 | 9 | 0.7% |
| `grep` | 9,546 | 166 | 35 | 1.7% |
| `edit` | 4,961 | 102 | 0 | 2.1% |
| `fetch` | 1,764 | 139 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 880 | 1 | 11 | 0.1% |
| `get_check_runs` | 869 | 30 | 0 | 3.5% |
| `get_pr` | 848 | 10 | 2 | 1.2% |
| `get_issue` | 833 | 15 | 7 | 1.8% |
| `list` | 807 | 8 | 0 | 1% |
| `load_skill` | 802 | 9 | 0 | 1.1% |
| `glob` | 659 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 616 | 4 | 0 | 0.6% |
| `commit_and_push` | 545 | 30 | 0 | 5.5% |
| `get_branch` | 524 | 0 | 0 | 0% |
| `write` | 490 | 8 | 0 | 1.6% |
| `create_pr` | 438 | 89 | 0 | 20.3% |
| `get_pr_diff` | 361 | 3 | 0 | 0.8% |
| `get_pr_reviews` | 328 | 0 | 0 | 0% |
| `search_issues` | 295 | 0 | 3 | 0% |
| `request_close_issue` | 290 | 3 | 0 | 1% |
| `merge_pr` | 239 | 0 | 0 | 0% |
| `search_code` | 219 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 200 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 144 | 0 | 4 | 0% |
| `search_remote_code` | 120 | 39 | 0 | 32.5% |
| `create_sub_issue` | 101 | 3 | 0 | 3% |
| `delegate_readonly` | 71 | 0 | 0 | 0% |
| `launch_sub_agent` | 71 | 2 | 0 | 2.8% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `update_pr` | 60 | 4 | 0 | 6.7% |
| `delegate` | 53 | 1 | 0 | 1.9% |
| `merge_base_into_branch` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 38 | 2 | 0 | 5.3% |
| `sync_branch` | 37 | 12 | 0 | 32.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_large` | 23 | 1 | 0 | 4.3% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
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
| `other` | 15,827 | 75% |
| `search` | 1,878 | 8.9% |
| `edit` | 1,773 | 8.4% |
| `open` | 839 | 4% |
| `verify` | 788 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 385 | 38% |
| `japanese` | 295 | 29.2% |
| `project/conventions` | 241 | 23.8% |
| `writing/japanese` | 33 | 3.3% |
| `delivery/pipeline-setup` | 10 | 1% |
| `research/web-search` | 10 | 1% |
| `web-search` | 9 | 0.9% |
| `engineering/environment` | 7 | 0.7% |
| `engineering/secrets-in-a-check` | 6 | 0.6% |
| `invariant-shape` | 5 | 0.5% |
| `docs/customer-doc` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

910 sessions.

**Ran to an end without a report:** 214 of 820 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 47 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,111,127,754 tokens** over 900 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 898 of 900 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,401 | 5,246,133 | 17,629,142 | 73,718,100 | 2,111,127,754 |
| messages per session | 109 | 269 | 482 | 731 | 123,296 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 348 | 38.2% |
| `engineer` | 296 | 32.5% |
| `atomaton` | 262 | 28.8% |
| `architect` | 3 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 21,105 | 448 | 340 | 2.1% |
| `read` | 15,707 | 116 | 9 | 0.7% |
| `grep` | 9,546 | 166 | 35 | 1.7% |
| `edit` | 4,961 | 102 | 0 | 2.1% |
| `fetch` | 1,764 | 139 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 880 | 1 | 11 | 0.1% |
| `get_check_runs` | 869 | 30 | 0 | 3.5% |
| `get_pr` | 848 | 10 | 2 | 1.2% |
| `get_issue` | 833 | 15 | 7 | 1.8% |
| `list` | 807 | 8 | 0 | 1% |
| `load_skill` | 802 | 9 | 0 | 1.1% |
| `glob` | 659 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 616 | 4 | 0 | 0.6% |
| `commit_and_push` | 545 | 30 | 0 | 5.5% |
| `get_branch` | 524 | 0 | 0 | 0% |
| `write` | 490 | 8 | 0 | 1.6% |
| `create_pr` | 438 | 89 | 0 | 20.3% |
| `get_pr_diff` | 361 | 3 | 0 | 0.8% |
| `get_pr_reviews` | 328 | 0 | 0 | 0% |
| `search_issues` | 295 | 0 | 3 | 0% |
| `request_close_issue` | 290 | 3 | 0 | 1% |
| `merge_pr` | 239 | 0 | 0 | 0% |
| `search_code` | 219 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 200 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 144 | 0 | 4 | 0% |
| `search_remote_code` | 120 | 39 | 0 | 32.5% |
| `create_sub_issue` | 101 | 3 | 0 | 3% |
| `delegate_readonly` | 71 | 0 | 0 | 0% |
| `launch_sub_agent` | 71 | 2 | 0 | 2.8% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `update_pr` | 60 | 4 | 0 | 6.7% |
| `delegate` | 53 | 1 | 0 | 1.9% |
| `merge_base_into_branch` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 38 | 2 | 0 | 5.3% |
| `sync_branch` | 37 | 12 | 0 | 32.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_large` | 23 | 1 | 0 | 4.3% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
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
| `other` | 15,827 | 75% |
| `search` | 1,878 | 8.9% |
| `edit` | 1,773 | 8.4% |
| `open` | 839 | 4% |
| `verify` | 788 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 385 | 38% |
| `japanese` | 295 | 29.2% |
| `project/conventions` | 241 | 23.8% |
| `writing/japanese` | 33 | 3.3% |
| `delivery/pipeline-setup` | 10 | 1% |
| `research/web-search` | 10 | 1% |
| `web-search` | 9 | 0.9% |
| `engineering/environment` | 7 | 0.7% |
| `engineering/secrets-in-a-check` | 6 | 0.6% |
| `invariant-shape` | 5 | 0.5% |
| `docs/customer-doc` | 3 | 0.3% |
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
| 2026-12-07 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-07 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
