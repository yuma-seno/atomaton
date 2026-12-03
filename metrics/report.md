# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-03.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 662 | 6.2% | 227 | 4,475 | 14 | 12.4 |
| Last 30 days | 1,061 | 8.5% | 241 | 6,099 | 13 | 15.0 |
| Last year | 1,507 | 7.7% | 248 | 10,246 | 14 | 15.6 |
| All time | 1,507 | 7.7% | 248 | 10,246 | 14 | 15.6 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,391 |
| `failed` | 102 |
| `stopped` | 12 |
| `context_limit` | 2 |

## Last 7 days

334 sessions.

**Ran to an end without a report:** 100 of 329 sessions whose last run the core recorded as `completed` — 30.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**541,591,334 tokens** over 293 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.2% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,210,174 | 4,154,222 | 9,186,465 | 12,578,255 | 541,591,334 |
| messages per session | 106 | 235 | 315 | 395 | 41,980 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 130 | 38.9% |
| `engineer` | 109 | 32.6% |
| `atomaton` | 94 | 28.1% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,749 | 172 | 125 | 2.2% |
| `read` | 5,369 | 46 | 6 | 0.9% |
| `grep` | 2,804 | 47 | 9 | 1.7% |
| `edit` | 1,699 | 38 | 0 | 2.2% |
| `fetch` | 511 | 27 | 0 | 5.3% |
| `load_skill` | 456 | 0 | 0 | 0% |
| `list` | 342 | 3 | 0 | 0.9% |
| `get_issue_comments` | 316 | 1 | 1 | 0.3% |
| `get_check_runs` | 299 | 13 | 0 | 4.3% |
| `get_pr` | 297 | 1 | 2 | 0.3% |
| `get_issue` | 294 | 1 | 0 | 0.3% |
| `glob` | 247 | 0 | 0 | 0% |
| `check_merge_readiness` | 219 | 0 | 0 | 0% |
| `commit_and_push` | 219 | 16 | 0 | 7.3% |
| `write` | 214 | 4 | 0 | 1.9% |
| `create_pr` | 174 | 24 | 0 | 13.8% |
| `get_branch` | 169 | 0 | 0 | 0% |
| `get_pr_reviews` | 145 | 0 | 0 | 0% |
| `search_issues` | 122 | 0 | 0 | 0% |
| `get_pr_diff` | 111 | 0 | 0 | 0% |
| `request_close_issue` | 108 | 1 | 0 | 0.9% |
| `merge_pr` | 97 | 0 | 0 | 0% |
| `search_code` | 95 | 0 | 1 | 0% |
| `list_pr_review_comments` | 82 | 0 | 0 | 0% |
| `search_remote_code` | 58 | 21 | 0 | 36.2% |
| `list_prs` | 46 | 0 | 3 | 0% |
| `create_sub_issue` | 40 | 2 | 0 | 5% |
| `delegate_readonly` | 34 | 0 | 0 | 0% |
| `create_root_issue` | 24 | 0 | 0 | 0% |
| `launch_sub_agent` | 24 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `merge_base_into_branch` | 18 | 2 | 0 | 11.1% |
| `update_pr` | 18 | 1 | 0 | 5.6% |
| `delegate` | 15 | 1 | 0 | 6.7% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `list_issues` | 12 | 1 | 0 | 8.3% |
| `delegate_large` | 10 | 1 | 0 | 10% |
| `sync_branch` | 9 | 2 | 0 | 22.2% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,929 | 76.5% |
| `edit` | 738 | 9.5% |
| `search` | 633 | 8.2% |
| `open` | 266 | 3.4% |
| `verify` | 183 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 241 | 52.9% |
| `japanese` | 200 | 43.9% |
| `web-search` | 7 | 1.5% |
| `pipeline-setup` | 3 | 0.7% |
| `environment` | 1 | 0.2% |
| `invariant-shape` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

468 sessions.

**Ran to an end without a report:** 120 of 456 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,021,251,630 tokens** over 462 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 460 of 462 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,266,684 | 5,062,615 | 13,863,651 | 29,805,044 | 1,021,251,630 |
| messages per session | 114 | 266 | 395 | 439 | 64,391 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 185 | 39.5% |
| `engineer` | 162 | 34.6% |
| `atomaton` | 119 | 25.4% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,046 | 271 | 184 | 2.2% |
| `read` | 7,896 | 58 | 6 | 0.7% |
| `grep` | 4,985 | 90 | 22 | 1.8% |
| `edit` | 2,437 | 52 | 0 | 2.1% |
| `fetch` | 1,137 | 86 | 0 | 7.6% |
| `load_skill` | 557 | 7 | 0 | 1.3% |
| `list` | 495 | 5 | 0 | 1% |
| `get_pr` | 445 | 1 | 2 | 0.2% |
| `get_check_runs` | 440 | 16 | 0 | 3.6% |
| `get_issue_comments` | 428 | 1 | 1 | 0.2% |
| `glob` | 399 | 0 | 0 | 0% |
| `get_issue` | 390 | 2 | 0 | 0.5% |
| `commit_and_push` | 317 | 18 | 0 | 5.7% |
| `check_merge_readiness` | 313 | 0 | 0 | 0% |
| `write` | 307 | 5 | 0 | 1.6% |
| `create_pr` | 257 | 51 | 0 | 19.8% |
| `get_branch` | 239 | 0 | 0 | 0% |
| `get_pr_reviews` | 201 | 0 | 0 | 0% |
| `get_pr_diff` | 164 | 0 | 0 | 0% |
| `request_close_issue` | 158 | 1 | 0 | 0.6% |
| `search_issues` | 148 | 0 | 0 | 0% |
| `merge_pr` | 132 | 0 | 0 | 0% |
| `search_code` | 123 | 0 | 1 | 0% |
| `list_pr_review_comments` | 122 | 0 | 0 | 0% |
| `search_remote_code` | 83 | 32 | 0 | 38.6% |
| `list_prs` | 70 | 0 | 3 | 0% |
| `create_sub_issue` | 58 | 2 | 0 | 3.4% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `create_root_issue` | 37 | 0 | 0 | 0% |
| `launch_sub_agent` | 37 | 0 | 0 | 0% |
| `delegate` | 24 | 1 | 0 | 4.2% |
| `merge_base_into_branch` | 21 | 2 | 0 | 9.5% |
| `render` | 21 | 0 | 0 | 0% |
| `update_pr` | 18 | 1 | 0 | 5.6% |
| `list_issues` | 16 | 1 | 0 | 6.3% |
| `delegate_large` | 15 | 1 | 0 | 6.7% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `publish_draft` | 15 | 5 | 0 | 33.3% |
| `sync_branch` | 14 | 6 | 0 | 42.9% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 9,594 | 79.6% |
| `edit` | 1,088 | 9% |
| `search` | 772 | 6.4% |
| `open` | 386 | 3.2% |
| `verify` | 206 | 1.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 243 | 40.8% |
| `japanese` | 200 | 33.6% |
| `project/conventions` | 88 | 14.8% |
| `writing/japanese` | 33 | 5.5% |
| `research/web-search` | 7 | 1.2% |
| `web-search` | 7 | 1.2% |
| `delivery/pipeline-setup` | 3 | 0.5% |
| `docs/customer-doc` | 3 | 0.5% |
| `engineering/secrets-in-a-check` | 3 | 0.5% |
| `pipeline-setup` | 3 | 0.5% |
| `engineering/environment` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `invariant-shape` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last year

659 sessions.

**Ran to an end without a report:** 162 of 641 sessions whose last run the core recorded as `completed` — 25.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,679,718,711 tokens** over 704 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 702 of 704 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 5,246,133 | 17,629,142 | 73,718,100 | 1,679,718,711 |
| messages per session | 114 | 281 | 528 | 731 | 95,743 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 266 | 40.4% |
| `engineer` | 217 | 32.9% |
| `atomaton` | 174 | 26.4% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 16,346 | 344 | 248 | 2.1% |
| `read` | 11,903 | 80 | 6 | 0.7% |
| `grep` | 7,800 | 159 | 29 | 2% |
| `edit` | 3,943 | 76 | 0 | 1.9% |
| `fetch` | 1,582 | 126 | 0 | 8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 734 | 8 | 0 | 1.1% |
| `get_issue_comments` | 678 | 1 | 11 | 0.1% |
| `get_pr` | 663 | 10 | 2 | 1.5% |
| `get_issue` | 661 | 15 | 5 | 2.3% |
| `get_check_runs` | 654 | 26 | 0 | 4% |
| `glob` | 580 | 1 | 1 | 0.2% |
| `load_skill` | 559 | 9 | 0 | 1.6% |
| `check_merge_readiness` | 442 | 0 | 0 | 0% |
| `commit_and_push` | 428 | 26 | 0 | 6.1% |
| `write` | 419 | 6 | 0 | 1.4% |
| `get_branch` | 382 | 0 | 0 | 0% |
| `create_pr` | 358 | 83 | 0 | 23.2% |
| `search_issues` | 256 | 0 | 3 | 0% |
| `get_pr_diff` | 255 | 3 | 0 | 1.2% |
| `get_pr_reviews` | 238 | 0 | 0 | 0% |
| `request_close_issue` | 221 | 2 | 0 | 0.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 169 | 0 | 0 | 0% |
| `list_pr_review_comments` | 151 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 147 | 0 | 1 | 0% |
| `list_prs` | 114 | 0 | 3 | 0% |
| `search_remote_code` | 106 | 38 | 0 | 35.8% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 64 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `create_root_issue` | 60 | 1 | 0 | 1.7% |
| `launch_sub_agent` | 50 | 2 | 0 | 4% |
| `delegate` | 44 | 1 | 0 | 2.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `list_issues` | 29 | 1 | 0 | 3.4% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `merge_base_into_branch` | 23 | 2 | 0 | 8.7% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `delegate_large` | 18 | 1 | 0 | 5.6% |
| `update_pr` | 18 | 1 | 0 | 5.6% |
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
| `other` | 12,796 | 78.3% |
| `edit` | 1,411 | 8.6% |
| `search` | 1,170 | 7.2% |
| `open` | 539 | 3.3% |
| `verify` | 430 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 243 | 31.6% |
| `project/conventions` | 241 | 31.3% |
| `japanese` | 200 | 26% |
| `writing/japanese` | 33 | 4.3% |
| `delivery/pipeline-setup` | 10 | 1.3% |
| `research/web-search` | 10 | 1.3% |
| `engineering/environment` | 7 | 0.9% |
| `web-search` | 7 | 0.9% |
| `engineering/secrets-in-a-check` | 6 | 0.8% |
| `docs/customer-doc` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `invariant-shape` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

691 sessions.

**Ran to an end without a report:** 162 of 641 sessions whose last run the core recorded as `completed` — 25.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 32 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,679,718,711 tokens** over 704 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 702 of 704 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 5,246,133 | 17,629,142 | 73,718,100 | 1,679,718,711 |
| messages per session | 110 | 277 | 528 | 731 | 95,914 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 273 | 39.5% |
| `engineer` | 237 | 34.3% |
| `atomaton` | 179 | 25.9% |
| `architect` | 1 | 0.1% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 16,346 | 344 | 248 | 2.1% |
| `read` | 11,903 | 80 | 6 | 0.7% |
| `grep` | 7,800 | 159 | 29 | 2% |
| `edit` | 3,943 | 76 | 0 | 1.9% |
| `fetch` | 1,582 | 126 | 0 | 8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 734 | 8 | 0 | 1.1% |
| `get_issue_comments` | 678 | 1 | 11 | 0.1% |
| `get_pr` | 663 | 10 | 2 | 1.5% |
| `get_issue` | 661 | 15 | 5 | 2.3% |
| `get_check_runs` | 654 | 26 | 0 | 4% |
| `glob` | 580 | 1 | 1 | 0.2% |
| `load_skill` | 559 | 9 | 0 | 1.6% |
| `check_merge_readiness` | 442 | 0 | 0 | 0% |
| `commit_and_push` | 428 | 26 | 0 | 6.1% |
| `write` | 419 | 6 | 0 | 1.4% |
| `get_branch` | 382 | 0 | 0 | 0% |
| `create_pr` | 358 | 83 | 0 | 23.2% |
| `search_issues` | 256 | 0 | 3 | 0% |
| `get_pr_diff` | 255 | 3 | 0 | 1.2% |
| `get_pr_reviews` | 238 | 0 | 0 | 0% |
| `request_close_issue` | 221 | 2 | 0 | 0.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 169 | 0 | 0 | 0% |
| `list_pr_review_comments` | 151 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 147 | 0 | 1 | 0% |
| `list_prs` | 114 | 0 | 3 | 0% |
| `search_remote_code` | 106 | 38 | 0 | 35.8% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 64 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `create_root_issue` | 60 | 1 | 0 | 1.7% |
| `launch_sub_agent` | 50 | 2 | 0 | 4% |
| `delegate` | 44 | 1 | 0 | 2.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `list_issues` | 29 | 1 | 0 | 3.4% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `merge_base_into_branch` | 23 | 2 | 0 | 8.7% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `delegate_large` | 18 | 1 | 0 | 5.6% |
| `update_pr` | 18 | 1 | 0 | 5.6% |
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
| `other` | 12,796 | 78.3% |
| `edit` | 1,411 | 8.6% |
| `search` | 1,170 | 7.2% |
| `open` | 539 | 3.3% |
| `verify` | 430 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 243 | 31.6% |
| `project/conventions` | 241 | 31.3% |
| `japanese` | 200 | 26% |
| `writing/japanese` | 33 | 4.3% |
| `delivery/pipeline-setup` | 10 | 1.3% |
| `research/web-search` | 10 | 1.3% |
| `engineering/environment` | 7 | 0.9% |
| `web-search` | 7 | 0.9% |
| `engineering/secrets-in-a-check` | 6 | 0.8% |
| `docs/customer-doc` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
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
