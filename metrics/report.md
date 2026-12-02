# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-02.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 536 | 7.5% | 203 | 3,219 | 13 | 12.0 |
| Last 30 days | 930 | 9.2% | 232 | 6,099 | 12 | 15.3 |
| Last year | 1,370 | 8.2% | 243 | 10,246 | 14 | 16.1 |
| All time | 1,370 | 8.2% | 243 | 10,246 | 14 | 16.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,258 |
| `failed` | 99 |
| `stopped` | 11 |
| `context_limit` | 2 |

## Last 7 days

250 sessions.

**Ran to an end without a report:** 74 of 246 sessions whose last run the core recorded as `completed` — 30.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**428,206,343 tokens** over 236 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.3% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,184,652 | 4,154,222 | 9,186,465 | 12,578,255 | 428,206,343 |
| messages per session | 103 | 238 | 343 | 395 | 31,220 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 94 | 37.6% |
| `atomaton` | 79 | 31.6% |
| `engineer` | 76 | 30.4% |
| `designer` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,768 | 137 | 98 | 2.4% |
| `read` | 3,824 | 33 | 1 | 0.9% |
| `grep` | 2,153 | 41 | 5 | 1.9% |
| `edit` | 1,197 | 30 | 0 | 2.5% |
| `fetch` | 392 | 24 | 0 | 6.1% |
| `load_skill` | 347 | 0 | 0 | 0% |
| `list` | 254 | 3 | 0 | 1.2% |
| `get_issue_comments` | 249 | 0 | 0 | 0% |
| `get_issue` | 241 | 1 | 0 | 0.4% |
| `get_pr` | 234 | 1 | 0 | 0.4% |
| `get_check_runs` | 228 | 9 | 0 | 3.9% |
| `glob` | 186 | 0 | 0 | 0% |
| `check_merge_readiness` | 167 | 0 | 0 | 0% |
| `commit_and_push` | 164 | 11 | 0 | 6.7% |
| `write` | 146 | 4 | 0 | 2.7% |
| `create_pr` | 131 | 22 | 0 | 16.8% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `search_issues` | 100 | 0 | 0 | 0% |
| `get_pr_diff` | 89 | 0 | 0 | 0% |
| `search_code` | 87 | 0 | 0 | 0% |
| `request_close_issue` | 85 | 1 | 0 | 1.2% |
| `merge_pr` | 72 | 0 | 0 | 0% |
| `list_pr_review_comments` | 60 | 0 | 0 | 0% |
| `search_remote_code` | 51 | 18 | 0 | 35.3% |
| `list_prs` | 38 | 0 | 0 | 0% |
| `delegate_readonly` | 31 | 0 | 0 | 0% |
| `create_sub_issue` | 30 | 1 | 0 | 3.3% |
| `create_root_issue` | 21 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `launch_sub_agent` | 17 | 0 | 0 | 0% |
| `merge_base_into_branch` | 15 | 2 | 0 | 13.3% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `delegate` | 12 | 1 | 0 | 8.3% |
| `delegate_readonly_large` | 12 | 0 | 0 | 0% |
| `delegate_large` | 9 | 1 | 0 | 11.1% |
| `list_issues` | 9 | 1 | 0 | 11.1% |
| `sync_branch` | 9 | 2 | 0 | 22.2% |
| `update_pr` | 8 | 1 | 0 | 12.5% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `publish_draft` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,236 | 73.4% |
| `edit` | 574 | 10% |
| `search` | 554 | 9.6% |
| `open` | 241 | 4.2% |
| `verify` | 163 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 179 | 51.6% |
| `japanese` | 157 | 45.2% |
| `web-search` | 6 | 1.7% |
| `environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `vector-design` | 1 | 0.3% |
| `visual-design` | 1 | 0.3% |

## Last 30 days

382 sessions.

**Ran to an end without a report:** 94 of 371 sessions whose last run the core recorded as `completed` — 25.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**904,659,772 tokens** over 405 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.7% of that prompt was served from cache**, over the 403 of 405 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,239,058 | 5,175,119 | 13,863,651 | 29,805,044 | 904,659,772 |
| messages per session | 115 | 275 | 400 | 439 | 53,429 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 148 | 38.7% |
| `engineer` | 128 | 33.5% |
| `atomaton` | 104 | 27.2% |
| `architect` | 1 | 0.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,045 | 236 | 157 | 2.3% |
| `read` | 6,309 | 45 | 1 | 0.7% |
| `grep` | 4,319 | 84 | 18 | 1.9% |
| `edit` | 1,924 | 44 | 0 | 2.3% |
| `fetch` | 1,008 | 82 | 0 | 8.1% |
| `load_skill` | 446 | 7 | 0 | 1.6% |
| `list` | 407 | 5 | 0 | 1.2% |
| `get_pr` | 381 | 1 | 0 | 0.3% |
| `get_check_runs` | 369 | 12 | 0 | 3.3% |
| `get_issue_comments` | 361 | 0 | 0 | 0% |
| `get_issue` | 337 | 2 | 0 | 0.6% |
| `glob` | 337 | 0 | 0 | 0% |
| `commit_and_push` | 261 | 13 | 0 | 5% |
| `check_merge_readiness` | 260 | 0 | 0 | 0% |
| `write` | 239 | 5 | 0 | 2.1% |
| `create_pr` | 212 | 48 | 0 | 22.6% |
| `get_branch` | 183 | 0 | 0 | 0% |
| `get_pr_reviews` | 163 | 0 | 0 | 0% |
| `get_pr_diff` | 141 | 0 | 0 | 0% |
| `request_close_issue` | 134 | 1 | 0 | 0.7% |
| `search_issues` | 126 | 0 | 0 | 0% |
| `search_code` | 115 | 0 | 0 | 0% |
| `merge_pr` | 106 | 0 | 0 | 0% |
| `list_pr_review_comments` | 100 | 0 | 0 | 0% |
| `search_remote_code` | 76 | 29 | 0 | 38.2% |
| `list_prs` | 62 | 0 | 0 | 0% |
| `create_sub_issue` | 48 | 1 | 0 | 2.1% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `delegate_readonly` | 39 | 0 | 0 | 0% |
| `create_root_issue` | 33 | 0 | 0 | 0% |
| `launch_sub_agent` | 30 | 0 | 0 | 0% |
| `delegate` | 21 | 1 | 0 | 4.8% |
| `render` | 21 | 0 | 0 | 0% |
| `merge_base_into_branch` | 18 | 2 | 0 | 11.1% |
| `delegate_large` | 14 | 1 | 0 | 7.1% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `sync_branch` | 14 | 6 | 0 | 42.9% |
| `list_issues` | 13 | 1 | 0 | 7.7% |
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
| `other` | 7,881 | 78.5% |
| `edit` | 924 | 9.2% |
| `search` | 693 | 6.9% |
| `open` | 361 | 3.6% |
| `verify` | 186 | 1.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 179 | 36.9% |
| `japanese` | 157 | 32.4% |
| `project/conventions` | 88 | 18.1% |
| `writing/japanese` | 33 | 6.8% |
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

573 sessions.

**Ran to an end without a report:** 136 of 556 sessions whose last run the core recorded as `completed` — 24.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,562,651,435 tokens** over 645 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 643 of 645 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,560 | 5,490,451 | 20,308,488 | 73,718,100 | 1,562,651,435 |
| messages per session | 115 | 290 | 557 | 731 | 84,781 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 229 | 40% |
| `engineer` | 183 | 31.9% |
| `atomaton` | 159 | 27.7% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 14,345 | 309 | 221 | 2.2% |
| `read` | 10,316 | 67 | 1 | 0.6% |
| `grep` | 7,134 | 153 | 25 | 2.1% |
| `edit` | 3,430 | 68 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,453 | 122 | 0 | 8.4% |
| `list` | 646 | 8 | 0 | 1.2% |
| `get_issue_comments` | 611 | 0 | 10 | 0% |
| `get_issue` | 608 | 15 | 5 | 2.5% |
| `get_pr` | 599 | 10 | 0 | 1.7% |
| `get_check_runs` | 583 | 22 | 0 | 3.8% |
| `glob` | 518 | 1 | 1 | 0.2% |
| `load_skill` | 448 | 9 | 0 | 2% |
| `check_merge_readiness` | 389 | 0 | 0 | 0% |
| `commit_and_push` | 372 | 21 | 0 | 5.6% |
| `write` | 351 | 6 | 0 | 1.7% |
| `get_branch` | 326 | 0 | 0 | 0% |
| `create_pr` | 313 | 80 | 0 | 25.6% |
| `search_issues` | 234 | 0 | 3 | 0% |
| `get_pr_diff` | 232 | 3 | 0 | 1.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_reviews` | 200 | 0 | 0 | 0% |
| `request_close_issue` | 197 | 2 | 0 | 1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 143 | 0 | 0 | 0% |
| `search_code` | 139 | 0 | 0 | 0% |
| `list_pr_review_comments` | 129 | 0 | 0 | 0% |
| `list_prs` | 106 | 0 | 0 | 0% |
| `search_remote_code` | 99 | 35 | 0 | 35.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 60 | 0 | 0 | 0% |
| `create_root_issue` | 56 | 1 | 0 | 1.8% |
| `create_sub_issue` | 52 | 1 | 0 | 1.9% |
| `launch_sub_agent` | 43 | 2 | 0 | 4.7% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate` | 41 | 1 | 0 | 2.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `list_issues` | 26 | 1 | 0 | 3.8% |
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
| `other` | 11,083 | 77.3% |
| `edit` | 1,247 | 8.7% |
| `search` | 1,091 | 7.6% |
| `open` | 514 | 3.6% |
| `verify` | 410 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 36.6% |
| `conventions` | 179 | 27.2% |
| `japanese` | 157 | 23.9% |
| `writing/japanese` | 33 | 5% |
| `delivery/pipeline-setup` | 10 | 1.5% |
| `research/web-search` | 10 | 1.5% |
| `engineering/environment` | 7 | 1.1% |
| `engineering/secrets-in-a-check` | 6 | 0.9% |
| `web-search` | 6 | 0.9% |
| `docs/customer-doc` | 3 | 0.5% |
| `docs/design-doc` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## All time

600 sessions.

**Ran to an end without a report:** 136 of 556 sessions whose last run the core recorded as `completed` — 24.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 27 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,562,651,435 tokens** over 645 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 643 of 645 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,560 | 5,490,451 | 20,308,488 | 73,718,100 | 1,562,651,435 |
| messages per session | 111 | 288 | 557 | 731 | 84,935 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 235 | 39.2% |
| `engineer` | 199 | 33.2% |
| `atomaton` | 164 | 27.3% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 14,345 | 309 | 221 | 2.2% |
| `read` | 10,316 | 67 | 1 | 0.6% |
| `grep` | 7,134 | 153 | 25 | 2.1% |
| `edit` | 3,430 | 68 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,453 | 122 | 0 | 8.4% |
| `list` | 646 | 8 | 0 | 1.2% |
| `get_issue_comments` | 611 | 0 | 10 | 0% |
| `get_issue` | 608 | 15 | 5 | 2.5% |
| `get_pr` | 599 | 10 | 0 | 1.7% |
| `get_check_runs` | 583 | 22 | 0 | 3.8% |
| `glob` | 518 | 1 | 1 | 0.2% |
| `load_skill` | 448 | 9 | 0 | 2% |
| `check_merge_readiness` | 389 | 0 | 0 | 0% |
| `commit_and_push` | 372 | 21 | 0 | 5.6% |
| `write` | 351 | 6 | 0 | 1.7% |
| `get_branch` | 326 | 0 | 0 | 0% |
| `create_pr` | 313 | 80 | 0 | 25.6% |
| `search_issues` | 234 | 0 | 3 | 0% |
| `get_pr_diff` | 232 | 3 | 0 | 1.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_reviews` | 200 | 0 | 0 | 0% |
| `request_close_issue` | 197 | 2 | 0 | 1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 143 | 0 | 0 | 0% |
| `search_code` | 139 | 0 | 0 | 0% |
| `list_pr_review_comments` | 129 | 0 | 0 | 0% |
| `list_prs` | 106 | 0 | 0 | 0% |
| `search_remote_code` | 99 | 35 | 0 | 35.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 60 | 0 | 0 | 0% |
| `create_root_issue` | 56 | 1 | 0 | 1.8% |
| `create_sub_issue` | 52 | 1 | 0 | 1.9% |
| `launch_sub_agent` | 43 | 2 | 0 | 4.7% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate` | 41 | 1 | 0 | 2.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `list_issues` | 26 | 1 | 0 | 3.8% |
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
| `other` | 11,083 | 77.3% |
| `edit` | 1,247 | 8.7% |
| `search` | 1,091 | 7.6% |
| `open` | 514 | 3.6% |
| `verify` | 410 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 36.6% |
| `conventions` | 179 | 27.2% |
| `japanese` | 157 | 23.9% |
| `writing/japanese` | 33 | 5% |
| `delivery/pipeline-setup` | 10 | 1.5% |
| `research/web-search` | 10 | 1.5% |
| `engineering/environment` | 7 | 1.1% |
| `engineering/secrets-in-a-check` | 6 | 0.9% |
| `web-search` | 6 | 0.9% |
| `docs/customer-doc` | 3 | 0.5% |
| `docs/design-doc` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-02 | `search` | 9 | 7 | could not save the search index; every search from here rebuilds it |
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
