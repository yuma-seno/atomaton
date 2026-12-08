# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-08.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 750 | 6.7% | 258 | 4,828 | 16 | 14.2 |
| Last 30 days | 1,404 | 9% | 230 | 5,064 | 14 | 13.6 |
| Last year | 2,067 | 7.7% | 244 | 10,246 | 14 | 15.2 |
| All time | 2,067 | 7.7% | 244 | 10,246 | 14 | 15.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,908 |
| `failed` | 125 |
| `stopped` | 31 |
| `context_limit` | 3 |

## Last 7 days

375 sessions.

**Ran to an end without a report:** 98 of 347 sessions whose last run the core recorded as `completed` — 28.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**794,673,735 tokens** over 329 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,429,119 | 5,109,166 | 21,326,450 | 35,882,108 | 794,673,735 |
| messages per session | 111 | 245 | 458 | 598 | 50,485 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 140 | 37.3% |
| `atomaton` | 125 | 33.3% |
| `engineer` | 108 | 28.8% |
| `architect` | 2 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,958 | 198 | 157 | 2.2% |
| `read` | 7,111 | 70 | 8 | 1% |
| `grep` | 3,232 | 32 | 10 | 1% |
| `edit` | 1,915 | 44 | 0 | 2.3% |
| `load_skill` | 466 | 0 | 0 | 0% |
| `fetch` | 418 | 23 | 0 | 5.5% |
| `get_check_runs` | 362 | 14 | 0 | 3.9% |
| `get_issue_comments` | 355 | 1 | 1 | 0.3% |
| `get_issue` | 318 | 0 | 2 | 0% |
| `get_pr` | 317 | 0 | 2 | 0% |
| `check_merge_readiness` | 275 | 4 | 0 | 1.5% |
| `list` | 241 | 0 | 0 | 0% |
| `get_branch` | 239 | 0 | 0 | 0% |
| `commit_and_push` | 221 | 12 | 0 | 5.4% |
| `glob` | 193 | 0 | 0 | 0% |
| `write` | 172 | 2 | 0 | 1.2% |
| `get_pr_diff` | 169 | 0 | 0 | 0% |
| `get_pr_reviews` | 163 | 0 | 0 | 0% |
| `create_pr` | 153 | 9 | 0 | 5.9% |
| `merge_pr` | 118 | 0 | 0 | 0% |
| `request_close_issue` | 117 | 1 | 0 | 0.9% |
| `search_issues` | 116 | 0 | 0 | 0% |
| `list_pr_review_comments` | 90 | 0 | 0 | 0% |
| `search_code` | 89 | 0 | 2 | 0% |
| `update_pr` | 65 | 7 | 0 | 10.8% |
| `create_sub_issue` | 56 | 3 | 0 | 5.4% |
| `list_prs` | 47 | 0 | 4 | 0% |
| `merge_base_into_branch` | 33 | 0 | 0 | 0% |
| `launch_sub_agent` | 32 | 0 | 0 | 0% |
| `search_remote_code` | 30 | 7 | 0 | 23.3% |
| `delegate` | 21 | 1 | 0 | 4.8% |
| `delegate_readonly` | 18 | 0 | 0 | 0% |
| `sync_branch` | 17 | 5 | 0 | 29.4% |
| `delegate_large` | 15 | 1 | 0 | 6.7% |
| `list_issues` | 15 | 1 | 0 | 6.7% |
| `create_root_issue` | 14 | 1 | 0 | 7.1% |
| `publish_draft` | 6 | 5 | 0 | 83.3% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,169 | 68.9% |
| `search` | 1,170 | 13.1% |
| `edit` | 686 | 7.7% |
| `open` | 484 | 5.4% |
| `verify` | 449 | 5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 262 | 56.2% |
| `japanese` | 190 | 40.8% |
| `web-search` | 6 | 1.3% |
| `invariant-shape` | 5 | 1.1% |
| `pipeline-setup` | 2 | 0.4% |
| `on-demand-audit` | 1 | 0.2% |

## Last 30 days

633 sessions.

**Ran to an end without a report:** 172 of 599 sessions whose last run the core recorded as `completed` — 28.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,305,860,086 tokens** over 596 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 594 of 596 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,254,452 | 5,020,062 | 12,751,838 | 35,882,108 | 1,305,860,086 |
| messages per session | 111 | 251 | 398 | 598 | 84,637 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 249 | 39.3% |
| `engineer` | 194 | 30.6% |
| `atomaton` | 186 | 29.4% |
| `architect` | 3 | 0.5% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 15,240 | 340 | 262 | 2.2% |
| `read` | 11,197 | 95 | 9 | 0.8% |
| `grep` | 5,983 | 67 | 18 | 1.1% |
| `edit` | 3,183 | 79 | 0 | 2.5% |
| `fetch` | 1,074 | 85 | 0 | 7.9% |
| `load_skill` | 819 | 0 | 0 | 0% |
| `get_check_runs` | 621 | 23 | 0 | 3.7% |
| `get_issue_comments` | 596 | 1 | 1 | 0.2% |
| `get_pr` | 581 | 1 | 2 | 0.2% |
| `get_issue` | 535 | 1 | 2 | 0.2% |
| `list` | 505 | 5 | 0 | 1% |
| `check_merge_readiness` | 459 | 4 | 0 | 0.9% |
| `glob` | 412 | 0 | 0 | 0% |
| `commit_and_push` | 404 | 24 | 0 | 5.9% |
| `get_branch` | 368 | 0 | 0 | 0% |
| `write` | 325 | 6 | 0 | 1.8% |
| `create_pr` | 309 | 43 | 0 | 13.9% |
| `get_pr_reviews` | 284 | 0 | 0 | 0% |
| `get_pr_diff` | 266 | 0 | 0 | 0% |
| `request_close_issue` | 215 | 2 | 0 | 0.9% |
| `merge_pr` | 197 | 0 | 0 | 0% |
| `search_code` | 181 | 0 | 2 | 0% |
| `search_issues` | 177 | 0 | 0 | 0% |
| `list_pr_review_comments` | 163 | 0 | 0 | 0% |
| `list_prs` | 88 | 0 | 4 | 0% |
| `create_sub_issue` | 83 | 3 | 0 | 3.6% |
| `search_remote_code` | 83 | 28 | 0 | 33.7% |
| `update_pr` | 67 | 7 | 0 | 10.4% |
| `delegate_readonly` | 51 | 0 | 0 | 0% |
| `launch_sub_agent` | 48 | 0 | 0 | 0% |
| `merge_base_into_branch` | 46 | 2 | 0 | 4.3% |
| `create_root_issue` | 39 | 1 | 0 | 2.6% |
| `delegate` | 30 | 1 | 0 | 3.3% |
| `sync_branch` | 25 | 7 | 0 | 28% |
| `list_issues` | 22 | 2 | 0 | 9.1% |
| `delegate_large` | 21 | 1 | 0 | 4.8% |
| `render` | 21 | 0 | 0 | 0% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
| `delegate_readonly_large` | 14 | 0 | 0 | 0% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 10,954 | 71.9% |
| `search` | 1,608 | 10.6% |
| `edit` | 1,341 | 8.8% |
| `open` | 721 | 4.7% |
| `verify` | 616 | 4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 409 | 49.9% |
| `japanese` | 317 | 38.7% |
| `project/conventions` | 37 | 4.5% |
| `writing/japanese` | 29 | 3.5% |
| `web-search` | 9 | 1.1% |
| `invariant-shape` | 5 | 0.6% |
| `research/web-search` | 5 | 0.6% |
| `pipeline-setup` | 3 | 0.4% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

901 sessions.

**Ran to an end without a report:** 224 of 857 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,270,735,233 tokens** over 940 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 938 of 940 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,566 | 5,255,408 | 21,326,450 | 73,718,100 | 2,270,735,233 |
| messages per session | 113 | 277 | 482 | 731 | 129,050 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 357 | 39.6% |
| `engineer` | 280 | 31.1% |
| `atomaton` | 260 | 28.9% |
| `architect` | 3 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 22,255 | 481 | 366 | 2.2% |
| `read` | 16,470 | 122 | 9 | 0.7% |
| `grep` | 9,867 | 168 | 35 | 1.7% |
| `edit` | 5,199 | 111 | 0 | 2.1% |
| `fetch` | 1,828 | 140 | 0 | 7.7% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 924 | 35 | 0 | 3.8% |
| `get_issue_comments` | 914 | 1 | 11 | 0.1% |
| `get_pr` | 888 | 10 | 2 | 1.1% |
| `get_issue` | 868 | 15 | 7 | 1.7% |
| `load_skill` | 848 | 9 | 0 | 1.1% |
| `list` | 829 | 8 | 0 | 1% |
| `glob` | 670 | 1 | 1 | 0.1% |
| `check_merge_readiness` | 643 | 4 | 0 | 0.6% |
| `commit_and_push` | 575 | 33 | 0 | 5.7% |
| `get_branch` | 556 | 0 | 0 | 0% |
| `write` | 503 | 8 | 0 | 1.6% |
| `create_pr` | 455 | 89 | 0 | 19.6% |
| `get_pr_diff` | 388 | 3 | 0 | 0.8% |
| `get_pr_reviews` | 350 | 0 | 0 | 0% |
| `request_close_issue` | 306 | 3 | 0 | 1% |
| `search_issues` | 300 | 0 | 3 | 0% |
| `merge_pr` | 256 | 0 | 0 | 0% |
| `search_code` | 220 | 0 | 2 | 0% |
| `list_pr_review_comments` | 213 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 147 | 0 | 4 | 0% |
| `search_remote_code` | 124 | 40 | 0 | 32.3% |
| `create_sub_issue` | 103 | 3 | 0 | 2.9% |
| `delegate_readonly` | 77 | 0 | 0 | 0% |
| `launch_sub_agent` | 73 | 2 | 0 | 2.7% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `update_pr` | 67 | 7 | 0 | 10.4% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate` | 58 | 1 | 0 | 1.7% |
| `merge_base_into_branch` | 50 | 2 | 0 | 4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 40 | 14 | 0 | 35% |
| `list_issues` | 38 | 2 | 0 | 5.3% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `delegate_large` | 28 | 1 | 0 | 3.6% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 21 | 0 | 3 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `publish_draft` | 17 | 5 | 0 | 29.4% |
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
| `other` | 16,525 | 74.3% |
| `search` | 2,091 | 9.4% |
| `edit` | 1,857 | 8.3% |
| `open` | 929 | 4.2% |
| `verify` | 853 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 409 | 38.7% |
| `japanese` | 317 | 30% |
| `project/conventions` | 241 | 22.8% |
| `writing/japanese` | 33 | 3.1% |
| `delivery/pipeline-setup` | 10 | 0.9% |
| `research/web-search` | 10 | 0.9% |
| `web-search` | 9 | 0.9% |
| `engineering/environment` | 7 | 0.7% |
| `engineering/secrets-in-a-check` | 6 | 0.6% |
| `invariant-shape` | 5 | 0.5% |
| `docs/customer-doc` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

955 sessions.

**Ran to an end without a report:** 224 of 857 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 54 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,270,735,233 tokens** over 940 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 938 of 940 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,566 | 5,255,408 | 21,326,450 | 73,718,100 | 2,270,735,233 |
| messages per session | 108 | 273 | 482 | 731 | 129,287 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 364 | 38.1% |
| `engineer` | 312 | 32.7% |
| `atomaton` | 275 | 28.8% |
| `architect` | 3 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 22,255 | 481 | 366 | 2.2% |
| `read` | 16,470 | 122 | 9 | 0.7% |
| `grep` | 9,867 | 168 | 35 | 1.7% |
| `edit` | 5,199 | 111 | 0 | 2.1% |
| `fetch` | 1,828 | 140 | 0 | 7.7% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 924 | 35 | 0 | 3.8% |
| `get_issue_comments` | 914 | 1 | 11 | 0.1% |
| `get_pr` | 888 | 10 | 2 | 1.1% |
| `get_issue` | 868 | 15 | 7 | 1.7% |
| `load_skill` | 848 | 9 | 0 | 1.1% |
| `list` | 829 | 8 | 0 | 1% |
| `glob` | 670 | 1 | 1 | 0.1% |
| `check_merge_readiness` | 643 | 4 | 0 | 0.6% |
| `commit_and_push` | 575 | 33 | 0 | 5.7% |
| `get_branch` | 556 | 0 | 0 | 0% |
| `write` | 503 | 8 | 0 | 1.6% |
| `create_pr` | 455 | 89 | 0 | 19.6% |
| `get_pr_diff` | 388 | 3 | 0 | 0.8% |
| `get_pr_reviews` | 350 | 0 | 0 | 0% |
| `request_close_issue` | 306 | 3 | 0 | 1% |
| `search_issues` | 300 | 0 | 3 | 0% |
| `merge_pr` | 256 | 0 | 0 | 0% |
| `search_code` | 220 | 0 | 2 | 0% |
| `list_pr_review_comments` | 213 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 147 | 0 | 4 | 0% |
| `search_remote_code` | 124 | 40 | 0 | 32.3% |
| `create_sub_issue` | 103 | 3 | 0 | 2.9% |
| `delegate_readonly` | 77 | 0 | 0 | 0% |
| `launch_sub_agent` | 73 | 2 | 0 | 2.7% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `update_pr` | 67 | 7 | 0 | 10.4% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate` | 58 | 1 | 0 | 1.7% |
| `merge_base_into_branch` | 50 | 2 | 0 | 4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 40 | 14 | 0 | 35% |
| `list_issues` | 38 | 2 | 0 | 5.3% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `delegate_large` | 28 | 1 | 0 | 3.6% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 21 | 0 | 3 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `publish_draft` | 17 | 5 | 0 | 29.4% |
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
| `other` | 16,525 | 74.3% |
| `search` | 2,091 | 9.4% |
| `edit` | 1,857 | 8.3% |
| `open` | 929 | 4.2% |
| `verify` | 853 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 409 | 38.7% |
| `japanese` | 317 | 30% |
| `project/conventions` | 241 | 22.8% |
| `writing/japanese` | 33 | 3.1% |
| `delivery/pipeline-setup` | 10 | 0.9% |
| `research/web-search` | 10 | 0.9% |
| `web-search` | 9 | 0.9% |
| `engineering/environment` | 7 | 0.7% |
| `engineering/secrets-in-a-check` | 6 | 0.6% |
| `invariant-shape` | 5 | 0.5% |
| `docs/customer-doc` | 3 | 0.3% |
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
| 2026-12-08 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-08 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
