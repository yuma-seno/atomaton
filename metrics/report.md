# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-02.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 612 | 6.9% | 232 | 4,475 | 14 | 12.5 |
| Last 30 days | 1,004 | 9% | 244 | 6,099 | 13 | 15.3 |
| Last year | 1,450 | 8% | 251 | 10,246 | 14 | 16.1 |
| All time | 1,450 | 8% | 251 | 10,246 | 14 | 16.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,334 |
| `failed` | 102 |
| `stopped` | 12 |
| `context_limit` | 2 |

## Last 7 days

306 sessions.

**Ran to an end without a report:** 103 of 301 sessions whose last run the core recorded as `completed` — 34.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**474,692,590 tokens** over 260 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,187,257 | 4,200,006 | 9,186,465 | 12,578,255 | 474,692,590 |
| messages per session | 107 | 235 | 315 | 395 | 38,604 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 111 | 36.3% |
| `engineer` | 103 | 33.7% |
| `atomaton` | 91 | 29.7% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,326 | 166 | 118 | 2.3% |
| `read` | 4,841 | 44 | 3 | 0.9% |
| `grep` | 2,514 | 45 | 8 | 1.8% |
| `edit` | 1,568 | 36 | 0 | 2.3% |
| `fetch` | 465 | 26 | 0 | 5.6% |
| `load_skill` | 418 | 0 | 0 | 0% |
| `list` | 318 | 3 | 0 | 0.9% |
| `get_issue_comments` | 289 | 1 | 0 | 0.3% |
| `get_issue` | 277 | 1 | 0 | 0.4% |
| `get_pr` | 266 | 1 | 0 | 0.4% |
| `get_check_runs` | 257 | 10 | 0 | 3.9% |
| `glob` | 223 | 0 | 0 | 0% |
| `write` | 207 | 4 | 0 | 1.9% |
| `commit_and_push` | 203 | 16 | 0 | 7.9% |
| `check_merge_readiness` | 183 | 0 | 0 | 0% |
| `create_pr` | 165 | 24 | 0 | 14.5% |
| `get_branch` | 146 | 0 | 0 | 0% |
| `get_pr_reviews` | 125 | 0 | 0 | 0% |
| `search_issues` | 114 | 0 | 0 | 0% |
| `get_pr_diff` | 100 | 0 | 0 | 0% |
| `request_close_issue` | 99 | 1 | 0 | 1% |
| `search_code` | 92 | 0 | 1 | 0% |
| `merge_pr` | 87 | 0 | 0 | 0% |
| `list_pr_review_comments` | 70 | 0 | 0 | 0% |
| `search_remote_code` | 54 | 20 | 0 | 37% |
| `list_prs` | 41 | 0 | 1 | 0% |
| `create_sub_issue` | 40 | 2 | 0 | 5% |
| `delegate_readonly` | 33 | 0 | 0 | 0% |
| `create_root_issue` | 24 | 0 | 0 | 0% |
| `launch_sub_agent` | 23 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 15 | 1 | 0 | 6.7% |
| `merge_base_into_branch` | 15 | 2 | 0 | 13.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `list_issues` | 11 | 1 | 0 | 9.1% |
| `delegate_large` | 9 | 1 | 0 | 11.1% |
| `sync_branch` | 9 | 2 | 0 | 22.2% |
| `update_pr` | 9 | 1 | 0 | 11.1% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,565 | 76% |
| `edit` | 702 | 9.6% |
| `search` | 623 | 8.5% |
| `open` | 260 | 3.5% |
| `verify` | 176 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 223 | 53.3% |
| `japanese` | 183 | 43.8% |
| `web-search` | 6 | 1.4% |
| `pipeline-setup` | 2 | 0.5% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

438 sessions.

**Ran to an end without a report:** 123 of 426 sessions whose last run the core recorded as `completed` — 28.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**950,670,601 tokens** over 427 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the 425 of 427 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,645 | 5,067,507 | 13,863,651 | 29,805,044 | 950,670,601 |
| messages per session | 115 | 268 | 395 | 439 | 60,813 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 165 | 37.7% |
| `engineer` | 155 | 35.4% |
| `atomaton` | 116 | 26.5% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,603 | 265 | 177 | 2.3% |
| `read` | 7,326 | 56 | 3 | 0.8% |
| `grep` | 4,680 | 88 | 21 | 1.9% |
| `edit` | 2,295 | 50 | 0 | 2.2% |
| `fetch` | 1,081 | 84 | 0 | 7.8% |
| `load_skill` | 517 | 7 | 0 | 1.4% |
| `list` | 471 | 5 | 0 | 1.1% |
| `get_pr` | 413 | 1 | 0 | 0.2% |
| `get_issue_comments` | 401 | 1 | 0 | 0.2% |
| `get_check_runs` | 398 | 13 | 0 | 3.3% |
| `glob` | 374 | 0 | 0 | 0% |
| `get_issue` | 373 | 2 | 0 | 0.5% |
| `commit_and_push` | 300 | 18 | 0 | 6% |
| `write` | 300 | 5 | 0 | 1.7% |
| `check_merge_readiness` | 276 | 0 | 0 | 0% |
| `create_pr` | 246 | 50 | 0 | 20.3% |
| `get_branch` | 216 | 0 | 0 | 0% |
| `get_pr_reviews` | 180 | 0 | 0 | 0% |
| `get_pr_diff` | 152 | 0 | 0 | 0% |
| `request_close_issue` | 148 | 1 | 0 | 0.7% |
| `search_issues` | 140 | 0 | 0 | 0% |
| `merge_pr` | 121 | 0 | 0 | 0% |
| `search_code` | 120 | 0 | 1 | 0% |
| `list_pr_review_comments` | 110 | 0 | 0 | 0% |
| `search_remote_code` | 79 | 31 | 0 | 39.2% |
| `list_prs` | 65 | 0 | 1 | 0% |
| `create_sub_issue` | 58 | 2 | 0 | 3.4% |
| `delegate_readonly` | 41 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `create_root_issue` | 36 | 0 | 0 | 0% |
| `launch_sub_agent` | 36 | 0 | 0 | 0% |
| `delegate` | 24 | 1 | 0 | 4.2% |
| `render` | 21 | 0 | 0 | 0% |
| `merge_base_into_branch` | 18 | 2 | 0 | 11.1% |
| `list_issues` | 15 | 1 | 0 | 6.7% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `publish_draft` | 15 | 5 | 0 | 33.3% |
| `delegate_large` | 14 | 1 | 0 | 7.1% |
| `sync_branch` | 14 | 6 | 0 | 42.9% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `update_pr` | 9 | 1 | 0 | 11.1% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 9,210 | 79.4% |
| `edit` | 1,052 | 9.1% |
| `search` | 762 | 6.6% |
| `open` | 380 | 3.3% |
| `verify` | 199 | 1.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 223 | 40.1% |
| `japanese` | 183 | 32.9% |
| `project/conventions` | 88 | 15.8% |
| `writing/japanese` | 33 | 5.9% |
| `research/web-search` | 7 | 1.3% |
| `web-search` | 6 | 1.1% |
| `delivery/pipeline-setup` | 3 | 0.5% |
| `docs/customer-doc` | 3 | 0.5% |
| `engineering/secrets-in-a-check` | 3 | 0.5% |
| `pipeline-setup` | 2 | 0.4% |
| `engineering/environment` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last year

629 sessions.

**Ran to an end without a report:** 165 of 611 sessions whose last run the core recorded as `completed` — 27%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,609,137,682 tokens** over 669 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 667 of 669 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,645 | 5,484,738 | 20,308,488 | 73,718,100 | 1,609,137,682 |
| messages per session | 115 | 284 | 528 | 731 | 92,165 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 246 | 39.1% |
| `engineer` | 210 | 33.4% |
| `atomaton` | 171 | 27.2% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 15,903 | 338 | 241 | 2.1% |
| `read` | 11,333 | 78 | 3 | 0.7% |
| `grep` | 7,495 | 157 | 28 | 2.1% |
| `edit` | 3,801 | 74 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,526 | 124 | 0 | 8.1% |
| `list` | 710 | 8 | 0 | 1.1% |
| `get_issue_comments` | 651 | 1 | 10 | 0.2% |
| `get_issue` | 644 | 15 | 5 | 2.3% |
| `get_pr` | 631 | 10 | 0 | 1.6% |
| `get_check_runs` | 612 | 23 | 0 | 3.8% |
| `glob` | 555 | 1 | 1 | 0.2% |
| `load_skill` | 519 | 9 | 0 | 1.7% |
| `write` | 412 | 6 | 0 | 1.5% |
| `commit_and_push` | 411 | 26 | 0 | 6.3% |
| `check_merge_readiness` | 405 | 0 | 0 | 0% |
| `get_branch` | 359 | 0 | 0 | 0% |
| `create_pr` | 347 | 82 | 0 | 23.6% |
| `search_issues` | 248 | 0 | 3 | 0% |
| `get_pr_diff` | 243 | 3 | 0 | 1.2% |
| `get_pr_reviews` | 217 | 0 | 0 | 0% |
| `request_close_issue` | 211 | 2 | 0 | 0.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 158 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 144 | 0 | 1 | 0% |
| `list_pr_review_comments` | 139 | 0 | 0 | 0% |
| `list_prs` | 109 | 0 | 1 | 0% |
| `search_remote_code` | 102 | 37 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `delegate_readonly` | 62 | 0 | 0 | 0% |
| `create_root_issue` | 59 | 1 | 0 | 1.7% |
| `launch_sub_agent` | 49 | 2 | 0 | 4.1% |
| `delegate` | 44 | 1 | 0 | 2.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `list_issues` | 28 | 1 | 0 | 3.6% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
| `merge_base_into_branch` | 20 | 2 | 0 | 10% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `delegate_large` | 17 | 1 | 0 | 5.9% |
| `publish_draft` | 17 | 5 | 0 | 29.4% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `update_pr` | 9 | 1 | 0 | 11.1% |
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
| `other` | 12,412 | 78% |
| `edit` | 1,375 | 8.6% |
| `search` | 1,160 | 7.3% |
| `open` | 533 | 3.4% |
| `verify` | 423 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 33.1% |
| `conventions` | 223 | 30.6% |
| `japanese` | 183 | 25.1% |
| `writing/japanese` | 33 | 4.5% |
| `delivery/pipeline-setup` | 10 | 1.4% |
| `research/web-search` | 10 | 1.4% |
| `engineering/environment` | 7 | 1% |
| `engineering/secrets-in-a-check` | 6 | 0.8% |
| `web-search` | 6 | 0.8% |
| `docs/customer-doc` | 3 | 0.4% |
| `pipeline-setup` | 2 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

660 sessions.

**Ran to an end without a report:** 165 of 611 sessions whose last run the core recorded as `completed` — 27%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 31 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,609,137,682 tokens** over 669 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 667 of 669 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,645 | 5,484,738 | 20,308,488 | 73,718,100 | 1,609,137,682 |
| messages per session | 110 | 281 | 528 | 731 | 92,333 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 253 | 38.3% |
| `engineer` | 229 | 34.7% |
| `atomaton` | 176 | 26.7% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 15,903 | 338 | 241 | 2.1% |
| `read` | 11,333 | 78 | 3 | 0.7% |
| `grep` | 7,495 | 157 | 28 | 2.1% |
| `edit` | 3,801 | 74 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,526 | 124 | 0 | 8.1% |
| `list` | 710 | 8 | 0 | 1.1% |
| `get_issue_comments` | 651 | 1 | 10 | 0.2% |
| `get_issue` | 644 | 15 | 5 | 2.3% |
| `get_pr` | 631 | 10 | 0 | 1.6% |
| `get_check_runs` | 612 | 23 | 0 | 3.8% |
| `glob` | 555 | 1 | 1 | 0.2% |
| `load_skill` | 519 | 9 | 0 | 1.7% |
| `write` | 412 | 6 | 0 | 1.5% |
| `commit_and_push` | 411 | 26 | 0 | 6.3% |
| `check_merge_readiness` | 405 | 0 | 0 | 0% |
| `get_branch` | 359 | 0 | 0 | 0% |
| `create_pr` | 347 | 82 | 0 | 23.6% |
| `search_issues` | 248 | 0 | 3 | 0% |
| `get_pr_diff` | 243 | 3 | 0 | 1.2% |
| `get_pr_reviews` | 217 | 0 | 0 | 0% |
| `request_close_issue` | 211 | 2 | 0 | 0.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 158 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 144 | 0 | 1 | 0% |
| `list_pr_review_comments` | 139 | 0 | 0 | 0% |
| `list_prs` | 109 | 0 | 1 | 0% |
| `search_remote_code` | 102 | 37 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `delegate_readonly` | 62 | 0 | 0 | 0% |
| `create_root_issue` | 59 | 1 | 0 | 1.7% |
| `launch_sub_agent` | 49 | 2 | 0 | 4.1% |
| `delegate` | 44 | 1 | 0 | 2.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `list_issues` | 28 | 1 | 0 | 3.6% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
| `merge_base_into_branch` | 20 | 2 | 0 | 10% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `delegate_large` | 17 | 1 | 0 | 5.9% |
| `publish_draft` | 17 | 5 | 0 | 29.4% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `update_pr` | 9 | 1 | 0 | 11.1% |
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
| `other` | 12,412 | 78% |
| `edit` | 1,375 | 8.6% |
| `search` | 1,160 | 7.3% |
| `open` | 533 | 3.4% |
| `verify` | 423 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 33.1% |
| `conventions` | 223 | 30.6% |
| `japanese` | 183 | 25.1% |
| `writing/japanese` | 33 | 4.5% |
| `delivery/pipeline-setup` | 10 | 1.4% |
| `research/web-search` | 10 | 1.4% |
| `engineering/environment` | 7 | 1% |
| `engineering/secrets-in-a-check` | 6 | 0.8% |
| `web-search` | 6 | 0.8% |
| `docs/customer-doc` | 3 | 0.4% |
| `pipeline-setup` | 2 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-02 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-02 | `search` | 2 | 2 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
