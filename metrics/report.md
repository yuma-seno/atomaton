# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-08.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 774 | 6.3% | 260 | 4,828 | 16 | 14.3 |
| Last 30 days | 1,439 | 8.8% | 227 | 5,064 | 14 | 13.5 |
| Last year | 2,106 | 7.6% | 244 | 10,246 | 14 | 15.1 |
| All time | 2,106 | 7.6% | 244 | 10,246 | 14 | 15.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,946 |
| `failed` | 126 |
| `stopped` | 31 |
| `context_limit` | 3 |

## Last 7 days

393 sessions.

**Ran to an end without a report:** 108 of 365 sessions whose last run the core recorded as `completed` — 29.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**810,122,945 tokens** over 340 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,455,662 | 5,062,615 | 21,326,450 | 35,882,108 | 810,122,945 |
| messages per session | 109 | 246 | 458 | 598 | 52,481 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 145 | 36.9% |
| `atomaton` | 128 | 32.6% |
| `engineer` | 117 | 29.8% |
| `architect` | 3 | 0.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,431 | 192 | 156 | 2% |
| `read` | 7,358 | 68 | 10 | 0.9% |
| `grep` | 3,314 | 33 | 12 | 1% |
| `edit` | 2,061 | 44 | 0 | 2.1% |
| `load_skill` | 481 | 0 | 0 | 0% |
| `fetch` | 406 | 21 | 0 | 5.2% |
| `get_check_runs` | 372 | 14 | 0 | 3.8% |
| `get_issue_comments` | 369 | 1 | 1 | 0.3% |
| `get_issue` | 334 | 0 | 2 | 0% |
| `get_pr` | 325 | 0 | 2 | 0% |
| `check_merge_readiness` | 276 | 4 | 0 | 1.4% |
| `list` | 244 | 0 | 0 | 0% |
| `get_branch` | 243 | 0 | 0 | 0% |
| `commit_and_push` | 230 | 12 | 0 | 5.2% |
| `glob` | 200 | 0 | 0 | 0% |
| `write` | 192 | 2 | 0 | 1% |
| `get_pr_diff` | 173 | 0 | 0 | 0% |
| `get_pr_reviews` | 168 | 0 | 0 | 0% |
| `create_pr` | 163 | 9 | 0 | 5.5% |
| `merge_pr` | 119 | 0 | 0 | 0% |
| `search_issues` | 119 | 0 | 0 | 0% |
| `request_close_issue` | 118 | 1 | 0 | 0.8% |
| `list_pr_review_comments` | 96 | 0 | 0 | 0% |
| `search_code` | 91 | 0 | 2 | 0% |
| `update_pr` | 68 | 8 | 0 | 11.8% |
| `create_sub_issue` | 62 | 3 | 0 | 4.8% |
| `list_prs` | 50 | 0 | 4 | 0% |
| `launch_sub_agent` | 34 | 0 | 0 | 0% |
| `merge_base_into_branch` | 32 | 0 | 0 | 0% |
| `search_remote_code` | 30 | 7 | 0 | 23.3% |
| `delegate` | 22 | 1 | 0 | 4.5% |
| `delegate_readonly` | 18 | 0 | 0 | 0% |
| `list_issues` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 5 | 0 | 31.3% |
| `create_root_issue` | 14 | 1 | 0 | 7.1% |
| `delegate_large` | 13 | 1 | 0 | 7.7% |
| `publish_draft` | 6 | 5 | 0 | 83.3% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,656 | 70.6% |
| `search` | 1,090 | 11.6% |
| `edit` | 762 | 8.1% |
| `open` | 466 | 4.9% |
| `verify` | 457 | 4.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 275 | 57.2% |
| `japanese` | 193 | 40.1% |
| `invariant-shape` | 5 | 1% |
| `web-search` | 4 | 0.8% |
| `pipeline-setup` | 2 | 0.4% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |

## Last 30 days

658 sessions.

**Ran to an end without a report:** 184 of 623 sessions whose last run the core recorded as `completed` — 29.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,330,669,063 tokens** over 612 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 610 of 612 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 4,889,268 | 12,578,255 | 35,882,108 | 1,330,669,063 |
| messages per session | 111 | 252 | 398 | 598 | 87,915 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 257 | 39.1% |
| `engineer` | 205 | 31.2% |
| `atomaton` | 191 | 29% |
| `architect` | 4 | 0.6% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 15,994 | 347 | 264 | 2.2% |
| `read` | 11,601 | 96 | 11 | 0.8% |
| `grep` | 6,159 | 71 | 20 | 1.2% |
| `edit` | 3,329 | 79 | 0 | 2.4% |
| `fetch` | 1,080 | 85 | 0 | 7.9% |
| `load_skill` | 842 | 0 | 0 | 0% |
| `get_check_runs` | 636 | 23 | 0 | 3.6% |
| `get_issue_comments` | 617 | 1 | 1 | 0.2% |
| `get_pr` | 595 | 1 | 2 | 0.2% |
| `get_issue` | 559 | 1 | 2 | 0.2% |
| `list` | 510 | 5 | 0 | 1% |
| `check_merge_readiness` | 468 | 4 | 0 | 0.9% |
| `glob` | 423 | 0 | 0 | 0% |
| `commit_and_push` | 418 | 24 | 0 | 5.7% |
| `get_branch` | 376 | 0 | 0 | 0% |
| `write` | 345 | 6 | 0 | 1.7% |
| `create_pr` | 321 | 43 | 0 | 13.4% |
| `get_pr_reviews` | 292 | 0 | 0 | 0% |
| `get_pr_diff` | 275 | 0 | 0 | 0% |
| `request_close_issue` | 218 | 2 | 0 | 0.9% |
| `merge_pr` | 200 | 0 | 0 | 0% |
| `search_code` | 185 | 0 | 2 | 0% |
| `search_issues` | 185 | 0 | 0 | 0% |
| `list_pr_review_comments` | 170 | 0 | 0 | 0% |
| `list_prs` | 91 | 0 | 4 | 0% |
| `create_sub_issue` | 89 | 3 | 0 | 3.4% |
| `search_remote_code` | 83 | 28 | 0 | 33.7% |
| `update_pr` | 71 | 8 | 0 | 11.3% |
| `delegate_readonly` | 51 | 0 | 0 | 0% |
| `launch_sub_agent` | 50 | 0 | 0 | 0% |
| `merge_base_into_branch` | 46 | 2 | 0 | 4.3% |
| `create_root_issue` | 39 | 1 | 0 | 2.6% |
| `delegate` | 31 | 1 | 0 | 3.2% |
| `sync_branch` | 25 | 7 | 0 | 28% |
| `list_issues` | 23 | 2 | 0 | 8.7% |
| `delegate_large` | 21 | 1 | 0 | 4.8% |
| `render` | 21 | 0 | 0 | 0% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
| `delegate_readonly_large` | 14 | 0 | 0 | 0% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 11,590 | 72.5% |
| `search` | 1,615 | 10.1% |
| `edit` | 1,436 | 9% |
| `open` | 727 | 4.5% |
| `verify` | 626 | 3.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 423 | 50.2% |
| `japanese` | 325 | 38.6% |
| `project/conventions` | 37 | 4.4% |
| `writing/japanese` | 29 | 3.4% |
| `web-search` | 9 | 1.1% |
| `invariant-shape` | 5 | 0.6% |
| `research/web-search` | 5 | 0.6% |
| `pipeline-setup` | 3 | 0.4% |
| `environment` | 2 | 0.2% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

926 sessions.

**Ran to an end without a report:** 236 of 881 sessions whose last run the core recorded as `completed` — 26.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,297,633,322 tokens** over 957 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 955 of 957 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,746 | 5,230,846 | 21,326,450 | 73,718,100 | 2,297,633,322 |
| messages per session | 113 | 276 | 482 | 731 | 132,328 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 365 | 39.4% |
| `engineer` | 291 | 31.4% |
| `atomaton` | 265 | 28.6% |
| `architect` | 4 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 23,009 | 488 | 368 | 2.1% |
| `read` | 16,874 | 123 | 11 | 0.7% |
| `grep` | 10,043 | 172 | 37 | 1.7% |
| `edit` | 5,345 | 111 | 0 | 2.1% |
| `fetch` | 1,834 | 140 | 0 | 7.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 939 | 35 | 0 | 3.7% |
| `get_issue_comments` | 935 | 1 | 11 | 0.1% |
| `get_pr` | 902 | 10 | 2 | 1.1% |
| `get_issue` | 892 | 15 | 7 | 1.7% |
| `load_skill` | 871 | 9 | 0 | 1% |
| `list` | 834 | 8 | 0 | 1% |
| `glob` | 681 | 1 | 1 | 0.1% |
| `check_merge_readiness` | 652 | 4 | 0 | 0.6% |
| `commit_and_push` | 589 | 33 | 0 | 5.6% |
| `get_branch` | 564 | 0 | 0 | 0% |
| `write` | 523 | 8 | 0 | 1.5% |
| `create_pr` | 467 | 89 | 0 | 19.1% |
| `get_pr_diff` | 397 | 3 | 0 | 0.8% |
| `get_pr_reviews` | 358 | 0 | 0 | 0% |
| `request_close_issue` | 309 | 3 | 0 | 1% |
| `search_issues` | 308 | 0 | 3 | 0% |
| `merge_pr` | 259 | 0 | 0 | 0% |
| `search_code` | 224 | 0 | 2 | 0% |
| `list_pr_review_comments` | 220 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 150 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 124 | 40 | 0 | 32.3% |
| `create_sub_issue` | 109 | 3 | 0 | 2.8% |
| `delegate_readonly` | 77 | 0 | 0 | 0% |
| `launch_sub_agent` | 75 | 2 | 0 | 2.7% |
| `update_pr` | 71 | 8 | 0 | 11.3% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate` | 59 | 1 | 0 | 1.7% |
| `merge_base_into_branch` | 50 | 2 | 0 | 4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 40 | 14 | 0 | 35% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `delegate_large` | 28 | 1 | 0 | 3.6% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 21 | 0 | 3 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `publish_draft` | 17 | 5 | 0 | 29.4% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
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
| `other` | 17,161 | 74.6% |
| `search` | 2,098 | 9.1% |
| `edit` | 1,952 | 8.5% |
| `open` | 935 | 4.1% |
| `verify` | 863 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 423 | 39.1% |
| `japanese` | 325 | 30.1% |
| `project/conventions` | 241 | 22.3% |
| `writing/japanese` | 33 | 3.1% |
| `delivery/pipeline-setup` | 10 | 0.9% |
| `research/web-search` | 10 | 0.9% |
| `web-search` | 9 | 0.8% |
| `engineering/environment` | 7 | 0.6% |
| `engineering/secrets-in-a-check` | 6 | 0.6% |
| `invariant-shape` | 5 | 0.5% |
| `docs/customer-doc` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

984 sessions.

**Ran to an end without a report:** 236 of 881 sessions whose last run the core recorded as `completed` — 26.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 58 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,297,633,322 tokens** over 957 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 955 of 957 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,746 | 5,230,846 | 21,326,450 | 73,718,100 | 2,297,633,322 |
| messages per session | 108 | 269 | 482 | 731 | 132,577 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 372 | 37.8% |
| `engineer` | 327 | 33.2% |
| `atomaton` | 280 | 28.5% |
| `architect` | 4 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 23,009 | 488 | 368 | 2.1% |
| `read` | 16,874 | 123 | 11 | 0.7% |
| `grep` | 10,043 | 172 | 37 | 1.7% |
| `edit` | 5,345 | 111 | 0 | 2.1% |
| `fetch` | 1,834 | 140 | 0 | 7.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 939 | 35 | 0 | 3.7% |
| `get_issue_comments` | 935 | 1 | 11 | 0.1% |
| `get_pr` | 902 | 10 | 2 | 1.1% |
| `get_issue` | 892 | 15 | 7 | 1.7% |
| `load_skill` | 871 | 9 | 0 | 1% |
| `list` | 834 | 8 | 0 | 1% |
| `glob` | 681 | 1 | 1 | 0.1% |
| `check_merge_readiness` | 652 | 4 | 0 | 0.6% |
| `commit_and_push` | 589 | 33 | 0 | 5.6% |
| `get_branch` | 564 | 0 | 0 | 0% |
| `write` | 523 | 8 | 0 | 1.5% |
| `create_pr` | 467 | 89 | 0 | 19.1% |
| `get_pr_diff` | 397 | 3 | 0 | 0.8% |
| `get_pr_reviews` | 358 | 0 | 0 | 0% |
| `request_close_issue` | 309 | 3 | 0 | 1% |
| `search_issues` | 308 | 0 | 3 | 0% |
| `merge_pr` | 259 | 0 | 0 | 0% |
| `search_code` | 224 | 0 | 2 | 0% |
| `list_pr_review_comments` | 220 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 150 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 124 | 40 | 0 | 32.3% |
| `create_sub_issue` | 109 | 3 | 0 | 2.8% |
| `delegate_readonly` | 77 | 0 | 0 | 0% |
| `launch_sub_agent` | 75 | 2 | 0 | 2.7% |
| `update_pr` | 71 | 8 | 0 | 11.3% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate` | 59 | 1 | 0 | 1.7% |
| `merge_base_into_branch` | 50 | 2 | 0 | 4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 40 | 14 | 0 | 35% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `delegate_large` | 28 | 1 | 0 | 3.6% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 21 | 0 | 3 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `publish_draft` | 17 | 5 | 0 | 29.4% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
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
| `other` | 17,161 | 74.6% |
| `search` | 2,098 | 9.1% |
| `edit` | 1,952 | 8.5% |
| `open` | 935 | 4.1% |
| `verify` | 863 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 423 | 39.1% |
| `japanese` | 325 | 30.1% |
| `project/conventions` | 241 | 22.3% |
| `writing/japanese` | 33 | 3.1% |
| `delivery/pipeline-setup` | 10 | 0.9% |
| `research/web-search` | 10 | 0.9% |
| `web-search` | 9 | 0.8% |
| `engineering/environment` | 7 | 0.6% |
| `engineering/secrets-in-a-check` | 6 | 0.6% |
| `invariant-shape` | 5 | 0.5% |
| `docs/customer-doc` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-08 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-08 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
