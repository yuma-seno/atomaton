# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-05.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 818 | 3.8% | 241 | 4,828 | 15 | 13.3 |
| Last 30 days | 1,223 | 8.4% | 244 | 6,099 | 14 | 14.7 |
| Last year | 1,761 | 7.4% | 245 | 10,246 | 14 | 15.6 |
| All time | 1,761 | 7.4% | 245 | 10,246 | 14 | 15.6 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,631 |
| `failed` | 114 |
| `stopped` | 13 |
| `context_limit` | 3 |

## Last 7 days

391 sessions.

**Ran to an end without a report:** 109 of 380 sessions whose last run the core recorded as `completed` — 28.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**731,368,963 tokens** over 362 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.1% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,260,399 | 4,376,923 | 9,217,315 | 12,578,255 | 731,368,963 |
| messages per session | 109 | 246 | 458 | 598 | 51,756 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 158 | 40.4% |
| `engineer` | 116 | 29.7% |
| `atomaton` | 114 | 29.2% |
| `architect` | 2 | 0.5% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,346 | 205 | 169 | 2.2% |
| `read` | 6,801 | 57 | 9 | 0.8% |
| `grep` | 3,355 | 40 | 10 | 1.2% |
| `edit` | 2,050 | 41 | 0 | 2% |
| `fetch` | 562 | 33 | 0 | 5.9% |
| `load_skill` | 525 | 0 | 0 | 0% |
| `get_check_runs` | 399 | 12 | 0 | 3% |
| `get_issue_comments` | 394 | 1 | 1 | 0.3% |
| `get_pr` | 379 | 1 | 2 | 0.3% |
| `get_issue` | 352 | 1 | 2 | 0.3% |
| `list` | 347 | 2 | 0 | 0.6% |
| `check_merge_readiness` | 311 | 4 | 0 | 1.3% |
| `glob` | 279 | 0 | 0 | 0% |
| `commit_and_push` | 265 | 16 | 0 | 6% |
| `get_branch` | 244 | 0 | 0 | 0% |
| `write` | 214 | 4 | 0 | 1.9% |
| `create_pr` | 195 | 21 | 0 | 10.8% |
| `get_pr_reviews` | 180 | 0 | 0 | 0% |
| `get_pr_diff` | 153 | 0 | 0 | 0% |
| `request_close_issue` | 132 | 1 | 0 | 0.8% |
| `search_issues` | 128 | 0 | 0 | 0% |
| `merge_pr` | 125 | 0 | 0 | 0% |
| `list_pr_review_comments` | 99 | 0 | 0 | 0% |
| `search_code` | 92 | 0 | 2 | 0% |
| `search_remote_code` | 66 | 19 | 0 | 28.8% |
| `list_prs` | 60 | 0 | 4 | 0% |
| `create_sub_issue` | 54 | 3 | 0 | 5.6% |
| `update_pr` | 52 | 4 | 0 | 7.7% |
| `merge_base_into_branch` | 42 | 2 | 0 | 4.8% |
| `launch_sub_agent` | 33 | 0 | 0 | 0% |
| `create_root_issue` | 30 | 1 | 0 | 3.3% |
| `delegate_readonly` | 27 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 18 | 1 | 0 | 5.6% |
| `list_issues` | 17 | 2 | 0 | 11.8% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `sync_branch` | 15 | 2 | 0 | 13.3% |
| `delegate_large` | 10 | 1 | 0 | 10% |
| `delegate_readonly_large` | 10 | 0 | 0 | 0% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,918 | 74% |
| `search` | 937 | 10% |
| `edit` | 773 | 8.3% |
| `verify` | 381 | 4.1% |
| `open` | 337 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 277 | 52.8% |
| `japanese` | 232 | 44.2% |
| `web-search` | 7 | 1.3% |
| `invariant-shape` | 3 | 0.6% |
| `pipeline-setup` | 3 | 0.6% |
| `environment` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

536 sessions.

**Ran to an end without a report:** 139 of 518 sessions whose last run the core recorded as `completed` — 26.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,228,163,283 tokens** over 540 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 538 of 540 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,260,399 | 5,892,619 | 13,477,611 | 29,805,044 | 1,228,163,283 |
| messages per session | 115 | 275 | 425 | 598 | 75,761 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 216 | 40.3% |
| `engineer` | 172 | 32.1% |
| `atomaton` | 144 | 26.9% |
| `architect` | 3 | 0.6% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,906 | 299 | 222 | 2.2% |
| `read` | 9,573 | 73 | 9 | 0.8% |
| `grep` | 5,689 | 85 | 24 | 1.5% |
| `edit` | 2,865 | 63 | 0 | 2.2% |
| `fetch` | 1,162 | 88 | 0 | 7.6% |
| `load_skill` | 669 | 6 | 0 | 0.9% |
| `get_check_runs` | 547 | 15 | 0 | 2.7% |
| `get_pr` | 527 | 1 | 2 | 0.2% |
| `get_issue_comments` | 526 | 1 | 1 | 0.2% |
| `list` | 513 | 5 | 0 | 1% |
| `get_issue` | 464 | 2 | 2 | 0.4% |
| `glob` | 429 | 0 | 0 | 0% |
| `check_merge_readiness` | 410 | 4 | 0 | 1% |
| `commit_and_push` | 361 | 18 | 0 | 5% |
| `write` | 314 | 4 | 0 | 1.3% |
| `get_branch` | 307 | 0 | 0 | 0% |
| `create_pr` | 281 | 49 | 0 | 17.4% |
| `get_pr_reviews` | 241 | 0 | 0 | 0% |
| `get_pr_diff` | 204 | 0 | 0 | 0% |
| `request_close_issue` | 183 | 1 | 0 | 0.5% |
| `search_issues` | 170 | 0 | 0 | 0% |
| `merge_pr` | 165 | 0 | 0 | 0% |
| `search_code` | 149 | 0 | 2 | 0% |
| `list_pr_review_comments` | 143 | 0 | 0 | 0% |
| `search_remote_code` | 92 | 32 | 0 | 34.8% |
| `list_prs` | 86 | 0 | 4 | 0% |
| `create_sub_issue` | 60 | 3 | 0 | 5% |
| `update_pr` | 52 | 4 | 0 | 7.7% |
| `merge_base_into_branch` | 45 | 2 | 0 | 4.4% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `create_root_issue` | 40 | 1 | 0 | 2.5% |
| `launch_sub_agent` | 36 | 0 | 0 | 0% |
| `delegate` | 27 | 1 | 0 | 3.7% |
| `list_issues` | 21 | 2 | 0 | 9.5% |
| `render` | 21 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 20 | 1 | 0 | 5% |
| `sync_branch` | 20 | 5 | 0 | 25% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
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
| `other` | 10,740 | 77.2% |
| `edit` | 1,194 | 8.6% |
| `search` | 1,096 | 7.9% |
| `open` | 465 | 3.3% |
| `verify` | 411 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 303 | 44% |
| `japanese` | 250 | 36.3% |
| `project/conventions` | 73 | 10.6% |
| `writing/japanese` | 33 | 4.8% |
| `web-search` | 8 | 1.2% |
| `research/web-search` | 7 | 1% |
| `delivery/pipeline-setup` | 3 | 0.4% |
| `invariant-shape` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `engineering/secrets-in-a-check` | 2 | 0.3% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

753 sessions.

**Ran to an end without a report:** 183 of 728 sessions whose last run the core recorded as `completed` — 25.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,927,225,205 tokens** over 814 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 812 of 814 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 5,490,451 | 16,895,165 | 73,718,100 | 1,927,225,205 |
| messages per session | 114 | 286 | 543 | 731 | 110,098 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 306 | 40.6% |
| `engineer` | 237 | 31.5% |
| `atomaton` | 206 | 27.4% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 18,732 | 395 | 299 | 2.1% |
| `read` | 13,892 | 96 | 9 | 0.7% |
| `grep` | 8,684 | 162 | 31 | 1.9% |
| `edit` | 4,483 | 90 | 0 | 2% |
| `fetch` | 1,674 | 132 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 793 | 1 | 11 | 0.1% |
| `get_check_runs` | 782 | 26 | 0 | 3.3% |
| `list` | 780 | 8 | 0 | 1% |
| `get_pr` | 769 | 10 | 2 | 1.3% |
| `get_issue` | 745 | 15 | 7 | 2% |
| `load_skill` | 672 | 9 | 0 | 1.3% |
| `glob` | 629 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 556 | 4 | 0 | 0.7% |
| `commit_and_push` | 494 | 26 | 0 | 5.3% |
| `get_branch` | 465 | 0 | 0 | 0% |
| `write` | 440 | 6 | 0 | 1.4% |
| `create_pr` | 400 | 86 | 0 | 21.5% |
| `get_pr_diff` | 311 | 3 | 0 | 1% |
| `get_pr_reviews` | 288 | 0 | 0 | 0% |
| `search_issues` | 280 | 0 | 3 | 0% |
| `request_close_issue` | 260 | 2 | 0 | 0.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 209 | 0 | 0 | 0% |
| `list_pr_review_comments` | 179 | 0 | 0 | 0% |
| `search_code` | 174 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 134 | 0 | 4 | 0% |
| `search_remote_code` | 116 | 38 | 0 | 32.8% |
| `create_sub_issue` | 76 | 3 | 0 | 3.9% |
| `create_root_issue` | 68 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 67 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 59 | 2 | 0 | 3.4% |
| `update_pr` | 52 | 4 | 0 | 7.7% |
| `delegate` | 48 | 1 | 0 | 2.1% |
| `merge_base_into_branch` | 47 | 2 | 0 | 4.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `sync_branch` | 33 | 10 | 0 | 30.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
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
| `other` | 14,353 | 76.6% |
| `edit` | 1,591 | 8.5% |
| `search` | 1,515 | 8.1% |
| `verify` | 642 | 3.4% |
| `open` | 631 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 303 | 34.4% |
| `japanese` | 250 | 28.3% |
| `project/conventions` | 241 | 27.3% |
| `writing/japanese` | 33 | 3.7% |
| `delivery/pipeline-setup` | 10 | 1.1% |
| `research/web-search` | 10 | 1.1% |
| `web-search` | 8 | 0.9% |
| `engineering/environment` | 7 | 0.8% |
| `engineering/secrets-in-a-check` | 6 | 0.7% |
| `docs/customer-doc` | 3 | 0.3% |
| `invariant-shape` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

789 sessions.

**Ran to an end without a report:** 183 of 728 sessions whose last run the core recorded as `completed` — 25.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 36 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,927,225,205 tokens** over 814 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 812 of 814 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 5,490,451 | 16,895,165 | 73,718,100 | 1,927,225,205 |
| messages per session | 110 | 281 | 543 | 731 | 110,281 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 313 | 39.7% |
| `engineer` | 260 | 33% |
| `atomaton` | 212 | 26.9% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 18,732 | 395 | 299 | 2.1% |
| `read` | 13,892 | 96 | 9 | 0.7% |
| `grep` | 8,684 | 162 | 31 | 1.9% |
| `edit` | 4,483 | 90 | 0 | 2% |
| `fetch` | 1,674 | 132 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 793 | 1 | 11 | 0.1% |
| `get_check_runs` | 782 | 26 | 0 | 3.3% |
| `list` | 780 | 8 | 0 | 1% |
| `get_pr` | 769 | 10 | 2 | 1.3% |
| `get_issue` | 745 | 15 | 7 | 2% |
| `load_skill` | 672 | 9 | 0 | 1.3% |
| `glob` | 629 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 556 | 4 | 0 | 0.7% |
| `commit_and_push` | 494 | 26 | 0 | 5.3% |
| `get_branch` | 465 | 0 | 0 | 0% |
| `write` | 440 | 6 | 0 | 1.4% |
| `create_pr` | 400 | 86 | 0 | 21.5% |
| `get_pr_diff` | 311 | 3 | 0 | 1% |
| `get_pr_reviews` | 288 | 0 | 0 | 0% |
| `search_issues` | 280 | 0 | 3 | 0% |
| `request_close_issue` | 260 | 2 | 0 | 0.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 209 | 0 | 0 | 0% |
| `list_pr_review_comments` | 179 | 0 | 0 | 0% |
| `search_code` | 174 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 134 | 0 | 4 | 0% |
| `search_remote_code` | 116 | 38 | 0 | 32.8% |
| `create_sub_issue` | 76 | 3 | 0 | 3.9% |
| `create_root_issue` | 68 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 67 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 59 | 2 | 0 | 3.4% |
| `update_pr` | 52 | 4 | 0 | 7.7% |
| `delegate` | 48 | 1 | 0 | 2.1% |
| `merge_base_into_branch` | 47 | 2 | 0 | 4.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `sync_branch` | 33 | 10 | 0 | 30.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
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
| `other` | 14,353 | 76.6% |
| `edit` | 1,591 | 8.5% |
| `search` | 1,515 | 8.1% |
| `verify` | 642 | 3.4% |
| `open` | 631 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 303 | 34.4% |
| `japanese` | 250 | 28.3% |
| `project/conventions` | 241 | 27.3% |
| `writing/japanese` | 33 | 3.7% |
| `delivery/pipeline-setup` | 10 | 1.1% |
| `research/web-search` | 10 | 1.1% |
| `web-search` | 8 | 0.9% |
| `engineering/environment` | 7 | 0.8% |
| `engineering/secrets-in-a-check` | 6 | 0.7% |
| `docs/customer-doc` | 3 | 0.3% |
| `invariant-shape` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-05 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-05 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
