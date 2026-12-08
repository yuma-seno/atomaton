# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-08.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 752 | 6.5% | 269 | 4,828 | 16 | 14.1 |
| Last 30 days | 1,395 | 9% | 232 | 5,064 | 14 | 13.6 |
| Last year | 2,053 | 7.7% | 244 | 10,246 | 14 | 15.2 |
| All time | 2,053 | 7.7% | 244 | 10,246 | 14 | 15.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,895 |
| `failed` | 125 |
| `stopped` | 30 |
| `context_limit` | 3 |

## Last 7 days

373 sessions.

**Ran to an end without a report:** 98 of 346 sessions whose last run the core recorded as `completed` — 28.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**787,955,820 tokens** over 326 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,448,559 | 5,141,427 | 12,578,255 | 35,882,108 | 787,955,820 |
| messages per session | 111 | 252 | 458 | 598 | 50,628 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 138 | 37% |
| `atomaton` | 123 | 33% |
| `engineer` | 110 | 29.5% |
| `architect` | 2 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,215 | 196 | 161 | 2.1% |
| `read` | 7,003 | 68 | 8 | 1% |
| `grep` | 3,158 | 32 | 10 | 1% |
| `edit` | 1,919 | 42 | 0 | 2.2% |
| `load_skill` | 463 | 0 | 0 | 0% |
| `fetch` | 417 | 25 | 0 | 6% |
| `get_check_runs` | 358 | 14 | 0 | 3.9% |
| `get_issue_comments` | 352 | 1 | 1 | 0.3% |
| `get_issue` | 315 | 0 | 2 | 0% |
| `get_pr` | 315 | 0 | 2 | 0% |
| `check_merge_readiness` | 271 | 4 | 0 | 1.5% |
| `get_branch` | 239 | 0 | 0 | 0% |
| `list` | 235 | 0 | 0 | 0% |
| `commit_and_push` | 224 | 12 | 0 | 5.4% |
| `glob` | 194 | 0 | 0 | 0% |
| `write` | 174 | 2 | 0 | 1.1% |
| `get_pr_diff` | 164 | 0 | 0 | 0% |
| `get_pr_reviews` | 161 | 0 | 0 | 0% |
| `create_pr` | 154 | 9 | 0 | 5.8% |
| `request_close_issue` | 115 | 1 | 0 | 0.9% |
| `search_issues` | 115 | 0 | 0 | 0% |
| `merge_pr` | 114 | 0 | 0 | 0% |
| `search_code` | 89 | 0 | 2 | 0% |
| `list_pr_review_comments` | 88 | 0 | 0 | 0% |
| `update_pr` | 67 | 7 | 0 | 10.4% |
| `create_sub_issue` | 56 | 3 | 0 | 5.4% |
| `list_prs` | 47 | 0 | 4 | 0% |
| `merge_base_into_branch` | 33 | 0 | 0 | 0% |
| `launch_sub_agent` | 32 | 0 | 0 | 0% |
| `search_remote_code` | 29 | 7 | 0 | 24.1% |
| `delegate` | 21 | 1 | 0 | 4.8% |
| `delegate_readonly` | 17 | 0 | 0 | 0% |
| `sync_branch` | 17 | 5 | 0 | 29.4% |
| `delegate_large` | 15 | 1 | 0 | 6.7% |
| `list_issues` | 15 | 1 | 0 | 6.7% |
| `create_root_issue` | 14 | 1 | 0 | 7.1% |
| `publish_draft` | 6 | 5 | 0 | 83.3% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,406 | 69.5% |
| `search` | 1,169 | 12.7% |
| `edit` | 702 | 7.6% |
| `open` | 495 | 5.4% |
| `verify` | 443 | 4.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 260 | 56.2% |
| `japanese` | 188 | 40.6% |
| `web-search` | 7 | 1.5% |
| `invariant-shape` | 5 | 1.1% |
| `pipeline-setup` | 2 | 0.4% |
| `on-demand-audit` | 1 | 0.2% |

## Last 30 days

629 sessions.

**Ran to an end without a report:** 171 of 596 sessions whose last run the core recorded as `completed` — 28.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,286,751,290 tokens** over 593 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 591 of 593 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,253,691 | 5,020,062 | 12,578,255 | 35,882,108 | 1,286,751,290 |
| messages per session | 111 | 252 | 398 | 598 | 84,401 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 248 | 39.4% |
| `engineer` | 194 | 30.8% |
| `atomaton` | 183 | 29.1% |
| `architect` | 3 | 0.5% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 15,314 | 334 | 264 | 2.2% |
| `read` | 11,084 | 93 | 9 | 0.8% |
| `grep` | 5,924 | 66 | 18 | 1.1% |
| `edit` | 3,199 | 78 | 0 | 2.4% |
| `fetch` | 1,067 | 85 | 0 | 8% |
| `load_skill` | 819 | 0 | 0 | 0% |
| `get_check_runs` | 625 | 23 | 0 | 3.7% |
| `get_issue_comments` | 597 | 1 | 1 | 0.2% |
| `get_pr` | 579 | 1 | 2 | 0.2% |
| `get_issue` | 528 | 1 | 2 | 0.2% |
| `list` | 497 | 5 | 0 | 1% |
| `check_merge_readiness` | 458 | 4 | 0 | 0.9% |
| `glob` | 413 | 0 | 0 | 0% |
| `commit_and_push` | 404 | 25 | 0 | 6.2% |
| `get_branch` | 369 | 0 | 0 | 0% |
| `write` | 328 | 6 | 0 | 1.8% |
| `create_pr` | 308 | 43 | 0 | 14% |
| `get_pr_reviews` | 283 | 0 | 0 | 0% |
| `get_pr_diff` | 263 | 0 | 0 | 0% |
| `request_close_issue` | 213 | 2 | 0 | 0.9% |
| `merge_pr` | 194 | 0 | 0 | 0% |
| `search_code` | 181 | 0 | 2 | 0% |
| `search_issues` | 177 | 0 | 0 | 0% |
| `list_pr_review_comments` | 162 | 0 | 0 | 0% |
| `list_prs` | 88 | 0 | 4 | 0% |
| `create_sub_issue` | 83 | 3 | 0 | 3.6% |
| `search_remote_code` | 82 | 28 | 0 | 34.1% |
| `update_pr` | 67 | 7 | 0 | 10.4% |
| `delegate_readonly` | 50 | 0 | 0 | 0% |
| `launch_sub_agent` | 48 | 0 | 0 | 0% |
| `merge_base_into_branch` | 47 | 2 | 0 | 4.3% |
| `create_root_issue` | 39 | 1 | 0 | 2.6% |
| `delegate` | 30 | 1 | 0 | 3.3% |
| `sync_branch` | 25 | 7 | 0 | 28% |
| `list_issues` | 22 | 2 | 0 | 9.1% |
| `delegate_large` | 21 | 1 | 0 | 4.8% |
| `render` | 21 | 0 | 0 | 0% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 11,042 | 72.1% |
| `search` | 1,592 | 10.4% |
| `edit` | 1,349 | 8.8% |
| `open` | 721 | 4.7% |
| `verify` | 610 | 4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 406 | 49.6% |
| `japanese` | 315 | 38.5% |
| `project/conventions` | 39 | 4.8% |
| `writing/japanese` | 32 | 3.9% |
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

895 sessions.

**Ran to an end without a report:** 222 of 852 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,242,555,716 tokens** over 934 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 932 of 934 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,401 | 5,246,133 | 20,308,488 | 73,718,100 | 2,242,555,716 |
| messages per session | 113 | 277 | 528 | 731 | 128,330 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 355 | 39.7% |
| `engineer` | 279 | 31.2% |
| `atomaton` | 257 | 28.7% |
| `architect` | 3 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 22,201 | 475 | 366 | 2.1% |
| `read` | 16,325 | 120 | 9 | 0.7% |
| `grep` | 9,774 | 167 | 35 | 1.7% |
| `edit` | 5,187 | 109 | 0 | 2.1% |
| `fetch` | 1,820 | 140 | 0 | 7.7% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 920 | 35 | 0 | 3.8% |
| `get_issue_comments` | 909 | 1 | 11 | 0.1% |
| `get_pr` | 884 | 10 | 2 | 1.1% |
| `get_issue` | 860 | 15 | 7 | 1.7% |
| `load_skill` | 843 | 9 | 0 | 1.1% |
| `list` | 821 | 8 | 0 | 1% |
| `glob` | 670 | 1 | 1 | 0.1% |
| `check_merge_readiness` | 639 | 4 | 0 | 0.6% |
| `commit_and_push` | 573 | 33 | 0 | 5.8% |
| `get_branch` | 555 | 0 | 0 | 0% |
| `write` | 503 | 8 | 0 | 1.6% |
| `create_pr` | 453 | 89 | 0 | 19.6% |
| `get_pr_diff` | 383 | 3 | 0 | 0.8% |
| `get_pr_reviews` | 348 | 0 | 0 | 0% |
| `request_close_issue` | 303 | 3 | 0 | 1% |
| `search_issues` | 298 | 0 | 3 | 0% |
| `merge_pr` | 252 | 0 | 0 | 0% |
| `search_code` | 220 | 0 | 2 | 0% |
| `list_pr_review_comments` | 211 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 147 | 0 | 4 | 0% |
| `search_remote_code` | 123 | 40 | 0 | 32.5% |
| `create_sub_issue` | 103 | 3 | 0 | 2.9% |
| `delegate_readonly` | 76 | 0 | 0 | 0% |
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
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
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
| `other` | 16,499 | 74.3% |
| `search` | 2,075 | 9.3% |
| `edit` | 1,852 | 8.3% |
| `open` | 928 | 4.2% |
| `verify` | 847 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 406 | 38.6% |
| `japanese` | 315 | 29.9% |
| `project/conventions` | 241 | 22.9% |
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

948 sessions.

**Ran to an end without a report:** 222 of 852 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 53 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,242,555,716 tokens** over 934 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 932 of 934 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,401 | 5,246,133 | 20,308,488 | 73,718,100 | 2,242,555,716 |
| messages per session | 108 | 274 | 482 | 731 | 128,564 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 362 | 38.2% |
| `engineer` | 311 | 32.8% |
| `atomaton` | 271 | 28.6% |
| `architect` | 3 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 22,201 | 475 | 366 | 2.1% |
| `read` | 16,325 | 120 | 9 | 0.7% |
| `grep` | 9,774 | 167 | 35 | 1.7% |
| `edit` | 5,187 | 109 | 0 | 2.1% |
| `fetch` | 1,820 | 140 | 0 | 7.7% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 920 | 35 | 0 | 3.8% |
| `get_issue_comments` | 909 | 1 | 11 | 0.1% |
| `get_pr` | 884 | 10 | 2 | 1.1% |
| `get_issue` | 860 | 15 | 7 | 1.7% |
| `load_skill` | 843 | 9 | 0 | 1.1% |
| `list` | 821 | 8 | 0 | 1% |
| `glob` | 670 | 1 | 1 | 0.1% |
| `check_merge_readiness` | 639 | 4 | 0 | 0.6% |
| `commit_and_push` | 573 | 33 | 0 | 5.8% |
| `get_branch` | 555 | 0 | 0 | 0% |
| `write` | 503 | 8 | 0 | 1.6% |
| `create_pr` | 453 | 89 | 0 | 19.6% |
| `get_pr_diff` | 383 | 3 | 0 | 0.8% |
| `get_pr_reviews` | 348 | 0 | 0 | 0% |
| `request_close_issue` | 303 | 3 | 0 | 1% |
| `search_issues` | 298 | 0 | 3 | 0% |
| `merge_pr` | 252 | 0 | 0 | 0% |
| `search_code` | 220 | 0 | 2 | 0% |
| `list_pr_review_comments` | 211 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 147 | 0 | 4 | 0% |
| `search_remote_code` | 123 | 40 | 0 | 32.5% |
| `create_sub_issue` | 103 | 3 | 0 | 2.9% |
| `delegate_readonly` | 76 | 0 | 0 | 0% |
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
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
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
| `other` | 16,499 | 74.3% |
| `search` | 2,075 | 9.3% |
| `edit` | 1,852 | 8.3% |
| `open` | 928 | 4.2% |
| `verify` | 847 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 406 | 38.6% |
| `japanese` | 315 | 29.9% |
| `project/conventions` | 241 | 22.9% |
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
| 2026-12-03 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-03 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
