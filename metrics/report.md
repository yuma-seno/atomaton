# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-09.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 828 | 5.9% | 255 | 4,828 | 16 | 14.0 |
| Last 30 days | 1,497 | 8.4% | 222 | 5,064 | 14 | 13.3 |
| Last year | 2,167 | 7.4% | 241 | 10,246 | 14 | 15.0 |
| All time | 2,167 | 7.4% | 241 | 10,246 | 14 | 15.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,007 |
| `failed` | 126 |
| `stopped` | 31 |
| `context_limit` | 3 |

## Last 7 days

404 sessions.

**Ran to an end without a report:** 110 of 376 sessions whose last run the core recorded as `completed` — 29.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**861,136,641 tokens** over 362 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,473,858 | 5,040,204 | 21,326,450 | 35,882,108 | 861,136,641 |
| messages per session | 112 | 247 | 403 | 598 | 54,707 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 150 | 37.1% |
| `atomaton` | 130 | 32.2% |
| `engineer` | 121 | 30% |
| `architect` | 3 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,886 | 204 | 162 | 2.1% |
| `read` | 7,625 | 67 | 10 | 0.9% |
| `grep` | 3,466 | 35 | 12 | 1% |
| `edit` | 2,085 | 44 | 0 | 2.1% |
| `load_skill` | 495 | 0 | 0 | 0% |
| `fetch` | 415 | 21 | 0 | 5.1% |
| `get_check_runs` | 384 | 15 | 0 | 3.9% |
| `get_issue_comments` | 384 | 1 | 1 | 0.3% |
| `get_pr` | 351 | 0 | 2 | 0% |
| `get_issue` | 337 | 0 | 2 | 0% |
| `check_merge_readiness` | 299 | 4 | 0 | 1.3% |
| `get_branch` | 251 | 0 | 0 | 0% |
| `list` | 248 | 0 | 0 | 0% |
| `commit_and_push` | 245 | 12 | 0 | 4.9% |
| `glob` | 201 | 0 | 0 | 0% |
| `write` | 197 | 2 | 0 | 1% |
| `get_pr_diff` | 191 | 0 | 0 | 0% |
| `get_pr_reviews` | 175 | 0 | 0 | 0% |
| `create_pr` | 169 | 10 | 0 | 5.9% |
| `merge_pr` | 126 | 0 | 0 | 0% |
| `request_close_issue` | 124 | 2 | 0 | 1.6% |
| `search_issues` | 119 | 0 | 0 | 0% |
| `list_pr_review_comments` | 96 | 0 | 0 | 0% |
| `search_code` | 91 | 0 | 2 | 0% |
| `update_pr` | 82 | 7 | 0 | 8.5% |
| `create_sub_issue` | 63 | 3 | 0 | 4.8% |
| `list_prs` | 49 | 0 | 4 | 0% |
| `merge_base_into_branch` | 36 | 0 | 0 | 0% |
| `search_remote_code` | 36 | 7 | 0 | 19.4% |
| `launch_sub_agent` | 35 | 0 | 0 | 0% |
| `delegate` | 23 | 1 | 0 | 4.3% |
| `delegate_readonly` | 18 | 0 | 0 | 0% |
| `list_issues` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 5 | 0 | 31.3% |
| `delegate_large` | 15 | 1 | 0 | 6.7% |
| `create_root_issue` | 14 | 1 | 0 | 7.1% |
| `publish_draft` | 6 | 5 | 0 | 83.3% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,051 | 71.3% |
| `search` | 1,093 | 11.1% |
| `edit` | 818 | 8.3% |
| `open` | 466 | 4.7% |
| `verify` | 458 | 4.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 278 | 56.2% |
| `japanese` | 205 | 41.4% |
| `invariant-shape` | 5 | 1% |
| `web-search` | 3 | 0.6% |
| `pipeline-setup` | 2 | 0.4% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |

## Last 30 days

671 sessions.

**Ran to an end without a report:** 187 of 636 sessions whose last run the core recorded as `completed` — 29.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,387,788,497 tokens** over 636 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 634 of 636 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,268,343 | 4,889,268 | 12,578,255 | 35,882,108 | 1,387,788,497 |
| messages per session | 112 | 252 | 398 | 598 | 90,354 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 263 | 39.2% |
| `engineer` | 210 | 31.3% |
| `atomaton` | 193 | 28.8% |
| `architect` | 4 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 16,507 | 357 | 267 | 2.2% |
| `read` | 11,906 | 95 | 11 | 0.8% |
| `grep` | 6,297 | 71 | 20 | 1.1% |
| `edit` | 3,330 | 77 | 0 | 2.3% |
| `fetch` | 1,089 | 84 | 0 | 7.7% |
| `load_skill` | 856 | 0 | 0 | 0% |
| `get_check_runs` | 648 | 24 | 0 | 3.7% |
| `get_issue_comments` | 629 | 1 | 1 | 0.2% |
| `get_pr` | 623 | 1 | 2 | 0.2% |
| `get_issue` | 559 | 1 | 2 | 0.2% |
| `list` | 514 | 5 | 0 | 1% |
| `check_merge_readiness` | 492 | 4 | 0 | 0.8% |
| `commit_and_push` | 435 | 24 | 0 | 5.5% |
| `glob` | 422 | 0 | 0 | 0% |
| `get_branch` | 384 | 0 | 0 | 0% |
| `write` | 359 | 6 | 0 | 1.7% |
| `create_pr` | 327 | 44 | 0 | 13.5% |
| `get_pr_reviews` | 299 | 0 | 0 | 0% |
| `get_pr_diff` | 291 | 0 | 0 | 0% |
| `request_close_issue` | 225 | 3 | 0 | 1.3% |
| `merge_pr` | 205 | 0 | 0 | 0% |
| `search_code` | 184 | 0 | 2 | 0% |
| `search_issues` | 183 | 0 | 0 | 0% |
| `list_pr_review_comments` | 170 | 0 | 0 | 0% |
| `create_sub_issue` | 90 | 3 | 0 | 3.3% |
| `list_prs` | 90 | 0 | 4 | 0% |
| `search_remote_code` | 89 | 28 | 0 | 31.5% |
| `update_pr` | 88 | 8 | 0 | 9.1% |
| `delegate_readonly` | 51 | 0 | 0 | 0% |
| `launch_sub_agent` | 51 | 0 | 0 | 0% |
| `merge_base_into_branch` | 50 | 2 | 0 | 4% |
| `create_root_issue` | 39 | 1 | 0 | 2.6% |
| `delegate` | 32 | 1 | 0 | 3.1% |
| `sync_branch` | 25 | 7 | 0 | 28% |
| `delegate_large` | 23 | 1 | 0 | 4.3% |
| `list_issues` | 23 | 2 | 0 | 8.7% |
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
| `other` | 12,030 | 72.9% |
| `search` | 1,618 | 9.8% |
| `edit` | 1,505 | 9.1% |
| `open` | 727 | 4.4% |
| `verify` | 627 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 428 | 50% |
| `japanese` | 338 | 39.5% |
| `project/conventions` | 35 | 4.1% |
| `writing/japanese` | 27 | 3.2% |
| `web-search` | 9 | 1.1% |
| `invariant-shape` | 5 | 0.6% |
| `research/web-search` | 5 | 0.6% |
| `pipeline-setup` | 3 | 0.4% |
| `environment` | 2 | 0.2% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

941 sessions.

**Ran to an end without a report:** 239 of 896 sessions whose last run the core recorded as `completed` — 26.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,354,958,127 tokens** over 982 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 980 of 982 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,288,673 | 5,175,119 | 21,326,450 | 73,718,100 | 2,354,958,127 |
| messages per session | 115 | 277 | 482 | 731 | 135,256 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 372 | 39.5% |
| `engineer` | 297 | 31.6% |
| `atomaton` | 267 | 28.4% |
| `architect` | 4 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 23,651 | 502 | 375 | 2.1% |
| `read` | 17,218 | 123 | 11 | 0.7% |
| `grep` | 10,219 | 174 | 37 | 1.7% |
| `edit` | 5,369 | 111 | 0 | 2.1% |
| `fetch` | 1,849 | 140 | 0 | 7.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 955 | 36 | 0 | 3.8% |
| `get_issue_comments` | 952 | 1 | 11 | 0.1% |
| `get_pr` | 932 | 10 | 2 | 1.1% |
| `get_issue` | 895 | 15 | 7 | 1.7% |
| `load_skill` | 889 | 9 | 0 | 1% |
| `list` | 838 | 8 | 0 | 1% |
| `glob` | 683 | 1 | 1 | 0.1% |
| `check_merge_readiness` | 678 | 4 | 0 | 0.6% |
| `commit_and_push` | 608 | 33 | 0 | 5.4% |
| `get_branch` | 572 | 0 | 0 | 0% |
| `write` | 538 | 8 | 0 | 1.5% |
| `create_pr` | 475 | 90 | 0 | 18.9% |
| `get_pr_diff` | 415 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 367 | 0 | 0 | 0% |
| `request_close_issue` | 317 | 4 | 0 | 1.3% |
| `search_issues` | 308 | 0 | 3 | 0% |
| `merge_pr` | 266 | 0 | 0 | 0% |
| `search_code` | 224 | 0 | 2 | 0% |
| `list_pr_review_comments` | 222 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 149 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 130 | 40 | 0 | 30.8% |
| `create_sub_issue` | 110 | 3 | 0 | 2.7% |
| `update_pr` | 88 | 8 | 0 | 9.1% |
| `delegate_readonly` | 77 | 0 | 0 | 0% |
| `launch_sub_agent` | 76 | 2 | 0 | 2.6% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate` | 60 | 1 | 0 | 1.7% |
| `merge_base_into_branch` | 54 | 2 | 0 | 3.7% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 40 | 14 | 0 | 35% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `delegate_large` | 30 | 1 | 0 | 3.3% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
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
| `other` | 17,712 | 74.9% |
| `search` | 2,101 | 8.9% |
| `edit` | 2,039 | 8.6% |
| `open` | 935 | 4% |
| `verify` | 864 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 428 | 38.9% |
| `japanese` | 338 | 30.8% |
| `project/conventions` | 241 | 21.9% |
| `writing/japanese` | 33 | 3% |
| `delivery/pipeline-setup` | 10 | 0.9% |
| `research/web-search` | 10 | 0.9% |
| `web-search` | 9 | 0.8% |
| `engineering/environment` | 7 | 0.6% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `invariant-shape` | 5 | 0.5% |
| `docs/customer-doc` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

1,002 sessions.

**Ran to an end without a report:** 239 of 896 sessions whose last run the core recorded as `completed` — 26.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 61 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,354,958,127 tokens** over 982 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 980 of 982 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,288,673 | 5,175,119 | 21,326,450 | 73,718,100 | 2,354,958,127 |
| messages per session | 110 | 273 | 463 | 731 | 135,524 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 379 | 37.8% |
| `engineer` | 336 | 33.5% |
| `atomaton` | 282 | 28.1% |
| `architect` | 4 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 23,651 | 502 | 375 | 2.1% |
| `read` | 17,218 | 123 | 11 | 0.7% |
| `grep` | 10,219 | 174 | 37 | 1.7% |
| `edit` | 5,369 | 111 | 0 | 2.1% |
| `fetch` | 1,849 | 140 | 0 | 7.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 955 | 36 | 0 | 3.8% |
| `get_issue_comments` | 952 | 1 | 11 | 0.1% |
| `get_pr` | 932 | 10 | 2 | 1.1% |
| `get_issue` | 895 | 15 | 7 | 1.7% |
| `load_skill` | 889 | 9 | 0 | 1% |
| `list` | 838 | 8 | 0 | 1% |
| `glob` | 683 | 1 | 1 | 0.1% |
| `check_merge_readiness` | 678 | 4 | 0 | 0.6% |
| `commit_and_push` | 608 | 33 | 0 | 5.4% |
| `get_branch` | 572 | 0 | 0 | 0% |
| `write` | 538 | 8 | 0 | 1.5% |
| `create_pr` | 475 | 90 | 0 | 18.9% |
| `get_pr_diff` | 415 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 367 | 0 | 0 | 0% |
| `request_close_issue` | 317 | 4 | 0 | 1.3% |
| `search_issues` | 308 | 0 | 3 | 0% |
| `merge_pr` | 266 | 0 | 0 | 0% |
| `search_code` | 224 | 0 | 2 | 0% |
| `list_pr_review_comments` | 222 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 149 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 130 | 40 | 0 | 30.8% |
| `create_sub_issue` | 110 | 3 | 0 | 2.7% |
| `update_pr` | 88 | 8 | 0 | 9.1% |
| `delegate_readonly` | 77 | 0 | 0 | 0% |
| `launch_sub_agent` | 76 | 2 | 0 | 2.6% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate` | 60 | 1 | 0 | 1.7% |
| `merge_base_into_branch` | 54 | 2 | 0 | 3.7% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 40 | 14 | 0 | 35% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `delegate_large` | 30 | 1 | 0 | 3.3% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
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
| `other` | 17,712 | 74.9% |
| `search` | 2,101 | 8.9% |
| `edit` | 2,039 | 8.6% |
| `open` | 935 | 4% |
| `verify` | 864 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 428 | 38.9% |
| `japanese` | 338 | 30.8% |
| `project/conventions` | 241 | 21.9% |
| `writing/japanese` | 33 | 3% |
| `delivery/pipeline-setup` | 10 | 0.9% |
| `research/web-search` | 10 | 0.9% |
| `web-search` | 9 | 0.8% |
| `engineering/environment` | 7 | 0.6% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `invariant-shape` | 5 | 0.5% |
| `docs/customer-doc` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-09 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-09 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
