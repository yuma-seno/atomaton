# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-03.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 625 | 6.6% | 227 | 4,475 | 14 | 12.4 |
| Last 30 days | 1,024 | 8.8% | 241 | 6,099 | 13 | 15.2 |
| Last year | 1,470 | 7.9% | 248 | 10,246 | 14 | 16.0 |
| All time | 1,470 | 7.9% | 248 | 10,246 | 14 | 16.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,354 |
| `failed` | 102 |
| `stopped` | 12 |
| `context_limit` | 2 |

## Last 7 days

319 sessions.

**Ran to an end without a report:** 105 of 314 sessions whose last run the core recorded as `completed` — 33.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**493,946,523 tokens** over 275 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.8% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,179,634 | 3,832,760 | 9,186,465 | 12,578,255 | 493,946,523 |
| messages per session | 103 | 232 | 315 | 395 | 39,537 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 121 | 37.9% |
| `engineer` | 104 | 32.6% |
| `atomaton` | 93 | 29.2% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,403 | 167 | 122 | 2.3% |
| `read` | 5,009 | 44 | 3 | 0.9% |
| `grep` | 2,614 | 45 | 8 | 1.7% |
| `edit` | 1,582 | 36 | 0 | 2.3% |
| `fetch` | 475 | 26 | 0 | 5.5% |
| `load_skill` | 442 | 0 | 0 | 0% |
| `list` | 328 | 3 | 0 | 0.9% |
| `get_issue_comments` | 305 | 1 | 0 | 0.3% |
| `get_issue` | 286 | 1 | 0 | 0.3% |
| `get_pr` | 281 | 1 | 0 | 0.4% |
| `get_check_runs` | 278 | 13 | 0 | 4.7% |
| `glob` | 240 | 0 | 0 | 0% |
| `write` | 208 | 4 | 0 | 1.9% |
| `commit_and_push` | 205 | 16 | 0 | 7.8% |
| `check_merge_readiness` | 193 | 0 | 0 | 0% |
| `create_pr` | 166 | 23 | 0 | 13.9% |
| `get_branch` | 154 | 0 | 0 | 0% |
| `get_pr_reviews` | 135 | 0 | 0 | 0% |
| `search_issues` | 117 | 0 | 0 | 0% |
| `get_pr_diff` | 104 | 0 | 0 | 0% |
| `request_close_issue` | 102 | 1 | 0 | 1% |
| `search_code` | 93 | 0 | 1 | 0% |
| `merge_pr` | 91 | 0 | 0 | 0% |
| `list_pr_review_comments` | 76 | 0 | 0 | 0% |
| `search_remote_code` | 54 | 20 | 0 | 37% |
| `list_prs` | 44 | 0 | 1 | 0% |
| `create_sub_issue` | 40 | 2 | 0 | 5% |
| `delegate_readonly` | 33 | 0 | 0 | 0% |
| `create_root_issue` | 23 | 0 | 0 | 0% |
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
| `other` | 5,621 | 75.9% |
| `edit` | 705 | 9.5% |
| `search` | 632 | 8.5% |
| `open` | 266 | 3.6% |
| `verify` | 179 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 234 | 52.9% |
| `japanese` | 194 | 43.9% |
| `web-search` | 7 | 1.6% |
| `pipeline-setup` | 2 | 0.5% |
| `environment` | 1 | 0.2% |
| `invariant-shape` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

453 sessions.

**Ran to an end without a report:** 125 of 441 sessions whose last run the core recorded as `completed` — 28.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**973,606,819 tokens** over 444 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 442 of 444 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,560 | 4,889,268 | 13,863,651 | 29,805,044 | 973,606,819 |
| messages per session | 112 | 266 | 395 | 439 | 61,948 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 176 | 38.9% |
| `engineer` | 157 | 34.7% |
| `atomaton` | 118 | 26% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,700 | 266 | 181 | 2.3% |
| `read` | 7,536 | 56 | 3 | 0.7% |
| `grep` | 4,795 | 88 | 21 | 1.8% |
| `edit` | 2,320 | 50 | 0 | 2.2% |
| `fetch` | 1,101 | 85 | 0 | 7.7% |
| `load_skill` | 543 | 7 | 0 | 1.3% |
| `list` | 481 | 5 | 0 | 1% |
| `get_pr` | 429 | 1 | 0 | 0.2% |
| `get_check_runs` | 419 | 16 | 0 | 3.8% |
| `get_issue_comments` | 417 | 1 | 0 | 0.2% |
| `glob` | 392 | 0 | 0 | 0% |
| `get_issue` | 382 | 2 | 0 | 0.5% |
| `commit_and_push` | 303 | 18 | 0 | 5.9% |
| `write` | 301 | 5 | 0 | 1.7% |
| `check_merge_readiness` | 287 | 0 | 0 | 0% |
| `create_pr` | 249 | 50 | 0 | 20.1% |
| `get_branch` | 224 | 0 | 0 | 0% |
| `get_pr_reviews` | 191 | 0 | 0 | 0% |
| `get_pr_diff` | 157 | 0 | 0 | 0% |
| `request_close_issue` | 152 | 1 | 0 | 0.7% |
| `search_issues` | 143 | 0 | 0 | 0% |
| `merge_pr` | 126 | 0 | 0 | 0% |
| `search_code` | 121 | 0 | 1 | 0% |
| `list_pr_review_comments` | 116 | 0 | 0 | 0% |
| `search_remote_code` | 79 | 31 | 0 | 39.2% |
| `list_prs` | 68 | 0 | 1 | 0% |
| `create_sub_issue` | 58 | 2 | 0 | 3.4% |
| `delegate_readonly` | 42 | 0 | 0 | 0% |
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
| `other` | 9,286 | 79.4% |
| `edit` | 1,055 | 9% |
| `search` | 771 | 6.6% |
| `open` | 386 | 3.3% |
| `verify` | 202 | 1.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 236 | 40.5% |
| `japanese` | 194 | 33.3% |
| `project/conventions` | 88 | 15.1% |
| `writing/japanese` | 33 | 5.7% |
| `research/web-search` | 7 | 1.2% |
| `web-search` | 7 | 1.2% |
| `delivery/pipeline-setup` | 3 | 0.5% |
| `docs/customer-doc` | 3 | 0.5% |
| `engineering/secrets-in-a-check` | 3 | 0.5% |
| `pipeline-setup` | 2 | 0.3% |
| `engineering/environment` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `invariant-shape` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last year

644 sessions.

**Ran to an end without a report:** 167 of 626 sessions whose last run the core recorded as `completed` — 26.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,632,073,900 tokens** over 686 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 684 of 686 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,560 | 5,246,133 | 20,308,488 | 73,718,100 | 1,632,073,900 |
| messages per session | 113 | 281 | 528 | 731 | 93,300 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 257 | 39.9% |
| `engineer` | 212 | 32.9% |
| `atomaton` | 173 | 26.9% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 16,000 | 339 | 245 | 2.1% |
| `read` | 11,543 | 78 | 3 | 0.7% |
| `grep` | 7,610 | 157 | 28 | 2.1% |
| `edit` | 3,826 | 74 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,546 | 125 | 0 | 8.1% |
| `list` | 720 | 8 | 0 | 1.1% |
| `get_issue_comments` | 667 | 1 | 10 | 0.1% |
| `get_issue` | 653 | 15 | 5 | 2.3% |
| `get_pr` | 647 | 10 | 0 | 1.5% |
| `get_check_runs` | 633 | 26 | 0 | 4.1% |
| `glob` | 573 | 1 | 1 | 0.2% |
| `load_skill` | 545 | 9 | 0 | 1.7% |
| `check_merge_readiness` | 416 | 0 | 0 | 0% |
| `commit_and_push` | 414 | 26 | 0 | 6.3% |
| `write` | 413 | 6 | 0 | 1.5% |
| `get_branch` | 367 | 0 | 0 | 0% |
| `create_pr` | 350 | 82 | 0 | 23.4% |
| `search_issues` | 251 | 0 | 3 | 0% |
| `get_pr_diff` | 248 | 3 | 0 | 1.2% |
| `get_pr_reviews` | 228 | 0 | 0 | 0% |
| `request_close_issue` | 215 | 2 | 0 | 0.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 163 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_pr_review_comments` | 145 | 0 | 0 | 0% |
| `search_code` | 145 | 0 | 1 | 0% |
| `list_prs` | 112 | 0 | 1 | 0% |
| `search_remote_code` | 102 | 37 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 63 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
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
| `other` | 12,488 | 78.1% |
| `edit` | 1,378 | 8.6% |
| `search` | 1,169 | 7.3% |
| `open` | 539 | 3.4% |
| `verify` | 426 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 31.9% |
| `conventions` | 236 | 31.3% |
| `japanese` | 194 | 25.7% |
| `writing/japanese` | 33 | 4.4% |
| `delivery/pipeline-setup` | 10 | 1.3% |
| `research/web-search` | 10 | 1.3% |
| `engineering/environment` | 7 | 0.9% |
| `web-search` | 7 | 0.9% |
| `engineering/secrets-in-a-check` | 6 | 0.8% |
| `docs/customer-doc` | 3 | 0.4% |
| `pipeline-setup` | 2 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `invariant-shape` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

675 sessions.

**Ran to an end without a report:** 167 of 626 sessions whose last run the core recorded as `completed` — 26.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 31 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,632,073,900 tokens** over 686 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 684 of 686 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,560 | 5,246,133 | 20,308,488 | 73,718,100 | 1,632,073,900 |
| messages per session | 110 | 277 | 528 | 731 | 93,468 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 264 | 39.1% |
| `engineer` | 231 | 34.2% |
| `atomaton` | 178 | 26.4% |
| `architect` | 1 | 0.1% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 16,000 | 339 | 245 | 2.1% |
| `read` | 11,543 | 78 | 3 | 0.7% |
| `grep` | 7,610 | 157 | 28 | 2.1% |
| `edit` | 3,826 | 74 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,546 | 125 | 0 | 8.1% |
| `list` | 720 | 8 | 0 | 1.1% |
| `get_issue_comments` | 667 | 1 | 10 | 0.1% |
| `get_issue` | 653 | 15 | 5 | 2.3% |
| `get_pr` | 647 | 10 | 0 | 1.5% |
| `get_check_runs` | 633 | 26 | 0 | 4.1% |
| `glob` | 573 | 1 | 1 | 0.2% |
| `load_skill` | 545 | 9 | 0 | 1.7% |
| `check_merge_readiness` | 416 | 0 | 0 | 0% |
| `commit_and_push` | 414 | 26 | 0 | 6.3% |
| `write` | 413 | 6 | 0 | 1.5% |
| `get_branch` | 367 | 0 | 0 | 0% |
| `create_pr` | 350 | 82 | 0 | 23.4% |
| `search_issues` | 251 | 0 | 3 | 0% |
| `get_pr_diff` | 248 | 3 | 0 | 1.2% |
| `get_pr_reviews` | 228 | 0 | 0 | 0% |
| `request_close_issue` | 215 | 2 | 0 | 0.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 163 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_pr_review_comments` | 145 | 0 | 0 | 0% |
| `search_code` | 145 | 0 | 1 | 0% |
| `list_prs` | 112 | 0 | 1 | 0% |
| `search_remote_code` | 102 | 37 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 63 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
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
| `other` | 12,488 | 78.1% |
| `edit` | 1,378 | 8.6% |
| `search` | 1,169 | 7.3% |
| `open` | 539 | 3.4% |
| `verify` | 426 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 31.9% |
| `conventions` | 236 | 31.3% |
| `japanese` | 194 | 25.7% |
| `writing/japanese` | 33 | 4.4% |
| `delivery/pipeline-setup` | 10 | 1.3% |
| `research/web-search` | 10 | 1.3% |
| `engineering/environment` | 7 | 0.9% |
| `web-search` | 7 | 0.9% |
| `engineering/secrets-in-a-check` | 6 | 0.8% |
| `docs/customer-doc` | 3 | 0.4% |
| `pipeline-setup` | 2 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `invariant-shape` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-03 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-03 | `search` | 2 | 2 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
