# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-08.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 762 | 6.4% | 270 | 4,828 | 17 | 13.7 |
| Last 30 days | 1,354 | 9.3% | 236 | 5,064 | 14 | 13.6 |
| Last year | 1,998 | 7.9% | 246 | 10,246 | 14 | 15.2 |
| All time | 1,998 | 7.9% | 246 | 10,246 | 14 | 15.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,840 |
| `failed` | 125 |
| `stopped` | 30 |
| `context_limit` | 3 |

## Last 7 days

385 sessions.

**Ran to an end without a report:** 105 of 358 sessions whose last run the core recorded as `completed` — 29.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**776,327,948 tokens** over 334 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,455,662 | 5,062,615 | 11,772,980 | 30,692,076 | 776,327,948 |
| messages per session | 111 | 243 | 458 | 598 | 51,412 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 145 | 37.7% |
| `atomaton` | 125 | 32.5% |
| `engineer` | 113 | 29.4% |
| `architect` | 2 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,303 | 199 | 162 | 2.1% |
| `read` | 7,132 | 63 | 9 | 0.9% |
| `grep` | 3,255 | 33 | 10 | 1% |
| `edit` | 1,907 | 44 | 0 | 2.3% |
| `load_skill` | 482 | 0 | 0 | 0% |
| `fetch` | 468 | 31 | 0 | 6.6% |
| `get_issue_comments` | 371 | 1 | 1 | 0.3% |
| `get_check_runs` | 366 | 14 | 0 | 3.8% |
| `get_pr` | 329 | 0 | 2 | 0% |
| `get_issue` | 324 | 0 | 2 | 0% |
| `check_merge_readiness` | 291 | 4 | 0 | 1.4% |
| `get_branch` | 246 | 0 | 0 | 0% |
| `list` | 246 | 0 | 0 | 0% |
| `commit_and_push` | 232 | 13 | 0 | 5.6% |
| `glob` | 204 | 0 | 0 | 0% |
| `write` | 175 | 3 | 0 | 1.7% |
| `get_pr_diff` | 170 | 0 | 0 | 0% |
| `get_pr_reviews` | 166 | 0 | 0 | 0% |
| `create_pr` | 164 | 13 | 0 | 7.9% |
| `search_issues` | 121 | 0 | 0 | 0% |
| `merge_pr` | 116 | 0 | 0 | 0% |
| `request_close_issue` | 116 | 2 | 0 | 1.7% |
| `list_pr_review_comments` | 91 | 0 | 0 | 0% |
| `search_code` | 90 | 0 | 2 | 0% |
| `create_sub_issue` | 61 | 3 | 0 | 4.9% |
| `search_remote_code` | 60 | 15 | 0 | 25% |
| `update_pr` | 60 | 4 | 0 | 6.7% |
| `list_prs` | 56 | 0 | 4 | 0% |
| `merge_base_into_branch` | 36 | 0 | 0 | 0% |
| `launch_sub_agent` | 34 | 0 | 0 | 0% |
| `create_root_issue` | 19 | 1 | 0 | 5.3% |
| `list_issues` | 17 | 2 | 0 | 11.8% |
| `delegate` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 3 | 0 | 18.8% |
| `delegate_readonly` | 15 | 0 | 0 | 0% |
| `delegate_large` | 10 | 1 | 0 | 10% |
| `publish_draft` | 7 | 5 | 0 | 71.4% |
| `attach_file` | 2 | 2 | 0 | 100% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,633 | 71.3% |
| `search` | 1,101 | 11.8% |
| `edit` | 705 | 7.6% |
| `open` | 458 | 4.9% |
| `verify` | 406 | 4.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 271 | 56.2% |
| `japanese` | 195 | 40.5% |
| `web-search` | 8 | 1.7% |
| `invariant-shape` | 5 | 1% |
| `pipeline-setup` | 2 | 0.4% |
| `environment` | 1 | 0.2% |

## Last 30 days

618 sessions.

**Ran to an end without a report:** 169 of 585 sessions whose last run the core recorded as `completed` — 28.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,230,960,953 tokens** over 580 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.7% of that prompt was served from cache**, over the 578 of 580 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,266,684 | 4,889,268 | 12,553,063 | 30,692,076 | 1,230,960,953 |
| messages per session | 111 | 251 | 398 | 598 | 82,945 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 244 | 39.5% |
| `engineer` | 192 | 31.1% |
| `atomaton` | 178 | 28.8% |
| `architect` | 3 | 0.5% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 15,054 | 327 | 251 | 2.2% |
| `read` | 10,906 | 90 | 9 | 0.8% |
| `grep` | 5,953 | 69 | 26 | 1.2% |
| `edit` | 3,133 | 75 | 0 | 2.4% |
| `fetch` | 1,032 | 85 | 0 | 8.2% |
| `load_skill` | 801 | 0 | 0 | 0% |
| `get_check_runs` | 612 | 22 | 0 | 3.6% |
| `get_issue_comments` | 593 | 1 | 1 | 0.2% |
| `get_pr` | 562 | 1 | 2 | 0.2% |
| `get_issue` | 523 | 1 | 2 | 0.2% |
| `list` | 510 | 5 | 0 | 1% |
| `check_merge_readiness` | 455 | 4 | 0 | 0.9% |
| `glob` | 425 | 0 | 0 | 0% |
| `commit_and_push` | 394 | 24 | 0 | 6.1% |
| `get_branch` | 353 | 0 | 0 | 0% |
| `write` | 330 | 6 | 0 | 1.8% |
| `create_pr` | 303 | 44 | 0 | 14.5% |
| `get_pr_reviews` | 274 | 0 | 0 | 0% |
| `get_pr_diff` | 254 | 0 | 0 | 0% |
| `request_close_issue` | 208 | 2 | 0 | 1% |
| `merge_pr` | 187 | 0 | 0 | 0% |
| `search_code` | 183 | 0 | 2 | 0% |
| `search_issues` | 175 | 0 | 0 | 0% |
| `list_pr_review_comments` | 157 | 0 | 0 | 0% |
| `list_prs` | 88 | 0 | 4 | 0% |
| `create_sub_issue` | 83 | 3 | 0 | 3.6% |
| `search_remote_code` | 81 | 28 | 0 | 34.6% |
| `update_pr` | 60 | 4 | 0 | 6.7% |
| `launch_sub_agent` | 47 | 0 | 0 | 0% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `merge_base_into_branch` | 46 | 2 | 0 | 4.3% |
| `create_root_issue` | 39 | 1 | 0 | 2.6% |
| `delegate` | 25 | 1 | 0 | 4% |
| `list_issues` | 22 | 2 | 0 | 9.1% |
| `sync_branch` | 22 | 5 | 0 | 22.7% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 11,026 | 73.2% |
| `search` | 1,487 | 9.9% |
| `edit` | 1,328 | 8.8% |
| `open` | 659 | 4.4% |
| `verify` | 554 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 396 | 49.4% |
| `japanese` | 303 | 37.8% |
| `project/conventions` | 41 | 5.1% |
| `writing/japanese` | 33 | 4.1% |
| `web-search` | 9 | 1.1% |
| `research/web-search` | 6 | 0.7% |
| `invariant-shape` | 5 | 0.6% |
| `pipeline-setup` | 3 | 0.4% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

879 sessions.

**Ran to an end without a report:** 219 of 836 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,163,047,264 tokens** over 912 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 910 of 912 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,566 | 5,230,846 | 17,629,142 | 73,718,100 | 2,163,047,264 |
| messages per session | 113 | 276 | 528 | 731 | 125,678 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 349 | 39.7% |
| `engineer` | 275 | 31.3% |
| `atomaton` | 251 | 28.6% |
| `architect` | 3 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 21,679 | 463 | 350 | 2.1% |
| `read` | 16,026 | 117 | 9 | 0.7% |
| `grep` | 9,663 | 167 | 35 | 1.7% |
| `edit` | 5,080 | 105 | 0 | 2.1% |
| `fetch` | 1,775 | 140 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 901 | 1 | 11 | 0.1% |
| `get_check_runs` | 896 | 34 | 0 | 3.8% |
| `get_pr` | 862 | 10 | 2 | 1.2% |
| `get_issue` | 852 | 15 | 7 | 1.8% |
| `load_skill` | 821 | 9 | 0 | 1.1% |
| `list` | 809 | 8 | 0 | 1% |
| `glob` | 662 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 627 | 4 | 0 | 0.6% |
| `commit_and_push` | 558 | 32 | 0 | 5.7% |
| `get_branch` | 539 | 0 | 0 | 0% |
| `write` | 495 | 8 | 0 | 1.6% |
| `create_pr` | 445 | 89 | 0 | 20% |
| `get_pr_diff` | 373 | 3 | 0 | 0.8% |
| `get_pr_reviews` | 338 | 0 | 0 | 0% |
| `request_close_issue` | 296 | 3 | 0 | 1% |
| `search_issues` | 296 | 0 | 3 | 0% |
| `merge_pr` | 245 | 0 | 0 | 0% |
| `search_code` | 219 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 205 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 147 | 0 | 4 | 0% |
| `search_remote_code` | 122 | 40 | 0 | 32.8% |
| `create_sub_issue` | 103 | 3 | 0 | 2.9% |
| `delegate_readonly` | 72 | 0 | 0 | 0% |
| `launch_sub_agent` | 72 | 2 | 0 | 2.8% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `update_pr` | 60 | 4 | 0 | 6.7% |
| `delegate` | 53 | 1 | 0 | 1.9% |
| `merge_base_into_branch` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 38 | 2 | 0 | 5.3% |
| `sync_branch` | 37 | 12 | 0 | 32.4% |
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
| `other` | 16,258 | 75% |
| `search` | 1,962 | 9.1% |
| `edit` | 1,814 | 8.4% |
| `open` | 854 | 3.9% |
| `verify` | 791 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 396 | 38.4% |
| `japanese` | 303 | 29.4% |
| `project/conventions` | 241 | 23.4% |
| `writing/japanese` | 33 | 3.2% |
| `delivery/pipeline-setup` | 10 | 1% |
| `research/web-search` | 10 | 1% |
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

930 sessions.

**Ran to an end without a report:** 219 of 836 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 51 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,163,047,264 tokens** over 912 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 910 of 912 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,566 | 5,230,846 | 17,629,142 | 73,718,100 | 2,163,047,264 |
| messages per session | 109 | 269 | 482 | 731 | 125,906 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 356 | 38.3% |
| `engineer` | 307 | 33% |
| `atomaton` | 263 | 28.3% |
| `architect` | 3 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 21,679 | 463 | 350 | 2.1% |
| `read` | 16,026 | 117 | 9 | 0.7% |
| `grep` | 9,663 | 167 | 35 | 1.7% |
| `edit` | 5,080 | 105 | 0 | 2.1% |
| `fetch` | 1,775 | 140 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 901 | 1 | 11 | 0.1% |
| `get_check_runs` | 896 | 34 | 0 | 3.8% |
| `get_pr` | 862 | 10 | 2 | 1.2% |
| `get_issue` | 852 | 15 | 7 | 1.8% |
| `load_skill` | 821 | 9 | 0 | 1.1% |
| `list` | 809 | 8 | 0 | 1% |
| `glob` | 662 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 627 | 4 | 0 | 0.6% |
| `commit_and_push` | 558 | 32 | 0 | 5.7% |
| `get_branch` | 539 | 0 | 0 | 0% |
| `write` | 495 | 8 | 0 | 1.6% |
| `create_pr` | 445 | 89 | 0 | 20% |
| `get_pr_diff` | 373 | 3 | 0 | 0.8% |
| `get_pr_reviews` | 338 | 0 | 0 | 0% |
| `request_close_issue` | 296 | 3 | 0 | 1% |
| `search_issues` | 296 | 0 | 3 | 0% |
| `merge_pr` | 245 | 0 | 0 | 0% |
| `search_code` | 219 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 205 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 147 | 0 | 4 | 0% |
| `search_remote_code` | 122 | 40 | 0 | 32.8% |
| `create_sub_issue` | 103 | 3 | 0 | 2.9% |
| `delegate_readonly` | 72 | 0 | 0 | 0% |
| `launch_sub_agent` | 72 | 2 | 0 | 2.8% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `update_pr` | 60 | 4 | 0 | 6.7% |
| `delegate` | 53 | 1 | 0 | 1.9% |
| `merge_base_into_branch` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 38 | 2 | 0 | 5.3% |
| `sync_branch` | 37 | 12 | 0 | 32.4% |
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
| `other` | 16,258 | 75% |
| `search` | 1,962 | 9.1% |
| `edit` | 1,814 | 8.4% |
| `open` | 854 | 3.9% |
| `verify` | 791 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 396 | 38.4% |
| `japanese` | 303 | 29.4% |
| `project/conventions` | 241 | 23.4% |
| `writing/japanese` | 33 | 3.2% |
| `delivery/pipeline-setup` | 10 | 1% |
| `research/web-search` | 10 | 1% |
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
