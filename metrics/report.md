# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-03.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 791 | 5.1% | 236 | 4,828 | 14 | 13.5 |
| Last 30 days | 1,123 | 8.4% | 254 | 6,099 | 14 | 15.0 |
| Last year | 1,661 | 7.3% | 248 | 10,246 | 14 | 16.0 |
| All time | 1,661 | 7.3% | 248 | 10,246 | 14 | 16.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,540 |
| `failed` | 106 |
| `stopped` | 13 |
| `context_limit` | 2 |

## Last 7 days

376 sessions.

**Ran to an end without a report:** 112 of 368 sessions whose last run the core recorded as `completed` — 30.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**655,751,209 tokens** over 344 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,210,174 | 4,200,006 | 8,883,240 | 12,578,255 | 655,751,209 |
| messages per session | 108 | 246 | 458 | 598 | 49,440 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 151 | 40.2% |
| `engineer` | 114 | 30.3% |
| `atomaton` | 109 | 29% |
| `architect` | 1 | 0.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,041 | 200 | 162 | 2.2% |
| `read` | 6,392 | 58 | 9 | 0.9% |
| `grep` | 3,212 | 50 | 11 | 1.6% |
| `edit` | 1,909 | 32 | 0 | 1.7% |
| `fetch` | 580 | 32 | 0 | 5.5% |
| `load_skill` | 512 | 0 | 0 | 0% |
| `get_check_runs` | 381 | 13 | 0 | 3.4% |
| `list` | 373 | 3 | 0 | 0.8% |
| `get_issue_comments` | 371 | 1 | 1 | 0.3% |
| `get_pr` | 362 | 1 | 2 | 0.3% |
| `get_issue` | 343 | 1 | 2 | 0.3% |
| `check_merge_readiness` | 298 | 4 | 0 | 1.3% |
| `glob` | 268 | 0 | 0 | 0% |
| `commit_and_push` | 252 | 16 | 0 | 6.3% |
| `get_branch` | 234 | 0 | 0 | 0% |
| `write` | 214 | 4 | 0 | 1.9% |
| `create_pr` | 193 | 24 | 0 | 12.4% |
| `get_pr_reviews` | 176 | 0 | 0 | 0% |
| `get_pr_diff` | 147 | 0 | 0 | 0% |
| `search_issues` | 142 | 0 | 0 | 0% |
| `request_close_issue` | 131 | 1 | 0 | 0.8% |
| `merge_pr` | 121 | 0 | 0 | 0% |
| `search_code` | 103 | 0 | 2 | 0% |
| `list_pr_review_comments` | 94 | 0 | 0 | 0% |
| `search_remote_code` | 68 | 21 | 0 | 30.9% |
| `list_prs` | 61 | 0 | 4 | 0% |
| `create_sub_issue` | 49 | 3 | 0 | 6.1% |
| `update_pr` | 39 | 1 | 0 | 2.6% |
| `merge_base_into_branch` | 37 | 2 | 0 | 5.4% |
| `delegate_readonly` | 35 | 0 | 0 | 0% |
| `create_root_issue` | 30 | 1 | 0 | 3.3% |
| `launch_sub_agent` | 30 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 19 | 1 | 0 | 5.3% |
| `list_issues` | 15 | 1 | 0 | 6.7% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `sync_branch` | 13 | 3 | 0 | 23.1% |
| `delegate_readonly_large` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 1 | 0 | 9.1% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,679 | 73.9% |
| `search` | 892 | 9.9% |
| `edit` | 796 | 8.8% |
| `verify` | 355 | 3.9% |
| `open` | 319 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 267 | 52.1% |
| `japanese` | 228 | 44.5% |
| `web-search` | 8 | 1.6% |
| `pipeline-setup` | 3 | 0.6% |
| `invariant-shape` | 2 | 0.4% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

491 sessions.

**Ran to an end without a report:** 134 of 477 sessions whose last run the core recorded as `completed` — 28.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,119,362,274 tokens** over 494 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 492 of 494 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 5,785,467 | 13,863,651 | 29,805,044 | 1,119,362,274 |
| messages per session | 115 | 277 | 439 | 598 | 70,127 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 199 | 40.5% |
| `engineer` | 162 | 33% |
| `atomaton` | 127 | 25.9% |
| `architect` | 2 | 0.4% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,132 | 286 | 208 | 2.2% |
| `read` | 8,700 | 69 | 9 | 0.8% |
| `grep` | 5,280 | 85 | 24 | 1.6% |
| `edit` | 2,604 | 50 | 0 | 1.9% |
| `fetch` | 1,147 | 87 | 0 | 7.6% |
| `load_skill` | 614 | 6 | 0 | 1% |
| `get_check_runs` | 509 | 15 | 0 | 2.9% |
| `list` | 499 | 5 | 0 | 1% |
| `get_pr` | 491 | 1 | 2 | 0.2% |
| `get_issue_comments` | 468 | 1 | 1 | 0.2% |
| `get_issue` | 429 | 2 | 2 | 0.5% |
| `glob` | 403 | 0 | 0 | 0% |
| `check_merge_readiness` | 380 | 4 | 0 | 1.1% |
| `commit_and_push` | 337 | 18 | 0 | 5.3% |
| `write` | 307 | 4 | 0 | 1.3% |
| `get_branch` | 289 | 0 | 0 | 0% |
| `create_pr` | 266 | 48 | 0 | 18% |
| `get_pr_reviews` | 224 | 0 | 0 | 0% |
| `get_pr_diff` | 186 | 0 | 0 | 0% |
| `request_close_issue` | 171 | 1 | 0 | 0.6% |
| `search_issues` | 166 | 0 | 0 | 0% |
| `merge_pr` | 152 | 0 | 0 | 0% |
| `search_code` | 130 | 0 | 2 | 0% |
| `list_pr_review_comments` | 129 | 0 | 0 | 0% |
| `search_remote_code` | 92 | 32 | 0 | 34.8% |
| `list_prs` | 81 | 0 | 4 | 0% |
| `create_sub_issue` | 55 | 3 | 0 | 5.5% |
| `delegate_readonly` | 42 | 0 | 0 | 0% |
| `merge_base_into_branch` | 40 | 2 | 0 | 5% |
| `update_pr` | 39 | 1 | 0 | 2.6% |
| `create_root_issue` | 38 | 1 | 0 | 2.6% |
| `launch_sub_agent` | 33 | 0 | 0 | 0% |
| `delegate` | 27 | 1 | 0 | 3.7% |
| `render` | 21 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 20 | 1 | 0 | 5% |
| `list_issues` | 18 | 1 | 0 | 5.6% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 5 | 0 | 31.3% |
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
| `other` | 10,197 | 77.7% |
| `edit` | 1,128 | 8.6% |
| `search` | 1,010 | 7.7% |
| `open` | 426 | 3.2% |
| `verify` | 371 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 271 | 42.7% |
| `japanese` | 228 | 36% |
| `project/conventions` | 73 | 11.5% |
| `writing/japanese` | 33 | 5.2% |
| `web-search` | 8 | 1.3% |
| `research/web-search` | 7 | 1.1% |
| `delivery/pipeline-setup` | 3 | 0.5% |
| `pipeline-setup` | 3 | 0.5% |
| `engineering/secrets-in-a-check` | 2 | 0.3% |
| `invariant-shape` | 2 | 0.3% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last year

708 sessions.

**Ran to an end without a report:** 178 of 687 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,818,424,196 tokens** over 768 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 766 of 768 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,254,452 | 5,484,738 | 17,629,142 | 73,718,100 | 1,818,424,196 |
| messages per session | 115 | 289 | 543 | 731 | 104,464 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 289 | 40.8% |
| `engineer` | 227 | 32.1% |
| `atomaton` | 189 | 26.7% |
| `architect` | 2 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 17,958 | 382 | 285 | 2.1% |
| `read` | 13,019 | 92 | 9 | 0.7% |
| `grep` | 8,275 | 162 | 31 | 2% |
| `edit` | 4,222 | 77 | 0 | 1.8% |
| `fetch` | 1,659 | 131 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 766 | 8 | 0 | 1% |
| `get_check_runs` | 744 | 26 | 0 | 3.5% |
| `get_issue_comments` | 735 | 1 | 11 | 0.1% |
| `get_pr` | 733 | 10 | 2 | 1.4% |
| `get_issue` | 710 | 15 | 7 | 2.1% |
| `load_skill` | 617 | 9 | 0 | 1.5% |
| `glob` | 603 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 526 | 4 | 0 | 0.8% |
| `commit_and_push` | 470 | 26 | 0 | 5.5% |
| `get_branch` | 447 | 0 | 0 | 0% |
| `write` | 433 | 6 | 0 | 1.4% |
| `create_pr` | 385 | 85 | 0 | 22.1% |
| `get_pr_diff` | 293 | 3 | 0 | 1% |
| `search_issues` | 276 | 0 | 3 | 0% |
| `get_pr_reviews` | 271 | 0 | 0 | 0% |
| `request_close_issue` | 248 | 2 | 0 | 0.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 196 | 0 | 0 | 0% |
| `list_pr_review_comments` | 165 | 0 | 0 | 0% |
| `search_code` | 155 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 129 | 0 | 4 | 0% |
| `search_remote_code` | 116 | 38 | 0 | 32.8% |
| `create_sub_issue` | 71 | 3 | 0 | 4.2% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `create_root_issue` | 66 | 2 | 0 | 3% |
| `delegate_readonly` | 66 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 56 | 2 | 0 | 3.6% |
| `delegate` | 48 | 1 | 0 | 2.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `merge_base_into_branch` | 42 | 2 | 0 | 4.8% |
| `update_pr` | 39 | 1 | 0 | 2.6% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `list_issues` | 32 | 1 | 0 | 3.1% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `sync_branch` | 29 | 10 | 0 | 34.5% |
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
| `other` | 13,810 | 76.9% |
| `edit` | 1,525 | 8.5% |
| `search` | 1,429 | 8% |
| `verify` | 602 | 3.4% |
| `open` | 592 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 271 | 32.8% |
| `project/conventions` | 241 | 29.1% |
| `japanese` | 228 | 27.6% |
| `writing/japanese` | 33 | 4% |
| `delivery/pipeline-setup` | 10 | 1.2% |
| `research/web-search` | 10 | 1.2% |
| `web-search` | 8 | 1% |
| `engineering/environment` | 7 | 0.8% |
| `engineering/secrets-in-a-check` | 6 | 0.7% |
| `docs/customer-doc` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `invariant-shape` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

744 sessions.

**Ran to an end without a report:** 178 of 687 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 36 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,818,424,196 tokens** over 768 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 766 of 768 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,254,452 | 5,484,738 | 17,629,142 | 73,718,100 | 1,818,424,196 |
| messages per session | 110 | 283 | 543 | 731 | 104,647 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 296 | 39.8% |
| `engineer` | 250 | 33.6% |
| `atomaton` | 195 | 26.2% |
| `architect` | 2 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 17,958 | 382 | 285 | 2.1% |
| `read` | 13,019 | 92 | 9 | 0.7% |
| `grep` | 8,275 | 162 | 31 | 2% |
| `edit` | 4,222 | 77 | 0 | 1.8% |
| `fetch` | 1,659 | 131 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 766 | 8 | 0 | 1% |
| `get_check_runs` | 744 | 26 | 0 | 3.5% |
| `get_issue_comments` | 735 | 1 | 11 | 0.1% |
| `get_pr` | 733 | 10 | 2 | 1.4% |
| `get_issue` | 710 | 15 | 7 | 2.1% |
| `load_skill` | 617 | 9 | 0 | 1.5% |
| `glob` | 603 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 526 | 4 | 0 | 0.8% |
| `commit_and_push` | 470 | 26 | 0 | 5.5% |
| `get_branch` | 447 | 0 | 0 | 0% |
| `write` | 433 | 6 | 0 | 1.4% |
| `create_pr` | 385 | 85 | 0 | 22.1% |
| `get_pr_diff` | 293 | 3 | 0 | 1% |
| `search_issues` | 276 | 0 | 3 | 0% |
| `get_pr_reviews` | 271 | 0 | 0 | 0% |
| `request_close_issue` | 248 | 2 | 0 | 0.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 196 | 0 | 0 | 0% |
| `list_pr_review_comments` | 165 | 0 | 0 | 0% |
| `search_code` | 155 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 129 | 0 | 4 | 0% |
| `search_remote_code` | 116 | 38 | 0 | 32.8% |
| `create_sub_issue` | 71 | 3 | 0 | 4.2% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `create_root_issue` | 66 | 2 | 0 | 3% |
| `delegate_readonly` | 66 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 56 | 2 | 0 | 3.6% |
| `delegate` | 48 | 1 | 0 | 2.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `merge_base_into_branch` | 42 | 2 | 0 | 4.8% |
| `update_pr` | 39 | 1 | 0 | 2.6% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `list_issues` | 32 | 1 | 0 | 3.1% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `sync_branch` | 29 | 10 | 0 | 34.5% |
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
| `other` | 13,810 | 76.9% |
| `edit` | 1,525 | 8.5% |
| `search` | 1,429 | 8% |
| `verify` | 602 | 3.4% |
| `open` | 592 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 271 | 32.8% |
| `project/conventions` | 241 | 29.1% |
| `japanese` | 228 | 27.6% |
| `writing/japanese` | 33 | 4% |
| `delivery/pipeline-setup` | 10 | 1.2% |
| `research/web-search` | 10 | 1.2% |
| `web-search` | 8 | 1% |
| `engineering/environment` | 7 | 0.8% |
| `engineering/secrets-in-a-check` | 6 | 0.7% |
| `docs/customer-doc` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `invariant-shape` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-03 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-03 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
