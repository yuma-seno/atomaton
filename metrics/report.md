# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-08.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 789 | 6.2% | 258 | 4,828 | 16 | 14.5 |
| Last 30 days | 1,460 | 8.7% | 227 | 5,064 | 14 | 13.6 |
| Last year | 2,127 | 7.5% | 244 | 10,246 | 14 | 15.2 |
| All time | 2,127 | 7.5% | 244 | 10,246 | 14 | 15.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,967 |
| `failed` | 126 |
| `stopped` | 31 |
| `context_limit` | 3 |

## Last 7 days

396 sessions.

**Ran to an end without a report:** 104 of 368 sessions whose last run the core recorded as `completed` — 28.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**828,320,880 tokens** over 345 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,467,602 | 5,062,615 | 21,326,450 | 35,882,108 | 828,320,880 |
| messages per session | 110 | 245 | 458 | 598 | 52,950 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 146 | 36.9% |
| `atomaton` | 129 | 32.6% |
| `engineer` | 118 | 29.8% |
| `architect` | 3 | 0.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,518 | 193 | 155 | 2% |
| `read` | 7,400 | 67 | 10 | 0.9% |
| `grep` | 3,354 | 33 | 12 | 1% |
| `edit` | 2,067 | 44 | 0 | 2.1% |
| `load_skill` | 486 | 0 | 0 | 0% |
| `fetch` | 405 | 21 | 0 | 5.2% |
| `get_check_runs` | 371 | 14 | 0 | 3.8% |
| `get_issue_comments` | 371 | 1 | 1 | 0.3% |
| `get_issue` | 334 | 0 | 2 | 0% |
| `get_pr` | 331 | 0 | 2 | 0% |
| `check_merge_readiness` | 277 | 4 | 0 | 1.4% |
| `list` | 247 | 0 | 0 | 0% |
| `get_branch` | 244 | 0 | 0 | 0% |
| `commit_and_push` | 236 | 12 | 0 | 5.1% |
| `glob` | 200 | 0 | 0 | 0% |
| `write` | 187 | 2 | 0 | 1.1% |
| `get_pr_diff` | 177 | 0 | 0 | 0% |
| `get_pr_reviews` | 170 | 0 | 0 | 0% |
| `create_pr` | 165 | 9 | 0 | 5.5% |
| `merge_pr` | 120 | 0 | 0 | 0% |
| `request_close_issue` | 119 | 2 | 0 | 1.7% |
| `search_issues` | 119 | 0 | 0 | 0% |
| `list_pr_review_comments` | 95 | 0 | 0 | 0% |
| `search_code` | 91 | 0 | 2 | 0% |
| `update_pr` | 74 | 8 | 0 | 10.8% |
| `create_sub_issue` | 63 | 3 | 0 | 4.8% |
| `list_prs` | 49 | 0 | 4 | 0% |
| `launch_sub_agent` | 35 | 0 | 0 | 0% |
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
| `other` | 6,719 | 70.6% |
| `search` | 1,092 | 11.5% |
| `edit` | 783 | 8.2% |
| `open` | 466 | 4.9% |
| `verify` | 458 | 4.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 275 | 56.6% |
| `japanese` | 199 | 40.9% |
| `invariant-shape` | 5 | 1% |
| `web-search` | 3 | 0.6% |
| `pipeline-setup` | 2 | 0.4% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |

## Last 30 days

664 sessions.

**Ran to an end without a report:** 181 of 629 sessions whose last run the core recorded as `completed` — 28.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,355,178,107 tokens** over 620 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 618 of 620 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,266,684 | 4,959,291 | 12,578,255 | 35,882,108 | 1,355,178,107 |
| messages per session | 111 | 251 | 398 | 598 | 88,885 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 260 | 39.2% |
| `engineer` | 207 | 31.2% |
| `atomaton` | 192 | 28.9% |
| `architect` | 4 | 0.6% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 16,194 | 349 | 264 | 2.2% |
| `read` | 11,717 | 96 | 11 | 0.8% |
| `grep` | 6,223 | 71 | 20 | 1.1% |
| `edit` | 3,335 | 79 | 0 | 2.4% |
| `fetch` | 1,085 | 85 | 0 | 7.8% |
| `load_skill` | 850 | 0 | 0 | 0% |
| `get_check_runs` | 639 | 23 | 0 | 3.6% |
| `get_issue_comments` | 621 | 1 | 1 | 0.2% |
| `get_pr` | 604 | 1 | 2 | 0.2% |
| `get_issue` | 559 | 1 | 2 | 0.2% |
| `list` | 513 | 5 | 0 | 1% |
| `check_merge_readiness` | 472 | 4 | 0 | 0.8% |
| `commit_and_push` | 426 | 24 | 0 | 5.6% |
| `glob` | 424 | 0 | 0 | 0% |
| `get_branch` | 377 | 0 | 0 | 0% |
| `write` | 346 | 6 | 0 | 1.7% |
| `create_pr` | 324 | 43 | 0 | 13.3% |
| `get_pr_reviews` | 296 | 0 | 0 | 0% |
| `get_pr_diff` | 279 | 0 | 0 | 0% |
| `request_close_issue` | 220 | 3 | 0 | 1.4% |
| `merge_pr` | 201 | 0 | 0 | 0% |
| `search_code` | 185 | 0 | 2 | 0% |
| `search_issues` | 185 | 0 | 0 | 0% |
| `list_pr_review_comments` | 171 | 0 | 0 | 0% |
| `create_sub_issue` | 90 | 3 | 0 | 3.3% |
| `list_prs` | 90 | 0 | 4 | 0% |
| `search_remote_code` | 83 | 28 | 0 | 33.7% |
| `update_pr` | 78 | 8 | 0 | 10.3% |
| `delegate_readonly` | 51 | 0 | 0 | 0% |
| `launch_sub_agent` | 51 | 0 | 0 | 0% |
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
| `other` | 11,748 | 72.5% |
| `search` | 1,617 | 10% |
| `edit` | 1,475 | 9.1% |
| `open` | 727 | 4.5% |
| `verify` | 627 | 3.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 424 | 49.9% |
| `japanese` | 332 | 39.1% |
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

932 sessions.

**Ran to an end without a report:** 233 of 887 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,322,142,366 tokens** over 965 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 963 of 965 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,286,863 | 5,224,807 | 21,326,450 | 73,718,100 | 2,322,142,366 |
| messages per session | 113 | 276 | 482 | 731 | 133,298 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 368 | 39.5% |
| `engineer` | 293 | 31.4% |
| `atomaton` | 266 | 28.5% |
| `architect` | 4 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 23,209 | 490 | 368 | 2.1% |
| `read` | 16,990 | 123 | 11 | 0.7% |
| `grep` | 10,107 | 172 | 37 | 1.7% |
| `edit` | 5,351 | 111 | 0 | 2.1% |
| `fetch` | 1,839 | 140 | 0 | 7.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 942 | 35 | 0 | 3.7% |
| `get_issue_comments` | 939 | 1 | 11 | 0.1% |
| `get_pr` | 911 | 10 | 2 | 1.1% |
| `get_issue` | 892 | 15 | 7 | 1.7% |
| `load_skill` | 879 | 9 | 0 | 1% |
| `list` | 837 | 8 | 0 | 1% |
| `glob` | 682 | 1 | 1 | 0.1% |
| `check_merge_readiness` | 656 | 4 | 0 | 0.6% |
| `commit_and_push` | 597 | 33 | 0 | 5.5% |
| `get_branch` | 565 | 0 | 0 | 0% |
| `write` | 524 | 8 | 0 | 1.5% |
| `create_pr` | 470 | 89 | 0 | 18.9% |
| `get_pr_diff` | 401 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 362 | 0 | 0 | 0% |
| `request_close_issue` | 311 | 4 | 0 | 1.3% |
| `search_issues` | 308 | 0 | 3 | 0% |
| `merge_pr` | 260 | 0 | 0 | 0% |
| `search_code` | 224 | 0 | 2 | 0% |
| `list_pr_review_comments` | 221 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 149 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 124 | 40 | 0 | 32.3% |
| `create_sub_issue` | 110 | 3 | 0 | 2.7% |
| `update_pr` | 78 | 8 | 0 | 10.3% |
| `delegate_readonly` | 77 | 0 | 0 | 0% |
| `launch_sub_agent` | 76 | 2 | 0 | 2.6% |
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
| `other` | 17,319 | 74.6% |
| `search` | 2,100 | 9% |
| `edit` | 1,991 | 8.6% |
| `open` | 935 | 4% |
| `verify` | 864 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 424 | 38.9% |
| `japanese` | 332 | 30.5% |
| `project/conventions` | 241 | 22.1% |
| `writing/japanese` | 33 | 3% |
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

991 sessions.

**Ran to an end without a report:** 233 of 887 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 59 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,322,142,366 tokens** over 965 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 963 of 965 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,286,863 | 5,224,807 | 21,326,450 | 73,718,100 | 2,322,142,366 |
| messages per session | 108 | 269 | 482 | 731 | 133,558 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 375 | 37.8% |
| `engineer` | 330 | 33.3% |
| `atomaton` | 281 | 28.4% |
| `architect` | 4 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 23,209 | 490 | 368 | 2.1% |
| `read` | 16,990 | 123 | 11 | 0.7% |
| `grep` | 10,107 | 172 | 37 | 1.7% |
| `edit` | 5,351 | 111 | 0 | 2.1% |
| `fetch` | 1,839 | 140 | 0 | 7.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 942 | 35 | 0 | 3.7% |
| `get_issue_comments` | 939 | 1 | 11 | 0.1% |
| `get_pr` | 911 | 10 | 2 | 1.1% |
| `get_issue` | 892 | 15 | 7 | 1.7% |
| `load_skill` | 879 | 9 | 0 | 1% |
| `list` | 837 | 8 | 0 | 1% |
| `glob` | 682 | 1 | 1 | 0.1% |
| `check_merge_readiness` | 656 | 4 | 0 | 0.6% |
| `commit_and_push` | 597 | 33 | 0 | 5.5% |
| `get_branch` | 565 | 0 | 0 | 0% |
| `write` | 524 | 8 | 0 | 1.5% |
| `create_pr` | 470 | 89 | 0 | 18.9% |
| `get_pr_diff` | 401 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 362 | 0 | 0 | 0% |
| `request_close_issue` | 311 | 4 | 0 | 1.3% |
| `search_issues` | 308 | 0 | 3 | 0% |
| `merge_pr` | 260 | 0 | 0 | 0% |
| `search_code` | 224 | 0 | 2 | 0% |
| `list_pr_review_comments` | 221 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 149 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 124 | 40 | 0 | 32.3% |
| `create_sub_issue` | 110 | 3 | 0 | 2.7% |
| `update_pr` | 78 | 8 | 0 | 10.3% |
| `delegate_readonly` | 77 | 0 | 0 | 0% |
| `launch_sub_agent` | 76 | 2 | 0 | 2.6% |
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
| `other` | 17,319 | 74.6% |
| `search` | 2,100 | 9% |
| `edit` | 1,991 | 8.6% |
| `open` | 935 | 4% |
| `verify` | 864 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 424 | 38.9% |
| `japanese` | 332 | 30.5% |
| `project/conventions` | 241 | 22.1% |
| `writing/japanese` | 33 | 3% |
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
