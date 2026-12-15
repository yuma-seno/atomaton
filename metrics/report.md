# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-15.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,170 | 2.1% | 161 | 5,108 | 14 | 11.6 |
| Last 30 days | 2,422 | 5.2% | 188 | 5,108 | 14 | 12.3 |
| Last year | 3,189 | 5.7% | 213 | 10,246 | 14 | 13.8 |
| All time | 3,189 | 5.7% | 213 | 10,246 | 14 | 13.8 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,006 |
| `failed` | 140 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

491 sessions.

**Ran to an end without a report:** 161 of 480 sessions whose last run the core recorded as `completed` — 33.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,166,380,115 tokens** over 512 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.1% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,316,775 | 4,714,238 | 20,635,167 | 35,882,108 | 1,166,380,115 |
| messages per session | 121 | 258 | 337 | 523 | 67,985 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 186 | 37.9% |
| `reviewer` | 166 | 33.8% |
| `atomaton` | 125 | 25.5% |
| `architect` | 8 | 1.6% |
| `designer` | 6 | 1.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 14,508 | 307 | 172 | 2.1% |
| `read` | 7,808 | 52 | 5 | 0.7% |
| `grep` | 3,839 | 43 | 4 | 1.1% |
| `edit` | 2,162 | 52 | 0 | 2.4% |
| `fetch` | 544 | 54 | 1 | 9.9% |
| `load_skill` | 512 | 0 | 0 | 0% |
| `get_pr` | 463 | 4 | 0 | 0.9% |
| `get_issue_comments` | 451 | 0 | 0 | 0% |
| `get_check_runs` | 445 | 15 | 0 | 3.4% |
| `check_merge_readiness` | 388 | 6 | 0 | 1.5% |
| `commit_and_push` | 371 | 30 | 0 | 8.1% |
| `get_issue` | 343 | 0 | 0 | 0% |
| `write` | 313 | 4 | 0 | 1.3% |
| `get_pr_diff` | 256 | 1 | 0 | 0.4% |
| `create_pr` | 226 | 16 | 0 | 7.1% |
| `get_branch` | 209 | 4 | 0 | 1.9% |
| `get_pr_reviews` | 200 | 0 | 0 | 0% |
| `glob` | 166 | 0 | 1 | 0% |
| `request_close_issue` | 160 | 2 | 0 | 1.3% |
| `update_pr` | 152 | 13 | 0 | 8.6% |
| `merge_pr` | 141 | 2 | 0 | 1.4% |
| `list` | 140 | 1 | 0 | 0.7% |
| `list_pr_review_comments` | 107 | 0 | 0 | 0% |
| `render` | 103 | 1 | 0 | 1% |
| `search_issues` | 102 | 0 | 0 | 0% |
| `search_code` | 87 | 0 | 0 | 0% |
| `create_sub_issue` | 80 | 2 | 0 | 2.5% |
| `launch_sub_agent` | 42 | 2 | 0 | 4.8% |
| `merge_base_into_branch` | 37 | 2 | 0 | 5.4% |
| `list_prs` | 33 | 0 | 0 | 0% |
| `delegate` | 31 | 1 | 0 | 3.2% |
| `search_remote_code` | 29 | 5 | 0 | 17.2% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `delegate_large` | 15 | 2 | 0 | 13.3% |
| `sync_branch` | 14 | 9 | 0 | 64.3% |
| `create_root_issue` | 11 | 0 | 0 | 0% |
| `list_issues` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 10,817 | 74.6% |
| `edit` | 1,697 | 11.7% |
| `search` | 1,038 | 7.2% |
| `open` | 507 | 3.5% |
| `verify` | 449 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 268 | 52.3% |
| `japanese` | 220 | 43% |
| `invariant-shape` | 10 | 2% |
| `web-search` | 5 | 1% |
| `environment` | 2 | 0.4% |
| `vector-design` | 2 | 0.4% |
| `visual-design` | 2 | 0.4% |
| `atomaton-surface` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `reference-repos` | 1 | 0.2% |

## Last 30 days

1,073 sessions.

**Ran to an end without a report:** 326 of 1,032 sessions whose last run the core recorded as `completed` — 31.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,249,324,231 tokens** over 1,046 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,273,177 | 4,596,674 | 12,751,838 | 35,882,108 | 2,249,324,231 |
| messages per session | 114 | 251 | 376 | 598 | 143,449 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 393 | 36.6% |
| `engineer` | 366 | 34.1% |
| `atomaton` | 297 | 27.7% |
| `architect` | 10 | 0.9% |
| `designer` | 7 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 28,184 | 612 | 409 | 2.2% |
| `read` | 17,799 | 136 | 14 | 0.8% |
| `grep` | 8,834 | 100 | 20 | 1.1% |
| `edit` | 5,099 | 122 | 0 | 2.4% |
| `fetch` | 1,316 | 96 | 1 | 7.3% |
| `load_skill` | 1,258 | 0 | 0 | 0% |
| `get_check_runs` | 1,016 | 38 | 0 | 3.7% |
| `get_issue_comments` | 995 | 1 | 1 | 0.1% |
| `get_pr` | 995 | 5 | 2 | 0.5% |
| `get_issue` | 834 | 1 | 2 | 0.1% |
| `check_merge_readiness` | 816 | 10 | 0 | 1.2% |
| `commit_and_push` | 741 | 54 | 0 | 7.3% |
| `write` | 609 | 10 | 0 | 1.6% |
| `list` | 589 | 4 | 0 | 0.7% |
| `get_branch` | 555 | 4 | 0 | 0.7% |
| `glob` | 523 | 0 | 1 | 0% |
| `create_pr` | 505 | 50 | 0 | 9.9% |
| `get_pr_diff` | 495 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 458 | 0 | 0 | 0% |
| `request_close_issue` | 360 | 4 | 0 | 1.1% |
| `merge_pr` | 325 | 2 | 0 | 0.6% |
| `search_issues` | 264 | 0 | 0 | 0% |
| `search_code` | 255 | 0 | 2 | 0% |
| `list_pr_review_comments` | 253 | 0 | 0 | 0% |
| `update_pr` | 215 | 19 | 0 | 8.8% |
| `create_sub_issue` | 152 | 5 | 0 | 3.3% |
| `render` | 124 | 1 | 0 | 0.8% |
| `list_prs` | 116 | 0 | 4 | 0% |
| `search_remote_code` | 109 | 32 | 0 | 29.4% |
| `launch_sub_agent` | 86 | 2 | 0 | 2.3% |
| `merge_base_into_branch` | 81 | 4 | 0 | 4.9% |
| `delegate` | 55 | 2 | 0 | 3.6% |
| `delegate_readonly` | 53 | 0 | 0 | 0% |
| `create_root_issue` | 48 | 1 | 0 | 2.1% |
| `sync_branch` | 36 | 14 | 0 | 38.9% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `delegate_large` | 30 | 3 | 0 | 10% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `delegate_readonly_large` | 17 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 20,720 | 73.5% |
| `edit` | 2,906 | 10.3% |
| `search` | 2,464 | 8.7% |
| `open` | 1,093 | 3.9% |
| `verify` | 1,001 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 663 | 52.7% |
| `japanese` | 522 | 41.5% |
| `project/conventions` | 20 | 1.6% |
| `invariant-shape` | 15 | 1.2% |
| `web-search` | 14 | 1.1% |
| `writing/japanese` | 7 | 0.6% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `vector-design` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `research/web-search` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `reference-repos` | 1 | 0.1% |

## Last year

1,368 sessions.

**Ran to an end without a report:** 379 of 1,314 sessions whose last run the core recorded as `completed` — 28.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,334,357,782 tokens** over 1,430 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,428 of 1,430 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,284,387 | 5,062,615 | 20,308,488 | 73,718,100 | 3,334,357,782 |
| messages per session | 116 | 268 | 458 | 731 | 193,684 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 515 | 37.6% |
| `engineer` | 461 | 33.7% |
| `atomaton` | 374 | 27.3% |
| `architect` | 11 | 0.8% |
| `designer` | 7 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,232 | 774 | 527 | 2.1% |
| `read` | 23,794 | 167 | 14 | 0.7% |
| `grep` | 13,482 | 210 | 39 | 1.6% |
| `edit` | 7,231 | 157 | 0 | 2.2% |
| `fetch` | 2,326 | 194 | 1 | 8.3% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,350 | 50 | 0 | 3.7% |
| `get_issue_comments` | 1,344 | 1 | 11 | 0.1% |
| `get_pr` | 1,332 | 14 | 2 | 1.1% |
| `load_skill` | 1,330 | 9 | 0 | 0.7% |
| `get_issue` | 1,190 | 15 | 7 | 1.3% |
| `check_merge_readiness` | 1,019 | 10 | 0 | 1% |
| `list` | 946 | 9 | 0 | 1% |
| `commit_and_push` | 931 | 63 | 0 | 6.8% |
| `glob` | 827 | 1 | 2 | 0.1% |
| `write` | 805 | 12 | 0 | 1.5% |
| `get_branch` | 754 | 4 | 0 | 0.5% |
| `create_pr` | 671 | 105 | 0 | 15.6% |
| `get_pr_diff` | 632 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 538 | 0 | 0 | 0% |
| `request_close_issue` | 459 | 5 | 0 | 1.1% |
| `search_issues` | 395 | 0 | 3 | 0% |
| `merge_pr` | 389 | 2 | 0 | 0.5% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `search_code` | 305 | 0 | 2 | 0% |
| `update_pr` | 215 | 19 | 0 | 8.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 180 | 0 | 4 | 0% |
| `create_sub_issue` | 172 | 5 | 0 | 2.9% |
| `search_remote_code` | 151 | 45 | 0 | 29.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 124 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 111 | 4 | 0 | 3.6% |
| `merge_base_into_branch` | 85 | 4 | 0 | 4.7% |
| `delegate` | 83 | 2 | 0 | 2.4% |
| `delegate_readonly` | 81 | 0 | 0 | 0% |
| `create_root_issue` | 80 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 51 | 21 | 0 | 41.2% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 37 | 3 | 0 | 8.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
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
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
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
| `other` | 27,118 | 74.8% |
| `edit` | 3,528 | 9.7% |
| `search` | 2,991 | 8.3% |
| `open` | 1,356 | 3.7% |
| `verify` | 1,239 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 663 | 43.1% |
| `japanese` | 522 | 33.9% |
| `project/conventions` | 241 | 15.6% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 15 | 1% |
| `web-search` | 14 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `docs/customer-doc` | 3 | 0.2% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `vector-design` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `reference-repos` | 1 | 0.1% |

## All time

1,482 sessions.

**Ran to an end without a report:** 379 of 1,314 sessions whose last run the core recorded as `completed` — 28.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 114 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,334,357,782 tokens** over 1,430 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,428 of 1,430 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,284,387 | 5,062,615 | 20,308,488 | 73,718,100 | 3,334,357,782 |
| messages per session | 110 | 263 | 450 | 731 | 194,163 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 541 | 36.5% |
| `reviewer` | 524 | 35.4% |
| `atomaton` | 398 | 26.9% |
| `architect` | 11 | 0.7% |
| `designer` | 7 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,232 | 774 | 527 | 2.1% |
| `read` | 23,794 | 167 | 14 | 0.7% |
| `grep` | 13,482 | 210 | 39 | 1.6% |
| `edit` | 7,231 | 157 | 0 | 2.2% |
| `fetch` | 2,326 | 194 | 1 | 8.3% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,350 | 50 | 0 | 3.7% |
| `get_issue_comments` | 1,344 | 1 | 11 | 0.1% |
| `get_pr` | 1,332 | 14 | 2 | 1.1% |
| `load_skill` | 1,330 | 9 | 0 | 0.7% |
| `get_issue` | 1,190 | 15 | 7 | 1.3% |
| `check_merge_readiness` | 1,019 | 10 | 0 | 1% |
| `list` | 946 | 9 | 0 | 1% |
| `commit_and_push` | 931 | 63 | 0 | 6.8% |
| `glob` | 827 | 1 | 2 | 0.1% |
| `write` | 805 | 12 | 0 | 1.5% |
| `get_branch` | 754 | 4 | 0 | 0.5% |
| `create_pr` | 671 | 105 | 0 | 15.6% |
| `get_pr_diff` | 632 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 538 | 0 | 0 | 0% |
| `request_close_issue` | 459 | 5 | 0 | 1.1% |
| `search_issues` | 395 | 0 | 3 | 0% |
| `merge_pr` | 389 | 2 | 0 | 0.5% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `search_code` | 305 | 0 | 2 | 0% |
| `update_pr` | 215 | 19 | 0 | 8.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 180 | 0 | 4 | 0% |
| `create_sub_issue` | 172 | 5 | 0 | 2.9% |
| `search_remote_code` | 151 | 45 | 0 | 29.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 124 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 111 | 4 | 0 | 3.6% |
| `merge_base_into_branch` | 85 | 4 | 0 | 4.7% |
| `delegate` | 83 | 2 | 0 | 2.4% |
| `delegate_readonly` | 81 | 0 | 0 | 0% |
| `create_root_issue` | 80 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 51 | 21 | 0 | 41.2% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 37 | 3 | 0 | 8.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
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
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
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
| `other` | 27,118 | 74.8% |
| `edit` | 3,528 | 9.7% |
| `search` | 2,991 | 8.3% |
| `open` | 1,356 | 3.7% |
| `verify` | 1,239 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 663 | 43.1% |
| `japanese` | 522 | 33.9% |
| `project/conventions` | 241 | 15.6% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 15 | 1% |
| `web-search` | 14 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `docs/customer-doc` | 3 | 0.2% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `vector-design` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `reference-repos` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-15 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-15 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-15 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
