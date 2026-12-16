# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-16.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,114 | 2% | 142 | 5,108 | 13 | 11.0 |
| Last 30 days | 2,521 | 5% | 180 | 5,108 | 13 | 12.0 |
| Last year | 3,301 | 5.6% | 208 | 10,246 | 14 | 13.5 |
| All time | 3,301 | 5.6% | 208 | 10,246 | 14 | 13.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,117 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

476 sessions.

**Ran to an end without a report:** 144 of 470 sessions whose last run the core recorded as `completed` — 30.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**960,282,551 tokens** over 493 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 492 of 493 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,087,578 | 4,092,747 | 17,628,752 | 30,306,423 | 960,282,551 |
| messages per session | 112 | 255 | 334 | 523 | 60,796 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 180 | 37.8% |
| `reviewer` | 159 | 33.4% |
| `atomaton` | 119 | 25% |
| `architect` | 11 | 2.3% |
| `designer` | 7 | 1.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,124 | 298 | 163 | 2.3% |
| `read` | 6,560 | 53 | 4 | 0.8% |
| `grep` | 3,265 | 38 | 2 | 1.2% |
| `edit` | 1,892 | 46 | 1 | 2.4% |
| `fetch` | 488 | 54 | 1 | 11.1% |
| `load_skill` | 448 | 1 | 1 | 0.2% |
| `get_pr` | 411 | 4 | 0 | 1% |
| `get_issue_comments` | 409 | 0 | 1 | 0% |
| `get_check_runs` | 404 | 15 | 0 | 3.7% |
| `check_merge_readiness` | 354 | 6 | 0 | 1.7% |
| `commit_and_push` | 348 | 31 | 1 | 8.9% |
| `write` | 318 | 4 | 0 | 1.3% |
| `get_issue` | 308 | 0 | 0 | 0% |
| `get_pr_diff` | 224 | 1 | 0 | 0.4% |
| `create_pr` | 223 | 23 | 1 | 10.3% |
| `get_branch` | 198 | 4 | 0 | 2% |
| `get_pr_reviews` | 170 | 0 | 0 | 0% |
| `glob` | 155 | 0 | 1 | 0% |
| `request_close_issue` | 155 | 1 | 0 | 0.6% |
| `update_pr` | 134 | 12 | 0 | 9% |
| `merge_pr` | 129 | 2 | 0 | 1.6% |
| `list` | 113 | 1 | 0 | 0.9% |
| `render` | 112 | 1 | 0 | 0.9% |
| `search_code` | 90 | 0 | 0 | 0% |
| `list_pr_review_comments` | 89 | 0 | 0 | 0% |
| `search_issues` | 88 | 0 | 0 | 0% |
| `create_sub_issue` | 76 | 2 | 0 | 2.6% |
| `launch_sub_agent` | 45 | 2 | 0 | 4.4% |
| `merge_base_into_branch` | 36 | 7 | 0 | 19.4% |
| `list_prs` | 34 | 0 | 0 | 0% |
| `delegate` | 31 | 1 | 0 | 3.2% |
| `search_remote_code` | 22 | 6 | 0 | 27.3% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `sync_branch` | 15 | 8 | 0 | 53.3% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 2 | 0 | 16.7% |
| `delegate_readonly` | 12 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `reload_environment` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 9,801 | 74.7% |
| `edit` | 1,562 | 11.9% |
| `search` | 926 | 7.1% |
| `open` | 471 | 3.6% |
| `verify` | 364 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 241 | 53.8% |
| `japanese` | 181 | 40.4% |
| `invariant-shape` | 11 | 2.5% |
| `web-search` | 6 | 1.3% |
| `vector-design` | 3 | 0.7% |
| `reference-repos` | 2 | 0.4% |
| `visual-design` | 2 | 0.4% |
| `atomaton-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |

## Last 30 days

1,124 sessions.

**Ran to an end without a report:** 331 of 1,085 sessions whose last run the core recorded as `completed` — 30.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,244,514,285 tokens** over 1,095 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 1,094 of 1,095 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,196,775 | 4,339,212 | 12,578,255 | 35,882,108 | 2,244,514,285 |
| messages per session | 111 | 247 | 355 | 598 | 145,637 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 410 | 36.5% |
| `engineer` | 382 | 34% |
| `atomaton` | 309 | 27.5% |
| `architect` | 15 | 1.3% |
| `designer` | 8 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 28,620 | 634 | 418 | 2.2% |
| `read` | 17,842 | 144 | 15 | 0.8% |
| `grep` | 8,800 | 101 | 19 | 1.1% |
| `edit` | 5,148 | 125 | 1 | 2.4% |
| `fetch` | 1,298 | 96 | 1 | 7.4% |
| `load_skill` | 1,270 | 1 | 1 | 0.1% |
| `get_check_runs` | 1,027 | 38 | 0 | 3.7% |
| `get_issue_comments` | 1,021 | 1 | 2 | 0.1% |
| `get_pr` | 1,000 | 5 | 2 | 0.5% |
| `get_issue` | 846 | 1 | 2 | 0.1% |
| `check_merge_readiness` | 836 | 10 | 0 | 1.2% |
| `commit_and_push` | 764 | 55 | 1 | 7.2% |
| `write` | 657 | 10 | 0 | 1.5% |
| `list` | 591 | 4 | 0 | 0.7% |
| `get_branch` | 565 | 4 | 0 | 0.7% |
| `create_pr` | 530 | 58 | 1 | 10.9% |
| `glob` | 523 | 0 | 1 | 0% |
| `get_pr_diff` | 505 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 459 | 0 | 0 | 0% |
| `request_close_issue` | 374 | 4 | 0 | 1.1% |
| `merge_pr` | 334 | 2 | 0 | 0.6% |
| `search_issues` | 269 | 0 | 0 | 0% |
| `search_code` | 261 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 222 | 20 | 0 | 9% |
| `create_sub_issue` | 164 | 5 | 0 | 3% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 116 | 0 | 4 | 0% |
| `search_remote_code` | 109 | 32 | 0 | 29.4% |
| `launch_sub_agent` | 95 | 2 | 0 | 2.1% |
| `merge_base_into_branch` | 87 | 9 | 0 | 10.3% |
| `delegate` | 62 | 2 | 0 | 3.2% |
| `delegate_readonly` | 60 | 0 | 0 | 0% |
| `create_root_issue` | 48 | 1 | 0 | 2.1% |
| `sync_branch` | 39 | 15 | 0 | 38.5% |
| `delegate_large` | 34 | 3 | 0 | 8.8% |
| `list_issues` | 31 | 2 | 0 | 6.5% |
| `delegate_readonly_large` | 27 | 0 | 0 | 0% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 20,965 | 73.3% |
| `edit` | 2,974 | 10.4% |
| `search` | 2,528 | 8.8% |
| `open` | 1,146 | 4% |
| `verify` | 1,007 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 675 | 53.1% |
| `japanese` | 527 | 41.5% |
| `invariant-shape` | 16 | 1.3% |
| `project/conventions` | 16 | 1.3% |
| `web-search` | 15 | 1.2% |
| `vector-design` | 4 | 0.3% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `reference-repos` | 2 | 0.2% |
| `research/web-search` | 2 | 0.2% |
| `writing/japanese` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

1,424 sessions.

**Ran to an end without a report:** 386 of 1,372 sessions whose last run the core recorded as `completed` — 28.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,355,449,302 tokens** over 1,485 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,482 of 1,485 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,231,574 | 4,948,355 | 20,308,488 | 73,718,100 | 3,355,449,302 |
| messages per session | 114 | 268 | 450 | 731 | 197,111 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 534 | 37.5% |
| `engineer` | 479 | 33.6% |
| `atomaton` | 387 | 27.2% |
| `architect` | 16 | 1.1% |
| `designer` | 8 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,891 | 802 | 539 | 2.2% |
| `read` | 23,983 | 176 | 15 | 0.7% |
| `grep` | 13,574 | 213 | 39 | 1.6% |
| `edit` | 7,308 | 160 | 1 | 2.2% |
| `fetch` | 2,340 | 194 | 1 | 8.3% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,374 | 1 | 12 | 0.1% |
| `get_check_runs` | 1,366 | 51 | 0 | 3.7% |
| `load_skill` | 1,351 | 10 | 1 | 0.7% |
| `get_pr` | 1,349 | 14 | 2 | 1% |
| `get_issue` | 1,206 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,043 | 10 | 0 | 1% |
| `commit_and_push` | 960 | 64 | 1 | 6.7% |
| `list` | 953 | 9 | 0 | 0.9% |
| `write` | 856 | 12 | 0 | 1.4% |
| `glob` | 841 | 1 | 2 | 0.1% |
| `get_branch` | 770 | 4 | 0 | 0.5% |
| `create_pr` | 700 | 113 | 1 | 16.1% |
| `get_pr_diff` | 644 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 0 | 0 | 0% |
| `request_close_issue` | 476 | 5 | 0 | 1.1% |
| `search_issues` | 400 | 0 | 3 | 0% |
| `merge_pr` | 399 | 2 | 0 | 0.5% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `search_code` | 313 | 0 | 2 | 0% |
| `update_pr` | 222 | 20 | 0 | 9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 186 | 5 | 0 | 2.7% |
| `list_prs` | 183 | 0 | 4 | 0% |
| `search_remote_code` | 152 | 46 | 0 | 30.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 121 | 4 | 0 | 3.3% |
| `delegate` | 91 | 2 | 0 | 2.2% |
| `merge_base_into_branch` | 91 | 9 | 0 | 9.9% |
| `delegate_readonly` | 89 | 0 | 0 | 0% |
| `create_root_issue` | 81 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 55 | 22 | 0 | 40% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 42 | 3 | 0 | 7.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `delegate_readonly_large` | 34 | 0 | 3 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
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
| `reload_environment` | 6 | 0 | 0 | 0% |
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
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,574 | 74.7% |
| `edit` | 3,606 | 9.8% |
| `search` | 3,055 | 8.3% |
| `open` | 1,409 | 3.8% |
| `verify` | 1,247 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 675 | 43.2% |
| `japanese` | 527 | 33.8% |
| `project/conventions` | 241 | 15.4% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 1% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `vector-design` | 4 | 0.3% |
| `docs/customer-doc` | 3 | 0.2% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `reference-repos` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## All time

1,539 sessions.

**Ran to an end without a report:** 386 of 1,372 sessions whose last run the core recorded as `completed` — 28.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 115 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,355,449,302 tokens** over 1,485 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,482 of 1,485 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,231,574 | 4,948,355 | 20,308,488 | 73,718,100 | 3,355,449,302 |
| messages per session | 107 | 261 | 445 | 731 | 197,593 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 560 | 36.4% |
| `reviewer` | 543 | 35.3% |
| `atomaton` | 411 | 26.7% |
| `architect` | 16 | 1% |
| `designer` | 8 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,891 | 802 | 539 | 2.2% |
| `read` | 23,983 | 176 | 15 | 0.7% |
| `grep` | 13,574 | 213 | 39 | 1.6% |
| `edit` | 7,308 | 160 | 1 | 2.2% |
| `fetch` | 2,340 | 194 | 1 | 8.3% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,374 | 1 | 12 | 0.1% |
| `get_check_runs` | 1,366 | 51 | 0 | 3.7% |
| `load_skill` | 1,351 | 10 | 1 | 0.7% |
| `get_pr` | 1,349 | 14 | 2 | 1% |
| `get_issue` | 1,206 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,043 | 10 | 0 | 1% |
| `commit_and_push` | 960 | 64 | 1 | 6.7% |
| `list` | 953 | 9 | 0 | 0.9% |
| `write` | 856 | 12 | 0 | 1.4% |
| `glob` | 841 | 1 | 2 | 0.1% |
| `get_branch` | 770 | 4 | 0 | 0.5% |
| `create_pr` | 700 | 113 | 1 | 16.1% |
| `get_pr_diff` | 644 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 0 | 0 | 0% |
| `request_close_issue` | 476 | 5 | 0 | 1.1% |
| `search_issues` | 400 | 0 | 3 | 0% |
| `merge_pr` | 399 | 2 | 0 | 0.5% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `search_code` | 313 | 0 | 2 | 0% |
| `update_pr` | 222 | 20 | 0 | 9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 186 | 5 | 0 | 2.7% |
| `list_prs` | 183 | 0 | 4 | 0% |
| `search_remote_code` | 152 | 46 | 0 | 30.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 121 | 4 | 0 | 3.3% |
| `delegate` | 91 | 2 | 0 | 2.2% |
| `merge_base_into_branch` | 91 | 9 | 0 | 9.9% |
| `delegate_readonly` | 89 | 0 | 0 | 0% |
| `create_root_issue` | 81 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 55 | 22 | 0 | 40% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 42 | 3 | 0 | 7.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `delegate_readonly_large` | 34 | 0 | 3 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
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
| `reload_environment` | 6 | 0 | 0 | 0% |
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
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,574 | 74.7% |
| `edit` | 3,606 | 9.8% |
| `search` | 3,055 | 8.3% |
| `open` | 1,409 | 3.8% |
| `verify` | 1,247 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 675 | 43.2% |
| `japanese` | 527 | 33.8% |
| `project/conventions` | 241 | 15.4% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 1% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `vector-design` | 4 | 0.3% |
| `docs/customer-doc` | 3 | 0.2% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `reference-repos` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-16 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-16 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-16 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
