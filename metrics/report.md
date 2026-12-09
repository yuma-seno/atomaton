# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-09.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 840 | 6.1% | 251 | 4,828 | 16 | 14.0 |
| Last 30 days | 1,511 | 8.5% | 220 | 5,064 | 14 | 13.3 |
| Last year | 2,181 | 7.4% | 240 | 10,246 | 14 | 14.9 |
| All time | 2,181 | 7.4% | 240 | 10,246 | 14 | 14.9 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,019 |
| `failed` | 128 |
| `stopped` | 31 |
| `context_limit` | 3 |

## Last 7 days

406 sessions.

**Ran to an end without a report:** 111 of 377 sessions whose last run the core recorded as `completed` — 29.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**880,639,269 tokens** over 368 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,496,867 | 5,062,615 | 21,326,450 | 35,882,108 | 880,639,269 |
| messages per session | 112 | 252 | 403 | 598 | 55,076 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 150 | 36.9% |
| `atomaton` | 131 | 32.3% |
| `engineer` | 121 | 29.8% |
| `architect` | 4 | 1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,930 | 205 | 163 | 2.1% |
| `read` | 7,698 | 67 | 10 | 0.9% |
| `grep` | 3,507 | 35 | 12 | 1% |
| `edit` | 2,104 | 47 | 0 | 2.2% |
| `load_skill` | 499 | 0 | 0 | 0% |
| `fetch` | 412 | 21 | 0 | 5.1% |
| `get_check_runs` | 387 | 15 | 0 | 3.9% |
| `get_issue_comments` | 385 | 1 | 1 | 0.3% |
| `get_pr` | 352 | 0 | 2 | 0% |
| `get_issue` | 339 | 0 | 2 | 0% |
| `check_merge_readiness` | 306 | 4 | 0 | 1.3% |
| `get_branch` | 251 | 0 | 0 | 0% |
| `list` | 248 | 0 | 0 | 0% |
| `commit_and_push` | 246 | 12 | 0 | 4.9% |
| `glob` | 201 | 0 | 0 | 0% |
| `write` | 196 | 2 | 0 | 1% |
| `get_pr_diff` | 194 | 0 | 0 | 0% |
| `get_pr_reviews` | 176 | 0 | 0 | 0% |
| `create_pr` | 169 | 10 | 0 | 5.9% |
| `merge_pr` | 127 | 0 | 0 | 0% |
| `request_close_issue` | 125 | 2 | 0 | 1.6% |
| `search_issues` | 121 | 0 | 0 | 0% |
| `list_pr_review_comments` | 97 | 0 | 0 | 0% |
| `search_code` | 90 | 0 | 2 | 0% |
| `update_pr` | 81 | 7 | 0 | 8.6% |
| `create_sub_issue` | 63 | 3 | 0 | 4.8% |
| `list_prs` | 49 | 0 | 4 | 0% |
| `merge_base_into_branch` | 36 | 0 | 0 | 0% |
| `launch_sub_agent` | 35 | 0 | 0 | 0% |
| `search_remote_code` | 35 | 6 | 0 | 17.1% |
| `delegate` | 23 | 1 | 0 | 4.3% |
| `delegate_readonly` | 18 | 0 | 0 | 0% |
| `list_issues` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 5 | 0 | 31.3% |
| `delegate_large` | 15 | 1 | 0 | 6.7% |
| `create_root_issue` | 14 | 1 | 0 | 7.1% |
| `publish_draft` | 6 | 5 | 0 | 83.3% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,060 | 71.1% |
| `search` | 1,113 | 11.2% |
| `edit` | 818 | 8.2% |
| `verify` | 472 | 4.8% |
| `open` | 467 | 4.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 280 | 56.1% |
| `japanese` | 207 | 41.5% |
| `invariant-shape` | 5 | 1% |
| `web-search` | 3 | 0.6% |
| `pipeline-setup` | 2 | 0.4% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |

## Last 30 days

675 sessions.

**Ran to an end without a report:** 189 of 639 sessions whose last run the core recorded as `completed` — 29.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,408,680,170 tokens** over 643 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 641 of 643 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,401 | 4,889,268 | 12,578,255 | 35,882,108 | 1,408,680,170 |
| messages per session | 112 | 252 | 398 | 598 | 91,007 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 264 | 39.1% |
| `engineer` | 211 | 31.3% |
| `atomaton` | 194 | 28.7% |
| `architect` | 5 | 0.7% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 16,594 | 359 | 268 | 2.2% |
| `read` | 12,020 | 95 | 11 | 0.8% |
| `grep` | 6,345 | 71 | 20 | 1.1% |
| `edit` | 3,365 | 80 | 0 | 2.4% |
| `fetch` | 1,089 | 84 | 0 | 7.7% |
| `load_skill` | 863 | 0 | 0 | 0% |
| `get_check_runs` | 653 | 24 | 0 | 3.7% |
| `get_issue_comments` | 633 | 1 | 1 | 0.2% |
| `get_pr` | 626 | 1 | 2 | 0.2% |
| `get_issue` | 562 | 1 | 2 | 0.2% |
| `list` | 514 | 5 | 0 | 1% |
| `check_merge_readiness` | 501 | 4 | 0 | 0.8% |
| `commit_and_push` | 438 | 24 | 0 | 5.5% |
| `glob` | 423 | 0 | 0 | 0% |
| `get_branch` | 384 | 0 | 0 | 0% |
| `write` | 359 | 6 | 0 | 1.7% |
| `create_pr` | 328 | 44 | 0 | 13.4% |
| `get_pr_reviews` | 301 | 0 | 0 | 0% |
| `get_pr_diff` | 295 | 0 | 0 | 0% |
| `request_close_issue` | 227 | 3 | 0 | 1.3% |
| `merge_pr` | 207 | 0 | 0 | 0% |
| `search_issues` | 185 | 0 | 0 | 0% |
| `search_code` | 184 | 0 | 2 | 0% |
| `list_pr_review_comments` | 171 | 0 | 0 | 0% |
| `create_sub_issue` | 90 | 3 | 0 | 3.3% |
| `list_prs` | 90 | 0 | 4 | 0% |
| `search_remote_code` | 89 | 28 | 0 | 31.5% |
| `update_pr` | 88 | 8 | 0 | 9.1% |
| `delegate_readonly` | 51 | 0 | 0 | 0% |
| `launch_sub_agent` | 51 | 0 | 0 | 0% |
| `merge_base_into_branch` | 51 | 2 | 0 | 3.9% |
| `create_root_issue` | 39 | 1 | 0 | 2.6% |
| `delegate` | 32 | 1 | 0 | 3.1% |
| `sync_branch` | 25 | 7 | 0 | 28% |
| `delegate_large` | 23 | 1 | 0 | 4.3% |
| `list_issues` | 23 | 2 | 0 | 8.7% |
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
| `other` | 12,079 | 72.8% |
| `search` | 1,638 | 9.9% |
| `edit` | 1,508 | 9.1% |
| `open` | 728 | 4.4% |
| `verify` | 641 | 3.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 431 | 49.9% |
| `japanese` | 342 | 39.6% |
| `project/conventions` | 35 | 4.1% |
| `writing/japanese` | 27 | 3.1% |
| `web-search` | 9 | 1% |
| `invariant-shape` | 5 | 0.6% |
| `research/web-search` | 5 | 0.6% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

945 sessions.

**Ran to an end without a report:** 241 of 899 sessions whose last run the core recorded as `completed` — 26.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,375,849,800 tokens** over 989 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 987 of 989 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,291,903 | 5,224,807 | 21,326,450 | 73,718,100 | 2,375,849,800 |
| messages per session | 115 | 279 | 482 | 731 | 135,909 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 373 | 39.5% |
| `engineer` | 298 | 31.5% |
| `atomaton` | 268 | 28.4% |
| `architect` | 5 | 0.5% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 23,738 | 504 | 376 | 2.1% |
| `read` | 17,332 | 123 | 11 | 0.7% |
| `grep` | 10,267 | 174 | 37 | 1.7% |
| `edit` | 5,404 | 114 | 0 | 2.1% |
| `fetch` | 1,849 | 140 | 0 | 7.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 960 | 36 | 0 | 3.8% |
| `get_issue_comments` | 956 | 1 | 11 | 0.1% |
| `get_pr` | 935 | 10 | 2 | 1.1% |
| `get_issue` | 898 | 15 | 7 | 1.7% |
| `load_skill` | 896 | 9 | 0 | 1% |
| `list` | 838 | 8 | 0 | 1% |
| `check_merge_readiness` | 687 | 4 | 0 | 0.6% |
| `glob` | 684 | 1 | 1 | 0.1% |
| `commit_and_push` | 611 | 33 | 0 | 5.4% |
| `get_branch` | 572 | 0 | 0 | 0% |
| `write` | 538 | 8 | 0 | 1.5% |
| `create_pr` | 476 | 90 | 0 | 18.9% |
| `get_pr_diff` | 419 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 369 | 0 | 0 | 0% |
| `request_close_issue` | 319 | 4 | 0 | 1.3% |
| `search_issues` | 310 | 0 | 3 | 0% |
| `merge_pr` | 268 | 0 | 0 | 0% |
| `search_code` | 224 | 0 | 2 | 0% |
| `list_pr_review_comments` | 223 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 149 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 130 | 40 | 0 | 30.8% |
| `create_sub_issue` | 110 | 3 | 0 | 2.7% |
| `update_pr` | 88 | 8 | 0 | 9.1% |
| `delegate_readonly` | 77 | 0 | 0 | 0% |
| `launch_sub_agent` | 76 | 2 | 0 | 2.6% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate` | 60 | 1 | 0 | 1.7% |
| `merge_base_into_branch` | 55 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 40 | 14 | 0 | 35% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `delegate_large` | 30 | 1 | 0 | 3.3% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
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
| `other` | 17,761 | 74.8% |
| `search` | 2,121 | 8.9% |
| `edit` | 2,042 | 8.6% |
| `open` | 936 | 3.9% |
| `verify` | 878 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 431 | 39% |
| `japanese` | 342 | 30.9% |
| `project/conventions` | 241 | 21.8% |
| `writing/japanese` | 33 | 3% |
| `delivery/pipeline-setup` | 10 | 0.9% |
| `research/web-search` | 10 | 0.9% |
| `web-search` | 9 | 0.8% |
| `engineering/environment` | 7 | 0.6% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `invariant-shape` | 5 | 0.5% |
| `docs/customer-doc` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

1,006 sessions.

**Ran to an end without a report:** 241 of 899 sessions whose last run the core recorded as `completed` — 26.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 61 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,375,849,800 tokens** over 989 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 987 of 989 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,291,903 | 5,224,807 | 21,326,450 | 73,718,100 | 2,375,849,800 |
| messages per session | 110 | 274 | 463 | 731 | 136,177 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 380 | 37.8% |
| `engineer` | 337 | 33.5% |
| `atomaton` | 283 | 28.1% |
| `architect` | 5 | 0.5% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 23,738 | 504 | 376 | 2.1% |
| `read` | 17,332 | 123 | 11 | 0.7% |
| `grep` | 10,267 | 174 | 37 | 1.7% |
| `edit` | 5,404 | 114 | 0 | 2.1% |
| `fetch` | 1,849 | 140 | 0 | 7.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 960 | 36 | 0 | 3.8% |
| `get_issue_comments` | 956 | 1 | 11 | 0.1% |
| `get_pr` | 935 | 10 | 2 | 1.1% |
| `get_issue` | 898 | 15 | 7 | 1.7% |
| `load_skill` | 896 | 9 | 0 | 1% |
| `list` | 838 | 8 | 0 | 1% |
| `check_merge_readiness` | 687 | 4 | 0 | 0.6% |
| `glob` | 684 | 1 | 1 | 0.1% |
| `commit_and_push` | 611 | 33 | 0 | 5.4% |
| `get_branch` | 572 | 0 | 0 | 0% |
| `write` | 538 | 8 | 0 | 1.5% |
| `create_pr` | 476 | 90 | 0 | 18.9% |
| `get_pr_diff` | 419 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 369 | 0 | 0 | 0% |
| `request_close_issue` | 319 | 4 | 0 | 1.3% |
| `search_issues` | 310 | 0 | 3 | 0% |
| `merge_pr` | 268 | 0 | 0 | 0% |
| `search_code` | 224 | 0 | 2 | 0% |
| `list_pr_review_comments` | 223 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 149 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 130 | 40 | 0 | 30.8% |
| `create_sub_issue` | 110 | 3 | 0 | 2.7% |
| `update_pr` | 88 | 8 | 0 | 9.1% |
| `delegate_readonly` | 77 | 0 | 0 | 0% |
| `launch_sub_agent` | 76 | 2 | 0 | 2.6% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate` | 60 | 1 | 0 | 1.7% |
| `merge_base_into_branch` | 55 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 40 | 14 | 0 | 35% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `delegate_large` | 30 | 1 | 0 | 3.3% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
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
| `other` | 17,761 | 74.8% |
| `search` | 2,121 | 8.9% |
| `edit` | 2,042 | 8.6% |
| `open` | 936 | 3.9% |
| `verify` | 878 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 431 | 39% |
| `japanese` | 342 | 30.9% |
| `project/conventions` | 241 | 21.8% |
| `writing/japanese` | 33 | 3% |
| `delivery/pipeline-setup` | 10 | 0.9% |
| `research/web-search` | 10 | 0.9% |
| `web-search` | 9 | 0.8% |
| `engineering/environment` | 7 | 0.6% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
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
| 2026-12-09 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-09 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
