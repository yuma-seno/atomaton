# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-14.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,056 | 2.2% | 148 | 5,108 | 14 | 11.0 |
| Last 30 days | 2,271 | 5.6% | 185 | 5,108 | 14 | 12.2 |
| Last year | 3,025 | 6% | 213 | 10,246 | 14 | 13.8 |
| All time | 3,025 | 6% | 213 | 10,246 | 14 | 13.8 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,844 |
| `failed` | 138 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

444 sessions.

**Ran to an end without a report:** 150 of 435 sessions whose last run the core recorded as `completed` — 34.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,054,343,152 tokens** over 458 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.1% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,261,614 | 4,609,976 | 27,870,484 | 35,882,108 | 1,054,343,152 |
| messages per session | 127 | 263 | 337 | 523 | 62,641 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 167 | 37.6% |
| `reviewer` | 152 | 34.2% |
| `atomaton` | 115 | 25.9% |
| `architect` | 7 | 1.6% |
| `designer` | 3 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,431 | 281 | 164 | 2.1% |
| `read` | 7,297 | 46 | 5 | 0.6% |
| `grep` | 3,572 | 38 | 4 | 1.1% |
| `edit` | 1,981 | 52 | 0 | 2.6% |
| `fetch` | 522 | 53 | 1 | 10.2% |
| `load_skill` | 462 | 0 | 0 | 0% |
| `get_issue_comments` | 422 | 0 | 0 | 0% |
| `get_pr` | 420 | 3 | 0 | 0.7% |
| `get_check_runs` | 406 | 17 | 0 | 4.2% |
| `check_merge_readiness` | 348 | 6 | 0 | 1.7% |
| `commit_and_push` | 336 | 29 | 0 | 8.6% |
| `get_issue` | 311 | 0 | 0 | 0% |
| `write` | 284 | 2 | 0 | 0.7% |
| `get_pr_diff` | 237 | 1 | 0 | 0.4% |
| `get_branch` | 207 | 4 | 0 | 1.9% |
| `create_pr` | 202 | 10 | 0 | 5% |
| `get_pr_reviews` | 185 | 0 | 0 | 0% |
| `glob` | 142 | 0 | 1 | 0% |
| `request_close_issue` | 141 | 2 | 0 | 1.4% |
| `merge_pr` | 132 | 2 | 0 | 1.5% |
| `list` | 131 | 1 | 0 | 0.8% |
| `update_pr` | 124 | 10 | 0 | 8.1% |
| `list_pr_review_comments` | 103 | 0 | 0 | 0% |
| `search_issues` | 97 | 0 | 0 | 0% |
| `search_code` | 82 | 0 | 0 | 0% |
| `create_sub_issue` | 75 | 2 | 0 | 2.7% |
| `launch_sub_agent` | 36 | 1 | 0 | 2.8% |
| `list_prs` | 32 | 0 | 0 | 0% |
| `search_remote_code` | 29 | 5 | 0 | 17.2% |
| `delegate` | 28 | 1 | 0 | 3.6% |
| `merge_base_into_branch` | 28 | 2 | 0 | 7.1% |
| `delegate_large` | 13 | 1 | 0 | 7.7% |
| `sync_branch` | 11 | 7 | 0 | 63.6% |
| `publish_draft` | 10 | 0 | 0 | 0% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |
| `read_public_thread` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 9,983 | 74.3% |
| `edit` | 1,478 | 11% |
| `search` | 1,062 | 7.9% |
| `open` | 477 | 3.6% |
| `verify` | 431 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 241 | 52.2% |
| `japanese` | 203 | 43.9% |
| `invariant-shape` | 8 | 1.7% |
| `web-search` | 5 | 1.1% |
| `visual-design` | 2 | 0.4% |
| `atomaton-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |

## Last 30 days

1,009 sessions.

**Ran to an end without a report:** 307 of 968 sessions whose last run the core recorded as `completed` — 31.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,081,839,911 tokens** over 978 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 977 of 978 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,253,691 | 4,433,208 | 16,096,532 | 35,882,108 | 2,081,839,911 |
| messages per session | 114 | 252 | 376 | 598 | 135,398 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 372 | 36.9% |
| `engineer` | 340 | 33.7% |
| `atomaton` | 283 | 28% |
| `architect` | 10 | 1% |
| `designer` | 4 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 26,530 | 563 | 381 | 2.1% |
| `read` | 16,982 | 130 | 14 | 0.8% |
| `grep` | 8,498 | 94 | 21 | 1.1% |
| `edit` | 4,804 | 118 | 0 | 2.5% |
| `fetch` | 1,277 | 97 | 1 | 7.6% |
| `load_skill` | 1,188 | 0 | 0 | 0% |
| `get_issue_comments` | 947 | 1 | 1 | 0.1% |
| `get_check_runs` | 946 | 35 | 0 | 3.7% |
| `get_pr` | 931 | 4 | 2 | 0.4% |
| `get_issue` | 772 | 1 | 2 | 0.1% |
| `check_merge_readiness` | 764 | 10 | 0 | 1.3% |
| `commit_and_push` | 688 | 50 | 0 | 7.3% |
| `list` | 582 | 4 | 0 | 0.7% |
| `write` | 572 | 8 | 0 | 1.4% |
| `get_branch` | 528 | 4 | 0 | 0.8% |
| `glob` | 501 | 0 | 1 | 0% |
| `create_pr` | 472 | 44 | 0 | 9.3% |
| `get_pr_diff` | 460 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 433 | 0 | 0 | 0% |
| `request_close_issue` | 333 | 4 | 0 | 1.2% |
| `merge_pr` | 308 | 2 | 0 | 0.6% |
| `search_issues` | 258 | 0 | 0 | 0% |
| `search_code` | 249 | 0 | 2 | 0% |
| `list_pr_review_comments` | 244 | 0 | 0 | 0% |
| `update_pr` | 183 | 14 | 0 | 7.7% |
| `create_sub_issue` | 141 | 5 | 0 | 3.5% |
| `list_prs` | 113 | 0 | 4 | 0% |
| `search_remote_code` | 108 | 32 | 0 | 29.6% |
| `launch_sub_agent` | 78 | 1 | 0 | 1.3% |
| `merge_base_into_branch` | 72 | 4 | 0 | 5.6% |
| `delegate_readonly` | 53 | 0 | 0 | 0% |
| `delegate` | 52 | 2 | 0 | 3.8% |
| `create_root_issue` | 45 | 1 | 0 | 2.2% |
| `sync_branch` | 32 | 11 | 0 | 34.4% |
| `delegate_large` | 28 | 2 | 0 | 7.1% |
| `list_issues` | 28 | 2 | 0 | 7.1% |
| `render` | 21 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `publish_draft` | 18 | 5 | 0 | 27.8% |
| `delegate_readonly_large` | 17 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 19,476 | 73.4% |
| `edit` | 2,627 | 9.9% |
| `search` | 2,390 | 9% |
| `open` | 1,062 | 4% |
| `verify` | 975 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 621 | 52.3% |
| `japanese` | 495 | 41.7% |
| `project/conventions` | 22 | 1.9% |
| `web-search` | 14 | 1.2% |
| `invariant-shape` | 13 | 1.1% |
| `writing/japanese` | 10 | 0.8% |
| `pipeline-setup` | 3 | 0.3% |
| `visual-design` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `research/web-search` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |

## Last year

1,298 sessions.

**Ran to an end without a report:** 359 of 1,246 sessions whose last run the core recorded as `completed` — 28.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,160,860,930 tokens** over 1,357 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,355 of 1,357 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,268,343 | 5,023,523 | 20,635,167 | 73,718,100 | 3,160,860,930 |
| messages per session | 116 | 273 | 459 | 731 | 184,595 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 492 | 37.9% |
| `engineer` | 432 | 33.3% |
| `atomaton` | 360 | 27.7% |
| `architect` | 10 | 0.8% |
| `designer` | 4 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,282 | 723 | 495 | 2.1% |
| `read` | 22,873 | 160 | 14 | 0.7% |
| `grep` | 13,084 | 204 | 39 | 1.6% |
| `edit` | 6,908 | 153 | 0 | 2.2% |
| `fetch` | 2,248 | 191 | 1 | 8.5% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,286 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,273 | 47 | 0 | 3.7% |
| `get_pr` | 1,265 | 13 | 2 | 1% |
| `load_skill` | 1,255 | 9 | 0 | 0.7% |
| `get_issue` | 1,122 | 15 | 7 | 1.3% |
| `check_merge_readiness` | 964 | 10 | 0 | 1% |
| `list` | 932 | 9 | 0 | 1% |
| `commit_and_push` | 877 | 59 | 0 | 6.7% |
| `glob` | 800 | 1 | 2 | 0.1% |
| `write` | 766 | 10 | 0 | 1.3% |
| `get_branch` | 722 | 4 | 0 | 0.6% |
| `create_pr` | 637 | 99 | 0 | 15.5% |
| `get_pr_diff` | 595 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 511 | 0 | 0 | 0% |
| `request_close_issue` | 431 | 5 | 0 | 1.2% |
| `search_issues` | 387 | 0 | 3 | 0% |
| `merge_pr` | 371 | 2 | 0 | 0.5% |
| `list_pr_review_comments` | 303 | 0 | 0 | 0% |
| `search_code` | 299 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `update_pr` | 183 | 14 | 0 | 7.7% |
| `list_prs` | 175 | 0 | 4 | 0% |
| `create_sub_issue` | 161 | 5 | 0 | 3.1% |
| `search_remote_code` | 149 | 44 | 0 | 29.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 103 | 3 | 0 | 2.9% |
| `delegate` | 80 | 2 | 0 | 2.5% |
| `delegate_readonly` | 80 | 0 | 0 | 0% |
| `create_root_issue` | 77 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 76 | 4 | 0 | 5.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 47 | 18 | 0 | 38.3% |
| `list_issues` | 44 | 2 | 0 | 4.5% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
| `render` | 21 | 0 | 0 | 0% |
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
| `other` | 25,630 | 74.8% |
| `edit` | 3,244 | 9.5% |
| `search` | 2,894 | 8.4% |
| `open` | 1,301 | 3.8% |
| `verify` | 1,213 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 621 | 42.4% |
| `japanese` | 495 | 33.8% |
| `project/conventions` | 241 | 16.5% |
| `writing/japanese` | 33 | 2.3% |
| `web-search` | 14 | 1% |
| `invariant-shape` | 13 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.7% |
| `research/web-search` | 10 | 0.7% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `environment` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |

## All time

1,408 sessions.

**Ran to an end without a report:** 359 of 1,246 sessions whose last run the core recorded as `completed` — 28.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 110 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,160,860,930 tokens** over 1,357 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,355 of 1,357 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,268,343 | 5,023,523 | 20,635,167 | 73,718,100 | 3,160,860,930 |
| messages per session | 110 | 264 | 450 | 731 | 185,062 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 508 | 36.1% |
| `reviewer` | 501 | 35.6% |
| `atomaton` | 384 | 27.3% |
| `architect` | 10 | 0.7% |
| `designer` | 4 | 0.3% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,282 | 723 | 495 | 2.1% |
| `read` | 22,873 | 160 | 14 | 0.7% |
| `grep` | 13,084 | 204 | 39 | 1.6% |
| `edit` | 6,908 | 153 | 0 | 2.2% |
| `fetch` | 2,248 | 191 | 1 | 8.5% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,286 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,273 | 47 | 0 | 3.7% |
| `get_pr` | 1,265 | 13 | 2 | 1% |
| `load_skill` | 1,255 | 9 | 0 | 0.7% |
| `get_issue` | 1,122 | 15 | 7 | 1.3% |
| `check_merge_readiness` | 964 | 10 | 0 | 1% |
| `list` | 932 | 9 | 0 | 1% |
| `commit_and_push` | 877 | 59 | 0 | 6.7% |
| `glob` | 800 | 1 | 2 | 0.1% |
| `write` | 766 | 10 | 0 | 1.3% |
| `get_branch` | 722 | 4 | 0 | 0.6% |
| `create_pr` | 637 | 99 | 0 | 15.5% |
| `get_pr_diff` | 595 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 511 | 0 | 0 | 0% |
| `request_close_issue` | 431 | 5 | 0 | 1.2% |
| `search_issues` | 387 | 0 | 3 | 0% |
| `merge_pr` | 371 | 2 | 0 | 0.5% |
| `list_pr_review_comments` | 303 | 0 | 0 | 0% |
| `search_code` | 299 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `update_pr` | 183 | 14 | 0 | 7.7% |
| `list_prs` | 175 | 0 | 4 | 0% |
| `create_sub_issue` | 161 | 5 | 0 | 3.1% |
| `search_remote_code` | 149 | 44 | 0 | 29.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 103 | 3 | 0 | 2.9% |
| `delegate` | 80 | 2 | 0 | 2.5% |
| `delegate_readonly` | 80 | 0 | 0 | 0% |
| `create_root_issue` | 77 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 76 | 4 | 0 | 5.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 47 | 18 | 0 | 38.3% |
| `list_issues` | 44 | 2 | 0 | 4.5% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
| `render` | 21 | 0 | 0 | 0% |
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
| `other` | 25,630 | 74.8% |
| `edit` | 3,244 | 9.5% |
| `search` | 2,894 | 8.4% |
| `open` | 1,301 | 3.8% |
| `verify` | 1,213 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 621 | 42.4% |
| `japanese` | 495 | 33.8% |
| `project/conventions` | 241 | 16.5% |
| `writing/japanese` | 33 | 2.3% |
| `web-search` | 14 | 1% |
| `invariant-shape` | 13 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.7% |
| `research/web-search` | 10 | 0.7% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `environment` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-14 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-14 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-14 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `gh-actions-surface`
- `reference-repos`
- `secrets-in-a-check`
