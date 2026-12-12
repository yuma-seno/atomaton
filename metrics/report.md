# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-12.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 864 | 4.1% | 175 | 5,108 | 14 | 12.0 |
| Last 30 days | 1,986 | 6.5% | 203 | 5,108 | 14 | 12.6 |
| Last year | 2,661 | 6.3% | 225 | 10,246 | 14 | 14.0 |
| All time | 2,661 | 6.3% | 225 | 10,246 | 14 | 14.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,494 |
| `failed` | 132 |
| `stopped` | 32 |
| `context_limit` | 3 |

## Last 7 days

384 sessions.

**Ran to an end without a report:** 122 of 362 sessions whose last run the core recorded as `completed` — 33.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**845,345,879 tokens** over 376 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,234,702 | 4,596,674 | 22,942,755 | 35,882,108 | 845,345,879 |
| messages per session | 116 | 253 | 337 | 403 | 51,708 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 134 | 34.9% |
| `reviewer` | 129 | 33.6% |
| `atomaton` | 116 | 30.2% |
| `architect` | 5 | 1.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,402 | 213 | 126 | 2% |
| `read` | 6,595 | 45 | 2 | 0.7% |
| `grep` | 3,222 | 26 | 6 | 0.8% |
| `edit` | 1,722 | 36 | 0 | 2.1% |
| `load_skill` | 430 | 0 | 0 | 0% |
| `get_check_runs` | 360 | 18 | 0 | 5% |
| `fetch` | 348 | 32 | 0 | 9.2% |
| `get_pr` | 333 | 0 | 0 | 0% |
| `get_issue_comments` | 299 | 0 | 0 | 0% |
| `check_merge_readiness` | 296 | 5 | 0 | 1.7% |
| `commit_and_push` | 262 | 16 | 0 | 6.1% |
| `get_issue` | 256 | 0 | 0 | 0% |
| `get_pr_diff` | 197 | 0 | 0 | 0% |
| `get_branch` | 186 | 4 | 0 | 2.2% |
| `write` | 174 | 3 | 0 | 1.7% |
| `create_pr` | 171 | 13 | 0 | 7.6% |
| `get_pr_reviews` | 159 | 0 | 0 | 0% |
| `merge_pr` | 122 | 2 | 0 | 1.6% |
| `request_close_issue` | 122 | 2 | 0 | 1.6% |
| `glob` | 120 | 0 | 1 | 0% |
| `list` | 120 | 0 | 0 | 0% |
| `search_code` | 96 | 0 | 0 | 0% |
| `list_pr_review_comments` | 90 | 0 | 0 | 0% |
| `search_issues` | 90 | 0 | 0 | 0% |
| `update_pr` | 88 | 7 | 0 | 8% |
| `create_sub_issue` | 52 | 0 | 0 | 0% |
| `list_prs` | 29 | 0 | 0 | 0% |
| `merge_base_into_branch` | 27 | 2 | 0 | 7.4% |
| `search_remote_code` | 26 | 4 | 0 | 15.4% |
| `launch_sub_agent` | 25 | 0 | 0 | 0% |
| `delegate` | 23 | 0 | 0 | 0% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,601 | 73.1% |
| `edit` | 1,078 | 10.4% |
| `search` | 892 | 8.6% |
| `open` | 421 | 4% |
| `verify` | 410 | 3.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 235 | 54.7% |
| `japanese` | 182 | 42.3% |
| `invariant-shape` | 7 | 1.6% |
| `web-search` | 4 | 0.9% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |

## Last 30 days

878 sessions.

**Ran to an end without a report:** 258 of 841 sessions whose last run the core recorded as `completed` — 30.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,838,237,935 tokens** over 858 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 856 of 858 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,231,574 | 4,883,044 | 12,751,838 | 35,882,108 | 1,838,237,935 |
| messages per session | 114 | 253 | 394 | 598 | 118,550 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 332 | 37.8% |
| `engineer` | 289 | 32.9% |
| `atomaton` | 248 | 28.2% |
| `architect` | 8 | 0.9% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 22,276 | 467 | 322 | 2.1% |
| `read` | 15,389 | 114 | 11 | 0.7% |
| `grep` | 8,068 | 85 | 21 | 1.1% |
| `edit` | 4,241 | 97 | 0 | 2.3% |
| `fetch` | 1,266 | 108 | 0 | 8.5% |
| `load_skill` | 1,088 | 0 | 0 | 0% |
| `get_check_runs` | 861 | 34 | 0 | 3.9% |
| `get_pr` | 815 | 1 | 2 | 0.1% |
| `get_issue_comments` | 777 | 1 | 1 | 0.1% |
| `check_merge_readiness` | 680 | 9 | 0 | 1.3% |
| `get_issue` | 671 | 1 | 2 | 0.1% |
| `commit_and_push` | 591 | 34 | 0 | 5.8% |
| `list` | 571 | 5 | 0 | 0.9% |
| `glob` | 489 | 0 | 1 | 0% |
| `get_branch` | 477 | 4 | 0 | 0.8% |
| `write` | 440 | 7 | 0 | 1.6% |
| `create_pr` | 428 | 53 | 0 | 12.4% |
| `get_pr_diff` | 394 | 0 | 0 | 0% |
| `get_pr_reviews` | 388 | 0 | 0 | 0% |
| `request_close_issue` | 295 | 3 | 0 | 1% |
| `merge_pr` | 274 | 2 | 0 | 0.7% |
| `search_issues` | 240 | 0 | 0 | 0% |
| `search_code` | 230 | 0 | 2 | 0% |
| `list_pr_review_comments` | 221 | 0 | 0 | 0% |
| `update_pr` | 143 | 11 | 0 | 7.7% |
| `create_sub_issue` | 111 | 3 | 0 | 2.7% |
| `list_prs` | 107 | 0 | 4 | 0% |
| `search_remote_code` | 101 | 30 | 0 | 29.7% |
| `merge_base_into_branch` | 70 | 4 | 0 | 5.7% |
| `launch_sub_agent` | 61 | 0 | 0 | 0% |
| `delegate_readonly` | 53 | 0 | 0 | 0% |
| `create_root_issue` | 46 | 1 | 0 | 2.2% |
| `delegate` | 43 | 1 | 0 | 2.3% |
| `sync_branch` | 31 | 10 | 0 | 32.3% |
| `delegate_large` | 28 | 2 | 0 | 7.1% |
| `list_issues` | 25 | 2 | 0 | 8% |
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
| `other` | 16,507 | 74.1% |
| `edit` | 2,161 | 9.7% |
| `search` | 1,935 | 8.7% |
| `open` | 856 | 3.8% |
| `verify` | 817 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 549 | 50.5% |
| `japanese` | 441 | 40.5% |
| `project/conventions` | 35 | 3.2% |
| `writing/japanese` | 27 | 2.5% |
| `web-search` | 12 | 1.1% |
| `invariant-shape` | 10 | 0.9% |
| `research/web-search` | 5 | 0.5% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

1,148 sessions.

**Ran to an end without a report:** 310 of 1,101 sessions whose last run the core recorded as `completed` — 28.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,805,504,307 tokens** over 1,205 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,203 of 1,205 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,249,680 | 5,109,166 | 17,629,142 | 73,718,100 | 2,805,504,307 |
| messages per session | 115 | 275 | 459 | 731 | 163,452 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 441 | 38.4% |
| `engineer` | 376 | 32.8% |
| `atomaton` | 322 | 28% |
| `architect` | 8 | 0.7% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 29,420 | 612 | 430 | 2.1% |
| `read` | 20,701 | 142 | 11 | 0.7% |
| `grep` | 11,990 | 188 | 38 | 1.6% |
| `edit` | 6,280 | 131 | 0 | 2.1% |
| `fetch` | 2,026 | 164 | 0 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,168 | 46 | 0 | 3.9% |
| `get_pr` | 1,124 | 10 | 2 | 0.9% |
| `load_skill` | 1,121 | 9 | 0 | 0.8% |
| `get_issue_comments` | 1,100 | 1 | 11 | 0.1% |
| `get_issue` | 1,007 | 15 | 7 | 1.5% |
| `list` | 895 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 866 | 9 | 0 | 1% |
| `commit_and_push` | 764 | 43 | 0 | 5.6% |
| `glob` | 750 | 1 | 2 | 0.1% |
| `get_branch` | 665 | 4 | 0 | 0.6% |
| `write` | 619 | 9 | 0 | 1.5% |
| `create_pr` | 576 | 99 | 0 | 17.2% |
| `get_pr_diff` | 518 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 456 | 0 | 0 | 0% |
| `request_close_issue` | 387 | 4 | 0 | 1% |
| `search_issues` | 365 | 0 | 3 | 0% |
| `merge_pr` | 335 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 273 | 0 | 0 | 0% |
| `search_code` | 270 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 166 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `update_pr` | 143 | 11 | 0 | 7.7% |
| `search_remote_code` | 142 | 42 | 0 | 29.6% |
| `create_sub_issue` | 131 | 3 | 0 | 2.3% |
| `launch_sub_agent` | 86 | 2 | 0 | 2.3% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 74 | 4 | 0 | 5.4% |
| `delegate` | 71 | 1 | 0 | 1.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 46 | 17 | 0 | 37% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 41 | 2 | 0 | 4.9% |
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
| `other` | 22,189 | 75.4% |
| `edit` | 2,695 | 9.2% |
| `search` | 2,418 | 8.2% |
| `open` | 1,064 | 3.6% |
| `verify` | 1,054 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 549 | 41.2% |
| `japanese` | 441 | 33.1% |
| `project/conventions` | 241 | 18.1% |
| `writing/japanese` | 33 | 2.5% |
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

1,237 sessions.

**Ran to an end without a report:** 310 of 1,101 sessions whose last run the core recorded as `completed` — 28.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 89 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,805,504,307 tokens** over 1,205 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,203 of 1,205 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,249,680 | 5,109,166 | 17,629,142 | 73,718,100 | 2,805,504,307 |
| messages per session | 109 | 268 | 458 | 731 | 163,845 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 450 | 36.4% |
| `engineer` | 436 | 35.2% |
| `atomaton` | 342 | 27.6% |
| `architect` | 8 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 29,420 | 612 | 430 | 2.1% |
| `read` | 20,701 | 142 | 11 | 0.7% |
| `grep` | 11,990 | 188 | 38 | 1.6% |
| `edit` | 6,280 | 131 | 0 | 2.1% |
| `fetch` | 2,026 | 164 | 0 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,168 | 46 | 0 | 3.9% |
| `get_pr` | 1,124 | 10 | 2 | 0.9% |
| `load_skill` | 1,121 | 9 | 0 | 0.8% |
| `get_issue_comments` | 1,100 | 1 | 11 | 0.1% |
| `get_issue` | 1,007 | 15 | 7 | 1.5% |
| `list` | 895 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 866 | 9 | 0 | 1% |
| `commit_and_push` | 764 | 43 | 0 | 5.6% |
| `glob` | 750 | 1 | 2 | 0.1% |
| `get_branch` | 665 | 4 | 0 | 0.6% |
| `write` | 619 | 9 | 0 | 1.5% |
| `create_pr` | 576 | 99 | 0 | 17.2% |
| `get_pr_diff` | 518 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 456 | 0 | 0 | 0% |
| `request_close_issue` | 387 | 4 | 0 | 1% |
| `search_issues` | 365 | 0 | 3 | 0% |
| `merge_pr` | 335 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 273 | 0 | 0 | 0% |
| `search_code` | 270 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 166 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `update_pr` | 143 | 11 | 0 | 7.7% |
| `search_remote_code` | 142 | 42 | 0 | 29.6% |
| `create_sub_issue` | 131 | 3 | 0 | 2.3% |
| `launch_sub_agent` | 86 | 2 | 0 | 2.3% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 74 | 4 | 0 | 5.4% |
| `delegate` | 71 | 1 | 0 | 1.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 46 | 17 | 0 | 37% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 41 | 2 | 0 | 4.9% |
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
| `other` | 22,189 | 75.4% |
| `edit` | 2,695 | 9.2% |
| `search` | 2,418 | 8.2% |
| `open` | 1,064 | 3.6% |
| `verify` | 1,054 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 549 | 41.2% |
| `japanese` | 441 | 33.1% |
| `project/conventions` | 241 | 18.1% |
| `writing/japanese` | 33 | 2.5% |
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
| 2026-12-12 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-12 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-12 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
