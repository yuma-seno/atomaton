# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-15.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,186 | 2.2% | 147 | 5,108 | 13 | 11.1 |
| Last 30 days | 2,457 | 5.1% | 183 | 5,108 | 14 | 12.2 |
| Last year | 3,236 | 5.7% | 212 | 10,246 | 14 | 13.6 |
| All time | 3,236 | 5.7% | 212 | 10,246 | 14 | 13.6 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,052 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

498 sessions.

**Ran to an end without a report:** 158 of 489 sessions whose last run the core recorded as `completed` — 32.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,099,046,251 tokens** over 520 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 519 of 520 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,231,574 | 4,418,499 | 17,628,752 | 30,306,423 | 1,099,046,251 |
| messages per session | 119 | 256 | 337 | 523 | 67,058 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 190 | 38.2% |
| `reviewer` | 170 | 34.1% |
| `atomaton` | 123 | 24.7% |
| `architect` | 9 | 1.8% |
| `designer` | 6 | 1.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 14,359 | 305 | 166 | 2.1% |
| `read` | 7,590 | 51 | 5 | 0.7% |
| `grep` | 3,775 | 43 | 4 | 1.1% |
| `edit` | 2,127 | 50 | 0 | 2.4% |
| `fetch` | 513 | 54 | 1 | 10.5% |
| `load_skill` | 495 | 0 | 0 | 0% |
| `get_pr` | 454 | 4 | 0 | 0.9% |
| `get_issue_comments` | 444 | 0 | 0 | 0% |
| `get_check_runs` | 436 | 15 | 0 | 3.4% |
| `check_merge_readiness` | 393 | 6 | 0 | 1.5% |
| `commit_and_push` | 372 | 30 | 0 | 8.1% |
| `get_issue` | 336 | 0 | 0 | 0% |
| `write` | 308 | 4 | 0 | 1.3% |
| `get_pr_diff` | 255 | 1 | 0 | 0.4% |
| `create_pr` | 235 | 22 | 0 | 9.4% |
| `get_branch` | 202 | 4 | 0 | 2% |
| `get_pr_reviews` | 194 | 0 | 0 | 0% |
| `request_close_issue` | 164 | 2 | 0 | 1.2% |
| `glob` | 162 | 0 | 1 | 0% |
| `update_pr` | 149 | 12 | 0 | 8.1% |
| `merge_pr` | 141 | 2 | 0 | 1.4% |
| `list` | 127 | 1 | 0 | 0.8% |
| `list_pr_review_comments` | 104 | 0 | 0 | 0% |
| `render` | 103 | 1 | 0 | 1% |
| `search_issues` | 98 | 0 | 0 | 0% |
| `search_code` | 87 | 0 | 0 | 0% |
| `create_sub_issue` | 71 | 2 | 0 | 2.8% |
| `launch_sub_agent` | 40 | 2 | 0 | 5% |
| `merge_base_into_branch` | 36 | 3 | 0 | 8.3% |
| `list_prs` | 34 | 0 | 0 | 0% |
| `search_remote_code` | 28 | 5 | 0 | 17.9% |
| `delegate` | 26 | 1 | 0 | 3.8% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `create_root_issue` | 11 | 0 | 0 | 0% |
| `sync_branch` | 11 | 7 | 0 | 63.6% |
| `list_issues` | 10 | 0 | 0 | 0% |
| `delegate_large` | 9 | 2 | 0 | 22.2% |
| `delegate_readonly` | 6 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |
| `reload_environment` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 10,834 | 75.5% |
| `edit` | 1,714 | 11.9% |
| `search` | 933 | 6.5% |
| `open` | 460 | 3.2% |
| `verify` | 418 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 262 | 52.9% |
| `japanese` | 210 | 42.4% |
| `invariant-shape` | 10 | 2% |
| `web-search` | 5 | 1% |
| `environment` | 2 | 0.4% |
| `vector-design` | 2 | 0.4% |
| `visual-design` | 2 | 0.4% |
| `atomaton-surface` | 1 | 0.2% |
| `reference-repos` | 1 | 0.2% |

## Last 30 days

1,091 sessions.

**Ran to an end without a report:** 324 of 1,052 sessions whose last run the core recorded as `completed` — 30.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,229,085,308 tokens** over 1,063 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 1,062 of 1,063 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,240,317 | 4,391,484 | 12,578,255 | 35,882,108 | 2,229,085,308 |
| messages per session | 112 | 248 | 373 | 598 | 143,584 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 400 | 36.7% |
| `engineer` | 370 | 33.9% |
| `atomaton` | 303 | 27.8% |
| `architect` | 11 | 1% |
| `designer` | 7 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 28,186 | 611 | 410 | 2.2% |
| `read` | 17,749 | 139 | 14 | 0.8% |
| `grep` | 8,759 | 98 | 19 | 1.1% |
| `edit` | 5,120 | 122 | 0 | 2.4% |
| `fetch` | 1,291 | 96 | 1 | 7.4% |
| `load_skill` | 1,254 | 0 | 0 | 0% |
| `get_check_runs` | 1,015 | 37 | 0 | 3.6% |
| `get_issue_comments` | 997 | 1 | 1 | 0.1% |
| `get_pr` | 990 | 5 | 2 | 0.5% |
| `get_issue` | 835 | 1 | 2 | 0.1% |
| `check_merge_readiness` | 824 | 10 | 0 | 1.2% |
| `commit_and_push` | 750 | 54 | 0 | 7.2% |
| `write` | 611 | 10 | 0 | 1.6% |
| `list` | 586 | 4 | 0 | 0.7% |
| `get_branch` | 551 | 4 | 0 | 0.7% |
| `create_pr` | 518 | 56 | 0 | 10.8% |
| `glob` | 515 | 0 | 1 | 0% |
| `get_pr_diff` | 498 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 457 | 0 | 0 | 0% |
| `request_close_issue` | 367 | 4 | 0 | 1.1% |
| `merge_pr` | 328 | 2 | 0 | 0.6% |
| `search_issues` | 265 | 0 | 0 | 0% |
| `search_code` | 255 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 215 | 19 | 0 | 8.8% |
| `create_sub_issue` | 154 | 5 | 0 | 3.2% |
| `render` | 124 | 1 | 0 | 0.8% |
| `list_prs` | 115 | 0 | 4 | 0% |
| `search_remote_code` | 108 | 31 | 0 | 28.7% |
| `launch_sub_agent` | 88 | 2 | 0 | 2.3% |
| `merge_base_into_branch` | 82 | 5 | 0 | 6.1% |
| `delegate` | 56 | 2 | 0 | 3.6% |
| `delegate_readonly` | 53 | 0 | 0 | 0% |
| `create_root_issue` | 48 | 1 | 0 | 2.1% |
| `sync_branch` | 36 | 14 | 0 | 38.9% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `delegate_large` | 30 | 3 | 0 | 10% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `delegate_readonly_large` | 17 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `reload_environment` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 20,675 | 73.4% |
| `edit` | 2,928 | 10.4% |
| `search` | 2,471 | 8.8% |
| `open` | 1,106 | 3.9% |
| `verify` | 1,006 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 666 | 53.1% |
| `japanese` | 523 | 41.7% |
| `project/conventions` | 16 | 1.3% |
| `invariant-shape` | 15 | 1.2% |
| `web-search` | 14 | 1.1% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `vector-design` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `writing/japanese` | 3 | 0.2% |
| `research/web-search` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `reference-repos` | 1 | 0.1% |

## Last year

1,390 sessions.

**Ran to an end without a report:** 379 of 1,338 sessions whose last run the core recorded as `completed` — 28.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,340,020,325 tokens** over 1,453 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,450 of 1,453 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 5,020,062 | 20,308,488 | 73,718,100 | 3,340,020,325 |
| messages per session | 115 | 268 | 458 | 731 | 194,907 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 524 | 37.7% |
| `engineer` | 467 | 33.6% |
| `atomaton` | 380 | 27.3% |
| `architect` | 12 | 0.9% |
| `designer` | 7 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,451 | 779 | 531 | 2.1% |
| `read` | 23,878 | 171 | 14 | 0.7% |
| `grep` | 13,524 | 210 | 39 | 1.6% |
| `edit` | 7,270 | 157 | 0 | 2.2% |
| `fetch` | 2,333 | 194 | 1 | 8.3% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,354 | 50 | 0 | 3.7% |
| `get_issue_comments` | 1,350 | 1 | 11 | 0.1% |
| `get_pr` | 1,336 | 14 | 2 | 1% |
| `load_skill` | 1,334 | 9 | 0 | 0.7% |
| `get_issue` | 1,195 | 15 | 7 | 1.3% |
| `check_merge_readiness` | 1,031 | 10 | 0 | 1% |
| `list` | 948 | 9 | 0 | 0.9% |
| `commit_and_push` | 942 | 63 | 0 | 6.7% |
| `glob` | 832 | 1 | 2 | 0.1% |
| `write` | 808 | 12 | 0 | 1.5% |
| `get_branch` | 756 | 4 | 0 | 0.5% |
| `create_pr` | 686 | 111 | 0 | 16.2% |
| `get_pr_diff` | 637 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 539 | 0 | 0 | 0% |
| `request_close_issue` | 467 | 5 | 0 | 1.1% |
| `search_issues` | 396 | 0 | 3 | 0% |
| `merge_pr` | 393 | 2 | 0 | 0.5% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `search_code` | 307 | 0 | 2 | 0% |
| `update_pr` | 215 | 19 | 0 | 8.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 181 | 0 | 4 | 0% |
| `create_sub_issue` | 174 | 5 | 0 | 2.9% |
| `search_remote_code` | 151 | 45 | 0 | 29.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 124 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 113 | 4 | 0 | 3.5% |
| `merge_base_into_branch` | 86 | 5 | 0 | 5.8% |
| `delegate` | 84 | 2 | 0 | 2.4% |
| `delegate_readonly` | 82 | 0 | 0 | 0% |
| `create_root_issue` | 80 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 51 | 21 | 0 | 41.2% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 37 | 3 | 0 | 8.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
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
| `reload_environment` | 3 | 0 | 0 | 0% |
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
| `other` | 27,280 | 74.8% |
| `edit` | 3,560 | 9.8% |
| `search` | 2,998 | 8.2% |
| `open` | 1,369 | 3.8% |
| `verify` | 1,244 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 666 | 43.1% |
| `japanese` | 523 | 33.9% |
| `project/conventions` | 241 | 15.6% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 15 | 1% |
| `web-search` | 14 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `docs/customer-doc` | 3 | 0.2% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `vector-design` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `reference-repos` | 1 | 0.1% |

## All time

1,505 sessions.

**Ran to an end without a report:** 379 of 1,338 sessions whose last run the core recorded as `completed` — 28.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 115 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,340,020,325 tokens** over 1,453 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,450 of 1,453 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 5,020,062 | 20,308,488 | 73,718,100 | 3,340,020,325 |
| messages per session | 108 | 262 | 445 | 731 | 195,389 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 548 | 36.4% |
| `reviewer` | 533 | 35.4% |
| `atomaton` | 404 | 26.8% |
| `architect` | 12 | 0.8% |
| `designer` | 7 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,451 | 779 | 531 | 2.1% |
| `read` | 23,878 | 171 | 14 | 0.7% |
| `grep` | 13,524 | 210 | 39 | 1.6% |
| `edit` | 7,270 | 157 | 0 | 2.2% |
| `fetch` | 2,333 | 194 | 1 | 8.3% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,354 | 50 | 0 | 3.7% |
| `get_issue_comments` | 1,350 | 1 | 11 | 0.1% |
| `get_pr` | 1,336 | 14 | 2 | 1% |
| `load_skill` | 1,334 | 9 | 0 | 0.7% |
| `get_issue` | 1,195 | 15 | 7 | 1.3% |
| `check_merge_readiness` | 1,031 | 10 | 0 | 1% |
| `list` | 948 | 9 | 0 | 0.9% |
| `commit_and_push` | 942 | 63 | 0 | 6.7% |
| `glob` | 832 | 1 | 2 | 0.1% |
| `write` | 808 | 12 | 0 | 1.5% |
| `get_branch` | 756 | 4 | 0 | 0.5% |
| `create_pr` | 686 | 111 | 0 | 16.2% |
| `get_pr_diff` | 637 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 539 | 0 | 0 | 0% |
| `request_close_issue` | 467 | 5 | 0 | 1.1% |
| `search_issues` | 396 | 0 | 3 | 0% |
| `merge_pr` | 393 | 2 | 0 | 0.5% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `search_code` | 307 | 0 | 2 | 0% |
| `update_pr` | 215 | 19 | 0 | 8.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 181 | 0 | 4 | 0% |
| `create_sub_issue` | 174 | 5 | 0 | 2.9% |
| `search_remote_code` | 151 | 45 | 0 | 29.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 124 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 113 | 4 | 0 | 3.5% |
| `merge_base_into_branch` | 86 | 5 | 0 | 5.8% |
| `delegate` | 84 | 2 | 0 | 2.4% |
| `delegate_readonly` | 82 | 0 | 0 | 0% |
| `create_root_issue` | 80 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 51 | 21 | 0 | 41.2% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 37 | 3 | 0 | 8.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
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
| `reload_environment` | 3 | 0 | 0 | 0% |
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
| `other` | 27,280 | 74.8% |
| `edit` | 3,560 | 9.8% |
| `search` | 2,998 | 8.2% |
| `open` | 1,369 | 3.8% |
| `verify` | 1,244 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 666 | 43.1% |
| `japanese` | 523 | 33.9% |
| `project/conventions` | 241 | 15.6% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 15 | 1% |
| `web-search` | 14 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `docs/customer-doc` | 3 | 0.2% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `vector-design` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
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
