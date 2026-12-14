# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-14.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,068 | 2.2% | 150 | 5,108 | 14 | 11.0 |
| Last 30 days | 2,258 | 5.7% | 185 | 5,108 | 14 | 12.2 |
| Last year | 3,010 | 6% | 213 | 10,246 | 14 | 13.7 |
| All time | 3,010 | 6% | 213 | 10,246 | 14 | 13.7 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,829 |
| `failed` | 138 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

454 sessions.

**Ran to an end without a report:** 152 of 445 sessions whose last run the core recorded as `completed` — 34.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,077,413,747 tokens** over 465 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.1% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,290,541 | 4,609,976 | 27,870,484 | 35,882,108 | 1,077,413,747 |
| messages per session | 128 | 259 | 337 | 523 | 64,444 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 173 | 38.1% |
| `reviewer` | 159 | 35% |
| `atomaton` | 114 | 25.1% |
| `architect` | 7 | 1.5% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,839 | 283 | 169 | 2% |
| `read` | 7,520 | 49 | 5 | 0.7% |
| `grep` | 3,677 | 38 | 4 | 1% |
| `edit` | 2,073 | 53 | 0 | 2.6% |
| `fetch` | 524 | 55 | 1 | 10.5% |
| `load_skill` | 473 | 0 | 0 | 0% |
| `get_pr` | 430 | 3 | 0 | 0.7% |
| `get_issue_comments` | 428 | 0 | 0 | 0% |
| `get_check_runs` | 418 | 18 | 0 | 4.3% |
| `check_merge_readiness` | 358 | 6 | 0 | 1.7% |
| `commit_and_push` | 342 | 29 | 0 | 8.5% |
| `get_issue` | 320 | 0 | 0 | 0% |
| `write` | 296 | 4 | 0 | 1.4% |
| `get_pr_diff` | 247 | 1 | 0 | 0.4% |
| `get_branch` | 215 | 4 | 0 | 1.9% |
| `create_pr` | 208 | 10 | 0 | 4.8% |
| `get_pr_reviews` | 191 | 0 | 0 | 0% |
| `request_close_issue` | 144 | 2 | 0 | 1.4% |
| `glob` | 142 | 0 | 1 | 0% |
| `merge_pr` | 140 | 2 | 0 | 1.4% |
| `list` | 130 | 1 | 0 | 0.8% |
| `update_pr` | 124 | 10 | 0 | 8.1% |
| `list_pr_review_comments` | 107 | 0 | 0 | 0% |
| `search_issues` | 96 | 0 | 0 | 0% |
| `search_code` | 81 | 0 | 0 | 0% |
| `create_sub_issue` | 68 | 2 | 0 | 2.9% |
| `list_prs` | 34 | 0 | 0 | 0% |
| `launch_sub_agent` | 33 | 1 | 0 | 3% |
| `delegate` | 29 | 1 | 0 | 3.4% |
| `search_remote_code` | 29 | 5 | 0 | 17.2% |
| `merge_base_into_branch` | 28 | 2 | 0 | 7.1% |
| `delegate_large` | 13 | 1 | 0 | 7.7% |
| `sync_branch` | 11 | 7 | 0 | 63.6% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `publish_draft` | 6 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |
| `read_public_thread` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 10,362 | 74.9% |
| `edit` | 1,499 | 10.8% |
| `search` | 1,073 | 7.8% |
| `open` | 487 | 3.5% |
| `verify` | 418 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 250 | 52.9% |
| `japanese` | 204 | 43.1% |
| `invariant-shape` | 10 | 2.1% |
| `web-search` | 5 | 1.1% |
| `atomaton-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

1,003 sessions.

**Ran to an end without a report:** 302 of 962 sessions whose last run the core recorded as `completed` — 31.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,085,316,397 tokens** over 974 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 973 of 974 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 4,527,281 | 16,096,532 | 35,882,108 | 2,085,316,397 |
| messages per session | 114 | 252 | 376 | 598 | 135,044 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 372 | 37.1% |
| `engineer` | 338 | 33.7% |
| `atomaton` | 281 | 28% |
| `architect` | 10 | 1% |
| `designer` | 2 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 26,380 | 554 | 379 | 2.1% |
| `read` | 16,941 | 130 | 14 | 0.8% |
| `grep` | 8,530 | 94 | 21 | 1.1% |
| `edit` | 4,791 | 118 | 0 | 2.5% |
| `fetch` | 1,325 | 124 | 1 | 9.4% |
| `load_skill` | 1,182 | 0 | 0 | 0% |
| `get_check_runs` | 947 | 35 | 0 | 3.7% |
| `get_issue_comments` | 945 | 1 | 1 | 0.1% |
| `get_pr` | 932 | 4 | 2 | 0.4% |
| `get_issue` | 768 | 1 | 2 | 0.1% |
| `check_merge_readiness` | 765 | 10 | 0 | 1.3% |
| `commit_and_push` | 685 | 50 | 0 | 7.3% |
| `list` | 583 | 4 | 0 | 0.7% |
| `write` | 564 | 8 | 0 | 1.4% |
| `get_branch` | 529 | 4 | 0 | 0.8% |
| `glob` | 505 | 0 | 1 | 0% |
| `create_pr` | 470 | 44 | 0 | 9.4% |
| `get_pr_diff` | 460 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 433 | 0 | 0 | 0% |
| `request_close_issue` | 329 | 4 | 0 | 1.2% |
| `merge_pr` | 308 | 2 | 0 | 0.6% |
| `search_issues` | 260 | 0 | 0 | 0% |
| `search_code` | 248 | 0 | 2 | 0% |
| `list_pr_review_comments` | 245 | 0 | 0 | 0% |
| `update_pr` | 182 | 14 | 0 | 7.7% |
| `create_sub_issue` | 134 | 5 | 0 | 3.7% |
| `list_prs` | 114 | 0 | 4 | 0% |
| `search_remote_code` | 108 | 32 | 0 | 29.6% |
| `launch_sub_agent` | 75 | 1 | 0 | 1.3% |
| `merge_base_into_branch` | 72 | 4 | 0 | 5.6% |
| `delegate_readonly` | 53 | 0 | 0 | 0% |
| `delegate` | 52 | 2 | 0 | 3.8% |
| `create_root_issue` | 45 | 1 | 0 | 2.2% |
| `sync_branch` | 32 | 11 | 0 | 34.4% |
| `delegate_large` | 28 | 2 | 0 | 7.1% |
| `list_issues` | 28 | 2 | 0 | 7.1% |
| `render` | 21 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `delegate_readonly_large` | 17 | 0 | 0 | 0% |
| `publish_draft` | 14 | 5 | 0 | 35.7% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 19,387 | 73.5% |
| `edit` | 2,600 | 9.9% |
| `search` | 2,377 | 9% |
| `open` | 1,055 | 4% |
| `verify` | 961 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 617 | 52.2% |
| `japanese` | 491 | 41.5% |
| `project/conventions` | 23 | 1.9% |
| `web-search` | 14 | 1.2% |
| `invariant-shape` | 13 | 1.1% |
| `writing/japanese` | 11 | 0.9% |
| `pipeline-setup` | 3 | 0.3% |
| `research/web-search` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `visual-design` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |

## Last year

1,291 sessions.

**Ran to an end without a report:** 354 of 1,239 sessions whose last run the core recorded as `completed` — 28.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,156,128,029 tokens** over 1,352 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,350 of 1,352 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,401 | 5,023,523 | 20,635,167 | 73,718,100 | 3,156,128,029 |
| messages per session | 117 | 273 | 459 | 731 | 183,999 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 491 | 38% |
| `engineer` | 430 | 33.3% |
| `atomaton` | 358 | 27.7% |
| `architect` | 10 | 0.8% |
| `designer` | 2 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,132 | 714 | 493 | 2.1% |
| `read` | 22,815 | 160 | 14 | 0.7% |
| `grep` | 13,060 | 204 | 39 | 1.6% |
| `edit` | 6,895 | 153 | 0 | 2.2% |
| `fetch` | 2,241 | 191 | 1 | 8.5% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,282 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,273 | 47 | 0 | 3.7% |
| `get_pr` | 1,264 | 13 | 2 | 1% |
| `load_skill` | 1,246 | 9 | 0 | 0.7% |
| `get_issue` | 1,118 | 15 | 7 | 1.3% |
| `check_merge_readiness` | 964 | 10 | 0 | 1% |
| `list` | 930 | 9 | 0 | 1% |
| `commit_and_push` | 874 | 59 | 0 | 6.8% |
| `glob` | 800 | 1 | 2 | 0.1% |
| `write` | 758 | 10 | 0 | 1.3% |
| `get_branch` | 722 | 4 | 0 | 0.6% |
| `create_pr` | 635 | 99 | 0 | 15.6% |
| `get_pr_diff` | 595 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 510 | 0 | 0 | 0% |
| `request_close_issue` | 427 | 5 | 0 | 1.2% |
| `search_issues` | 386 | 0 | 3 | 0% |
| `merge_pr` | 371 | 2 | 0 | 0.5% |
| `list_pr_review_comments` | 303 | 0 | 0 | 0% |
| `search_code` | 298 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `update_pr` | 182 | 14 | 0 | 7.7% |
| `list_prs` | 175 | 0 | 4 | 0% |
| `create_sub_issue` | 154 | 5 | 0 | 3.2% |
| `search_remote_code` | 149 | 44 | 0 | 29.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 100 | 3 | 0 | 3% |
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
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
| `publish_draft` | 23 | 5 | 0 | 21.7% |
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
| `other` | 25,541 | 74.8% |
| `edit` | 3,217 | 9.4% |
| `search` | 2,881 | 8.4% |
| `open` | 1,294 | 3.8% |
| `verify` | 1,199 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 617 | 42.4% |
| `japanese` | 491 | 33.7% |
| `project/conventions` | 241 | 16.6% |
| `writing/japanese` | 33 | 2.3% |
| `web-search` | 14 | 1% |
| `invariant-shape` | 13 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.7% |
| `research/web-search` | 10 | 0.7% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.1% |
| `visual-design` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |

## All time

1,401 sessions.

**Ran to an end without a report:** 354 of 1,239 sessions whose last run the core recorded as `completed` — 28.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 110 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,156,128,029 tokens** over 1,352 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,350 of 1,352 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,401 | 5,023,523 | 20,635,167 | 73,718,100 | 3,156,128,029 |
| messages per session | 110 | 264 | 450 | 731 | 184,466 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 506 | 36.1% |
| `reviewer` | 500 | 35.7% |
| `atomaton` | 382 | 27.3% |
| `architect` | 10 | 0.7% |
| `designer` | 2 | 0.1% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,132 | 714 | 493 | 2.1% |
| `read` | 22,815 | 160 | 14 | 0.7% |
| `grep` | 13,060 | 204 | 39 | 1.6% |
| `edit` | 6,895 | 153 | 0 | 2.2% |
| `fetch` | 2,241 | 191 | 1 | 8.5% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,282 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,273 | 47 | 0 | 3.7% |
| `get_pr` | 1,264 | 13 | 2 | 1% |
| `load_skill` | 1,246 | 9 | 0 | 0.7% |
| `get_issue` | 1,118 | 15 | 7 | 1.3% |
| `check_merge_readiness` | 964 | 10 | 0 | 1% |
| `list` | 930 | 9 | 0 | 1% |
| `commit_and_push` | 874 | 59 | 0 | 6.8% |
| `glob` | 800 | 1 | 2 | 0.1% |
| `write` | 758 | 10 | 0 | 1.3% |
| `get_branch` | 722 | 4 | 0 | 0.6% |
| `create_pr` | 635 | 99 | 0 | 15.6% |
| `get_pr_diff` | 595 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 510 | 0 | 0 | 0% |
| `request_close_issue` | 427 | 5 | 0 | 1.2% |
| `search_issues` | 386 | 0 | 3 | 0% |
| `merge_pr` | 371 | 2 | 0 | 0.5% |
| `list_pr_review_comments` | 303 | 0 | 0 | 0% |
| `search_code` | 298 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `update_pr` | 182 | 14 | 0 | 7.7% |
| `list_prs` | 175 | 0 | 4 | 0% |
| `create_sub_issue` | 154 | 5 | 0 | 3.2% |
| `search_remote_code` | 149 | 44 | 0 | 29.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 100 | 3 | 0 | 3% |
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
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
| `publish_draft` | 23 | 5 | 0 | 21.7% |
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
| `other` | 25,541 | 74.8% |
| `edit` | 3,217 | 9.4% |
| `search` | 2,881 | 8.4% |
| `open` | 1,294 | 3.8% |
| `verify` | 1,199 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 617 | 42.4% |
| `japanese` | 491 | 33.7% |
| `project/conventions` | 241 | 16.6% |
| `writing/japanese` | 33 | 2.3% |
| `web-search` | 14 | 1% |
| `invariant-shape` | 13 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.7% |
| `research/web-search` | 10 | 0.7% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.1% |
| `visual-design` | 2 | 0.1% |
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
