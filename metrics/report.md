# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-13.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 896 | 4% | 174 | 5,108 | 14 | 11.9 |
| Last 30 days | 1,994 | 6% | 200 | 5,108 | 14 | 12.5 |
| Last year | 2,693 | 6.2% | 223 | 10,246 | 14 | 14.0 |
| All time | 2,693 | 6.2% | 223 | 10,246 | 14 | 14.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,525 |
| `failed` | 133 |
| `stopped` | 32 |
| `context_limit` | 3 |

## Last 7 days

396 sessions.

**Ran to an end without a report:** 127 of 374 sessions whose last run the core recorded as `completed` — 34%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**873,372,230 tokens** over 393 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,231,574 | 4,527,281 | 22,942,755 | 35,882,108 | 873,372,230 |
| messages per session | 115 | 253 | 337 | 403 | 53,036 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 136 | 34.3% |
| `reviewer` | 133 | 33.6% |
| `atomaton` | 121 | 30.6% |
| `architect` | 5 | 1.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,605 | 218 | 129 | 2.1% |
| `read` | 6,791 | 45 | 2 | 0.7% |
| `grep` | 3,297 | 26 | 6 | 0.8% |
| `edit` | 1,768 | 37 | 0 | 2.1% |
| `load_skill` | 442 | 0 | 0 | 0% |
| `get_check_runs` | 362 | 18 | 0 | 5% |
| `fetch` | 349 | 32 | 0 | 9.2% |
| `get_pr` | 346 | 0 | 0 | 0% |
| `get_issue_comments` | 319 | 0 | 0 | 0% |
| `check_merge_readiness` | 307 | 5 | 0 | 1.6% |
| `commit_and_push` | 269 | 17 | 0 | 6.3% |
| `get_issue` | 268 | 0 | 0 | 0% |
| `get_pr_diff` | 204 | 0 | 0 | 0% |
| `get_branch` | 188 | 4 | 0 | 2.1% |
| `write` | 183 | 4 | 0 | 2.2% |
| `create_pr` | 175 | 13 | 0 | 7.4% |
| `get_pr_reviews` | 166 | 0 | 0 | 0% |
| `request_close_issue` | 126 | 2 | 0 | 1.6% |
| `merge_pr` | 125 | 2 | 0 | 1.6% |
| `glob` | 124 | 0 | 1 | 0% |
| `list` | 122 | 0 | 0 | 0% |
| `search_code` | 101 | 0 | 0 | 0% |
| `search_issues` | 96 | 0 | 0 | 0% |
| `list_pr_review_comments` | 94 | 0 | 0 | 0% |
| `update_pr` | 91 | 7 | 0 | 7.7% |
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
| `list_issues` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `publish_draft` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,737 | 73% |
| `edit` | 1,101 | 10.4% |
| `search` | 926 | 8.7% |
| `open` | 424 | 4% |
| `verify` | 417 | 3.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 244 | 55.2% |
| `japanese` | 184 | 41.6% |
| `invariant-shape` | 7 | 1.6% |
| `web-search` | 4 | 0.9% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

889 sessions.

**Ran to an end without a report:** 263 of 852 sessions whose last run the core recorded as `completed` — 30.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,859,911,752 tokens** over 872 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 870 of 872 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,230,830 | 4,879,775 | 12,751,838 | 35,882,108 | 1,859,911,752 |
| messages per session | 114 | 252 | 394 | 598 | 119,544 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 336 | 37.8% |
| `engineer` | 290 | 32.6% |
| `atomaton` | 253 | 28.5% |
| `architect` | 8 | 0.9% |
| `designer` | 2 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 22,352 | 469 | 324 | 2.1% |
| `read` | 15,576 | 114 | 11 | 0.7% |
| `grep` | 8,143 | 85 | 21 | 1% |
| `edit` | 4,275 | 98 | 0 | 2.3% |
| `fetch` | 1,263 | 108 | 0 | 8.6% |
| `load_skill` | 1,098 | 0 | 0 | 0% |
| `get_check_runs` | 862 | 34 | 0 | 3.9% |
| `get_pr` | 826 | 1 | 2 | 0.1% |
| `get_issue_comments` | 797 | 1 | 1 | 0.1% |
| `check_merge_readiness` | 691 | 9 | 0 | 1.3% |
| `get_issue` | 682 | 1 | 2 | 0.1% |
| `commit_and_push` | 596 | 35 | 0 | 5.9% |
| `list` | 573 | 5 | 0 | 0.9% |
| `glob` | 493 | 0 | 1 | 0% |
| `get_branch` | 479 | 4 | 0 | 0.8% |
| `write` | 446 | 8 | 0 | 1.8% |
| `create_pr` | 430 | 52 | 0 | 12.1% |
| `get_pr_diff` | 401 | 0 | 0 | 0% |
| `get_pr_reviews` | 395 | 0 | 0 | 0% |
| `request_close_issue` | 298 | 3 | 0 | 1% |
| `merge_pr` | 277 | 2 | 0 | 0.7% |
| `search_issues` | 246 | 0 | 0 | 0% |
| `search_code` | 235 | 0 | 2 | 0% |
| `list_pr_review_comments` | 225 | 0 | 0 | 0% |
| `update_pr` | 146 | 11 | 0 | 7.5% |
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
| `list_issues` | 26 | 2 | 0 | 7.7% |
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
| `other` | 16,581 | 74.2% |
| `edit` | 2,171 | 9.7% |
| `search` | 1,948 | 8.7% |
| `open` | 828 | 3.7% |
| `verify` | 824 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 558 | 50.8% |
| `japanese` | 443 | 40.3% |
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

1,160 sessions.

**Ran to an end without a report:** 315 of 1,113 sessions whose last run the core recorded as `completed` — 28.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,833,530,658 tokens** over 1,222 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,220 of 1,222 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,249,680 | 5,067,507 | 17,629,142 | 73,718,100 | 2,833,530,658 |
| messages per session | 115 | 275 | 459 | 731 | 164,780 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 445 | 38.4% |
| `engineer` | 378 | 32.6% |
| `atomaton` | 327 | 28.2% |
| `architect` | 8 | 0.7% |
| `designer` | 2 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 29,623 | 617 | 433 | 2.1% |
| `read` | 20,897 | 142 | 11 | 0.7% |
| `grep` | 12,065 | 188 | 38 | 1.6% |
| `edit` | 6,326 | 132 | 0 | 2.1% |
| `fetch` | 2,027 | 164 | 0 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,170 | 46 | 0 | 3.9% |
| `get_pr` | 1,137 | 10 | 2 | 0.9% |
| `load_skill` | 1,133 | 9 | 0 | 0.8% |
| `get_issue_comments` | 1,120 | 1 | 11 | 0.1% |
| `get_issue` | 1,019 | 15 | 7 | 1.5% |
| `list` | 897 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 877 | 9 | 0 | 1% |
| `commit_and_push` | 771 | 44 | 0 | 5.7% |
| `glob` | 754 | 1 | 2 | 0.1% |
| `get_branch` | 667 | 4 | 0 | 0.6% |
| `write` | 628 | 10 | 0 | 1.6% |
| `create_pr` | 580 | 99 | 0 | 17.1% |
| `get_pr_diff` | 525 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 463 | 0 | 0 | 0% |
| `request_close_issue` | 391 | 4 | 0 | 1% |
| `search_issues` | 371 | 0 | 3 | 0% |
| `merge_pr` | 338 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 277 | 0 | 0 | 0% |
| `search_code` | 275 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 166 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `update_pr` | 146 | 11 | 0 | 7.5% |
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
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 42 | 2 | 0 | 4.8% |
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
| `other` | 22,325 | 75.4% |
| `edit` | 2,718 | 9.2% |
| `search` | 2,452 | 8.3% |
| `open` | 1,067 | 3.6% |
| `verify` | 1,061 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 558 | 41.5% |
| `japanese` | 443 | 33% |
| `project/conventions` | 241 | 17.9% |
| `writing/japanese` | 33 | 2.5% |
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

1,249 sessions.

**Ran to an end without a report:** 315 of 1,113 sessions whose last run the core recorded as `completed` — 28.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 89 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,833,530,658 tokens** over 1,222 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,220 of 1,222 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,249,680 | 5,067,507 | 17,629,142 | 73,718,100 | 2,833,530,658 |
| messages per session | 109 | 268 | 458 | 731 | 165,173 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 454 | 36.3% |
| `engineer` | 438 | 35.1% |
| `atomaton` | 347 | 27.8% |
| `architect` | 8 | 0.6% |
| `designer` | 2 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 29,623 | 617 | 433 | 2.1% |
| `read` | 20,897 | 142 | 11 | 0.7% |
| `grep` | 12,065 | 188 | 38 | 1.6% |
| `edit` | 6,326 | 132 | 0 | 2.1% |
| `fetch` | 2,027 | 164 | 0 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,170 | 46 | 0 | 3.9% |
| `get_pr` | 1,137 | 10 | 2 | 0.9% |
| `load_skill` | 1,133 | 9 | 0 | 0.8% |
| `get_issue_comments` | 1,120 | 1 | 11 | 0.1% |
| `get_issue` | 1,019 | 15 | 7 | 1.5% |
| `list` | 897 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 877 | 9 | 0 | 1% |
| `commit_and_push` | 771 | 44 | 0 | 5.7% |
| `glob` | 754 | 1 | 2 | 0.1% |
| `get_branch` | 667 | 4 | 0 | 0.6% |
| `write` | 628 | 10 | 0 | 1.6% |
| `create_pr` | 580 | 99 | 0 | 17.1% |
| `get_pr_diff` | 525 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 463 | 0 | 0 | 0% |
| `request_close_issue` | 391 | 4 | 0 | 1% |
| `search_issues` | 371 | 0 | 3 | 0% |
| `merge_pr` | 338 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 277 | 0 | 0 | 0% |
| `search_code` | 275 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 166 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `update_pr` | 146 | 11 | 0 | 7.5% |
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
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 42 | 2 | 0 | 4.8% |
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
| `other` | 22,325 | 75.4% |
| `edit` | 2,718 | 9.2% |
| `search` | 2,452 | 8.3% |
| `open` | 1,067 | 3.6% |
| `verify` | 1,061 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 558 | 41.5% |
| `japanese` | 443 | 33% |
| `project/conventions` | 241 | 17.9% |
| `writing/japanese` | 33 | 2.5% |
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
