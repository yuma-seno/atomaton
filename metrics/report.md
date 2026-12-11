# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-11.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 849 | 4.6% | 181 | 5,108 | 14 | 12.2 |
| Last 30 days | 1,879 | 7.1% | 208 | 5,108 | 14 | 13.0 |
| Last year | 2,549 | 6.6% | 230 | 10,246 | 14 | 14.3 |
| All time | 2,549 | 6.6% | 230 | 10,246 | 14 | 14.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,382 |
| `failed` | 132 |
| `stopped` | 32 |
| `context_limit` | 3 |

## Last 7 days

382 sessions.

**Ran to an end without a report:** 114 of 359 sessions whose last run the core recorded as `completed` — 31.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**866,830,265 tokens** over 376 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,302,472 | 4,970,453 | 21,326,450 | 35,882,108 | 866,830,265 |
| messages per session | 117 | 245 | 337 | 403 | 51,297 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 132 | 34.6% |
| `reviewer` | 132 | 34.6% |
| `atomaton` | 113 | 29.6% |
| `architect` | 5 | 1.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,859 | 201 | 133 | 2% |
| `read` | 6,791 | 43 | 2 | 0.6% |
| `grep` | 3,209 | 19 | 7 | 0.6% |
| `edit` | 1,843 | 52 | 0 | 2.8% |
| `load_skill` | 446 | 0 | 0 | 0% |
| `get_check_runs` | 368 | 17 | 0 | 4.6% |
| `get_pr` | 341 | 0 | 0 | 0% |
| `get_issue_comments` | 334 | 0 | 0 | 0% |
| `fetch` | 304 | 20 | 0 | 6.6% |
| `check_merge_readiness` | 287 | 4 | 0 | 1.4% |
| `get_issue` | 259 | 0 | 0 | 0% |
| `commit_and_push` | 258 | 17 | 0 | 6.6% |
| `get_pr_diff` | 203 | 0 | 0 | 0% |
| `get_branch` | 194 | 4 | 0 | 2.1% |
| `write` | 183 | 3 | 0 | 1.6% |
| `create_pr` | 168 | 13 | 0 | 7.7% |
| `get_pr_reviews` | 163 | 0 | 0 | 0% |
| `merge_pr` | 122 | 2 | 0 | 1.6% |
| `request_close_issue` | 119 | 2 | 0 | 1.7% |
| `glob` | 117 | 0 | 1 | 0% |
| `list` | 115 | 0 | 0 | 0% |
| `list_pr_review_comments` | 92 | 0 | 0 | 0% |
| `update_pr` | 92 | 9 | 0 | 9.8% |
| `search_code` | 87 | 0 | 0 | 0% |
| `search_issues` | 86 | 0 | 0 | 0% |
| `create_sub_issue` | 52 | 0 | 0 | 0% |
| `list_prs` | 32 | 0 | 0 | 0% |
| `launch_sub_agent` | 25 | 0 | 0 | 0% |
| `merge_base_into_branch` | 24 | 2 | 0 | 8.3% |
| `delegate` | 20 | 0 | 0 | 0% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `search_remote_code` | 16 | 3 | 0 | 18.8% |
| `sync_branch` | 13 | 7 | 0 | 53.8% |
| `delegate_readonly` | 12 | 0 | 0 | 0% |
| `create_root_issue` | 10 | 0 | 0 | 0% |
| `list_issues` | 5 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,125 | 72.3% |
| `edit` | 1,000 | 10.1% |
| `search` | 876 | 8.9% |
| `verify` | 430 | 4.4% |
| `open` | 428 | 4.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 246 | 55.2% |
| `japanese` | 187 | 41.9% |
| `invariant-shape` | 7 | 1.6% |
| `web-search` | 4 | 0.9% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |

## Last 30 days

833 sessions.

**Ran to an end without a report:** 242 of 796 sessions whose last run the core recorded as `completed` — 30.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,745,855,654 tokens** over 809 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 807 of 809 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,239,058 | 4,959,291 | 12,578,255 | 35,882,108 | 1,745,855,654 |
| messages per session | 114 | 252 | 394 | 598 | 112,548 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 318 | 38.2% |
| `engineer` | 273 | 32.8% |
| `atomaton` | 234 | 28.1% |
| `architect` | 7 | 0.8% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 20,954 | 442 | 317 | 2.1% |
| `read` | 14,720 | 107 | 11 | 0.7% |
| `grep` | 7,672 | 78 | 21 | 1% |
| `edit` | 4,061 | 97 | 0 | 2.4% |
| `fetch` | 1,206 | 95 | 0 | 7.9% |
| `load_skill` | 1,046 | 0 | 0 | 0% |
| `get_check_runs` | 816 | 31 | 0 | 3.8% |
| `get_pr` | 780 | 1 | 2 | 0.1% |
| `get_issue_comments` | 755 | 1 | 1 | 0.1% |
| `get_issue` | 648 | 1 | 2 | 0.2% |
| `check_merge_readiness` | 641 | 8 | 0 | 1.2% |
| `commit_and_push` | 563 | 34 | 0 | 6% |
| `list` | 559 | 5 | 0 | 0.9% |
| `glob` | 472 | 0 | 1 | 0% |
| `get_branch` | 462 | 4 | 0 | 0.9% |
| `write` | 436 | 7 | 0 | 1.6% |
| `create_pr` | 411 | 53 | 0 | 12.9% |
| `get_pr_diff` | 377 | 0 | 0 | 0% |
| `get_pr_reviews` | 371 | 0 | 0 | 0% |
| `request_close_issue` | 280 | 3 | 0 | 1.1% |
| `merge_pr` | 261 | 2 | 0 | 0.8% |
| `search_issues` | 236 | 0 | 0 | 0% |
| `search_code` | 214 | 0 | 2 | 0% |
| `list_pr_review_comments` | 210 | 0 | 0 | 0% |
| `update_pr` | 133 | 11 | 0 | 8.3% |
| `create_sub_issue` | 108 | 3 | 0 | 2.8% |
| `list_prs` | 105 | 0 | 4 | 0% |
| `search_remote_code` | 91 | 29 | 0 | 31.9% |
| `merge_base_into_branch` | 66 | 4 | 0 | 6.1% |
| `launch_sub_agent` | 59 | 0 | 0 | 0% |
| `delegate_readonly` | 53 | 0 | 0 | 0% |
| `create_root_issue` | 46 | 1 | 0 | 2.2% |
| `delegate` | 40 | 1 | 0 | 2.5% |
| `sync_branch` | 31 | 10 | 0 | 32.3% |
| `delegate_large` | 28 | 2 | 0 | 7.1% |
| `list_issues` | 24 | 2 | 0 | 8.3% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 17 | 0 | 0 | 0% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 15,468 | 73.8% |
| `edit` | 2,026 | 9.7% |
| `search` | 1,844 | 8.8% |
| `open` | 816 | 3.9% |
| `verify` | 800 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 526 | 50.3% |
| `japanese` | 422 | 40.3% |
| `project/conventions` | 35 | 3.3% |
| `writing/japanese` | 27 | 2.6% |
| `web-search` | 12 | 1.1% |
| `invariant-shape` | 10 | 1% |
| `research/web-search` | 5 | 0.5% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

1,103 sessions.

**Ran to an end without a report:** 294 of 1,056 sessions whose last run the core recorded as `completed` — 27.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,713,025,284 tokens** over 1,155 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,153 of 1,155 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,261,614 | 5,156,029 | 17,629,142 | 73,718,100 | 2,713,025,284 |
| messages per session | 115 | 275 | 459 | 731 | 157,450 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 427 | 38.7% |
| `engineer` | 360 | 32.6% |
| `atomaton` | 308 | 27.9% |
| `architect` | 7 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 28,098 | 587 | 425 | 2.1% |
| `read` | 20,032 | 135 | 11 | 0.7% |
| `grep` | 11,594 | 181 | 38 | 1.6% |
| `edit` | 6,100 | 131 | 0 | 2.1% |
| `fetch` | 1,966 | 151 | 0 | 7.7% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,123 | 43 | 0 | 3.8% |
| `get_pr` | 1,089 | 10 | 2 | 0.9% |
| `load_skill` | 1,079 | 9 | 0 | 0.8% |
| `get_issue_comments` | 1,078 | 1 | 11 | 0.1% |
| `get_issue` | 984 | 15 | 7 | 1.5% |
| `list` | 883 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 827 | 8 | 0 | 1% |
| `commit_and_push` | 736 | 43 | 0 | 5.8% |
| `glob` | 733 | 1 | 2 | 0.1% |
| `get_branch` | 650 | 4 | 0 | 0.6% |
| `write` | 615 | 9 | 0 | 1.5% |
| `create_pr` | 559 | 99 | 0 | 17.7% |
| `get_pr_diff` | 501 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 439 | 0 | 0 | 0% |
| `request_close_issue` | 372 | 4 | 0 | 1.1% |
| `search_issues` | 361 | 0 | 3 | 0% |
| `merge_pr` | 322 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 262 | 0 | 0 | 0% |
| `search_code` | 254 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 164 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `update_pr` | 133 | 11 | 0 | 8.3% |
| `search_remote_code` | 132 | 41 | 0 | 31.1% |
| `create_sub_issue` | 128 | 3 | 0 | 2.3% |
| `launch_sub_agent` | 84 | 2 | 0 | 2.4% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 70 | 4 | 0 | 5.7% |
| `delegate` | 68 | 1 | 0 | 1.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 46 | 17 | 0 | 37% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 40 | 2 | 0 | 5% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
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
| `other` | 21,150 | 75.3% |
| `edit` | 2,560 | 9.1% |
| `search` | 2,327 | 8.3% |
| `verify` | 1,037 | 3.7% |
| `open` | 1,024 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 526 | 40.8% |
| `japanese` | 422 | 32.7% |
| `project/conventions` | 241 | 18.7% |
| `writing/japanese` | 33 | 2.6% |
| `web-search` | 12 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.8% |
| `invariant-shape` | 10 | 0.8% |
| `research/web-search` | 10 | 0.8% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

1,186 sessions.

**Ran to an end without a report:** 294 of 1,056 sessions whose last run the core recorded as `completed` — 27.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 83 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,713,025,284 tokens** over 1,155 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,153 of 1,155 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,261,614 | 5,156,029 | 17,629,142 | 73,718,100 | 2,713,025,284 |
| messages per session | 110 | 268 | 459 | 731 | 157,816 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 436 | 36.8% |
| `engineer` | 416 | 35.1% |
| `atomaton` | 326 | 27.5% |
| `architect` | 7 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 28,098 | 587 | 425 | 2.1% |
| `read` | 20,032 | 135 | 11 | 0.7% |
| `grep` | 11,594 | 181 | 38 | 1.6% |
| `edit` | 6,100 | 131 | 0 | 2.1% |
| `fetch` | 1,966 | 151 | 0 | 7.7% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,123 | 43 | 0 | 3.8% |
| `get_pr` | 1,089 | 10 | 2 | 0.9% |
| `load_skill` | 1,079 | 9 | 0 | 0.8% |
| `get_issue_comments` | 1,078 | 1 | 11 | 0.1% |
| `get_issue` | 984 | 15 | 7 | 1.5% |
| `list` | 883 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 827 | 8 | 0 | 1% |
| `commit_and_push` | 736 | 43 | 0 | 5.8% |
| `glob` | 733 | 1 | 2 | 0.1% |
| `get_branch` | 650 | 4 | 0 | 0.6% |
| `write` | 615 | 9 | 0 | 1.5% |
| `create_pr` | 559 | 99 | 0 | 17.7% |
| `get_pr_diff` | 501 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 439 | 0 | 0 | 0% |
| `request_close_issue` | 372 | 4 | 0 | 1.1% |
| `search_issues` | 361 | 0 | 3 | 0% |
| `merge_pr` | 322 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 262 | 0 | 0 | 0% |
| `search_code` | 254 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 164 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `update_pr` | 133 | 11 | 0 | 8.3% |
| `search_remote_code` | 132 | 41 | 0 | 31.1% |
| `create_sub_issue` | 128 | 3 | 0 | 2.3% |
| `launch_sub_agent` | 84 | 2 | 0 | 2.4% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 70 | 4 | 0 | 5.7% |
| `delegate` | 68 | 1 | 0 | 1.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 46 | 17 | 0 | 37% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 40 | 2 | 0 | 5% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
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
| `other` | 21,150 | 75.3% |
| `edit` | 2,560 | 9.1% |
| `search` | 2,327 | 8.3% |
| `verify` | 1,037 | 3.7% |
| `open` | 1,024 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 526 | 40.8% |
| `japanese` | 422 | 32.7% |
| `project/conventions` | 241 | 18.7% |
| `writing/japanese` | 33 | 2.6% |
| `web-search` | 12 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.8% |
| `invariant-shape` | 10 | 0.8% |
| `research/web-search` | 10 | 0.8% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-11 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-11 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-11 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
