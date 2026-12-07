# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-07.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 756 | 6.7% | 260 | 4,828 | 16 | 13.9 |
| Last 30 days | 1,331 | 9.5% | 237 | 5,064 | 14 | 14.0 |
| Last year | 1,958 | 8.1% | 246 | 10,246 | 14 | 15.4 |
| All time | 1,958 | 8.1% | 246 | 10,246 | 14 | 15.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,800 |
| `failed` | 125 |
| `stopped` | 30 |
| `context_limit` | 3 |

## Last 7 days

374 sessions.

**Ran to an end without a report:** 98 of 346 sessions whose last run the core recorded as `completed` — 28.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**737,203,815 tokens** over 332 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.4% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,399,663 | 4,959,291 | 11,546,188 | 22,942,755 | 737,203,815 |
| messages per session | 110 | 245 | 458 | 598 | 49,931 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 140 | 37.4% |
| `atomaton` | 125 | 33.4% |
| `engineer` | 106 | 28.3% |
| `architect` | 2 | 0.5% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,964 | 197 | 154 | 2.2% |
| `read` | 6,866 | 67 | 9 | 1% |
| `grep` | 3,223 | 33 | 11 | 1% |
| `edit` | 1,837 | 43 | 0 | 2.3% |
| `load_skill` | 475 | 0 | 0 | 0% |
| `fetch` | 447 | 32 | 0 | 7.2% |
| `get_issue_comments` | 360 | 1 | 1 | 0.3% |
| `get_check_runs` | 348 | 10 | 0 | 2.9% |
| `get_pr` | 327 | 0 | 2 | 0% |
| `get_issue` | 305 | 1 | 2 | 0.3% |
| `check_merge_readiness` | 287 | 4 | 0 | 1.4% |
| `list` | 271 | 0 | 0 | 0% |
| `commit_and_push` | 231 | 16 | 0 | 6.9% |
| `get_branch` | 224 | 0 | 0 | 0% |
| `glob` | 224 | 0 | 0 | 0% |
| `write` | 205 | 5 | 0 | 2.4% |
| `create_pr` | 163 | 14 | 0 | 8.6% |
| `get_pr_reviews` | 161 | 0 | 0 | 0% |
| `get_pr_diff` | 153 | 0 | 0 | 0% |
| `search_issues` | 123 | 0 | 0 | 0% |
| `request_close_issue` | 112 | 2 | 0 | 1.8% |
| `merge_pr` | 110 | 0 | 0 | 0% |
| `search_code` | 90 | 0 | 2 | 0% |
| `list_pr_review_comments` | 87 | 0 | 0 | 0% |
| `search_remote_code` | 60 | 15 | 0 | 25% |
| `update_pr` | 59 | 4 | 0 | 6.8% |
| `create_sub_issue` | 56 | 3 | 0 | 5.4% |
| `list_prs` | 52 | 0 | 4 | 0% |
| `merge_base_into_branch` | 36 | 0 | 0 | 0% |
| `launch_sub_agent` | 32 | 0 | 0 | 0% |
| `create_root_issue` | 21 | 1 | 0 | 4.8% |
| `render` | 21 | 0 | 0 | 0% |
| `list_issues` | 17 | 2 | 0 | 11.8% |
| `delegate` | 16 | 1 | 0 | 6.3% |
| `delegate_readonly` | 16 | 0 | 0 | 0% |
| `sync_branch` | 15 | 2 | 0 | 13.3% |
| `open_base_edit_pr` | 12 | 12 | 0 | 100% |
| `delegate_large` | 10 | 1 | 0 | 10% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,309 | 70.4% |
| `search` | 1,050 | 11.7% |
| `edit` | 693 | 7.7% |
| `open` | 479 | 5.3% |
| `verify` | 433 | 4.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 262 | 55.2% |
| `japanese` | 196 | 41.3% |
| `web-search` | 8 | 1.7% |
| `invariant-shape` | 4 | 0.8% |
| `pipeline-setup` | 2 | 0.4% |
| `environment` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

602 sessions.

**Ran to an end without a report:** 161 of 569 sessions whose last run the core recorded as `completed` — 28.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,173,307,949 tokens** over 575 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.5% of that prompt was served from cache**, over the 573 of 575 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,241,599 | 4,721,294 | 11,772,980 | 22,942,755 | 1,173,307,949 |
| messages per session | 110 | 251 | 398 | 598 | 79,986 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 236 | 39.2% |
| `engineer` | 182 | 30.2% |
| `atomaton` | 180 | 29.9% |
| `architect` | 3 | 0.5% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 14,373 | 309 | 234 | 2.1% |
| `read` | 10,518 | 90 | 9 | 0.9% |
| `grep` | 5,898 | 70 | 27 | 1.2% |
| `edit` | 2,990 | 71 | 0 | 2.4% |
| `fetch` | 1,009 | 84 | 0 | 8.3% |
| `load_skill` | 777 | 0 | 0 | 0% |
| `get_check_runs` | 581 | 18 | 0 | 3.1% |
| `get_issue_comments` | 568 | 1 | 1 | 0.2% |
| `get_pr` | 552 | 1 | 2 | 0.2% |
| `list` | 525 | 5 | 0 | 1% |
| `get_issue` | 496 | 2 | 2 | 0.4% |
| `check_merge_readiness` | 444 | 4 | 0 | 0.9% |
| `glob` | 428 | 0 | 0 | 0% |
| `commit_and_push` | 378 | 22 | 0 | 5.8% |
| `get_branch` | 332 | 0 | 0 | 0% |
| `write` | 327 | 6 | 0 | 1.8% |
| `create_pr` | 294 | 44 | 0 | 15% |
| `get_pr_reviews` | 264 | 0 | 0 | 0% |
| `get_pr_diff` | 236 | 0 | 0 | 0% |
| `request_close_issue` | 202 | 2 | 0 | 1% |
| `search_code` | 188 | 0 | 2 | 0% |
| `merge_pr` | 180 | 0 | 0 | 0% |
| `search_issues` | 176 | 0 | 0 | 0% |
| `list_pr_review_comments` | 154 | 0 | 0 | 0% |
| `list_prs` | 83 | 0 | 4 | 0% |
| `search_remote_code` | 79 | 27 | 0 | 34.2% |
| `create_sub_issue` | 77 | 3 | 0 | 3.9% |
| `update_pr` | 59 | 4 | 0 | 6.8% |
| `merge_base_into_branch` | 46 | 2 | 0 | 4.3% |
| `delegate_readonly` | 45 | 0 | 0 | 0% |
| `launch_sub_agent` | 44 | 0 | 0 | 0% |
| `create_root_issue` | 39 | 1 | 0 | 2.6% |
| `delegate` | 27 | 1 | 0 | 3.7% |
| `list_issues` | 22 | 2 | 0 | 9.1% |
| `render` | 21 | 0 | 0 | 0% |
| `sync_branch` | 21 | 4 | 0 | 19% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `atoma_builtin__load_skill` | 1 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 10,517 | 73.2% |
| `search` | 1,395 | 9.7% |
| `edit` | 1,271 | 8.8% |
| `open` | 639 | 4.4% |
| `verify` | 551 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 379 | 48.7% |
| `japanese` | 293 | 37.7% |
| `project/conventions` | 45 | 5.8% |
| `writing/japanese` | 33 | 4.2% |
| `web-search` | 9 | 1.2% |
| `research/web-search` | 7 | 0.9% |
| `invariant-shape` | 4 | 0.5% |
| `pipeline-setup` | 3 | 0.4% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

855 sessions.

**Ran to an end without a report:** 210 of 812 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,096,647,110 tokens** over 896 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 894 of 896 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,073 | 5,230,846 | 17,629,142 | 73,718,100 | 2,096,647,110 |
| messages per session | 112 | 276 | 528 | 731 | 121,823 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 339 | 39.6% |
| `engineer` | 264 | 30.9% |
| `atomaton` | 248 | 29% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 20,817 | 444 | 331 | 2.1% |
| `read` | 15,548 | 115 | 9 | 0.7% |
| `grep` | 9,517 | 166 | 35 | 1.7% |
| `edit` | 4,911 | 101 | 0 | 2.1% |
| `fetch` | 1,726 | 138 | 0 | 8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 872 | 1 | 11 | 0.1% |
| `get_check_runs` | 863 | 30 | 0 | 3.5% |
| `get_pr` | 844 | 10 | 2 | 1.2% |
| `get_issue` | 816 | 15 | 7 | 1.8% |
| `list` | 807 | 8 | 0 | 1% |
| `load_skill` | 793 | 9 | 0 | 1.1% |
| `glob` | 659 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 614 | 4 | 0 | 0.7% |
| `commit_and_push` | 540 | 30 | 0 | 5.6% |
| `get_branch` | 513 | 0 | 0 | 0% |
| `write` | 484 | 8 | 0 | 1.7% |
| `create_pr` | 434 | 89 | 0 | 20.5% |
| `get_pr_diff` | 355 | 3 | 0 | 0.8% |
| `get_pr_reviews` | 326 | 0 | 0 | 0% |
| `search_issues` | 295 | 0 | 3 | 0% |
| `request_close_issue` | 288 | 3 | 0 | 1% |
| `merge_pr` | 237 | 0 | 0 | 0% |
| `search_code` | 218 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 200 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 142 | 0 | 4 | 0% |
| `search_remote_code` | 120 | 39 | 0 | 32.5% |
| `create_sub_issue` | 97 | 3 | 0 | 3.1% |
| `delegate_readonly` | 71 | 0 | 0 | 0% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `launch_sub_agent` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `update_pr` | 59 | 4 | 0 | 6.8% |
| `delegate` | 53 | 1 | 0 | 1.9% |
| `merge_base_into_branch` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 38 | 2 | 0 | 5.3% |
| `sync_branch` | 36 | 11 | 0 | 30.6% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_large` | 23 | 1 | 0 | 4.3% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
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
| `other` | 15,599 | 74.9% |
| `search` | 1,849 | 8.9% |
| `edit` | 1,755 | 8.4% |
| `open` | 831 | 4% |
| `verify` | 783 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 379 | 37.8% |
| `japanese` | 293 | 29.2% |
| `project/conventions` | 241 | 24% |
| `writing/japanese` | 33 | 3.3% |
| `delivery/pipeline-setup` | 10 | 1% |
| `research/web-search` | 10 | 1% |
| `web-search` | 9 | 0.9% |
| `engineering/environment` | 7 | 0.7% |
| `engineering/secrets-in-a-check` | 6 | 0.6% |
| `invariant-shape` | 4 | 0.4% |
| `docs/customer-doc` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

900 sessions.

**Ran to an end without a report:** 210 of 812 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 45 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,096,647,110 tokens** over 896 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 894 of 896 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,073 | 5,230,846 | 17,629,142 | 73,718,100 | 2,096,647,110 |
| messages per session | 108 | 273 | 528 | 731 | 122,033 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 346 | 38.4% |
| `engineer` | 291 | 32.3% |
| `atomaton` | 259 | 28.8% |
| `architect` | 3 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 20,817 | 444 | 331 | 2.1% |
| `read` | 15,548 | 115 | 9 | 0.7% |
| `grep` | 9,517 | 166 | 35 | 1.7% |
| `edit` | 4,911 | 101 | 0 | 2.1% |
| `fetch` | 1,726 | 138 | 0 | 8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 872 | 1 | 11 | 0.1% |
| `get_check_runs` | 863 | 30 | 0 | 3.5% |
| `get_pr` | 844 | 10 | 2 | 1.2% |
| `get_issue` | 816 | 15 | 7 | 1.8% |
| `list` | 807 | 8 | 0 | 1% |
| `load_skill` | 793 | 9 | 0 | 1.1% |
| `glob` | 659 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 614 | 4 | 0 | 0.7% |
| `commit_and_push` | 540 | 30 | 0 | 5.6% |
| `get_branch` | 513 | 0 | 0 | 0% |
| `write` | 484 | 8 | 0 | 1.7% |
| `create_pr` | 434 | 89 | 0 | 20.5% |
| `get_pr_diff` | 355 | 3 | 0 | 0.8% |
| `get_pr_reviews` | 326 | 0 | 0 | 0% |
| `search_issues` | 295 | 0 | 3 | 0% |
| `request_close_issue` | 288 | 3 | 0 | 1% |
| `merge_pr` | 237 | 0 | 0 | 0% |
| `search_code` | 218 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 200 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 142 | 0 | 4 | 0% |
| `search_remote_code` | 120 | 39 | 0 | 32.5% |
| `create_sub_issue` | 97 | 3 | 0 | 3.1% |
| `delegate_readonly` | 71 | 0 | 0 | 0% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `launch_sub_agent` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `update_pr` | 59 | 4 | 0 | 6.8% |
| `delegate` | 53 | 1 | 0 | 1.9% |
| `merge_base_into_branch` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 38 | 2 | 0 | 5.3% |
| `sync_branch` | 36 | 11 | 0 | 30.6% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_large` | 23 | 1 | 0 | 4.3% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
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
| `other` | 15,599 | 74.9% |
| `search` | 1,849 | 8.9% |
| `edit` | 1,755 | 8.4% |
| `open` | 831 | 4% |
| `verify` | 783 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 379 | 37.8% |
| `japanese` | 293 | 29.2% |
| `project/conventions` | 241 | 24% |
| `writing/japanese` | 33 | 3.3% |
| `delivery/pipeline-setup` | 10 | 1% |
| `research/web-search` | 10 | 1% |
| `web-search` | 9 | 0.9% |
| `engineering/environment` | 7 | 0.7% |
| `engineering/secrets-in-a-check` | 6 | 0.6% |
| `invariant-shape` | 4 | 0.4% |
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
| 2026-12-07 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-07 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
