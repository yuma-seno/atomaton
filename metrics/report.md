# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-04.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 797 | 5.4% | 244 | 4,828 | 15 | 13.6 |
| Last 30 days | 1,171 | 8.8% | 248 | 6,099 | 14 | 14.8 |
| Last year | 1,709 | 7.6% | 247 | 10,246 | 14 | 15.9 |
| All time | 1,709 | 7.6% | 247 | 10,246 | 14 | 15.9 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,579 |
| `failed` | 114 |
| `stopped` | 13 |
| `context_limit` | 3 |

## Last 7 days

383 sessions.

**Ran to an end without a report:** 112 of 371 sessions whose last run the core recorded as `completed` — 30.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**663,463,627 tokens** over 340 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,236,655 | 4,338,372 | 9,186,465 | 12,578,255 | 663,463,627 |
| messages per session | 107 | 249 | 458 | 598 | 50,156 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 154 | 40.2% |
| `atomaton` | 114 | 29.8% |
| `engineer` | 112 | 29.2% |
| `architect` | 2 | 0.5% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,137 | 201 | 168 | 2.2% |
| `read` | 6,511 | 55 | 9 | 0.8% |
| `grep` | 3,275 | 43 | 10 | 1.3% |
| `edit` | 1,925 | 35 | 0 | 1.8% |
| `fetch` | 569 | 32 | 0 | 5.6% |
| `load_skill` | 518 | 0 | 0 | 0% |
| `get_check_runs` | 384 | 13 | 0 | 3.4% |
| `get_pr` | 366 | 1 | 2 | 0.3% |
| `list` | 363 | 3 | 0 | 0.8% |
| `get_issue_comments` | 362 | 1 | 1 | 0.3% |
| `get_issue` | 349 | 1 | 2 | 0.3% |
| `check_merge_readiness` | 302 | 4 | 0 | 1.3% |
| `glob` | 274 | 0 | 0 | 0% |
| `commit_and_push` | 258 | 16 | 0 | 6.2% |
| `get_branch` | 239 | 0 | 0 | 0% |
| `write` | 214 | 4 | 0 | 1.9% |
| `create_pr` | 195 | 22 | 0 | 11.3% |
| `get_pr_reviews` | 176 | 0 | 0 | 0% |
| `get_pr_diff` | 148 | 0 | 0 | 0% |
| `search_issues` | 134 | 0 | 0 | 0% |
| `request_close_issue` | 132 | 1 | 0 | 0.8% |
| `merge_pr` | 122 | 0 | 0 | 0% |
| `list_pr_review_comments` | 96 | 0 | 0 | 0% |
| `search_code` | 91 | 0 | 2 | 0% |
| `search_remote_code` | 66 | 19 | 0 | 28.8% |
| `list_prs` | 62 | 0 | 4 | 0% |
| `create_sub_issue` | 54 | 3 | 0 | 5.6% |
| `merge_base_into_branch` | 41 | 2 | 0 | 4.9% |
| `update_pr` | 41 | 2 | 0 | 4.9% |
| `delegate_readonly` | 33 | 0 | 0 | 0% |
| `launch_sub_agent` | 33 | 0 | 0 | 0% |
| `create_root_issue` | 29 | 1 | 0 | 3.4% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 19 | 1 | 0 | 5.3% |
| `list_issues` | 17 | 2 | 0 | 11.8% |
| `sync_branch` | 16 | 3 | 0 | 18.8% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate_large` | 11 | 1 | 0 | 9.1% |
| `delegate_readonly_large` | 10 | 0 | 0 | 0% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,783 | 74.2% |
| `search` | 908 | 9.9% |
| `edit` | 758 | 8.3% |
| `verify` | 360 | 3.9% |
| `open` | 328 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 272 | 52.5% |
| `japanese` | 230 | 44.4% |
| `web-search` | 7 | 1.4% |
| `invariant-shape` | 3 | 0.6% |
| `pipeline-setup` | 3 | 0.6% |
| `environment` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

513 sessions.

**Ran to an end without a report:** 138 of 495 sessions whose last run the core recorded as `completed` — 27.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,150,965,427 tokens** over 510 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 508 of 510 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,560 | 5,813,909 | 13,477,611 | 29,805,044 | 1,150,965,427 |
| messages per session | 115 | 277 | 425 | 598 | 72,639 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 207 | 40.4% |
| `engineer` | 165 | 32.2% |
| `atomaton` | 137 | 26.7% |
| `architect` | 3 | 0.6% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,515 | 292 | 216 | 2.2% |
| `read` | 9,064 | 71 | 9 | 0.8% |
| `grep` | 5,473 | 85 | 24 | 1.6% |
| `edit` | 2,661 | 54 | 0 | 2% |
| `fetch` | 1,150 | 87 | 0 | 7.6% |
| `load_skill` | 641 | 6 | 0 | 0.9% |
| `get_check_runs` | 523 | 15 | 0 | 2.9% |
| `list` | 509 | 5 | 0 | 1% |
| `get_pr` | 508 | 1 | 2 | 0.2% |
| `get_issue_comments` | 486 | 1 | 1 | 0.2% |
| `get_issue` | 450 | 2 | 2 | 0.4% |
| `glob` | 418 | 0 | 0 | 0% |
| `check_merge_readiness` | 395 | 4 | 0 | 1% |
| `commit_and_push` | 348 | 18 | 0 | 5.2% |
| `write` | 312 | 4 | 0 | 1.3% |
| `get_branch` | 300 | 0 | 0 | 0% |
| `create_pr` | 275 | 49 | 0 | 17.8% |
| `get_pr_reviews` | 231 | 0 | 0 | 0% |
| `get_pr_diff` | 192 | 0 | 0 | 0% |
| `request_close_issue` | 177 | 1 | 0 | 0.6% |
| `search_issues` | 170 | 0 | 0 | 0% |
| `merge_pr` | 157 | 0 | 0 | 0% |
| `search_code` | 145 | 0 | 2 | 0% |
| `list_pr_review_comments` | 136 | 0 | 0 | 0% |
| `search_remote_code` | 92 | 32 | 0 | 34.8% |
| `list_prs` | 84 | 0 | 4 | 0% |
| `create_sub_issue` | 60 | 3 | 0 | 5% |
| `merge_base_into_branch` | 44 | 2 | 0 | 4.5% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `update_pr` | 41 | 2 | 0 | 4.9% |
| `create_root_issue` | 38 | 1 | 0 | 2.6% |
| `launch_sub_agent` | 36 | 0 | 0 | 0% |
| `delegate` | 27 | 1 | 0 | 3.7% |
| `list_issues` | 21 | 2 | 0 | 9.5% |
| `render` | 21 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 20 | 1 | 0 | 5% |
| `sync_branch` | 20 | 5 | 0 | 25% |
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
| `other` | 10,471 | 77.5% |
| `edit` | 1,168 | 8.6% |
| `search` | 1,053 | 7.8% |
| `open` | 440 | 3.3% |
| `verify` | 383 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 286 | 43.3% |
| `japanese` | 239 | 36.2% |
| `project/conventions` | 73 | 11% |
| `writing/japanese` | 33 | 5% |
| `web-search` | 8 | 1.2% |
| `research/web-search` | 7 | 1.1% |
| `delivery/pipeline-setup` | 3 | 0.5% |
| `invariant-shape` | 3 | 0.5% |
| `pipeline-setup` | 3 | 0.5% |
| `engineering/secrets-in-a-check` | 2 | 0.3% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last year

730 sessions.

**Ran to an end without a report:** 182 of 705 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,850,027,349 tokens** over 784 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 782 of 784 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,560 | 5,484,738 | 17,629,142 | 73,718,100 | 1,850,027,349 |
| messages per session | 115 | 289 | 543 | 731 | 106,976 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 297 | 40.7% |
| `engineer` | 230 | 31.5% |
| `atomaton` | 199 | 27.3% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 18,341 | 388 | 293 | 2.1% |
| `read` | 13,383 | 94 | 9 | 0.7% |
| `grep` | 8,468 | 162 | 31 | 1.9% |
| `edit` | 4,279 | 81 | 0 | 1.9% |
| `fetch` | 1,662 | 131 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 776 | 8 | 0 | 1% |
| `get_check_runs` | 758 | 26 | 0 | 3.4% |
| `get_issue_comments` | 753 | 1 | 11 | 0.1% |
| `get_pr` | 750 | 10 | 2 | 1.3% |
| `get_issue` | 731 | 15 | 7 | 2.1% |
| `load_skill` | 644 | 9 | 0 | 1.4% |
| `glob` | 618 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 541 | 4 | 0 | 0.7% |
| `commit_and_push` | 481 | 26 | 0 | 5.4% |
| `get_branch` | 458 | 0 | 0 | 0% |
| `write` | 438 | 6 | 0 | 1.4% |
| `create_pr` | 394 | 86 | 0 | 21.8% |
| `get_pr_diff` | 299 | 3 | 0 | 1% |
| `search_issues` | 280 | 0 | 3 | 0% |
| `get_pr_reviews` | 278 | 0 | 0 | 0% |
| `request_close_issue` | 254 | 2 | 0 | 0.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 201 | 0 | 0 | 0% |
| `list_pr_review_comments` | 172 | 0 | 0 | 0% |
| `search_code` | 170 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 132 | 0 | 4 | 0% |
| `search_remote_code` | 116 | 38 | 0 | 32.8% |
| `create_sub_issue` | 76 | 3 | 0 | 3.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 67 | 0 | 0 | 0% |
| `create_root_issue` | 66 | 2 | 0 | 3% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 59 | 2 | 0 | 3.4% |
| `delegate` | 48 | 1 | 0 | 2.1% |
| `merge_base_into_branch` | 46 | 2 | 0 | 4.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `update_pr` | 41 | 2 | 0 | 4.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `sync_branch` | 33 | 10 | 0 | 30.3% |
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
| `other` | 14,084 | 76.8% |
| `edit` | 1,565 | 8.5% |
| `search` | 1,472 | 8% |
| `verify` | 614 | 3.3% |
| `open` | 606 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 286 | 33.5% |
| `project/conventions` | 241 | 28.2% |
| `japanese` | 239 | 28% |
| `writing/japanese` | 33 | 3.9% |
| `delivery/pipeline-setup` | 10 | 1.2% |
| `research/web-search` | 10 | 1.2% |
| `web-search` | 8 | 0.9% |
| `engineering/environment` | 7 | 0.8% |
| `engineering/secrets-in-a-check` | 6 | 0.7% |
| `docs/customer-doc` | 3 | 0.4% |
| `invariant-shape` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

766 sessions.

**Ran to an end without a report:** 182 of 705 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 36 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,850,027,349 tokens** over 784 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 782 of 784 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,560 | 5,484,738 | 17,629,142 | 73,718,100 | 1,850,027,349 |
| messages per session | 110 | 283 | 543 | 731 | 107,159 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 304 | 39.7% |
| `engineer` | 253 | 33% |
| `atomaton` | 205 | 26.8% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 18,341 | 388 | 293 | 2.1% |
| `read` | 13,383 | 94 | 9 | 0.7% |
| `grep` | 8,468 | 162 | 31 | 1.9% |
| `edit` | 4,279 | 81 | 0 | 1.9% |
| `fetch` | 1,662 | 131 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 776 | 8 | 0 | 1% |
| `get_check_runs` | 758 | 26 | 0 | 3.4% |
| `get_issue_comments` | 753 | 1 | 11 | 0.1% |
| `get_pr` | 750 | 10 | 2 | 1.3% |
| `get_issue` | 731 | 15 | 7 | 2.1% |
| `load_skill` | 644 | 9 | 0 | 1.4% |
| `glob` | 618 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 541 | 4 | 0 | 0.7% |
| `commit_and_push` | 481 | 26 | 0 | 5.4% |
| `get_branch` | 458 | 0 | 0 | 0% |
| `write` | 438 | 6 | 0 | 1.4% |
| `create_pr` | 394 | 86 | 0 | 21.8% |
| `get_pr_diff` | 299 | 3 | 0 | 1% |
| `search_issues` | 280 | 0 | 3 | 0% |
| `get_pr_reviews` | 278 | 0 | 0 | 0% |
| `request_close_issue` | 254 | 2 | 0 | 0.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 201 | 0 | 0 | 0% |
| `list_pr_review_comments` | 172 | 0 | 0 | 0% |
| `search_code` | 170 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 132 | 0 | 4 | 0% |
| `search_remote_code` | 116 | 38 | 0 | 32.8% |
| `create_sub_issue` | 76 | 3 | 0 | 3.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 67 | 0 | 0 | 0% |
| `create_root_issue` | 66 | 2 | 0 | 3% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 59 | 2 | 0 | 3.4% |
| `delegate` | 48 | 1 | 0 | 2.1% |
| `merge_base_into_branch` | 46 | 2 | 0 | 4.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `update_pr` | 41 | 2 | 0 | 4.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `sync_branch` | 33 | 10 | 0 | 30.3% |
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
| `other` | 14,084 | 76.8% |
| `edit` | 1,565 | 8.5% |
| `search` | 1,472 | 8% |
| `verify` | 614 | 3.3% |
| `open` | 606 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 286 | 33.5% |
| `project/conventions` | 241 | 28.2% |
| `japanese` | 239 | 28% |
| `writing/japanese` | 33 | 3.9% |
| `delivery/pipeline-setup` | 10 | 1.2% |
| `research/web-search` | 10 | 1.2% |
| `web-search` | 8 | 0.9% |
| `engineering/environment` | 7 | 0.8% |
| `engineering/secrets-in-a-check` | 6 | 0.7% |
| `docs/customer-doc` | 3 | 0.4% |
| `invariant-shape` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-04 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-04 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
