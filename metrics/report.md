# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-11.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 837 | 4.8% | 177 | 5,108 | 14 | 12.2 |
| Last 30 days | 1,858 | 7.2% | 208 | 5,108 | 14 | 13.0 |
| Last year | 2,528 | 6.6% | 231 | 10,246 | 14 | 14.3 |
| All time | 2,528 | 6.6% | 231 | 10,246 | 14 | 14.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,361 |
| `failed` | 132 |
| `stopped` | 32 |
| `context_limit` | 3 |

## Last 7 days

378 sessions.

**Ran to an end without a report:** 111 of 354 sessions whose last run the core recorded as `completed` — 31.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**857,168,142 tokens** over 370 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,309,718 | 5,020,062 | 21,326,450 | 35,882,108 | 857,168,142 |
| messages per session | 116 | 247 | 340 | 403 | 50,644 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 131 | 34.7% |
| `engineer` | 127 | 33.6% |
| `atomaton` | 115 | 30.4% |
| `architect` | 5 | 1.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,734 | 202 | 136 | 2.1% |
| `read` | 6,652 | 45 | 2 | 0.7% |
| `grep` | 3,184 | 20 | 7 | 0.6% |
| `edit` | 1,762 | 52 | 0 | 3% |
| `load_skill` | 441 | 0 | 0 | 0% |
| `get_check_runs` | 364 | 17 | 0 | 4.7% |
| `get_pr` | 340 | 0 | 0 | 0% |
| `get_issue_comments` | 333 | 0 | 0 | 0% |
| `fetch` | 306 | 20 | 0 | 6.5% |
| `check_merge_readiness` | 290 | 4 | 0 | 1.4% |
| `get_issue` | 259 | 0 | 0 | 0% |
| `commit_and_push` | 257 | 17 | 0 | 6.6% |
| `get_pr_diff` | 201 | 0 | 0 | 0% |
| `get_branch` | 200 | 4 | 0 | 2% |
| `write` | 179 | 3 | 0 | 1.7% |
| `create_pr` | 166 | 14 | 0 | 8.4% |
| `get_pr_reviews` | 161 | 0 | 0 | 0% |
| `glob` | 126 | 0 | 1 | 0% |
| `merge_pr` | 119 | 2 | 0 | 1.7% |
| `request_close_issue` | 118 | 2 | 0 | 1.7% |
| `list` | 117 | 0 | 0 | 0% |
| `list_pr_review_comments` | 93 | 0 | 0 | 0% |
| `update_pr` | 91 | 9 | 0 | 9.9% |
| `search_code` | 87 | 0 | 0 | 0% |
| `search_issues` | 86 | 0 | 0 | 0% |
| `create_sub_issue` | 57 | 0 | 0 | 0% |
| `list_prs` | 32 | 0 | 0 | 0% |
| `launch_sub_agent` | 28 | 0 | 0 | 0% |
| `merge_base_into_branch` | 27 | 2 | 0 | 7.4% |
| `delegate` | 19 | 0 | 0 | 0% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `search_remote_code` | 16 | 3 | 0 | 18.8% |
| `sync_branch` | 15 | 7 | 0 | 46.7% |
| `delegate_readonly` | 12 | 0 | 0 | 0% |
| `create_root_issue` | 10 | 0 | 0 | 0% |
| `list_issues` | 6 | 1 | 0 | 16.7% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,027 | 72.2% |
| `edit` | 989 | 10.2% |
| `search` | 868 | 8.9% |
| `verify` | 432 | 4.4% |
| `open` | 418 | 4.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 244 | 55.3% |
| `japanese` | 185 | 42% |
| `invariant-shape` | 6 | 1.4% |
| `web-search` | 4 | 0.9% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |

## Last 30 days

822 sessions.

**Ran to an end without a report:** 238 of 785 sessions whose last run the core recorded as `completed` — 30.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,734,326,303 tokens** over 799 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 797 of 799 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,253,691 | 4,970,453 | 12,751,838 | 35,882,108 | 1,734,326,303 |
| messages per session | 115 | 252 | 394 | 598 | 111,176 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 314 | 38.2% |
| `engineer` | 268 | 32.6% |
| `atomaton` | 232 | 28.2% |
| `architect` | 7 | 0.9% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 20,682 | 439 | 316 | 2.1% |
| `read` | 14,541 | 107 | 11 | 0.7% |
| `grep` | 7,599 | 78 | 21 | 1% |
| `edit` | 3,972 | 96 | 0 | 2.4% |
| `fetch` | 1,206 | 95 | 0 | 7.9% |
| `load_skill` | 1,032 | 0 | 0 | 0% |
| `get_check_runs` | 805 | 31 | 0 | 3.9% |
| `get_pr` | 770 | 1 | 2 | 0.1% |
| `get_issue_comments` | 750 | 1 | 1 | 0.1% |
| `get_issue` | 643 | 1 | 2 | 0.2% |
| `check_merge_readiness` | 633 | 8 | 0 | 1.3% |
| `list` | 557 | 5 | 0 | 0.9% |
| `commit_and_push` | 556 | 34 | 0 | 6.1% |
| `glob` | 469 | 0 | 1 | 0% |
| `get_branch` | 462 | 4 | 0 | 0.9% |
| `write` | 432 | 7 | 0 | 1.6% |
| `create_pr` | 405 | 53 | 0 | 13.1% |
| `get_pr_diff` | 373 | 0 | 0 | 0% |
| `get_pr_reviews` | 366 | 0 | 0 | 0% |
| `request_close_issue` | 277 | 3 | 0 | 1.1% |
| `merge_pr` | 256 | 2 | 0 | 0.8% |
| `search_issues` | 234 | 0 | 0 | 0% |
| `search_code` | 214 | 0 | 2 | 0% |
| `list_pr_review_comments` | 208 | 0 | 0 | 0% |
| `update_pr` | 132 | 11 | 0 | 8.3% |
| `create_sub_issue` | 108 | 3 | 0 | 2.8% |
| `list_prs` | 104 | 0 | 4 | 0% |
| `search_remote_code` | 91 | 29 | 0 | 31.9% |
| `merge_base_into_branch` | 66 | 4 | 0 | 6.1% |
| `launch_sub_agent` | 59 | 0 | 0 | 0% |
| `delegate_readonly` | 53 | 0 | 0 | 0% |
| `create_root_issue` | 46 | 1 | 0 | 2.2% |
| `delegate` | 39 | 1 | 0 | 2.6% |
| `sync_branch` | 31 | 10 | 0 | 32.3% |
| `delegate_large` | 28 | 2 | 0 | 7.1% |
| `list_issues` | 23 | 2 | 0 | 8.7% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 17 | 0 | 0 | 0% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 15,248 | 73.7% |
| `edit` | 1,997 | 9.7% |
| `search` | 1,831 | 8.9% |
| `open` | 806 | 3.9% |
| `verify` | 800 | 3.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 519 | 50.3% |
| `japanese` | 416 | 40.3% |
| `project/conventions` | 35 | 3.4% |
| `writing/japanese` | 27 | 2.6% |
| `web-search` | 12 | 1.2% |
| `invariant-shape` | 9 | 0.9% |
| `research/web-search` | 5 | 0.5% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

1,092 sessions.

**Ran to an end without a report:** 290 of 1,045 sessions whose last run the core recorded as `completed` — 27.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,701,495,933 tokens** over 1,145 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,143 of 1,145 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,073 | 5,175,119 | 17,629,142 | 73,718,100 | 2,701,495,933 |
| messages per session | 116 | 275 | 463 | 731 | 156,078 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 423 | 38.7% |
| `engineer` | 355 | 32.5% |
| `atomaton` | 306 | 28% |
| `architect` | 7 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 27,826 | 584 | 424 | 2.1% |
| `read` | 19,853 | 135 | 11 | 0.7% |
| `grep` | 11,521 | 181 | 38 | 1.6% |
| `edit` | 6,011 | 130 | 0 | 2.2% |
| `fetch` | 1,966 | 151 | 0 | 7.7% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,112 | 43 | 0 | 3.9% |
| `get_pr` | 1,079 | 10 | 2 | 0.9% |
| `get_issue_comments` | 1,073 | 1 | 11 | 0.1% |
| `load_skill` | 1,065 | 9 | 0 | 0.8% |
| `get_issue` | 979 | 15 | 7 | 1.5% |
| `list` | 881 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 819 | 8 | 0 | 1% |
| `glob` | 730 | 1 | 2 | 0.1% |
| `commit_and_push` | 729 | 43 | 0 | 5.9% |
| `get_branch` | 650 | 4 | 0 | 0.6% |
| `write` | 611 | 9 | 0 | 1.5% |
| `create_pr` | 553 | 99 | 0 | 17.9% |
| `get_pr_diff` | 497 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 434 | 0 | 0 | 0% |
| `request_close_issue` | 369 | 4 | 0 | 1.1% |
| `search_issues` | 359 | 0 | 3 | 0% |
| `merge_pr` | 317 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 260 | 0 | 0 | 0% |
| `search_code` | 254 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 163 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 132 | 41 | 0 | 31.1% |
| `update_pr` | 132 | 11 | 0 | 8.3% |
| `create_sub_issue` | 128 | 3 | 0 | 2.3% |
| `launch_sub_agent` | 84 | 2 | 0 | 2.4% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 70 | 4 | 0 | 5.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate` | 67 | 1 | 0 | 1.5% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 46 | 17 | 0 | 37% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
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
| `other` | 20,930 | 75.2% |
| `edit` | 2,531 | 9.1% |
| `search` | 2,314 | 8.3% |
| `verify` | 1,037 | 3.7% |
| `open` | 1,014 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 519 | 40.7% |
| `japanese` | 416 | 32.6% |
| `project/conventions` | 241 | 18.9% |
| `writing/japanese` | 33 | 2.6% |
| `web-search` | 12 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.8% |
| `research/web-search` | 10 | 0.8% |
| `invariant-shape` | 9 | 0.7% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

1,174 sessions.

**Ran to an end without a report:** 290 of 1,045 sessions whose last run the core recorded as `completed` — 27.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 82 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,701,495,933 tokens** over 1,145 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,143 of 1,145 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,073 | 5,175,119 | 17,629,142 | 73,718,100 | 2,701,495,933 |
| messages per session | 110 | 268 | 459 | 731 | 156,440 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 432 | 36.8% |
| `engineer` | 410 | 34.9% |
| `atomaton` | 324 | 27.6% |
| `architect` | 7 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 27,826 | 584 | 424 | 2.1% |
| `read` | 19,853 | 135 | 11 | 0.7% |
| `grep` | 11,521 | 181 | 38 | 1.6% |
| `edit` | 6,011 | 130 | 0 | 2.2% |
| `fetch` | 1,966 | 151 | 0 | 7.7% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,112 | 43 | 0 | 3.9% |
| `get_pr` | 1,079 | 10 | 2 | 0.9% |
| `get_issue_comments` | 1,073 | 1 | 11 | 0.1% |
| `load_skill` | 1,065 | 9 | 0 | 0.8% |
| `get_issue` | 979 | 15 | 7 | 1.5% |
| `list` | 881 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 819 | 8 | 0 | 1% |
| `glob` | 730 | 1 | 2 | 0.1% |
| `commit_and_push` | 729 | 43 | 0 | 5.9% |
| `get_branch` | 650 | 4 | 0 | 0.6% |
| `write` | 611 | 9 | 0 | 1.5% |
| `create_pr` | 553 | 99 | 0 | 17.9% |
| `get_pr_diff` | 497 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 434 | 0 | 0 | 0% |
| `request_close_issue` | 369 | 4 | 0 | 1.1% |
| `search_issues` | 359 | 0 | 3 | 0% |
| `merge_pr` | 317 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 260 | 0 | 0 | 0% |
| `search_code` | 254 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 163 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 132 | 41 | 0 | 31.1% |
| `update_pr` | 132 | 11 | 0 | 8.3% |
| `create_sub_issue` | 128 | 3 | 0 | 2.3% |
| `launch_sub_agent` | 84 | 2 | 0 | 2.4% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 70 | 4 | 0 | 5.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate` | 67 | 1 | 0 | 1.5% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 46 | 17 | 0 | 37% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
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
| `other` | 20,930 | 75.2% |
| `edit` | 2,531 | 9.1% |
| `search` | 2,314 | 8.3% |
| `verify` | 1,037 | 3.7% |
| `open` | 1,014 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 519 | 40.7% |
| `japanese` | 416 | 32.6% |
| `project/conventions` | 241 | 18.9% |
| `writing/japanese` | 33 | 2.6% |
| `web-search` | 12 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.8% |
| `research/web-search` | 10 | 0.8% |
| `invariant-shape` | 9 | 0.7% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-11 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-11 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-11 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
