# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-03.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 646 | 6.3% | 225 | 4,475 | 14 | 12.4 |
| Last 30 days | 1,045 | 8.6% | 240 | 6,099 | 13 | 15.1 |
| Last year | 1,491 | 7.8% | 247 | 10,246 | 14 | 15.7 |
| All time | 1,491 | 7.8% | 247 | 10,246 | 14 | 15.7 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,375 |
| `failed` | 102 |
| `stopped` | 12 |
| `context_limit` | 2 |

## Last 7 days

328 sessions.

**Ran to an end without a report:** 99 of 323 sessions whose last run the core recorded as `completed` — 30.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**517,875,354 tokens** over 283 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.1% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,210,174 | 4,121,828 | 9,186,465 | 12,578,255 | 517,875,354 |
| messages per session | 104 | 235 | 315 | 395 | 40,809 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 129 | 39.3% |
| `engineer` | 105 | 32% |
| `atomaton` | 93 | 28.4% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,519 | 170 | 124 | 2.3% |
| `read` | 5,232 | 46 | 6 | 0.9% |
| `grep` | 2,767 | 46 | 9 | 1.7% |
| `edit` | 1,591 | 36 | 0 | 2.3% |
| `fetch` | 505 | 27 | 0 | 5.3% |
| `load_skill` | 451 | 0 | 0 | 0% |
| `list` | 341 | 3 | 0 | 0.9% |
| `get_issue_comments` | 314 | 1 | 1 | 0.3% |
| `get_pr` | 293 | 1 | 2 | 0.3% |
| `get_issue` | 292 | 1 | 0 | 0.3% |
| `get_check_runs` | 291 | 13 | 0 | 4.5% |
| `glob` | 247 | 0 | 0 | 0% |
| `commit_and_push` | 210 | 16 | 0 | 7.6% |
| `write` | 209 | 4 | 0 | 1.9% |
| `check_merge_readiness` | 208 | 0 | 0 | 0% |
| `create_pr` | 168 | 23 | 0 | 13.7% |
| `get_branch` | 166 | 0 | 0 | 0% |
| `get_pr_reviews` | 143 | 0 | 0 | 0% |
| `search_issues` | 121 | 0 | 0 | 0% |
| `get_pr_diff` | 109 | 0 | 0 | 0% |
| `request_close_issue` | 108 | 1 | 0 | 0.9% |
| `merge_pr` | 96 | 0 | 0 | 0% |
| `search_code` | 94 | 0 | 1 | 0% |
| `list_pr_review_comments` | 81 | 0 | 0 | 0% |
| `search_remote_code` | 58 | 21 | 0 | 36.2% |
| `list_prs` | 46 | 0 | 3 | 0% |
| `create_sub_issue` | 40 | 2 | 0 | 5% |
| `delegate_readonly` | 34 | 0 | 0 | 0% |
| `launch_sub_agent` | 24 | 0 | 0 | 0% |
| `create_root_issue` | 23 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `merge_base_into_branch` | 16 | 2 | 0 | 12.5% |
| `delegate` | 15 | 1 | 0 | 6.7% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `update_pr` | 13 | 1 | 0 | 7.7% |
| `list_issues` | 12 | 1 | 0 | 8.3% |
| `delegate_large` | 9 | 1 | 0 | 11.1% |
| `sync_branch` | 9 | 2 | 0 | 22.2% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,720 | 76.1% |
| `edit` | 722 | 9.6% |
| `search` | 632 | 8.4% |
| `open` | 266 | 3.5% |
| `verify` | 179 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 239 | 53% |
| `japanese` | 198 | 43.9% |
| `web-search` | 7 | 1.6% |
| `pipeline-setup` | 2 | 0.4% |
| `environment` | 1 | 0.2% |
| `invariant-shape` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

462 sessions.

**Ran to an end without a report:** 119 of 450 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**997,535,650 tokens** over 452 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 450 of 452 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,266,684 | 4,889,268 | 13,863,651 | 29,805,044 | 997,535,650 |
| messages per session | 112 | 264 | 395 | 439 | 63,220 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 184 | 39.8% |
| `engineer` | 158 | 34.2% |
| `atomaton` | 118 | 25.5% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,816 | 269 | 183 | 2.3% |
| `read` | 7,759 | 58 | 6 | 0.7% |
| `grep` | 4,948 | 89 | 22 | 1.8% |
| `edit` | 2,329 | 50 | 0 | 2.1% |
| `fetch` | 1,131 | 86 | 0 | 7.6% |
| `load_skill` | 552 | 7 | 0 | 1.3% |
| `list` | 494 | 5 | 0 | 1% |
| `get_pr` | 441 | 1 | 2 | 0.2% |
| `get_check_runs` | 432 | 16 | 0 | 3.7% |
| `get_issue_comments` | 426 | 1 | 1 | 0.2% |
| `glob` | 399 | 0 | 0 | 0% |
| `get_issue` | 388 | 2 | 0 | 0.5% |
| `commit_and_push` | 308 | 18 | 0 | 5.8% |
| `check_merge_readiness` | 302 | 0 | 0 | 0% |
| `write` | 302 | 5 | 0 | 1.7% |
| `create_pr` | 251 | 50 | 0 | 19.9% |
| `get_branch` | 236 | 0 | 0 | 0% |
| `get_pr_reviews` | 199 | 0 | 0 | 0% |
| `get_pr_diff` | 162 | 0 | 0 | 0% |
| `request_close_issue` | 158 | 1 | 0 | 0.6% |
| `search_issues` | 147 | 0 | 0 | 0% |
| `merge_pr` | 131 | 0 | 0 | 0% |
| `search_code` | 122 | 0 | 1 | 0% |
| `list_pr_review_comments` | 121 | 0 | 0 | 0% |
| `search_remote_code` | 83 | 32 | 0 | 38.6% |
| `list_prs` | 70 | 0 | 3 | 0% |
| `create_sub_issue` | 58 | 2 | 0 | 3.4% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `launch_sub_agent` | 37 | 0 | 0 | 0% |
| `create_root_issue` | 36 | 0 | 0 | 0% |
| `delegate` | 24 | 1 | 0 | 4.2% |
| `render` | 21 | 0 | 0 | 0% |
| `merge_base_into_branch` | 19 | 2 | 0 | 10.5% |
| `list_issues` | 16 | 1 | 0 | 6.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `publish_draft` | 15 | 5 | 0 | 33.3% |
| `delegate_large` | 14 | 1 | 0 | 7.1% |
| `sync_branch` | 14 | 6 | 0 | 42.9% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `update_pr` | 13 | 1 | 0 | 7.7% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 9,385 | 79.4% |
| `edit` | 1,072 | 9.1% |
| `search` | 771 | 6.5% |
| `open` | 386 | 3.3% |
| `verify` | 202 | 1.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 241 | 40.8% |
| `japanese` | 198 | 33.5% |
| `project/conventions` | 88 | 14.9% |
| `writing/japanese` | 33 | 5.6% |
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

653 sessions.

**Ran to an end without a report:** 161 of 635 sessions whose last run the core recorded as `completed` — 25.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,656,002,731 tokens** over 694 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 692 of 694 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 5,246,133 | 20,308,488 | 73,718,100 | 1,656,002,731 |
| messages per session | 113 | 281 | 528 | 731 | 94,572 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 265 | 40.6% |
| `engineer` | 213 | 32.6% |
| `atomaton` | 173 | 26.5% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 16,116 | 342 | 247 | 2.1% |
| `read` | 11,766 | 80 | 6 | 0.7% |
| `grep` | 7,763 | 158 | 29 | 2% |
| `edit` | 3,835 | 74 | 0 | 1.9% |
| `fetch` | 1,576 | 126 | 0 | 8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 733 | 8 | 0 | 1.1% |
| `get_issue_comments` | 676 | 1 | 11 | 0.1% |
| `get_issue` | 659 | 15 | 5 | 2.3% |
| `get_pr` | 659 | 10 | 2 | 1.5% |
| `get_check_runs` | 646 | 26 | 0 | 4% |
| `glob` | 580 | 1 | 1 | 0.2% |
| `load_skill` | 554 | 9 | 0 | 1.6% |
| `check_merge_readiness` | 431 | 0 | 0 | 0% |
| `commit_and_push` | 419 | 26 | 0 | 6.2% |
| `write` | 414 | 6 | 0 | 1.4% |
| `get_branch` | 379 | 0 | 0 | 0% |
| `create_pr` | 352 | 82 | 0 | 23.3% |
| `search_issues` | 255 | 0 | 3 | 0% |
| `get_pr_diff` | 253 | 3 | 0 | 1.2% |
| `get_pr_reviews` | 236 | 0 | 0 | 0% |
| `request_close_issue` | 221 | 2 | 0 | 0.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 168 | 0 | 0 | 0% |
| `list_pr_review_comments` | 150 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 146 | 0 | 1 | 0% |
| `list_prs` | 114 | 0 | 3 | 0% |
| `search_remote_code` | 106 | 38 | 0 | 35.8% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 64 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `create_root_issue` | 59 | 1 | 0 | 1.7% |
| `launch_sub_agent` | 50 | 2 | 0 | 4% |
| `delegate` | 44 | 1 | 0 | 2.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `list_issues` | 29 | 1 | 0 | 3.4% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `merge_base_into_branch` | 21 | 2 | 0 | 9.5% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `delegate_large` | 17 | 1 | 0 | 5.9% |
| `publish_draft` | 17 | 5 | 0 | 29.4% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `update_pr` | 13 | 1 | 0 | 7.7% |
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
| `other` | 12,587 | 78.1% |
| `edit` | 1,395 | 8.7% |
| `search` | 1,169 | 7.3% |
| `open` | 539 | 3.3% |
| `verify` | 426 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 241 | 31.5% |
| `project/conventions` | 241 | 31.5% |
| `japanese` | 198 | 25.9% |
| `writing/japanese` | 33 | 4.3% |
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

684 sessions.

**Ran to an end without a report:** 161 of 635 sessions whose last run the core recorded as `completed` — 25.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 31 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,656,002,731 tokens** over 694 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 692 of 694 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 5,246,133 | 20,308,488 | 73,718,100 | 1,656,002,731 |
| messages per session | 110 | 277 | 528 | 731 | 94,740 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 272 | 39.8% |
| `engineer` | 232 | 33.9% |
| `atomaton` | 178 | 26% |
| `architect` | 1 | 0.1% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 16,116 | 342 | 247 | 2.1% |
| `read` | 11,766 | 80 | 6 | 0.7% |
| `grep` | 7,763 | 158 | 29 | 2% |
| `edit` | 3,835 | 74 | 0 | 1.9% |
| `fetch` | 1,576 | 126 | 0 | 8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 733 | 8 | 0 | 1.1% |
| `get_issue_comments` | 676 | 1 | 11 | 0.1% |
| `get_issue` | 659 | 15 | 5 | 2.3% |
| `get_pr` | 659 | 10 | 2 | 1.5% |
| `get_check_runs` | 646 | 26 | 0 | 4% |
| `glob` | 580 | 1 | 1 | 0.2% |
| `load_skill` | 554 | 9 | 0 | 1.6% |
| `check_merge_readiness` | 431 | 0 | 0 | 0% |
| `commit_and_push` | 419 | 26 | 0 | 6.2% |
| `write` | 414 | 6 | 0 | 1.4% |
| `get_branch` | 379 | 0 | 0 | 0% |
| `create_pr` | 352 | 82 | 0 | 23.3% |
| `search_issues` | 255 | 0 | 3 | 0% |
| `get_pr_diff` | 253 | 3 | 0 | 1.2% |
| `get_pr_reviews` | 236 | 0 | 0 | 0% |
| `request_close_issue` | 221 | 2 | 0 | 0.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 168 | 0 | 0 | 0% |
| `list_pr_review_comments` | 150 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 146 | 0 | 1 | 0% |
| `list_prs` | 114 | 0 | 3 | 0% |
| `search_remote_code` | 106 | 38 | 0 | 35.8% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 64 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `create_root_issue` | 59 | 1 | 0 | 1.7% |
| `launch_sub_agent` | 50 | 2 | 0 | 4% |
| `delegate` | 44 | 1 | 0 | 2.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `list_issues` | 29 | 1 | 0 | 3.4% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `merge_base_into_branch` | 21 | 2 | 0 | 9.5% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `delegate_large` | 17 | 1 | 0 | 5.9% |
| `publish_draft` | 17 | 5 | 0 | 29.4% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `update_pr` | 13 | 1 | 0 | 7.7% |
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
| `other` | 12,587 | 78.1% |
| `edit` | 1,395 | 8.7% |
| `search` | 1,169 | 7.3% |
| `open` | 539 | 3.3% |
| `verify` | 426 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 241 | 31.5% |
| `project/conventions` | 241 | 31.5% |
| `japanese` | 198 | 25.9% |
| `writing/japanese` | 33 | 4.3% |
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
| 2026-12-03 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
