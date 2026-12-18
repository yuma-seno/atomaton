# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-18.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,183 | 1.4% | 69 | 4,391 | 9 | 8.6 |
| Last 30 days | 2,925 | 4.3% | 141 | 5,108 | 12 | 11.0 |
| Last year | 3,706 | 5% | 178 | 10,246 | 12 | 12.3 |
| All time | 3,706 | 5% | 178 | 10,246 | 12 | 12.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,522 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

516 sessions.

**Ran to an end without a report:** 110 of 511 sessions whose last run the core recorded as `completed` — 21.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**774,397,007 tokens** over 594 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.1% of that prompt was served from cache**, over the 585 of 594 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 454,572 | 3,131,825 | 11,979,849 | 30,306,423 | 774,397,007 |
| messages per session | 71 | 229 | 330 | 523 | 50,318 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 181 | 35.1% |
| `reviewer` | 175 | 33.9% |
| `atomaton` | 123 | 23.8% |
| `architect` | 30 | 5.8% |
| `designer` | 7 | 1.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,365 | 272 | 147 | 2.6% |
| `read` | 4,738 | 60 | 6 | 1.3% |
| `grep` | 2,452 | 64 | 1 | 2.6% |
| `edit` | 1,482 | 39 | 1 | 2.6% |
| `fetch` | 444 | 44 | 1 | 9.9% |
| `check_merge_readiness` | 343 | 2 | 0 | 0.6% |
| `load_skill` | 343 | 1 | 2 | 0.3% |
| `commit_and_push` | 327 | 29 | 1 | 8.9% |
| `get_issue_comments` | 319 | 0 | 1 | 0% |
| `get_pr` | 313 | 5 | 1 | 1.6% |
| `get_check_runs` | 290 | 10 | 0 | 3.4% |
| `write` | 283 | 3 | 0 | 1.1% |
| `get_issue` | 260 | 0 | 0 | 0% |
| `create_pr` | 256 | 49 | 1 | 19.1% |
| `get_pr_diff` | 179 | 1 | 0 | 0.6% |
| `request_close_issue` | 172 | 1 | 0 | 0.6% |
| `get_branch` | 152 | 0 | 0 | 0% |
| `glob` | 139 | 1 | 0 | 0.7% |
| `merge_pr` | 133 | 0 | 0 | 0% |
| `render` | 112 | 1 | 0 | 0.9% |
| `get_pr_reviews` | 110 | 1 | 0 | 0.9% |
| `search_code` | 105 | 0 | 0 | 0% |
| `update_pr` | 104 | 9 | 0 | 8.7% |
| `create_sub_issue` | 97 | 3 | 1 | 3.1% |
| `list` | 89 | 1 | 0 | 1.1% |
| `search_issues` | 83 | 1 | 0 | 1.2% |
| `launch_sub_agent` | 63 | 3 | 0 | 4.8% |
| `list_pr_review_comments` | 54 | 0 | 0 | 0% |
| `merge_base_into_branch` | 39 | 8 | 0 | 20.5% |
| `delegate` | 30 | 1 | 0 | 3.3% |
| `list_prs` | 28 | 0 | 0 | 0% |
| `delegate_readonly` | 25 | 0 | 0 | 0% |
| `search_remote_code` | 24 | 7 | 0 | 29.2% |
| `delegate_readonly_large` | 23 | 0 | 0 | 0% |
| `get_workflow_run` | 20 | 1 | 0 | 5% |
| `list_workflow_runs` | 19 | 0 | 0 | 0% |
| `delegate_large` | 18 | 2 | 0 | 11.1% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `get_job_log` | 17 | 3 | 0 | 17.6% |
| `sync_branch` | 16 | 10 | 0 | 62.5% |
| `list_issues` | 10 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `reload_environment` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,495 | 72.3% |
| `edit` | 1,306 | 12.6% |
| `search` | 828 | 8% |
| `open` | 485 | 4.7% |
| `verify` | 251 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 184 | 53.6% |
| `japanese` | 137 | 39.9% |
| `invariant-shape` | 7 | 2% |
| `reference-repos` | 4 | 1.2% |
| `vector-design` | 3 | 0.9% |
| `web-search` | 3 | 0.9% |
| `environment` | 2 | 0.6% |
| `visual-design` | 2 | 0.6% |
| `atomaton-surface` | 1 | 0.3% |

## Last 30 days

1,300 sessions.

**Ran to an end without a report:** 344 of 1,261 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,342,774,946 tokens** over 1,343 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 1,334 of 1,343 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 898,614 | 3,861,930 | 11,546,188 | 35,882,108 | 2,342,774,946 |
| messages per session | 99 | 240 | 346 | 598 | 153,945 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 473 | 36.4% |
| `engineer` | 436 | 33.5% |
| `atomaton` | 347 | 26.7% |
| `architect` | 36 | 2.8% |
| `designer` | 8 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 29,665 | 681 | 446 | 2.3% |
| `read` | 18,378 | 163 | 17 | 0.9% |
| `grep` | 9,175 | 133 | 19 | 1.4% |
| `edit` | 5,305 | 134 | 1 | 2.5% |
| `fetch` | 1,354 | 97 | 1 | 7.2% |
| `load_skill` | 1,319 | 1 | 2 | 0.1% |
| `get_check_runs` | 1,055 | 40 | 0 | 3.8% |
| `get_issue_comments` | 1,035 | 1 | 2 | 0.1% |
| `get_pr` | 1,034 | 6 | 3 | 0.6% |
| `check_merge_readiness` | 947 | 10 | 0 | 1.1% |
| `get_issue` | 870 | 1 | 2 | 0.1% |
| `commit_and_push` | 852 | 62 | 1 | 7.3% |
| `write` | 694 | 10 | 0 | 1.4% |
| `create_pr` | 636 | 93 | 1 | 14.6% |
| `list` | 607 | 4 | 0 | 0.7% |
| `get_branch` | 595 | 4 | 0 | 0.7% |
| `glob` | 548 | 1 | 1 | 0.2% |
| `get_pr_diff` | 536 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 461 | 1 | 0 | 0.2% |
| `request_close_issue` | 436 | 4 | 0 | 0.9% |
| `merge_pr` | 384 | 2 | 0 | 0.5% |
| `search_issues` | 308 | 1 | 0 | 0.3% |
| `search_code` | 305 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 231 | 20 | 0 | 8.7% |
| `create_sub_issue` | 195 | 6 | 1 | 3.1% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 123 | 0 | 4 | 0% |
| `launch_sub_agent` | 118 | 3 | 0 | 2.5% |
| `search_remote_code` | 113 | 34 | 0 | 30.1% |
| `merge_base_into_branch` | 104 | 12 | 0 | 11.5% |
| `delegate_readonly` | 75 | 0 | 0 | 0% |
| `delegate` | 68 | 2 | 0 | 2.9% |
| `create_root_issue` | 52 | 1 | 0 | 1.9% |
| `sync_branch` | 45 | 19 | 0 | 42.2% |
| `delegate_large` | 43 | 3 | 0 | 7% |
| `delegate_readonly_large` | 40 | 0 | 0 | 0% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `get_workflow_run` | 20 | 1 | 0 | 5% |
| `list_workflow_runs` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `get_job_log` | 17 | 3 | 0 | 17.6% |
| `reload_environment` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 21,611 | 72.9% |
| `edit` | 3,162 | 10.7% |
| `search` | 2,612 | 8.8% |
| `open` | 1,236 | 4.2% |
| `verify` | 1,044 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 699 | 53% |
| `japanese` | 551 | 41.8% |
| `invariant-shape` | 16 | 1.2% |
| `project/conventions` | 15 | 1.1% |
| `web-search` | 15 | 1.1% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `research/web-search` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `writing/japanese` | 1 | 0.1% |

## Last year

1,601 sessions.

**Ran to an end without a report:** 399 of 1,549 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,453,709,963 tokens** over 1,733 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,722 of 1,733 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 970,889 | 4,433,208 | 16,895,165 | 73,718,100 | 3,453,709,963 |
| messages per session | 105 | 258 | 439 | 731 | 205,446 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 597 | 37.3% |
| `engineer` | 533 | 33.3% |
| `atomaton` | 426 | 26.6% |
| `architect` | 37 | 2.3% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,939 | 849 | 567 | 2.2% |
| `read` | 24,523 | 195 | 17 | 0.8% |
| `grep` | 13,951 | 245 | 39 | 1.8% |
| `edit` | 7,465 | 169 | 1 | 2.3% |
| `fetch` | 2,396 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,402 | 10 | 2 | 0.7% |
| `get_check_runs` | 1,394 | 53 | 0 | 3.8% |
| `get_issue_comments` | 1,389 | 1 | 12 | 0.1% |
| `get_pr` | 1,384 | 15 | 3 | 1.1% |
| `get_issue` | 1,232 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,154 | 10 | 0 | 0.9% |
| `commit_and_push` | 1,048 | 71 | 1 | 6.8% |
| `list` | 969 | 9 | 0 | 0.9% |
| `write` | 893 | 12 | 0 | 1.3% |
| `glob` | 867 | 2 | 2 | 0.2% |
| `create_pr` | 806 | 148 | 1 | 18.4% |
| `get_branch` | 800 | 4 | 0 | 0.5% |
| `get_pr_diff` | 675 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 543 | 1 | 0 | 0.2% |
| `request_close_issue` | 539 | 5 | 0 | 0.9% |
| `merge_pr` | 449 | 2 | 0 | 0.4% |
| `search_issues` | 439 | 1 | 3 | 0.2% |
| `search_code` | 357 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 231 | 20 | 0 | 8.7% |
| `create_sub_issue` | 217 | 6 | 1 | 2.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 190 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 144 | 5 | 0 | 3.5% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 108 | 12 | 0 | 11.1% |
| `delegate_readonly` | 104 | 0 | 0 | 0% |
| `delegate` | 97 | 2 | 0 | 2.1% |
| `create_root_issue` | 85 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 61 | 26 | 0 | 42.6% |
| `delegate_large` | 51 | 3 | 0 | 5.9% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `delegate_readonly_large` | 47 | 0 | 3 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_workflow_run` | 20 | 1 | 0 | 5% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `list_workflow_runs` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `get_job_log` | 17 | 3 | 0 | 17.6% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `reload_environment` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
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
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 28,222 | 74.4% |
| `edit` | 3,794 | 10% |
| `search` | 3,139 | 8.3% |
| `open` | 1,499 | 4% |
| `verify` | 1,285 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 699 | 43.4% |
| `japanese` | 551 | 34.2% |
| `project/conventions` | 241 | 15% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `environment` | 4 | 0.2% |
| `reference-repos` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## All time

1,717 sessions.

**Ran to an end without a report:** 399 of 1,549 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 116 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,453,709,963 tokens** over 1,733 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,722 of 1,733 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 970,889 | 4,433,208 | 16,895,165 | 73,718,100 | 3,453,709,963 |
| messages per session | 98 | 253 | 425 | 731 | 205,931 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 615 | 35.8% |
| `reviewer` | 606 | 35.3% |
| `atomaton` | 450 | 26.2% |
| `architect` | 37 | 2.2% |
| `designer` | 8 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,939 | 849 | 567 | 2.2% |
| `read` | 24,523 | 195 | 17 | 0.8% |
| `grep` | 13,951 | 245 | 39 | 1.8% |
| `edit` | 7,465 | 169 | 1 | 2.3% |
| `fetch` | 2,396 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,402 | 10 | 2 | 0.7% |
| `get_check_runs` | 1,394 | 53 | 0 | 3.8% |
| `get_issue_comments` | 1,389 | 1 | 12 | 0.1% |
| `get_pr` | 1,384 | 15 | 3 | 1.1% |
| `get_issue` | 1,232 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,154 | 10 | 0 | 0.9% |
| `commit_and_push` | 1,048 | 71 | 1 | 6.8% |
| `list` | 969 | 9 | 0 | 0.9% |
| `write` | 893 | 12 | 0 | 1.3% |
| `glob` | 867 | 2 | 2 | 0.2% |
| `create_pr` | 806 | 148 | 1 | 18.4% |
| `get_branch` | 800 | 4 | 0 | 0.5% |
| `get_pr_diff` | 675 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 543 | 1 | 0 | 0.2% |
| `request_close_issue` | 539 | 5 | 0 | 0.9% |
| `merge_pr` | 449 | 2 | 0 | 0.4% |
| `search_issues` | 439 | 1 | 3 | 0.2% |
| `search_code` | 357 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 231 | 20 | 0 | 8.7% |
| `create_sub_issue` | 217 | 6 | 1 | 2.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 190 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 144 | 5 | 0 | 3.5% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 108 | 12 | 0 | 11.1% |
| `delegate_readonly` | 104 | 0 | 0 | 0% |
| `delegate` | 97 | 2 | 0 | 2.1% |
| `create_root_issue` | 85 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 61 | 26 | 0 | 42.6% |
| `delegate_large` | 51 | 3 | 0 | 5.9% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `delegate_readonly_large` | 47 | 0 | 3 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_workflow_run` | 20 | 1 | 0 | 5% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `list_workflow_runs` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `get_job_log` | 17 | 3 | 0 | 17.6% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `reload_environment` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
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
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 28,222 | 74.4% |
| `edit` | 3,794 | 10% |
| `search` | 3,139 | 8.3% |
| `open` | 1,499 | 4% |
| `verify` | 1,285 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 699 | 43.4% |
| `japanese` | 551 | 34.2% |
| `project/conventions` | 241 | 15% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `environment` | 4 | 0.2% |
| `reference-repos` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-18 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-18 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-18 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `diagram`
- `explainer-video`
- `gh-actions-surface`
- `screenshot`
- `secrets-in-a-check`
