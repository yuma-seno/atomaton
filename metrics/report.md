# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-08.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 755 | 6.5% | 265 | 4,828 | 16 | 14.1 |
| Last 30 days | 1,400 | 9% | 232 | 5,064 | 14 | 13.6 |
| Last year | 2,060 | 7.7% | 244 | 10,246 | 14 | 15.2 |
| All time | 2,060 | 7.7% | 244 | 10,246 | 14 | 15.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,902 |
| `failed` | 125 |
| `stopped` | 30 |
| `context_limit` | 3 |

## Last 7 days

375 sessions.

**Ran to an end without a report:** 98 of 348 sessions whose last run the core recorded as `completed` — 28.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**806,093,357 tokens** over 328 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,448,559 | 5,141,427 | 21,326,450 | 35,882,108 | 806,093,357 |
| messages per session | 111 | 252 | 458 | 598 | 50,846 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 139 | 37.1% |
| `atomaton` | 124 | 33.1% |
| `engineer` | 110 | 29.3% |
| `architect` | 2 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,202 | 202 | 160 | 2.2% |
| `read` | 7,080 | 70 | 8 | 1% |
| `grep` | 3,202 | 32 | 10 | 1% |
| `edit` | 1,920 | 44 | 0 | 2.3% |
| `load_skill` | 464 | 0 | 0 | 0% |
| `fetch` | 422 | 23 | 0 | 5.5% |
| `get_check_runs` | 359 | 14 | 0 | 3.9% |
| `get_issue_comments` | 353 | 1 | 1 | 0.3% |
| `get_issue` | 316 | 0 | 2 | 0% |
| `get_pr` | 314 | 0 | 2 | 0% |
| `check_merge_readiness` | 272 | 4 | 0 | 1.5% |
| `get_branch` | 238 | 0 | 0 | 0% |
| `list` | 238 | 0 | 0 | 0% |
| `commit_and_push` | 223 | 12 | 0 | 5.4% |
| `glob` | 193 | 0 | 0 | 0% |
| `write` | 173 | 2 | 0 | 1.2% |
| `get_pr_diff` | 165 | 0 | 0 | 0% |
| `get_pr_reviews` | 162 | 0 | 0 | 0% |
| `create_pr` | 154 | 9 | 0 | 5.8% |
| `search_issues` | 116 | 0 | 0 | 0% |
| `merge_pr` | 115 | 0 | 0 | 0% |
| `request_close_issue` | 115 | 1 | 0 | 0.9% |
| `list_pr_review_comments` | 89 | 0 | 0 | 0% |
| `search_code` | 89 | 0 | 2 | 0% |
| `update_pr` | 66 | 7 | 0 | 10.6% |
| `create_sub_issue` | 56 | 3 | 0 | 5.4% |
| `list_prs` | 47 | 0 | 4 | 0% |
| `merge_base_into_branch` | 33 | 0 | 0 | 0% |
| `launch_sub_agent` | 32 | 0 | 0 | 0% |
| `search_remote_code` | 29 | 7 | 0 | 24.1% |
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
| `other` | 6,396 | 69.5% |
| `search` | 1,169 | 12.7% |
| `edit` | 705 | 7.7% |
| `open` | 484 | 5.3% |
| `verify` | 448 | 4.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 261 | 56.3% |
| `japanese` | 189 | 40.7% |
| `web-search` | 6 | 1.3% |
| `invariant-shape` | 5 | 1.1% |
| `pipeline-setup` | 2 | 0.4% |
| `on-demand-audit` | 1 | 0.2% |

## Last 30 days

633 sessions.

**Ran to an end without a report:** 172 of 600 sessions whose last run the core recorded as `completed` — 28.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,309,480,907 tokens** over 595 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 593 of 595 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,253,691 | 5,040,204 | 12,751,838 | 35,882,108 | 1,309,480,907 |
| messages per session | 111 | 252 | 398 | 598 | 84,905 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 249 | 39.3% |
| `engineer` | 195 | 30.8% |
| `atomaton` | 185 | 29.2% |
| `architect` | 3 | 0.5% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 15,356 | 340 | 264 | 2.2% |
| `read` | 11,195 | 95 | 9 | 0.8% |
| `grep` | 5,987 | 67 | 18 | 1.1% |
| `edit` | 3,209 | 80 | 0 | 2.5% |
| `fetch` | 1,075 | 85 | 0 | 7.9% |
| `load_skill` | 822 | 0 | 0 | 0% |
| `get_check_runs` | 626 | 23 | 0 | 3.7% |
| `get_issue_comments` | 600 | 1 | 1 | 0.2% |
| `get_pr` | 580 | 1 | 2 | 0.2% |
| `get_issue` | 534 | 1 | 2 | 0.2% |
| `list` | 502 | 5 | 0 | 1% |
| `check_merge_readiness` | 459 | 4 | 0 | 0.9% |
| `glob` | 413 | 0 | 0 | 0% |
| `commit_and_push` | 405 | 25 | 0 | 6.2% |
| `get_branch` | 369 | 0 | 0 | 0% |
| `write` | 328 | 6 | 0 | 1.8% |
| `create_pr` | 309 | 43 | 0 | 13.9% |
| `get_pr_reviews` | 284 | 0 | 0 | 0% |
| `get_pr_diff` | 264 | 0 | 0 | 0% |
| `request_close_issue` | 214 | 2 | 0 | 0.9% |
| `merge_pr` | 195 | 0 | 0 | 0% |
| `search_code` | 181 | 0 | 2 | 0% |
| `search_issues` | 179 | 0 | 0 | 0% |
| `list_pr_review_comments` | 163 | 0 | 0 | 0% |
| `list_prs` | 88 | 0 | 4 | 0% |
| `create_sub_issue` | 83 | 3 | 0 | 3.6% |
| `search_remote_code` | 82 | 28 | 0 | 34.1% |
| `update_pr` | 67 | 7 | 0 | 10.4% |
| `delegate_readonly` | 51 | 0 | 0 | 0% |
| `launch_sub_agent` | 48 | 0 | 0 | 0% |
| `merge_base_into_branch` | 47 | 2 | 0 | 4.3% |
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
| `other` | 11,059 | 72% |
| `search` | 1,607 | 10.5% |
| `edit` | 1,353 | 8.8% |
| `open` | 722 | 4.7% |
| `verify` | 615 | 4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 408 | 49.6% |
| `japanese` | 316 | 38.4% |
| `project/conventions` | 39 | 4.7% |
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

899 sessions.

**Ran to an end without a report:** 223 of 856 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,266,585,872 tokens** over 937 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 935 of 937 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,401 | 5,255,408 | 21,326,450 | 73,718,100 | 2,266,585,872 |
| messages per session | 113 | 277 | 528 | 731 | 128,834 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 356 | 39.6% |
| `engineer` | 280 | 31.1% |
| `atomaton` | 259 | 28.8% |
| `architect` | 3 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 22,243 | 481 | 366 | 2.2% |
| `read` | 16,436 | 122 | 9 | 0.7% |
| `grep` | 9,837 | 168 | 35 | 1.7% |
| `edit` | 5,197 | 111 | 0 | 2.1% |
| `fetch` | 1,828 | 140 | 0 | 7.7% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 921 | 35 | 0 | 3.8% |
| `get_issue_comments` | 912 | 1 | 11 | 0.1% |
| `get_pr` | 885 | 10 | 2 | 1.1% |
| `get_issue` | 866 | 15 | 7 | 1.7% |
| `load_skill` | 846 | 9 | 0 | 1.1% |
| `list` | 826 | 8 | 0 | 1% |
| `glob` | 670 | 1 | 1 | 0.1% |
| `check_merge_readiness` | 640 | 4 | 0 | 0.6% |
| `commit_and_push` | 574 | 33 | 0 | 5.7% |
| `get_branch` | 555 | 0 | 0 | 0% |
| `write` | 503 | 8 | 0 | 1.6% |
| `create_pr` | 454 | 89 | 0 | 19.6% |
| `get_pr_diff` | 384 | 3 | 0 | 0.8% |
| `get_pr_reviews` | 349 | 0 | 0 | 0% |
| `request_close_issue` | 304 | 3 | 0 | 1% |
| `search_issues` | 300 | 0 | 3 | 0% |
| `merge_pr` | 253 | 0 | 0 | 0% |
| `search_code` | 220 | 0 | 2 | 0% |
| `list_pr_review_comments` | 212 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 147 | 0 | 4 | 0% |
| `search_remote_code` | 123 | 40 | 0 | 32.5% |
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
| `other` | 16,516 | 74.3% |
| `search` | 2,090 | 9.4% |
| `edit` | 1,856 | 8.3% |
| `open` | 929 | 4.2% |
| `verify` | 852 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 408 | 38.6% |
| `japanese` | 316 | 29.9% |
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

953 sessions.

**Ran to an end without a report:** 223 of 856 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 54 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,266,585,872 tokens** over 937 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 935 of 937 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,401 | 5,255,408 | 21,326,450 | 73,718,100 | 2,266,585,872 |
| messages per session | 108 | 273 | 482 | 731 | 129,071 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 363 | 38.1% |
| `engineer` | 312 | 32.7% |
| `atomaton` | 274 | 28.8% |
| `architect` | 3 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 22,243 | 481 | 366 | 2.2% |
| `read` | 16,436 | 122 | 9 | 0.7% |
| `grep` | 9,837 | 168 | 35 | 1.7% |
| `edit` | 5,197 | 111 | 0 | 2.1% |
| `fetch` | 1,828 | 140 | 0 | 7.7% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 921 | 35 | 0 | 3.8% |
| `get_issue_comments` | 912 | 1 | 11 | 0.1% |
| `get_pr` | 885 | 10 | 2 | 1.1% |
| `get_issue` | 866 | 15 | 7 | 1.7% |
| `load_skill` | 846 | 9 | 0 | 1.1% |
| `list` | 826 | 8 | 0 | 1% |
| `glob` | 670 | 1 | 1 | 0.1% |
| `check_merge_readiness` | 640 | 4 | 0 | 0.6% |
| `commit_and_push` | 574 | 33 | 0 | 5.7% |
| `get_branch` | 555 | 0 | 0 | 0% |
| `write` | 503 | 8 | 0 | 1.6% |
| `create_pr` | 454 | 89 | 0 | 19.6% |
| `get_pr_diff` | 384 | 3 | 0 | 0.8% |
| `get_pr_reviews` | 349 | 0 | 0 | 0% |
| `request_close_issue` | 304 | 3 | 0 | 1% |
| `search_issues` | 300 | 0 | 3 | 0% |
| `merge_pr` | 253 | 0 | 0 | 0% |
| `search_code` | 220 | 0 | 2 | 0% |
| `list_pr_review_comments` | 212 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 147 | 0 | 4 | 0% |
| `search_remote_code` | 123 | 40 | 0 | 32.5% |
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
| `other` | 16,516 | 74.3% |
| `search` | 2,090 | 9.4% |
| `edit` | 1,856 | 8.3% |
| `open` | 929 | 4.2% |
| `verify` | 852 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 408 | 38.6% |
| `japanese` | 316 | 29.9% |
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
