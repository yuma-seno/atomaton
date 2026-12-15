# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-15.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,125 | 2% | 160 | 5,108 | 14 | 11.6 |
| Last 30 days | 2,372 | 5.2% | 188 | 5,108 | 14 | 12.3 |
| Last year | 3,137 | 5.8% | 213 | 10,246 | 14 | 13.9 |
| All time | 3,137 | 5.8% | 213 | 10,246 | 14 | 13.9 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,956 |
| `failed` | 138 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

471 sessions.

**Ran to an end without a report:** 153 of 462 sessions whose last run the core recorded as `completed` — 33.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,134,461,367 tokens** over 500 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.1% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,309,718 | 4,739,375 | 21,326,450 | 35,882,108 | 1,134,461,367 |
| messages per session | 124 | 258 | 337 | 523 | 65,617 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 178 | 37.8% |
| `reviewer` | 160 | 34% |
| `atomaton` | 121 | 25.7% |
| `architect` | 8 | 1.7% |
| `designer` | 4 | 0.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,874 | 291 | 157 | 2.1% |
| `read` | 7,630 | 50 | 5 | 0.7% |
| `grep` | 3,774 | 42 | 4 | 1.1% |
| `edit` | 2,107 | 52 | 0 | 2.5% |
| `fetch` | 527 | 52 | 1 | 9.9% |
| `load_skill` | 490 | 0 | 0 | 0% |
| `get_pr` | 446 | 3 | 0 | 0.7% |
| `get_check_runs` | 437 | 13 | 0 | 3% |
| `get_issue_comments` | 436 | 0 | 0 | 0% |
| `check_merge_readiness` | 380 | 6 | 0 | 1.6% |
| `commit_and_push` | 358 | 28 | 0 | 7.8% |
| `get_issue` | 319 | 0 | 0 | 0% |
| `write` | 304 | 4 | 0 | 1.3% |
| `get_pr_diff` | 252 | 1 | 0 | 0.4% |
| `create_pr` | 214 | 13 | 0 | 6.1% |
| `get_branch` | 202 | 4 | 0 | 2% |
| `get_pr_reviews` | 194 | 0 | 0 | 0% |
| `glob` | 160 | 0 | 1 | 0% |
| `request_close_issue` | 151 | 2 | 0 | 1.3% |
| `update_pr` | 149 | 13 | 0 | 8.7% |
| `list` | 138 | 1 | 0 | 0.7% |
| `merge_pr` | 136 | 2 | 0 | 1.5% |
| `list_pr_review_comments` | 106 | 0 | 0 | 0% |
| `search_issues` | 102 | 0 | 0 | 0% |
| `search_code` | 86 | 0 | 0 | 0% |
| `create_sub_issue` | 78 | 2 | 0 | 2.6% |
| `render` | 61 | 1 | 0 | 1.6% |
| `launch_sub_agent` | 39 | 2 | 0 | 5.1% |
| `merge_base_into_branch` | 34 | 2 | 0 | 5.9% |
| `list_prs` | 32 | 0 | 0 | 0% |
| `delegate` | 30 | 1 | 0 | 3.3% |
| `search_remote_code` | 28 | 5 | 0 | 17.9% |
| `delegate_large` | 15 | 2 | 0 | 13.3% |
| `publish_draft` | 15 | 0 | 0 | 0% |
| `sync_branch` | 12 | 8 | 0 | 66.7% |
| `create_root_issue` | 11 | 0 | 0 | 0% |
| `list_issues` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 10,334 | 74.5% |
| `edit` | 1,595 | 11.5% |
| `search` | 1,007 | 7.3% |
| `open` | 498 | 3.6% |
| `verify` | 440 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 256 | 52.2% |
| `japanese` | 211 | 43.1% |
| `invariant-shape` | 10 | 2% |
| `web-search` | 5 | 1% |
| `environment` | 2 | 0.4% |
| `visual-design` | 2 | 0.4% |
| `atomaton-surface` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `reference-repos` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |

## Last 30 days

1,053 sessions.

**Ran to an end without a report:** 318 of 1,014 sessions whose last run the core recorded as `completed` — 31.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,213,800,443 tokens** over 1,032 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,266,684 | 4,527,281 | 12,751,838 | 35,882,108 | 2,213,800,443 |
| messages per session | 114 | 252 | 376 | 598 | 141,236 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 387 | 36.8% |
| `engineer` | 358 | 34% |
| `atomaton` | 293 | 27.8% |
| `architect` | 10 | 0.9% |
| `designer` | 5 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 27,596 | 595 | 394 | 2.2% |
| `read` | 17,638 | 134 | 14 | 0.8% |
| `grep` | 8,764 | 99 | 20 | 1.1% |
| `edit` | 5,072 | 122 | 0 | 2.4% |
| `fetch` | 1,313 | 94 | 1 | 7.2% |
| `load_skill` | 1,237 | 0 | 0 | 0% |
| `get_check_runs` | 1,009 | 36 | 0 | 3.6% |
| `get_issue_comments` | 982 | 1 | 1 | 0.1% |
| `get_pr` | 976 | 4 | 2 | 0.4% |
| `get_issue` | 814 | 1 | 2 | 0.1% |
| `check_merge_readiness` | 808 | 10 | 0 | 1.2% |
| `commit_and_push` | 726 | 51 | 0 | 7% |
| `write` | 602 | 10 | 0 | 1.7% |
| `list` | 594 | 4 | 0 | 0.7% |
| `get_branch` | 548 | 4 | 0 | 0.7% |
| `glob` | 520 | 0 | 1 | 0% |
| `create_pr` | 493 | 47 | 0 | 9.5% |
| `get_pr_diff` | 489 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 452 | 0 | 0 | 0% |
| `request_close_issue` | 351 | 4 | 0 | 1.1% |
| `merge_pr` | 320 | 2 | 0 | 0.6% |
| `search_issues` | 265 | 0 | 0 | 0% |
| `search_code` | 254 | 0 | 2 | 0% |
| `list_pr_review_comments` | 252 | 0 | 0 | 0% |
| `update_pr` | 210 | 18 | 0 | 8.6% |
| `create_sub_issue` | 150 | 5 | 0 | 3.3% |
| `list_prs` | 116 | 0 | 4 | 0% |
| `search_remote_code` | 108 | 32 | 0 | 29.6% |
| `launch_sub_agent` | 83 | 2 | 0 | 2.4% |
| `render` | 82 | 1 | 0 | 1.2% |
| `merge_base_into_branch` | 78 | 4 | 0 | 5.1% |
| `delegate` | 54 | 2 | 0 | 3.7% |
| `delegate_readonly` | 54 | 0 | 0 | 0% |
| `create_root_issue` | 48 | 1 | 0 | 2.1% |
| `sync_branch` | 34 | 13 | 0 | 38.2% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `delegate_large` | 30 | 3 | 0 | 10% |
| `publish_draft` | 23 | 5 | 0 | 21.7% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `delegate_readonly_large` | 17 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 20,246 | 73.4% |
| `edit` | 2,794 | 10.1% |
| `search` | 2,456 | 8.9% |
| `open` | 1,108 | 4% |
| `verify` | 992 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 650 | 52.5% |
| `japanese` | 512 | 41.4% |
| `project/conventions` | 22 | 1.8% |
| `invariant-shape` | 15 | 1.2% |
| `web-search` | 14 | 1.1% |
| `writing/japanese` | 8 | 0.6% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `research/web-search` | 2 | 0.2% |
| `vector-design` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `reference-repos` | 1 | 0.1% |

## Last year

1,346 sessions.

**Ran to an end without a report:** 370 of 1,294 sessions whose last run the core recorded as `completed` — 28.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,298,173,677 tokens** over 1,415 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,413 of 1,415 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,746 | 5,062,615 | 20,308,488 | 73,718,100 | 3,298,173,677 |
| messages per session | 117 | 269 | 458 | 731 | 190,993 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 508 | 37.7% |
| `engineer` | 452 | 33.6% |
| `atomaton` | 370 | 27.5% |
| `architect` | 11 | 0.8% |
| `designer` | 5 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 35,544 | 757 | 510 | 2.1% |
| `read` | 23,568 | 165 | 14 | 0.7% |
| `grep` | 13,393 | 209 | 39 | 1.6% |
| `edit` | 7,176 | 157 | 0 | 2.2% |
| `fetch` | 2,306 | 192 | 1 | 8.3% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,338 | 48 | 0 | 3.6% |
| `get_issue_comments` | 1,327 | 1 | 11 | 0.1% |
| `get_pr` | 1,311 | 13 | 2 | 1% |
| `load_skill` | 1,306 | 9 | 0 | 0.7% |
| `get_issue` | 1,166 | 15 | 7 | 1.3% |
| `check_merge_readiness` | 1,010 | 10 | 0 | 1% |
| `list` | 944 | 9 | 0 | 1% |
| `commit_and_push` | 915 | 60 | 0 | 6.6% |
| `glob` | 821 | 1 | 2 | 0.1% |
| `write` | 796 | 12 | 0 | 1.5% |
| `get_branch` | 744 | 4 | 0 | 0.5% |
| `create_pr` | 658 | 102 | 0 | 15.5% |
| `get_pr_diff` | 625 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 531 | 0 | 0 | 0% |
| `request_close_issue` | 449 | 5 | 0 | 1.1% |
| `search_issues` | 395 | 0 | 3 | 0% |
| `merge_pr` | 383 | 2 | 0 | 0.5% |
| `list_pr_review_comments` | 312 | 0 | 0 | 0% |
| `search_code` | 304 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `update_pr` | 210 | 18 | 0 | 8.6% |
| `list_prs` | 179 | 0 | 4 | 0% |
| `create_sub_issue` | 170 | 5 | 0 | 2.9% |
| `search_remote_code` | 150 | 45 | 0 | 30% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 108 | 4 | 0 | 3.7% |
| `delegate` | 82 | 2 | 0 | 2.4% |
| `merge_base_into_branch` | 82 | 4 | 0 | 4.9% |
| `render` | 82 | 1 | 0 | 1.2% |
| `delegate_readonly` | 81 | 0 | 0 | 0% |
| `create_root_issue` | 80 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 49 | 20 | 0 | 40.8% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 37 | 3 | 0 | 8.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `publish_draft` | 32 | 5 | 0 | 15.6% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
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
| `read_public_thread` | 3 | 0 | 0 | 0% |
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
| `other` | 26,594 | 74.8% |
| `edit` | 3,413 | 9.6% |
| `search` | 2,960 | 8.3% |
| `open` | 1,347 | 3.8% |
| `verify` | 1,230 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 650 | 42.9% |
| `japanese` | 512 | 33.8% |
| `project/conventions` | 241 | 15.9% |
| `writing/japanese` | 33 | 2.2% |
| `invariant-shape` | 15 | 1% |
| `web-search` | 14 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.7% |
| `research/web-search` | 10 | 0.7% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `docs/customer-doc` | 3 | 0.2% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `vector-design` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `reference-repos` | 1 | 0.1% |

## All time

1,459 sessions.

**Ran to an end without a report:** 370 of 1,294 sessions whose last run the core recorded as `completed` — 28.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 113 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,298,173,677 tokens** over 1,415 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,413 of 1,415 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,746 | 5,062,615 | 20,308,488 | 73,718,100 | 3,298,173,677 |
| messages per session | 110 | 263 | 450 | 731 | 191,469 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 531 | 36.4% |
| `reviewer` | 517 | 35.4% |
| `atomaton` | 394 | 27% |
| `architect` | 11 | 0.8% |
| `designer` | 5 | 0.3% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 35,544 | 757 | 510 | 2.1% |
| `read` | 23,568 | 165 | 14 | 0.7% |
| `grep` | 13,393 | 209 | 39 | 1.6% |
| `edit` | 7,176 | 157 | 0 | 2.2% |
| `fetch` | 2,306 | 192 | 1 | 8.3% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,338 | 48 | 0 | 3.6% |
| `get_issue_comments` | 1,327 | 1 | 11 | 0.1% |
| `get_pr` | 1,311 | 13 | 2 | 1% |
| `load_skill` | 1,306 | 9 | 0 | 0.7% |
| `get_issue` | 1,166 | 15 | 7 | 1.3% |
| `check_merge_readiness` | 1,010 | 10 | 0 | 1% |
| `list` | 944 | 9 | 0 | 1% |
| `commit_and_push` | 915 | 60 | 0 | 6.6% |
| `glob` | 821 | 1 | 2 | 0.1% |
| `write` | 796 | 12 | 0 | 1.5% |
| `get_branch` | 744 | 4 | 0 | 0.5% |
| `create_pr` | 658 | 102 | 0 | 15.5% |
| `get_pr_diff` | 625 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 531 | 0 | 0 | 0% |
| `request_close_issue` | 449 | 5 | 0 | 1.1% |
| `search_issues` | 395 | 0 | 3 | 0% |
| `merge_pr` | 383 | 2 | 0 | 0.5% |
| `list_pr_review_comments` | 312 | 0 | 0 | 0% |
| `search_code` | 304 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `update_pr` | 210 | 18 | 0 | 8.6% |
| `list_prs` | 179 | 0 | 4 | 0% |
| `create_sub_issue` | 170 | 5 | 0 | 2.9% |
| `search_remote_code` | 150 | 45 | 0 | 30% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 108 | 4 | 0 | 3.7% |
| `delegate` | 82 | 2 | 0 | 2.4% |
| `merge_base_into_branch` | 82 | 4 | 0 | 4.9% |
| `render` | 82 | 1 | 0 | 1.2% |
| `delegate_readonly` | 81 | 0 | 0 | 0% |
| `create_root_issue` | 80 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 49 | 20 | 0 | 40.8% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 37 | 3 | 0 | 8.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `publish_draft` | 32 | 5 | 0 | 15.6% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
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
| `read_public_thread` | 3 | 0 | 0 | 0% |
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
| `other` | 26,594 | 74.8% |
| `edit` | 3,413 | 9.6% |
| `search` | 2,960 | 8.3% |
| `open` | 1,347 | 3.8% |
| `verify` | 1,230 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 650 | 42.9% |
| `japanese` | 512 | 33.8% |
| `project/conventions` | 241 | 15.9% |
| `writing/japanese` | 33 | 2.2% |
| `invariant-shape` | 15 | 1% |
| `web-search` | 14 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.7% |
| `research/web-search` | 10 | 0.7% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `docs/customer-doc` | 3 | 0.2% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `vector-design` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `reference-repos` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-15 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-15 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-15 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
