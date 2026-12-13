# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-13.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 919 | 3.9% | 171 | 5,108 | 14 | 11.8 |
| Last 30 days | 2,017 | 5.9% | 197 | 5,108 | 14 | 12.5 |
| Last year | 2,716 | 6.2% | 221 | 10,246 | 14 | 13.9 |
| All time | 2,716 | 6.2% | 221 | 10,246 | 14 | 13.9 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,548 |
| `failed` | 133 |
| `stopped` | 32 |
| `context_limit` | 3 |

## Last 7 days

404 sessions.

**Ran to an end without a report:** 128 of 382 sessions whose last run the core recorded as `completed` — 33.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**913,893,934 tokens** over 403 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,230,830 | 4,527,281 | 22,942,755 | 35,882,108 | 913,893,934 |
| messages per session | 115 | 253 | 337 | 403 | 54,309 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 138 | 34.2% |
| `reviewer` | 137 | 33.9% |
| `atomaton` | 123 | 30.4% |
| `architect` | 5 | 1.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,779 | 222 | 133 | 2.1% |
| `read` | 6,970 | 46 | 2 | 0.7% |
| `grep` | 3,420 | 28 | 6 | 0.8% |
| `edit` | 1,822 | 43 | 0 | 2.4% |
| `load_skill` | 450 | 0 | 0 | 0% |
| `get_check_runs` | 374 | 18 | 0 | 4.8% |
| `fetch` | 359 | 32 | 0 | 8.9% |
| `get_pr` | 357 | 0 | 0 | 0% |
| `get_issue_comments` | 337 | 0 | 0 | 0% |
| `check_merge_readiness` | 313 | 5 | 0 | 1.6% |
| `get_issue` | 281 | 0 | 0 | 0% |
| `commit_and_push` | 274 | 17 | 0 | 6.2% |
| `get_pr_diff` | 208 | 0 | 0 | 0% |
| `get_branch` | 193 | 4 | 0 | 2.1% |
| `write` | 188 | 4 | 0 | 2.1% |
| `create_pr` | 178 | 13 | 0 | 7.3% |
| `get_pr_reviews` | 170 | 0 | 0 | 0% |
| `request_close_issue` | 130 | 3 | 0 | 2.3% |
| `glob` | 129 | 0 | 1 | 0% |
| `merge_pr` | 128 | 2 | 0 | 1.6% |
| `list` | 125 | 0 | 0 | 0% |
| `search_code` | 101 | 0 | 0 | 0% |
| `list_pr_review_comments` | 97 | 0 | 0 | 0% |
| `search_issues` | 96 | 0 | 0 | 0% |
| `update_pr` | 93 | 7 | 0 | 7.5% |
| `create_sub_issue` | 55 | 0 | 0 | 0% |
| `list_prs` | 29 | 0 | 0 | 0% |
| `launch_sub_agent` | 27 | 0 | 0 | 0% |
| `merge_base_into_branch` | 27 | 2 | 0 | 7.4% |
| `search_remote_code` | 26 | 4 | 0 | 15.4% |
| `delegate` | 23 | 0 | 0 | 0% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `publish_draft` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,834 | 72.7% |
| `edit` | 1,102 | 10.2% |
| `search` | 959 | 8.9% |
| `open` | 447 | 4.1% |
| `verify` | 437 | 4.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 249 | 55.3% |
| `japanese` | 187 | 41.6% |
| `invariant-shape` | 7 | 1.6% |
| `web-search` | 4 | 0.9% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

897 sessions.

**Ran to an end without a report:** 264 of 860 sessions whose last run the core recorded as `completed` — 30.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,900,433,456 tokens** over 882 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 880 of 882 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,229,009 | 4,879,775 | 13,863,651 | 35,882,108 | 1,900,433,456 |
| messages per session | 114 | 252 | 394 | 598 | 120,817 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 340 | 37.9% |
| `engineer` | 292 | 32.6% |
| `atomaton` | 255 | 28.4% |
| `architect` | 8 | 0.9% |
| `designer` | 2 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 22,526 | 473 | 328 | 2.1% |
| `read` | 15,755 | 115 | 11 | 0.7% |
| `grep` | 8,266 | 87 | 21 | 1.1% |
| `edit` | 4,329 | 104 | 0 | 2.4% |
| `fetch` | 1,273 | 108 | 0 | 8.5% |
| `load_skill` | 1,106 | 0 | 0 | 0% |
| `get_check_runs` | 874 | 34 | 0 | 3.9% |
| `get_pr` | 837 | 1 | 2 | 0.1% |
| `get_issue_comments` | 815 | 1 | 1 | 0.1% |
| `check_merge_readiness` | 697 | 9 | 0 | 1.3% |
| `get_issue` | 695 | 1 | 2 | 0.1% |
| `commit_and_push` | 601 | 35 | 0 | 5.8% |
| `list` | 576 | 5 | 0 | 0.9% |
| `glob` | 498 | 0 | 1 | 0% |
| `get_branch` | 484 | 4 | 0 | 0.8% |
| `write` | 451 | 8 | 0 | 1.8% |
| `create_pr` | 433 | 52 | 0 | 12% |
| `get_pr_diff` | 405 | 0 | 0 | 0% |
| `get_pr_reviews` | 399 | 0 | 0 | 0% |
| `request_close_issue` | 302 | 4 | 0 | 1.3% |
| `merge_pr` | 280 | 2 | 0 | 0.7% |
| `search_issues` | 246 | 0 | 0 | 0% |
| `search_code` | 235 | 0 | 2 | 0% |
| `list_pr_review_comments` | 228 | 0 | 0 | 0% |
| `update_pr` | 148 | 11 | 0 | 7.4% |
| `create_sub_issue` | 114 | 3 | 0 | 2.6% |
| `list_prs` | 107 | 0 | 4 | 0% |
| `search_remote_code` | 101 | 30 | 0 | 29.7% |
| `merge_base_into_branch` | 70 | 4 | 0 | 5.7% |
| `launch_sub_agent` | 63 | 0 | 0 | 0% |
| `delegate_readonly` | 53 | 0 | 0 | 0% |
| `create_root_issue` | 46 | 1 | 0 | 2.2% |
| `delegate` | 43 | 1 | 0 | 2.3% |
| `sync_branch` | 31 | 10 | 0 | 32.3% |
| `delegate_large` | 28 | 2 | 0 | 7.1% |
| `list_issues` | 27 | 2 | 0 | 7.4% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 17 | 0 | 0 | 0% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
| `publish_draft` | 15 | 5 | 0 | 33.3% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 16,678 | 74% |
| `edit` | 2,172 | 9.6% |
| `search` | 1,981 | 8.8% |
| `open` | 851 | 3.8% |
| `verify` | 844 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 563 | 50.9% |
| `japanese` | 446 | 40.3% |
| `project/conventions` | 34 | 3.1% |
| `writing/japanese` | 26 | 2.4% |
| `web-search` | 12 | 1.1% |
| `invariant-shape` | 10 | 0.9% |
| `research/web-search` | 5 | 0.5% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `visual-design` | 2 | 0.2% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |

## Last year

1,168 sessions.

**Ran to an end without a report:** 316 of 1,121 sessions whose last run the core recorded as `completed` — 28.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,874,052,362 tokens** over 1,232 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,230 of 1,232 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,244,771 | 5,067,507 | 20,308,488 | 73,718,100 | 2,874,052,362 |
| messages per session | 115 | 275 | 459 | 731 | 166,053 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 449 | 38.4% |
| `engineer` | 380 | 32.5% |
| `atomaton` | 329 | 28.2% |
| `architect` | 8 | 0.7% |
| `designer` | 2 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 29,797 | 621 | 437 | 2.1% |
| `read` | 21,076 | 143 | 11 | 0.7% |
| `grep` | 12,188 | 190 | 38 | 1.6% |
| `edit` | 6,380 | 138 | 0 | 2.2% |
| `fetch` | 2,037 | 164 | 0 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,182 | 46 | 0 | 3.9% |
| `get_pr` | 1,148 | 10 | 2 | 0.9% |
| `load_skill` | 1,141 | 9 | 0 | 0.8% |
| `get_issue_comments` | 1,138 | 1 | 11 | 0.1% |
| `get_issue` | 1,032 | 15 | 7 | 1.5% |
| `list` | 900 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 883 | 9 | 0 | 1% |
| `commit_and_push` | 776 | 44 | 0 | 5.7% |
| `glob` | 759 | 1 | 2 | 0.1% |
| `get_branch` | 672 | 4 | 0 | 0.6% |
| `write` | 633 | 10 | 0 | 1.6% |
| `create_pr` | 583 | 99 | 0 | 17% |
| `get_pr_diff` | 529 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 467 | 0 | 0 | 0% |
| `request_close_issue` | 395 | 5 | 0 | 1.3% |
| `search_issues` | 371 | 0 | 3 | 0% |
| `merge_pr` | 341 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 280 | 0 | 0 | 0% |
| `search_code` | 275 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 166 | 0 | 4 | 0% |
| `update_pr` | 148 | 11 | 0 | 7.4% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 142 | 42 | 0 | 29.6% |
| `create_sub_issue` | 134 | 3 | 0 | 2.2% |
| `launch_sub_agent` | 88 | 2 | 0 | 2.3% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 74 | 4 | 0 | 5.4% |
| `delegate` | 71 | 1 | 0 | 1.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 46 | 17 | 0 | 37% |
| `list_issues` | 43 | 2 | 0 | 4.7% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `publish_draft` | 19 | 5 | 0 | 26.3% |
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
| `other` | 22,422 | 75.2% |
| `edit` | 2,719 | 9.1% |
| `search` | 2,485 | 8.3% |
| `open` | 1,090 | 3.7% |
| `verify` | 1,081 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 563 | 41.7% |
| `japanese` | 446 | 33% |
| `project/conventions` | 241 | 17.8% |
| `writing/japanese` | 33 | 2.4% |
| `web-search` | 12 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.7% |
| `invariant-shape` | 10 | 0.7% |
| `research/web-search` | 10 | 0.7% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.1% |
| `visual-design` | 2 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |

## All time

1,258 sessions.

**Ran to an end without a report:** 316 of 1,121 sessions whose last run the core recorded as `completed` — 28.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 90 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,874,052,362 tokens** over 1,232 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,230 of 1,232 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,244,771 | 5,067,507 | 20,308,488 | 73,718,100 | 2,874,052,362 |
| messages per session | 109 | 268 | 458 | 731 | 166,455 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 458 | 36.4% |
| `engineer` | 441 | 35.1% |
| `atomaton` | 349 | 27.7% |
| `architect` | 8 | 0.6% |
| `designer` | 2 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 29,797 | 621 | 437 | 2.1% |
| `read` | 21,076 | 143 | 11 | 0.7% |
| `grep` | 12,188 | 190 | 38 | 1.6% |
| `edit` | 6,380 | 138 | 0 | 2.2% |
| `fetch` | 2,037 | 164 | 0 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,182 | 46 | 0 | 3.9% |
| `get_pr` | 1,148 | 10 | 2 | 0.9% |
| `load_skill` | 1,141 | 9 | 0 | 0.8% |
| `get_issue_comments` | 1,138 | 1 | 11 | 0.1% |
| `get_issue` | 1,032 | 15 | 7 | 1.5% |
| `list` | 900 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 883 | 9 | 0 | 1% |
| `commit_and_push` | 776 | 44 | 0 | 5.7% |
| `glob` | 759 | 1 | 2 | 0.1% |
| `get_branch` | 672 | 4 | 0 | 0.6% |
| `write` | 633 | 10 | 0 | 1.6% |
| `create_pr` | 583 | 99 | 0 | 17% |
| `get_pr_diff` | 529 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 467 | 0 | 0 | 0% |
| `request_close_issue` | 395 | 5 | 0 | 1.3% |
| `search_issues` | 371 | 0 | 3 | 0% |
| `merge_pr` | 341 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 280 | 0 | 0 | 0% |
| `search_code` | 275 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 166 | 0 | 4 | 0% |
| `update_pr` | 148 | 11 | 0 | 7.4% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 142 | 42 | 0 | 29.6% |
| `create_sub_issue` | 134 | 3 | 0 | 2.2% |
| `launch_sub_agent` | 88 | 2 | 0 | 2.3% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 74 | 4 | 0 | 5.4% |
| `delegate` | 71 | 1 | 0 | 1.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 46 | 17 | 0 | 37% |
| `list_issues` | 43 | 2 | 0 | 4.7% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `publish_draft` | 19 | 5 | 0 | 26.3% |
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
| `other` | 22,422 | 75.2% |
| `edit` | 2,719 | 9.1% |
| `search` | 2,485 | 8.3% |
| `open` | 1,090 | 3.7% |
| `verify` | 1,081 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 563 | 41.7% |
| `japanese` | 446 | 33% |
| `project/conventions` | 241 | 17.8% |
| `writing/japanese` | 33 | 2.4% |
| `web-search` | 12 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.7% |
| `invariant-shape` | 10 | 0.7% |
| `research/web-search` | 10 | 0.7% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.1% |
| `visual-design` | 2 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-13 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-13 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-13 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
