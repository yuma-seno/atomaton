# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-16.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,088 | 2.2% | 146 | 5,108 | 13 | 11.1 |
| Last 30 days | 2,483 | 5.1% | 183 | 5,108 | 14 | 12.1 |
| Last year | 3,263 | 5.6% | 210 | 10,246 | 14 | 13.6 |
| All time | 3,263 | 5.6% | 210 | 10,246 | 14 | 13.6 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,079 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

471 sessions.

**Ran to an end without a report:** 147 of 463 sessions whose last run the core recorded as `completed` — 31.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**969,274,153 tokens** over 476 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 475 of 476 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,178,350 | 4,360,042 | 17,628,752 | 30,306,423 | 969,274,153 |
| messages per session | 113 | 250 | 334 | 523 | 60,628 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 176 | 37.4% |
| `reviewer` | 157 | 33.3% |
| `atomaton` | 119 | 25.3% |
| `architect` | 12 | 2.5% |
| `designer` | 7 | 1.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,024 | 282 | 157 | 2.2% |
| `read` | 6,691 | 50 | 3 | 0.7% |
| `grep` | 3,321 | 38 | 2 | 1.1% |
| `edit` | 1,902 | 46 | 0 | 2.4% |
| `fetch` | 486 | 54 | 1 | 11.1% |
| `load_skill` | 454 | 1 | 0 | 0.2% |
| `get_issue_comments` | 414 | 0 | 0 | 0% |
| `get_pr` | 404 | 4 | 0 | 1% |
| `get_check_runs` | 398 | 14 | 0 | 3.5% |
| `check_merge_readiness` | 357 | 6 | 0 | 1.7% |
| `commit_and_push` | 341 | 30 | 0 | 8.8% |
| `get_issue` | 309 | 0 | 0 | 0% |
| `write` | 284 | 4 | 0 | 1.4% |
| `get_pr_diff` | 224 | 1 | 0 | 0.4% |
| `create_pr` | 222 | 24 | 0 | 10.8% |
| `get_branch` | 186 | 4 | 0 | 2.2% |
| `get_pr_reviews` | 172 | 0 | 0 | 0% |
| `request_close_issue` | 152 | 1 | 0 | 0.7% |
| `glob` | 151 | 1 | 1 | 0.7% |
| `merge_pr` | 128 | 2 | 0 | 1.6% |
| `update_pr` | 127 | 11 | 0 | 8.7% |
| `list` | 115 | 1 | 0 | 0.9% |
| `render` | 112 | 1 | 0 | 0.9% |
| `search_issues` | 92 | 0 | 0 | 0% |
| `list_pr_review_comments` | 91 | 0 | 0 | 0% |
| `search_code` | 89 | 0 | 0 | 0% |
| `create_sub_issue` | 77 | 2 | 0 | 2.6% |
| `launch_sub_agent` | 42 | 2 | 0 | 4.8% |
| `merge_base_into_branch` | 33 | 3 | 0 | 9.1% |
| `list_prs` | 32 | 0 | 0 | 0% |
| `delegate` | 24 | 1 | 0 | 4.2% |
| `search_remote_code` | 21 | 5 | 0 | 23.8% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `sync_branch` | 13 | 7 | 0 | 53.8% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_readonly_large` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `list_issues` | 10 | 0 | 0 | 0% |
| `delegate_large` | 9 | 2 | 0 | 22.2% |
| `reload_environment` | 4 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 9,729 | 74.7% |
| `edit` | 1,548 | 11.9% |
| `search` | 911 | 7% |
| `open` | 453 | 3.5% |
| `verify` | 383 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 243 | 53.5% |
| `japanese` | 187 | 41.2% |
| `invariant-shape` | 10 | 2.2% |
| `web-search` | 5 | 1.1% |
| `vector-design` | 3 | 0.7% |
| `reference-repos` | 2 | 0.4% |
| `visual-design` | 2 | 0.4% |
| `atomaton-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |

## Last 30 days

1,109 sessions.

**Ran to an end without a report:** 331 of 1,070 sessions whose last run the core recorded as `completed` — 30.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,231,861,502 tokens** over 1,073 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 1,072 of 1,073 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,231,574 | 4,376,923 | 12,578,255 | 35,882,108 | 2,231,861,502 |
| messages per session | 111 | 247 | 355 | 598 | 144,408 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 405 | 36.5% |
| `engineer` | 376 | 33.9% |
| `atomaton` | 306 | 27.6% |
| `architect` | 14 | 1.3% |
| `designer` | 8 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 28,404 | 616 | 411 | 2.2% |
| `read` | 17,781 | 141 | 14 | 0.8% |
| `grep` | 8,769 | 100 | 19 | 1.1% |
| `edit` | 5,111 | 122 | 0 | 2.4% |
| `fetch` | 1,293 | 96 | 1 | 7.4% |
| `load_skill` | 1,263 | 1 | 0 | 0.1% |
| `get_check_runs` | 1,015 | 37 | 0 | 3.6% |
| `get_issue_comments` | 1,011 | 1 | 1 | 0.1% |
| `get_pr` | 988 | 5 | 2 | 0.5% |
| `get_issue` | 841 | 1 | 2 | 0.1% |
| `check_merge_readiness` | 829 | 10 | 0 | 1.2% |
| `commit_and_push` | 753 | 54 | 0 | 7.2% |
| `write` | 623 | 10 | 0 | 1.6% |
| `list` | 589 | 4 | 0 | 0.7% |
| `get_branch` | 553 | 4 | 0 | 0.7% |
| `create_pr` | 526 | 59 | 0 | 11.2% |
| `glob` | 516 | 1 | 1 | 0.2% |
| `get_pr_diff` | 501 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 458 | 0 | 0 | 0% |
| `request_close_issue` | 368 | 4 | 0 | 1.1% |
| `merge_pr` | 330 | 2 | 0 | 0.6% |
| `search_issues` | 268 | 0 | 0 | 0% |
| `search_code` | 259 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 215 | 19 | 0 | 8.8% |
| `create_sub_issue` | 160 | 5 | 0 | 3.1% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 114 | 0 | 4 | 0% |
| `search_remote_code` | 108 | 31 | 0 | 28.7% |
| `launch_sub_agent` | 91 | 2 | 0 | 2.2% |
| `merge_base_into_branch` | 83 | 5 | 0 | 6% |
| `delegate_readonly` | 58 | 0 | 0 | 0% |
| `delegate` | 55 | 2 | 0 | 3.6% |
| `create_root_issue` | 48 | 1 | 0 | 2.1% |
| `sync_branch` | 37 | 14 | 0 | 37.8% |
| `delegate_large` | 31 | 3 | 0 | 9.7% |
| `list_issues` | 31 | 2 | 0 | 6.5% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `delegate_readonly_large` | 25 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 20,832 | 73.3% |
| `edit` | 2,955 | 10.4% |
| `search` | 2,485 | 8.7% |
| `open` | 1,125 | 4% |
| `verify` | 1,007 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 671 | 53.1% |
| `japanese` | 526 | 41.6% |
| `project/conventions` | 16 | 1.3% |
| `invariant-shape` | 15 | 1.2% |
| `web-search` | 14 | 1.1% |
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

1,409 sessions.

**Ran to an end without a report:** 386 of 1,357 sessions whose last run the core recorded as `completed` — 28.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,342,796,519 tokens** over 1,463 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,460 of 1,463 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,244,771 | 4,970,453 | 20,308,488 | 73,718,100 | 3,342,796,519 |
| messages per session | 114 | 268 | 450 | 731 | 195,882 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 529 | 37.5% |
| `engineer` | 473 | 33.6% |
| `atomaton` | 384 | 27.3% |
| `architect` | 15 | 1.1% |
| `designer` | 8 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,675 | 784 | 532 | 2.1% |
| `read` | 23,922 | 173 | 14 | 0.7% |
| `grep` | 13,543 | 212 | 39 | 1.6% |
| `edit` | 7,271 | 157 | 0 | 2.2% |
| `fetch` | 2,335 | 194 | 1 | 8.3% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,364 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,354 | 50 | 0 | 3.7% |
| `load_skill` | 1,344 | 10 | 0 | 0.7% |
| `get_pr` | 1,337 | 14 | 2 | 1% |
| `get_issue` | 1,201 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,036 | 10 | 0 | 1% |
| `list` | 951 | 9 | 0 | 0.9% |
| `commit_and_push` | 949 | 63 | 0 | 6.6% |
| `glob` | 834 | 2 | 2 | 0.2% |
| `write` | 822 | 12 | 0 | 1.5% |
| `get_branch` | 758 | 4 | 0 | 0.5% |
| `create_pr` | 696 | 114 | 0 | 16.4% |
| `get_pr_diff` | 640 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 540 | 0 | 0 | 0% |
| `request_close_issue` | 470 | 5 | 0 | 1.1% |
| `search_issues` | 399 | 0 | 3 | 0% |
| `merge_pr` | 395 | 2 | 0 | 0.5% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `search_code` | 311 | 0 | 2 | 0% |
| `update_pr` | 215 | 19 | 0 | 8.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 182 | 5 | 0 | 2.7% |
| `list_prs` | 181 | 0 | 4 | 0% |
| `search_remote_code` | 151 | 45 | 0 | 29.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 117 | 4 | 0 | 3.4% |
| `delegate_readonly` | 87 | 0 | 0 | 0% |
| `merge_base_into_branch` | 87 | 5 | 0 | 5.7% |
| `delegate` | 84 | 2 | 0 | 2.4% |
| `create_root_issue` | 81 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 53 | 21 | 0 | 39.6% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 39 | 3 | 0 | 7.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `delegate_readonly_large` | 32 | 0 | 3 | 0% |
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
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `reload_environment` | 5 | 0 | 0 | 0% |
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
| `other` | 27,441 | 74.8% |
| `edit` | 3,587 | 9.8% |
| `search` | 3,012 | 8.2% |
| `open` | 1,388 | 3.8% |
| `verify` | 1,247 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 671 | 43.2% |
| `japanese` | 526 | 33.8% |
| `project/conventions` | 241 | 15.5% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 15 | 1% |
| `web-search` | 14 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.5% |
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

1,524 sessions.

**Ran to an end without a report:** 386 of 1,357 sessions whose last run the core recorded as `completed` — 28.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 115 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,342,796,519 tokens** over 1,463 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,460 of 1,463 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,244,771 | 4,970,453 | 20,308,488 | 73,718,100 | 3,342,796,519 |
| messages per session | 107 | 260 | 445 | 731 | 196,364 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 554 | 36.4% |
| `reviewer` | 538 | 35.3% |
| `atomaton` | 408 | 26.8% |
| `architect` | 15 | 1% |
| `designer` | 8 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,675 | 784 | 532 | 2.1% |
| `read` | 23,922 | 173 | 14 | 0.7% |
| `grep` | 13,543 | 212 | 39 | 1.6% |
| `edit` | 7,271 | 157 | 0 | 2.2% |
| `fetch` | 2,335 | 194 | 1 | 8.3% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,364 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,354 | 50 | 0 | 3.7% |
| `load_skill` | 1,344 | 10 | 0 | 0.7% |
| `get_pr` | 1,337 | 14 | 2 | 1% |
| `get_issue` | 1,201 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,036 | 10 | 0 | 1% |
| `list` | 951 | 9 | 0 | 0.9% |
| `commit_and_push` | 949 | 63 | 0 | 6.6% |
| `glob` | 834 | 2 | 2 | 0.2% |
| `write` | 822 | 12 | 0 | 1.5% |
| `get_branch` | 758 | 4 | 0 | 0.5% |
| `create_pr` | 696 | 114 | 0 | 16.4% |
| `get_pr_diff` | 640 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 540 | 0 | 0 | 0% |
| `request_close_issue` | 470 | 5 | 0 | 1.1% |
| `search_issues` | 399 | 0 | 3 | 0% |
| `merge_pr` | 395 | 2 | 0 | 0.5% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `search_code` | 311 | 0 | 2 | 0% |
| `update_pr` | 215 | 19 | 0 | 8.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 182 | 5 | 0 | 2.7% |
| `list_prs` | 181 | 0 | 4 | 0% |
| `search_remote_code` | 151 | 45 | 0 | 29.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 117 | 4 | 0 | 3.4% |
| `delegate_readonly` | 87 | 0 | 0 | 0% |
| `merge_base_into_branch` | 87 | 5 | 0 | 5.7% |
| `delegate` | 84 | 2 | 0 | 2.4% |
| `create_root_issue` | 81 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 53 | 21 | 0 | 39.6% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 39 | 3 | 0 | 7.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `delegate_readonly_large` | 32 | 0 | 3 | 0% |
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
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `reload_environment` | 5 | 0 | 0 | 0% |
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
| `other` | 27,441 | 74.8% |
| `edit` | 3,587 | 9.8% |
| `search` | 3,012 | 8.2% |
| `open` | 1,388 | 3.8% |
| `verify` | 1,247 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 671 | 43.2% |
| `japanese` | 526 | 33.8% |
| `project/conventions` | 241 | 15.5% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 15 | 1% |
| `web-search` | 14 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.5% |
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
