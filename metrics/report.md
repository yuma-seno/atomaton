# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-02.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 544 | 7.7% | 208 | 3,219 | 14 | 12.2 |
| Last 30 days | 938 | 9.4% | 236 | 6,099 | 12 | 15.3 |
| Last year | 1,378 | 8.3% | 244 | 10,246 | 14 | 16.2 |
| All time | 1,378 | 8.3% | 244 | 10,246 | 14 | 16.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,264 |
| `failed` | 101 |
| `stopped` | 11 |
| `context_limit` | 2 |

## Last 7 days

258 sessions.

**Ran to an end without a report:** 79 of 252 sessions whose last run the core recorded as `completed` — 31.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**428,916,945 tokens** over 237 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.3% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,179,634 | 4,154,222 | 9,186,465 | 12,578,255 | 428,916,945 |
| messages per session | 103 | 238 | 343 | 395 | 32,163 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 95 | 36.8% |
| `atomaton` | 82 | 31.8% |
| `engineer` | 80 | 31% |
| `designer` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,891 | 137 | 98 | 2.3% |
| `read` | 4,031 | 33 | 2 | 0.8% |
| `grep` | 2,209 | 41 | 6 | 1.9% |
| `edit` | 1,244 | 31 | 0 | 2.5% |
| `fetch` | 393 | 24 | 0 | 6.1% |
| `load_skill` | 356 | 0 | 0 | 0% |
| `list` | 266 | 3 | 0 | 1.1% |
| `get_issue_comments` | 256 | 0 | 0 | 0% |
| `get_issue` | 247 | 1 | 0 | 0.4% |
| `get_pr` | 235 | 1 | 0 | 0.4% |
| `get_check_runs` | 228 | 9 | 0 | 3.9% |
| `glob` | 195 | 0 | 0 | 0% |
| `check_merge_readiness` | 168 | 0 | 0 | 0% |
| `commit_and_push` | 166 | 11 | 0 | 6.6% |
| `write` | 148 | 4 | 0 | 2.7% |
| `create_pr` | 133 | 22 | 0 | 16.5% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 109 | 0 | 0 | 0% |
| `search_issues` | 108 | 0 | 0 | 0% |
| `search_code` | 90 | 0 | 1 | 0% |
| `get_pr_diff` | 89 | 0 | 0 | 0% |
| `request_close_issue` | 85 | 1 | 0 | 1.2% |
| `merge_pr` | 73 | 0 | 0 | 0% |
| `list_pr_review_comments` | 61 | 0 | 0 | 0% |
| `search_remote_code` | 51 | 18 | 0 | 35.3% |
| `list_prs` | 39 | 0 | 0 | 0% |
| `create_sub_issue` | 37 | 2 | 0 | 5.4% |
| `delegate_readonly` | 31 | 0 | 0 | 0% |
| `create_root_issue` | 21 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `launch_sub_agent` | 20 | 0 | 0 | 0% |
| `merge_base_into_branch` | 15 | 2 | 0 | 13.3% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `delegate` | 12 | 1 | 0 | 8.3% |
| `delegate_readonly_large` | 12 | 0 | 0 | 0% |
| `list_issues` | 10 | 1 | 0 | 10% |
| `delegate_large` | 9 | 1 | 0 | 11.1% |
| `sync_branch` | 9 | 2 | 0 | 22.2% |
| `update_pr` | 8 | 1 | 0 | 12.5% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `publish_draft` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,343 | 73.7% |
| `edit` | 579 | 9.8% |
| `search` | 563 | 9.6% |
| `open` | 243 | 4.1% |
| `verify` | 163 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 186 | 52.2% |
| `japanese` | 159 | 44.7% |
| `web-search` | 6 | 1.7% |
| `environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `vector-design` | 1 | 0.3% |
| `visual-design` | 1 | 0.3% |

## Last 30 days

390 sessions.

**Ran to an end without a report:** 99 of 377 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**905,370,374 tokens** over 406 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.7% of that prompt was served from cache**, over the 404 of 406 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,239,058 | 5,175,119 | 13,863,651 | 29,805,044 | 905,370,374 |
| messages per session | 114 | 277 | 400 | 439 | 54,372 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 149 | 38.2% |
| `engineer` | 132 | 33.8% |
| `atomaton` | 107 | 27.4% |
| `architect` | 1 | 0.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,168 | 236 | 157 | 2.3% |
| `read` | 6,516 | 45 | 2 | 0.7% |
| `grep` | 4,375 | 84 | 19 | 1.9% |
| `edit` | 1,971 | 45 | 0 | 2.3% |
| `fetch` | 1,009 | 82 | 0 | 8.1% |
| `load_skill` | 455 | 7 | 0 | 1.5% |
| `list` | 419 | 5 | 0 | 1.2% |
| `get_pr` | 382 | 1 | 0 | 0.3% |
| `get_check_runs` | 369 | 12 | 0 | 3.3% |
| `get_issue_comments` | 368 | 0 | 0 | 0% |
| `glob` | 346 | 0 | 0 | 0% |
| `get_issue` | 343 | 2 | 0 | 0.6% |
| `commit_and_push` | 263 | 13 | 0 | 4.9% |
| `check_merge_readiness` | 261 | 0 | 0 | 0% |
| `write` | 241 | 5 | 0 | 2.1% |
| `create_pr` | 214 | 48 | 0 | 22.4% |
| `get_branch` | 183 | 0 | 0 | 0% |
| `get_pr_reviews` | 164 | 0 | 0 | 0% |
| `get_pr_diff` | 141 | 0 | 0 | 0% |
| `request_close_issue` | 134 | 1 | 0 | 0.7% |
| `search_issues` | 134 | 0 | 0 | 0% |
| `search_code` | 118 | 0 | 1 | 0% |
| `merge_pr` | 107 | 0 | 0 | 0% |
| `list_pr_review_comments` | 101 | 0 | 0 | 0% |
| `search_remote_code` | 76 | 29 | 0 | 38.2% |
| `list_prs` | 63 | 0 | 0 | 0% |
| `create_sub_issue` | 55 | 2 | 0 | 3.6% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `delegate_readonly` | 39 | 0 | 0 | 0% |
| `create_root_issue` | 33 | 0 | 0 | 0% |
| `launch_sub_agent` | 33 | 0 | 0 | 0% |
| `delegate` | 21 | 1 | 0 | 4.8% |
| `render` | 21 | 0 | 0 | 0% |
| `merge_base_into_branch` | 18 | 2 | 0 | 11.1% |
| `delegate_large` | 14 | 1 | 0 | 7.1% |
| `list_issues` | 14 | 1 | 0 | 7.1% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `sync_branch` | 14 | 6 | 0 | 42.9% |
| `delegate_readonly_large` | 12 | 0 | 0 | 0% |
| `publish_draft` | 9 | 0 | 0 | 0% |
| `update_pr` | 8 | 1 | 0 | 12.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,988 | 78.6% |
| `edit` | 929 | 9.1% |
| `search` | 702 | 6.9% |
| `open` | 363 | 3.6% |
| `verify` | 186 | 1.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 186 | 37.7% |
| `japanese` | 159 | 32.2% |
| `project/conventions` | 88 | 17.8% |
| `writing/japanese` | 33 | 6.7% |
| `research/web-search` | 7 | 1.4% |
| `web-search` | 6 | 1.2% |
| `delivery/pipeline-setup` | 3 | 0.6% |
| `docs/customer-doc` | 3 | 0.6% |
| `engineering/secrets-in-a-check` | 3 | 0.6% |
| `engineering/environment` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last year

581 sessions.

**Ran to an end without a report:** 141 of 562 sessions whose last run the core recorded as `completed` — 25.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,563,362,037 tokens** over 646 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 644 of 646 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,560 | 5,490,451 | 20,308,488 | 73,718,100 | 1,563,362,037 |
| messages per session | 115 | 290 | 557 | 731 | 85,724 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 230 | 39.6% |
| `engineer` | 187 | 32.2% |
| `atomaton` | 162 | 27.9% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 14,468 | 309 | 221 | 2.1% |
| `read` | 10,523 | 67 | 2 | 0.6% |
| `grep` | 7,190 | 153 | 26 | 2.1% |
| `edit` | 3,477 | 69 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,454 | 122 | 0 | 8.4% |
| `list` | 658 | 8 | 0 | 1.2% |
| `get_issue_comments` | 618 | 0 | 10 | 0% |
| `get_issue` | 614 | 15 | 5 | 2.4% |
| `get_pr` | 600 | 10 | 0 | 1.7% |
| `get_check_runs` | 583 | 22 | 0 | 3.8% |
| `glob` | 527 | 1 | 1 | 0.2% |
| `load_skill` | 457 | 9 | 0 | 2% |
| `check_merge_readiness` | 390 | 0 | 0 | 0% |
| `commit_and_push` | 374 | 21 | 0 | 5.6% |
| `write` | 353 | 6 | 0 | 1.7% |
| `get_branch` | 326 | 0 | 0 | 0% |
| `create_pr` | 315 | 80 | 0 | 25.4% |
| `search_issues` | 242 | 0 | 3 | 0% |
| `get_pr_diff` | 232 | 3 | 0 | 1.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_reviews` | 201 | 0 | 0 | 0% |
| `request_close_issue` | 197 | 2 | 0 | 1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 144 | 0 | 0 | 0% |
| `search_code` | 142 | 0 | 1 | 0% |
| `list_pr_review_comments` | 130 | 0 | 0 | 0% |
| `list_prs` | 107 | 0 | 0 | 0% |
| `search_remote_code` | 99 | 35 | 0 | 35.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 60 | 0 | 0 | 0% |
| `create_sub_issue` | 59 | 2 | 0 | 3.4% |
| `create_root_issue` | 56 | 1 | 0 | 1.8% |
| `launch_sub_agent` | 46 | 2 | 0 | 4.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate` | 41 | 1 | 0 | 2.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `list_issues` | 27 | 1 | 0 | 3.7% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `render` | 21 | 0 | 0 | 0% |
| `merge_base_into_branch` | 20 | 2 | 0 | 10% |
| `delegate_readonly_large` | 19 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `delegate_large` | 17 | 1 | 0 | 5.9% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `publish_draft` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `update_pr` | 8 | 1 | 0 | 12.5% |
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
| `other` | 11,190 | 77.3% |
| `edit` | 1,252 | 8.7% |
| `search` | 1,100 | 7.6% |
| `open` | 516 | 3.6% |
| `verify` | 410 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 36.1% |
| `conventions` | 186 | 27.9% |
| `japanese` | 159 | 23.8% |
| `writing/japanese` | 33 | 4.9% |
| `delivery/pipeline-setup` | 10 | 1.5% |
| `research/web-search` | 10 | 1.5% |
| `engineering/environment` | 7 | 1% |
| `engineering/secrets-in-a-check` | 6 | 0.9% |
| `web-search` | 6 | 0.9% |
| `docs/customer-doc` | 3 | 0.4% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `pipeline-setup` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

609 sessions.

**Ran to an end without a report:** 141 of 562 sessions whose last run the core recorded as `completed` — 25.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 28 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,563,362,037 tokens** over 646 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 644 of 646 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,560 | 5,490,451 | 20,308,488 | 73,718,100 | 1,563,362,037 |
| messages per session | 110 | 288 | 528 | 731 | 85,881 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 236 | 38.8% |
| `engineer` | 204 | 33.5% |
| `atomaton` | 167 | 27.4% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 14,468 | 309 | 221 | 2.1% |
| `read` | 10,523 | 67 | 2 | 0.6% |
| `grep` | 7,190 | 153 | 26 | 2.1% |
| `edit` | 3,477 | 69 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,454 | 122 | 0 | 8.4% |
| `list` | 658 | 8 | 0 | 1.2% |
| `get_issue_comments` | 618 | 0 | 10 | 0% |
| `get_issue` | 614 | 15 | 5 | 2.4% |
| `get_pr` | 600 | 10 | 0 | 1.7% |
| `get_check_runs` | 583 | 22 | 0 | 3.8% |
| `glob` | 527 | 1 | 1 | 0.2% |
| `load_skill` | 457 | 9 | 0 | 2% |
| `check_merge_readiness` | 390 | 0 | 0 | 0% |
| `commit_and_push` | 374 | 21 | 0 | 5.6% |
| `write` | 353 | 6 | 0 | 1.7% |
| `get_branch` | 326 | 0 | 0 | 0% |
| `create_pr` | 315 | 80 | 0 | 25.4% |
| `search_issues` | 242 | 0 | 3 | 0% |
| `get_pr_diff` | 232 | 3 | 0 | 1.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_reviews` | 201 | 0 | 0 | 0% |
| `request_close_issue` | 197 | 2 | 0 | 1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 144 | 0 | 0 | 0% |
| `search_code` | 142 | 0 | 1 | 0% |
| `list_pr_review_comments` | 130 | 0 | 0 | 0% |
| `list_prs` | 107 | 0 | 0 | 0% |
| `search_remote_code` | 99 | 35 | 0 | 35.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 60 | 0 | 0 | 0% |
| `create_sub_issue` | 59 | 2 | 0 | 3.4% |
| `create_root_issue` | 56 | 1 | 0 | 1.8% |
| `launch_sub_agent` | 46 | 2 | 0 | 4.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate` | 41 | 1 | 0 | 2.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `list_issues` | 27 | 1 | 0 | 3.7% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `render` | 21 | 0 | 0 | 0% |
| `merge_base_into_branch` | 20 | 2 | 0 | 10% |
| `delegate_readonly_large` | 19 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `delegate_large` | 17 | 1 | 0 | 5.9% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `publish_draft` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `update_pr` | 8 | 1 | 0 | 12.5% |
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
| `other` | 11,190 | 77.3% |
| `edit` | 1,252 | 8.7% |
| `search` | 1,100 | 7.6% |
| `open` | 516 | 3.6% |
| `verify` | 410 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 36.1% |
| `conventions` | 186 | 27.9% |
| `japanese` | 159 | 23.8% |
| `writing/japanese` | 33 | 4.9% |
| `delivery/pipeline-setup` | 10 | 1.5% |
| `research/web-search` | 10 | 1.5% |
| `engineering/environment` | 7 | 1% |
| `engineering/secrets-in-a-check` | 6 | 0.9% |
| `web-search` | 6 | 0.9% |
| `docs/customer-doc` | 3 | 0.4% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `pipeline-setup` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-02 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-02 | `search` | 2 | 2 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
