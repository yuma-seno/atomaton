# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-03.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 739 | 5.7% | 219 | 4,475 | 14 | 12.8 |
| Last 30 days | 1,114 | 8.2% | 240 | 6,099 | 13 | 15.1 |
| Last year | 1,584 | 7.4% | 247 | 10,246 | 14 | 15.7 |
| All time | 1,584 | 7.4% | 247 | 10,246 | 14 | 15.7 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,467 |
| `failed` | 103 |
| `stopped` | 12 |
| `context_limit` | 2 |

## Last 7 days

357 sessions.

**Ran to an end without a report:** 102 of 351 sessions whose last run the core recorded as `completed` — 29.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**627,312,434 tokens** over 333 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.4% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,239,058 | 4,154,222 | 8,883,240 | 12,578,255 | 627,312,434 |
| messages per session | 107 | 238 | 340 | 395 | 45,436 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 142 | 39.8% |
| `engineer` | 113 | 31.7% |
| `atomaton` | 101 | 28.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,206 | 184 | 136 | 2.2% |
| `read` | 5,901 | 51 | 6 | 0.9% |
| `grep` | 3,005 | 50 | 9 | 1.7% |
| `edit` | 1,808 | 39 | 0 | 2.2% |
| `fetch` | 575 | 29 | 0 | 5% |
| `load_skill` | 485 | 0 | 0 | 0% |
| `list` | 358 | 3 | 0 | 0.8% |
| `get_check_runs` | 349 | 13 | 0 | 3.7% |
| `get_issue_comments` | 343 | 1 | 1 | 0.3% |
| `get_pr` | 332 | 1 | 2 | 0.3% |
| `get_issue` | 308 | 1 | 0 | 0.3% |
| `check_merge_readiness` | 272 | 1 | 0 | 0.4% |
| `glob` | 255 | 0 | 0 | 0% |
| `commit_and_push` | 239 | 16 | 0 | 6.7% |
| `write` | 222 | 4 | 0 | 1.8% |
| `get_branch` | 208 | 0 | 0 | 0% |
| `create_pr` | 184 | 25 | 0 | 13.6% |
| `get_pr_reviews` | 161 | 0 | 0 | 0% |
| `get_pr_diff` | 125 | 0 | 0 | 0% |
| `request_close_issue` | 124 | 5 | 0 | 4% |
| `search_issues` | 124 | 0 | 0 | 0% |
| `merge_pr` | 108 | 0 | 0 | 0% |
| `search_code` | 96 | 0 | 1 | 0% |
| `list_pr_review_comments` | 91 | 0 | 0 | 0% |
| `search_remote_code` | 62 | 21 | 0 | 33.9% |
| `list_prs` | 51 | 0 | 4 | 0% |
| `create_sub_issue` | 41 | 2 | 0 | 4.9% |
| `delegate_readonly` | 34 | 0 | 0 | 0% |
| `update_pr` | 31 | 1 | 0 | 3.2% |
| `merge_base_into_branch` | 29 | 2 | 0 | 6.9% |
| `create_root_issue` | 27 | 1 | 0 | 3.7% |
| `launch_sub_agent` | 25 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 16 | 1 | 0 | 6.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `list_issues` | 13 | 1 | 0 | 7.7% |
| `delegate_large` | 11 | 1 | 0 | 9.1% |
| `sync_branch` | 9 | 2 | 0 | 22.2% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,256 | 76.2% |
| `edit` | 785 | 9.6% |
| `search` | 664 | 8.1% |
| `open` | 275 | 3.4% |
| `verify` | 226 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 254 | 52.4% |
| `japanese` | 215 | 44.3% |
| `web-search` | 7 | 1.4% |
| `pipeline-setup` | 3 | 0.6% |
| `invariant-shape` | 2 | 0.4% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

484 sessions.

**Ran to an end without a report:** 121 of 471 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,087,898,295 tokens** over 492 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 490 of 492 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 5,062,615 | 13,863,651 | 29,805,044 | 1,087,898,295 |
| messages per session | 113 | 268 | 395 | 439 | 67,116 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 194 | 40.1% |
| `engineer` | 163 | 33.7% |
| `atomaton` | 125 | 25.8% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,382 | 275 | 193 | 2.2% |
| `read` | 8,328 | 62 | 6 | 0.7% |
| `grep` | 5,130 | 91 | 22 | 1.8% |
| `edit` | 2,520 | 53 | 0 | 2.1% |
| `fetch` | 1,192 | 88 | 0 | 7.4% |
| `load_skill` | 586 | 7 | 0 | 1.2% |
| `list` | 499 | 5 | 0 | 1% |
| `get_check_runs` | 486 | 16 | 0 | 3.3% |
| `get_pr` | 474 | 1 | 2 | 0.2% |
| `get_issue_comments` | 451 | 1 | 1 | 0.2% |
| `get_issue` | 401 | 2 | 0 | 0.5% |
| `glob` | 401 | 0 | 0 | 0% |
| `check_merge_readiness` | 361 | 1 | 0 | 0.3% |
| `commit_and_push` | 333 | 18 | 0 | 5.4% |
| `write` | 311 | 5 | 0 | 1.6% |
| `get_branch` | 273 | 0 | 0 | 0% |
| `create_pr` | 265 | 52 | 0 | 19.6% |
| `get_pr_reviews` | 214 | 0 | 0 | 0% |
| `get_pr_diff` | 175 | 0 | 0 | 0% |
| `request_close_issue` | 172 | 5 | 0 | 2.9% |
| `search_issues` | 150 | 0 | 0 | 0% |
| `merge_pr` | 140 | 0 | 0 | 0% |
| `list_pr_review_comments` | 129 | 0 | 0 | 0% |
| `search_code` | 124 | 0 | 1 | 0% |
| `search_remote_code` | 87 | 32 | 0 | 36.8% |
| `list_prs` | 75 | 0 | 4 | 0% |
| `create_sub_issue` | 59 | 2 | 0 | 3.4% |
| `delegate_readonly` | 42 | 0 | 0 | 0% |
| `create_root_issue` | 40 | 1 | 0 | 2.5% |
| `launch_sub_agent` | 38 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 32 | 1 | 0 | 3.1% |
| `merge_base_into_branch` | 32 | 2 | 0 | 6.3% |
| `update_pr` | 31 | 1 | 0 | 3.2% |
| `delegate` | 25 | 1 | 0 | 4% |
| `render` | 21 | 0 | 0 | 0% |
| `list_issues` | 17 | 1 | 0 | 5.9% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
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
| `other` | 9,833 | 79.4% |
| `edit` | 1,126 | 9.1% |
| `search` | 795 | 6.4% |
| `open` | 385 | 3.1% |
| `verify` | 243 | 2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 256 | 41.4% |
| `japanese` | 215 | 34.8% |
| `project/conventions` | 83 | 13.4% |
| `writing/japanese` | 33 | 5.3% |
| `research/web-search` | 7 | 1.1% |
| `web-search` | 7 | 1.1% |
| `delivery/pipeline-setup` | 3 | 0.5% |
| `docs/customer-doc` | 3 | 0.5% |
| `pipeline-setup` | 3 | 0.5% |
| `engineering/secrets-in-a-check` | 2 | 0.3% |
| `invariant-shape` | 2 | 0.3% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last year

682 sessions.

**Ran to an end without a report:** 164 of 663 sessions whose last run the core recorded as `completed` — 24.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,765,439,811 tokens** over 744 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 742 of 744 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,260,399 | 5,246,133 | 17,629,142 | 73,718,100 | 1,765,439,811 |
| messages per session | 113 | 283 | 528 | 731 | 99,199 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 278 | 40.8% |
| `engineer` | 221 | 32.4% |
| `atomaton` | 181 | 26.5% |
| `architect` | 1 | 0.1% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 16,803 | 356 | 259 | 2.1% |
| `read` | 12,435 | 85 | 6 | 0.7% |
| `grep` | 8,001 | 162 | 29 | 2% |
| `edit` | 4,052 | 77 | 0 | 1.9% |
| `fetch` | 1,646 | 128 | 0 | 7.8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 750 | 8 | 0 | 1.1% |
| `get_issue_comments` | 705 | 1 | 11 | 0.1% |
| `get_check_runs` | 704 | 26 | 0 | 3.7% |
| `get_pr` | 698 | 10 | 2 | 1.4% |
| `get_issue` | 675 | 15 | 5 | 2.2% |
| `glob` | 588 | 1 | 1 | 0.2% |
| `load_skill` | 588 | 9 | 0 | 1.5% |
| `check_merge_readiness` | 495 | 1 | 0 | 0.2% |
| `commit_and_push` | 448 | 26 | 0 | 5.8% |
| `write` | 427 | 6 | 0 | 1.4% |
| `get_branch` | 421 | 0 | 0 | 0% |
| `create_pr` | 368 | 84 | 0 | 22.8% |
| `get_pr_diff` | 269 | 3 | 0 | 1.1% |
| `search_issues` | 258 | 0 | 3 | 0% |
| `get_pr_reviews` | 254 | 0 | 0 | 0% |
| `request_close_issue` | 237 | 6 | 0 | 2.5% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 180 | 0 | 0 | 0% |
| `list_pr_review_comments` | 160 | 0 | 0 | 0% |
| `search_code` | 148 | 0 | 1 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 119 | 0 | 4 | 0% |
| `search_remote_code` | 110 | 38 | 0 | 34.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 64 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `create_root_issue` | 63 | 2 | 0 | 3.2% |
| `create_sub_issue` | 63 | 2 | 0 | 3.2% |
| `launch_sub_agent` | 51 | 2 | 0 | 3.9% |
| `delegate` | 45 | 1 | 0 | 2.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `merge_base_into_branch` | 34 | 2 | 0 | 5.9% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `update_pr` | 31 | 1 | 0 | 3.2% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `list_issues` | 30 | 1 | 0 | 3.3% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 25 | 9 | 0 | 36% |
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
| `other` | 13,123 | 78.1% |
| `edit` | 1,458 | 8.7% |
| `search` | 1,201 | 7.1% |
| `open` | 548 | 3.3% |
| `verify` | 473 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 256 | 32.1% |
| `project/conventions` | 241 | 30.2% |
| `japanese` | 215 | 26.9% |
| `writing/japanese` | 33 | 4.1% |
| `delivery/pipeline-setup` | 10 | 1.3% |
| `research/web-search` | 10 | 1.3% |
| `engineering/environment` | 7 | 0.9% |
| `web-search` | 7 | 0.9% |
| `engineering/secrets-in-a-check` | 6 | 0.8% |
| `docs/customer-doc` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `invariant-shape` | 2 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

715 sessions.

**Ran to an end without a report:** 164 of 663 sessions whose last run the core recorded as `completed` — 24.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 33 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,765,439,811 tokens** over 744 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 742 of 744 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,260,399 | 5,246,133 | 17,629,142 | 73,718,100 | 1,765,439,811 |
| messages per session | 110 | 279 | 482 | 731 | 99,373 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 285 | 39.9% |
| `engineer` | 241 | 33.7% |
| `atomaton` | 187 | 26.2% |
| `architect` | 1 | 0.1% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 16,803 | 356 | 259 | 2.1% |
| `read` | 12,435 | 85 | 6 | 0.7% |
| `grep` | 8,001 | 162 | 29 | 2% |
| `edit` | 4,052 | 77 | 0 | 1.9% |
| `fetch` | 1,646 | 128 | 0 | 7.8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 750 | 8 | 0 | 1.1% |
| `get_issue_comments` | 705 | 1 | 11 | 0.1% |
| `get_check_runs` | 704 | 26 | 0 | 3.7% |
| `get_pr` | 698 | 10 | 2 | 1.4% |
| `get_issue` | 675 | 15 | 5 | 2.2% |
| `glob` | 588 | 1 | 1 | 0.2% |
| `load_skill` | 588 | 9 | 0 | 1.5% |
| `check_merge_readiness` | 495 | 1 | 0 | 0.2% |
| `commit_and_push` | 448 | 26 | 0 | 5.8% |
| `write` | 427 | 6 | 0 | 1.4% |
| `get_branch` | 421 | 0 | 0 | 0% |
| `create_pr` | 368 | 84 | 0 | 22.8% |
| `get_pr_diff` | 269 | 3 | 0 | 1.1% |
| `search_issues` | 258 | 0 | 3 | 0% |
| `get_pr_reviews` | 254 | 0 | 0 | 0% |
| `request_close_issue` | 237 | 6 | 0 | 2.5% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 180 | 0 | 0 | 0% |
| `list_pr_review_comments` | 160 | 0 | 0 | 0% |
| `search_code` | 148 | 0 | 1 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 119 | 0 | 4 | 0% |
| `search_remote_code` | 110 | 38 | 0 | 34.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 64 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `create_root_issue` | 63 | 2 | 0 | 3.2% |
| `create_sub_issue` | 63 | 2 | 0 | 3.2% |
| `launch_sub_agent` | 51 | 2 | 0 | 3.9% |
| `delegate` | 45 | 1 | 0 | 2.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `merge_base_into_branch` | 34 | 2 | 0 | 5.9% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `update_pr` | 31 | 1 | 0 | 3.2% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `list_issues` | 30 | 1 | 0 | 3.3% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 25 | 9 | 0 | 36% |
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
| `other` | 13,123 | 78.1% |
| `edit` | 1,458 | 8.7% |
| `search` | 1,201 | 7.1% |
| `open` | 548 | 3.3% |
| `verify` | 473 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 256 | 32.1% |
| `project/conventions` | 241 | 30.2% |
| `japanese` | 215 | 26.9% |
| `writing/japanese` | 33 | 4.1% |
| `delivery/pipeline-setup` | 10 | 1.3% |
| `research/web-search` | 10 | 1.3% |
| `engineering/environment` | 7 | 0.9% |
| `web-search` | 7 | 0.9% |
| `engineering/secrets-in-a-check` | 6 | 0.8% |
| `docs/customer-doc` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `invariant-shape` | 2 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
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
