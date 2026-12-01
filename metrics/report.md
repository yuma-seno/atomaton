# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-01.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 471 | 8.1% | 181 | 3,219 | 12 | 11.7 |
| Last 30 days | 865 | 9.7% | 222 | 6,099 | 11 | 15.3 |
| Last year | 1,305 | 8.4% | 235 | 10,246 | 13 | 16.2 |
| All time | 1,305 | 8.4% | 235 | 10,246 | 13 | 16.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,195 |
| `failed` | 98 |
| `stopped` | 11 |
| `context_limit` | 1 |

## Last 7 days

212 sessions.

**Ran to an end without a report:** 66 of 208 sessions whose last run the core recorded as `completed` — 31.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**346,574,651 tokens** over 205 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,021,179 | 3,818,849 | 8,883,240 | 12,578,255 | 346,574,651 |
| messages per session | 109 | 236 | 341 | 395 | 26,457 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 85 | 40.1% |
| `engineer` | 68 | 32.1% |
| `atomaton` | 58 | 27.4% |
| `designer` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,991 | 120 | 91 | 2.4% |
| `read` | 3,073 | 23 | 1 | 0.7% |
| `grep` | 1,770 | 27 | 5 | 1.5% |
| `edit` | 1,067 | 29 | 0 | 2.7% |
| `fetch` | 365 | 21 | 0 | 5.8% |
| `load_skill` | 293 | 0 | 0 | 0% |
| `get_pr` | 216 | 1 | 0 | 0.5% |
| `get_check_runs` | 214 | 8 | 0 | 3.7% |
| `get_issue_comments` | 210 | 0 | 0 | 0% |
| `list` | 206 | 3 | 0 | 1.5% |
| `get_issue` | 195 | 1 | 0 | 0.5% |
| `glob` | 154 | 0 | 0 | 0% |
| `check_merge_readiness` | 152 | 0 | 0 | 0% |
| `commit_and_push` | 152 | 11 | 0 | 7.2% |
| `write` | 128 | 4 | 0 | 3.1% |
| `create_pr` | 123 | 22 | 0 | 17.9% |
| `get_branch` | 109 | 0 | 0 | 0% |
| `get_pr_reviews` | 98 | 0 | 0 | 0% |
| `get_pr_diff` | 81 | 0 | 0 | 0% |
| `search_code` | 81 | 0 | 0 | 0% |
| `request_close_issue` | 78 | 1 | 0 | 1.3% |
| `merge_pr` | 68 | 0 | 0 | 0% |
| `search_issues` | 58 | 0 | 0 | 0% |
| `list_pr_review_comments` | 56 | 0 | 0 | 0% |
| `search_remote_code` | 47 | 16 | 0 | 34% |
| `list_prs` | 34 | 0 | 0 | 0% |
| `delegate_readonly` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 25 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `create_root_issue` | 20 | 0 | 0 | 0% |
| `launch_sub_agent` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `merge_base_into_branch` | 13 | 2 | 0 | 15.4% |
| `delegate_readonly_large` | 12 | 0 | 0 | 0% |
| `sync_branch` | 9 | 2 | 0 | 22.2% |
| `delegate` | 8 | 0 | 0 | 0% |
| `delegate_large` | 6 | 0 | 0 | 0% |
| `list_issues` | 6 | 1 | 0 | 16.7% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `update_pr` | 3 | 0 | 0 | 0% |
| `publish_draft` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,690 | 73.9% |
| `edit` | 519 | 10.4% |
| `search` | 437 | 8.8% |
| `open` | 187 | 3.7% |
| `verify` | 158 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 150 | 51.2% |
| `japanese` | 133 | 45.4% |
| `web-search` | 5 | 1.7% |
| `environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `vector-design` | 1 | 0.3% |
| `visual-design` | 1 | 0.3% |

## Last 30 days

344 sessions.

**Ran to an end without a report:** 86 of 333 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**823,028,080 tokens** over 374 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 372 of 374 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,146,767 | 5,490,451 | 17,629,142 | 29,805,044 | 823,028,080 |
| messages per session | 119 | 279 | 400 | 439 | 48,666 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 139 | 40.4% |
| `engineer` | 120 | 34.9% |
| `atomaton` | 83 | 24.1% |
| `architect` | 1 | 0.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,268 | 219 | 150 | 2.4% |
| `read` | 5,558 | 35 | 1 | 0.6% |
| `grep` | 3,936 | 70 | 18 | 1.8% |
| `edit` | 1,794 | 43 | 0 | 2.4% |
| `fetch` | 981 | 79 | 0 | 8.1% |
| `load_skill` | 392 | 7 | 0 | 1.8% |
| `get_pr` | 363 | 1 | 0 | 0.3% |
| `list` | 359 | 5 | 0 | 1.4% |
| `get_check_runs` | 355 | 11 | 0 | 3.1% |
| `get_issue_comments` | 322 | 0 | 0 | 0% |
| `glob` | 305 | 0 | 0 | 0% |
| `get_issue` | 291 | 2 | 0 | 0.7% |
| `commit_and_push` | 249 | 13 | 0 | 5.2% |
| `check_merge_readiness` | 245 | 0 | 0 | 0% |
| `write` | 221 | 5 | 0 | 2.3% |
| `create_pr` | 204 | 48 | 0 | 23.5% |
| `get_branch` | 179 | 0 | 0 | 0% |
| `get_pr_reviews` | 153 | 0 | 0 | 0% |
| `get_pr_diff` | 133 | 0 | 0 | 0% |
| `request_close_issue` | 127 | 1 | 0 | 0.8% |
| `search_code` | 109 | 0 | 0 | 0% |
| `merge_pr` | 102 | 0 | 0 | 0% |
| `list_pr_review_comments` | 96 | 0 | 0 | 0% |
| `search_issues` | 84 | 0 | 0 | 0% |
| `search_remote_code` | 72 | 27 | 0 | 37.5% |
| `list_prs` | 58 | 0 | 0 | 0% |
| `create_sub_issue` | 43 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `delegate_readonly` | 38 | 0 | 0 | 0% |
| `create_root_issue` | 32 | 0 | 0 | 0% |
| `launch_sub_agent` | 28 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 17 | 0 | 0 | 0% |
| `merge_base_into_branch` | 16 | 2 | 0 | 12.5% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `sync_branch` | 14 | 6 | 0 | 42.9% |
| `delegate_readonly_large` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 0 | 0 | 0% |
| `list_issues` | 10 | 1 | 0 | 10% |
| `publish_draft` | 9 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `update_pr` | 3 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,335 | 79.1% |
| `edit` | 869 | 9.4% |
| `search` | 576 | 6.2% |
| `open` | 307 | 3.3% |
| `verify` | 181 | 2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 150 | 34.8% |
| `japanese` | 133 | 30.9% |
| `project/conventions` | 88 | 20.4% |
| `writing/japanese` | 33 | 7.7% |
| `research/web-search` | 7 | 1.6% |
| `web-search` | 5 | 1.2% |
| `delivery/pipeline-setup` | 3 | 0.7% |
| `docs/customer-doc` | 3 | 0.7% |
| `engineering/secrets-in-a-check` | 3 | 0.7% |
| `engineering/environment` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last year

535 sessions.

**Ran to an end without a report:** 128 of 518 sessions whose last run the core recorded as `completed` — 24.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,481,019,743 tokens** over 614 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.1% of that prompt was served from cache**, over the 612 of 614 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,201,847 | 5,530,003 | 20,308,488 | 73,718,100 | 1,481,019,743 |
| messages per session | 119 | 292 | 557 | 731 | 80,018 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 220 | 41.1% |
| `engineer` | 175 | 32.7% |
| `atomaton` | 138 | 25.8% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,568 | 292 | 214 | 2.2% |
| `read` | 9,565 | 57 | 1 | 0.6% |
| `grep` | 6,751 | 139 | 25 | 2.1% |
| `edit` | 3,300 | 67 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,426 | 119 | 0 | 8.3% |
| `list` | 598 | 8 | 0 | 1.3% |
| `get_pr` | 581 | 10 | 0 | 1.7% |
| `get_issue_comments` | 572 | 0 | 10 | 0% |
| `get_check_runs` | 569 | 21 | 0 | 3.7% |
| `get_issue` | 562 | 15 | 5 | 2.7% |
| `glob` | 486 | 1 | 1 | 0.2% |
| `load_skill` | 394 | 9 | 0 | 2.3% |
| `check_merge_readiness` | 374 | 0 | 0 | 0% |
| `commit_and_push` | 360 | 21 | 0 | 5.8% |
| `write` | 333 | 6 | 0 | 1.8% |
| `get_branch` | 322 | 0 | 0 | 0% |
| `create_pr` | 305 | 80 | 0 | 26.2% |
| `get_pr_diff` | 224 | 3 | 0 | 1.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_issues` | 192 | 0 | 3 | 0% |
| `get_pr_reviews` | 190 | 0 | 0 | 0% |
| `request_close_issue` | 190 | 2 | 0 | 1.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 139 | 0 | 0 | 0% |
| `search_code` | 133 | 0 | 0 | 0% |
| `list_pr_review_comments` | 125 | 0 | 0 | 0% |
| `list_prs` | 102 | 0 | 0 | 0% |
| `search_remote_code` | 95 | 33 | 0 | 34.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 59 | 0 | 0 | 0% |
| `create_root_issue` | 55 | 1 | 0 | 1.8% |
| `create_sub_issue` | 47 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `launch_sub_agent` | 41 | 2 | 0 | 4.9% |
| `delegate` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `list_issues` | 23 | 1 | 0 | 4.3% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 19 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `merge_base_into_branch` | 18 | 2 | 0 | 11.1% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_large` | 14 | 0 | 0 | 0% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `publish_draft` | 11 | 0 | 0 | 0% |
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
| `update_pr` | 3 | 0 | 0 | 0% |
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
| `other` | 10,537 | 77.7% |
| `edit` | 1,192 | 8.8% |
| `search` | 974 | 7.2% |
| `open` | 460 | 3.4% |
| `verify` | 405 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 39.9% |
| `conventions` | 150 | 24.8% |
| `japanese` | 133 | 22% |
| `writing/japanese` | 33 | 5.5% |
| `delivery/pipeline-setup` | 10 | 1.7% |
| `research/web-search` | 10 | 1.7% |
| `engineering/environment` | 7 | 1.2% |
| `engineering/secrets-in-a-check` | 6 | 1% |
| `web-search` | 5 | 0.8% |
| `docs/customer-doc` | 3 | 0.5% |
| `docs/design-doc` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## All time

560 sessions.

**Ran to an end without a report:** 128 of 518 sessions whose last run the core recorded as `completed` — 24.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 25 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,481,019,743 tokens** over 614 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.1% of that prompt was served from cache**, over the 612 of 614 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,201,847 | 5,530,003 | 20,308,488 | 73,718,100 | 1,481,019,743 |
| messages per session | 112 | 290 | 557 | 731 | 80,164 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 226 | 40.4% |
| `engineer` | 189 | 33.8% |
| `atomaton` | 143 | 25.5% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,568 | 292 | 214 | 2.2% |
| `read` | 9,565 | 57 | 1 | 0.6% |
| `grep` | 6,751 | 139 | 25 | 2.1% |
| `edit` | 3,300 | 67 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,426 | 119 | 0 | 8.3% |
| `list` | 598 | 8 | 0 | 1.3% |
| `get_pr` | 581 | 10 | 0 | 1.7% |
| `get_issue_comments` | 572 | 0 | 10 | 0% |
| `get_check_runs` | 569 | 21 | 0 | 3.7% |
| `get_issue` | 562 | 15 | 5 | 2.7% |
| `glob` | 486 | 1 | 1 | 0.2% |
| `load_skill` | 394 | 9 | 0 | 2.3% |
| `check_merge_readiness` | 374 | 0 | 0 | 0% |
| `commit_and_push` | 360 | 21 | 0 | 5.8% |
| `write` | 333 | 6 | 0 | 1.8% |
| `get_branch` | 322 | 0 | 0 | 0% |
| `create_pr` | 305 | 80 | 0 | 26.2% |
| `get_pr_diff` | 224 | 3 | 0 | 1.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_issues` | 192 | 0 | 3 | 0% |
| `get_pr_reviews` | 190 | 0 | 0 | 0% |
| `request_close_issue` | 190 | 2 | 0 | 1.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 139 | 0 | 0 | 0% |
| `search_code` | 133 | 0 | 0 | 0% |
| `list_pr_review_comments` | 125 | 0 | 0 | 0% |
| `list_prs` | 102 | 0 | 0 | 0% |
| `search_remote_code` | 95 | 33 | 0 | 34.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 59 | 0 | 0 | 0% |
| `create_root_issue` | 55 | 1 | 0 | 1.8% |
| `create_sub_issue` | 47 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `launch_sub_agent` | 41 | 2 | 0 | 4.9% |
| `delegate` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `list_issues` | 23 | 1 | 0 | 4.3% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 19 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `merge_base_into_branch` | 18 | 2 | 0 | 11.1% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_large` | 14 | 0 | 0 | 0% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `publish_draft` | 11 | 0 | 0 | 0% |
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
| `update_pr` | 3 | 0 | 0 | 0% |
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
| `other` | 10,537 | 77.7% |
| `edit` | 1,192 | 8.8% |
| `search` | 974 | 7.2% |
| `open` | 460 | 3.4% |
| `verify` | 405 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 39.9% |
| `conventions` | 150 | 24.8% |
| `japanese` | 133 | 22% |
| `writing/japanese` | 33 | 5.5% |
| `delivery/pipeline-setup` | 10 | 1.7% |
| `research/web-search` | 10 | 1.7% |
| `engineering/environment` | 7 | 1.2% |
| `engineering/secrets-in-a-check` | 6 | 1% |
| `web-search` | 5 | 0.8% |
| `docs/customer-doc` | 3 | 0.5% |
| `docs/design-doc` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-01 | `search` | 2 | 2 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
