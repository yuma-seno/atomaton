# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-11-30.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 371 | 9.4% | 164 | 3,219 | 10 | 12.2 |
| Last 30 days | 765 | 10.6% | 222 | 6,099 | 11 | 16.3 |
| Last year | 1,205 | 8.9% | 237 | 10,246 | 12 | 16.9 |
| All time | 1,205 | 8.9% | 237 | 10,246 | 12 | 16.9 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,098 |
| `failed` | 96 |
| `stopped` | 11 |

## Last 7 days

167 sessions.

**Ran to an end without a report:** 51 of 165 sessions whose last run the core recorded as `completed` — 30.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**238,195,212 tokens** over 160 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 970,227 | 3,350,680 | 8,244,501 | 8,883,240 | 238,195,212 |
| messages per session | 101 | 232 | 294 | 315 | 19,690 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 67 | 40.1% |
| `engineer` | 52 | 31.1% |
| `atomaton` | 47 | 28.1% |
| `designer` | 1 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,544 | 84 | 62 | 2.4% |
| `read` | 2,315 | 15 | 0 | 0.6% |
| `grep` | 1,385 | 22 | 5 | 1.6% |
| `edit` | 914 | 24 | 0 | 2.6% |
| `fetch` | 243 | 8 | 0 | 3.3% |
| `load_skill` | 232 | 0 | 0 | 0% |
| `get_check_runs` | 168 | 7 | 0 | 4.2% |
| `get_pr` | 162 | 1 | 3 | 0.6% |
| `list` | 157 | 3 | 0 | 1.9% |
| `get_issue` | 156 | 1 | 0 | 0.6% |
| `get_issue_comments` | 156 | 0 | 0 | 0% |
| `glob` | 124 | 0 | 0 | 0% |
| `check_merge_readiness` | 114 | 0 | 0 | 0% |
| `commit_and_push` | 112 | 7 | 0 | 6.3% |
| `create_pr` | 95 | 19 | 0 | 20% |
| `write` | 92 | 4 | 0 | 4.3% |
| `get_branch` | 83 | 0 | 0 | 0% |
| `get_pr_reviews` | 77 | 0 | 0 | 0% |
| `search_code` | 77 | 0 | 0 | 0% |
| `request_close_issue` | 65 | 0 | 0 | 0% |
| `get_pr_diff` | 61 | 0 | 0 | 0% |
| `merge_pr` | 56 | 0 | 0 | 0% |
| `list_pr_review_comments` | 47 | 0 | 0 | 0% |
| `search_issues` | 42 | 0 | 0 | 0% |
| `search_remote_code` | 30 | 12 | 0 | 40% |
| `delegate_readonly` | 26 | 0 | 0 | 0% |
| `list_prs` | 26 | 0 | 0 | 0% |
| `create_sub_issue` | 24 | 0 | 0 | 0% |
| `create_root_issue` | 15 | 0 | 0 | 0% |
| `launch_sub_agent` | 14 | 0 | 0 | 0% |
| `delegate_readonly_large` | 11 | 0 | 0 | 0% |
| `delegate` | 8 | 0 | 0 | 0% |
| `merge_base_into_branch` | 8 | 2 | 0 | 25% |
| `delegate_large` | 5 | 0 | 0 | 0% |
| `sync_branch` | 5 | 2 | 0 | 40% |
| `list_issues` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,618 | 73.9% |
| `edit` | 411 | 11.6% |
| `search` | 293 | 8.3% |
| `verify` | 128 | 3.6% |
| `open` | 94 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 124 | 53.4% |
| `japanese` | 104 | 44.8% |
| `on-demand-audit` | 1 | 0.4% |
| `pipeline-setup` | 1 | 0.4% |
| `visual-design` | 1 | 0.4% |
| `web-search` | 1 | 0.4% |

## Last 30 days

299 sessions.

**Ran to an end without a report:** 71 of 290 sessions whose last run the core recorded as `completed` — 24.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**714,648,641 tokens** over 329 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 327 of 329 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,131,976 | 5,175,119 | 17,629,142 | 29,805,044 | 714,648,641 |
| messages per session | 115 | 281 | 408 | 439 | 41,899 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 121 | 40.5% |
| `engineer` | 104 | 34.8% |
| `atomaton` | 72 | 24.1% |
| `architect` | 1 | 0.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,821 | 183 | 121 | 2.3% |
| `read` | 4,800 | 27 | 0 | 0.6% |
| `grep` | 3,551 | 65 | 18 | 1.8% |
| `edit` | 1,641 | 38 | 0 | 2.3% |
| `fetch` | 859 | 66 | 0 | 7.7% |
| `load_skill` | 331 | 7 | 0 | 2.1% |
| `list` | 310 | 5 | 0 | 1.6% |
| `get_check_runs` | 309 | 10 | 0 | 3.2% |
| `get_pr` | 309 | 1 | 3 | 0.3% |
| `glob` | 275 | 0 | 0 | 0% |
| `get_issue_comments` | 268 | 0 | 0 | 0% |
| `get_issue` | 252 | 2 | 0 | 0.8% |
| `commit_and_push` | 209 | 9 | 0 | 4.3% |
| `check_merge_readiness` | 207 | 0 | 0 | 0% |
| `write` | 185 | 5 | 0 | 2.7% |
| `create_pr` | 176 | 45 | 0 | 25.6% |
| `get_branch` | 153 | 0 | 0 | 0% |
| `get_pr_reviews` | 132 | 0 | 0 | 0% |
| `request_close_issue` | 114 | 0 | 0 | 0% |
| `get_pr_diff` | 113 | 0 | 0 | 0% |
| `search_code` | 105 | 0 | 0 | 0% |
| `merge_pr` | 90 | 0 | 0 | 0% |
| `list_pr_review_comments` | 87 | 0 | 0 | 0% |
| `search_issues` | 68 | 0 | 0 | 0% |
| `search_remote_code` | 55 | 23 | 0 | 41.8% |
| `list_prs` | 50 | 0 | 0 | 0% |
| `create_sub_issue` | 42 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `delegate_readonly` | 34 | 0 | 0 | 0% |
| `create_root_issue` | 27 | 0 | 0 | 0% |
| `launch_sub_agent` | 27 | 0 | 0 | 0% |
| `delegate` | 17 | 0 | 0 | 0% |
| `delegate_readonly_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 2 | 0 | 18.2% |
| `delegate_large` | 10 | 0 | 0 | 0% |
| `sync_branch` | 10 | 6 | 0 | 60% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `publish_draft` | 7 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |
| `attach_file` | 2 | 2 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,263 | 80.1% |
| `edit` | 761 | 9.7% |
| `search` | 432 | 5.5% |
| `open` | 214 | 2.7% |
| `verify` | 151 | 1.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 124 | 33.5% |
| `japanese` | 104 | 28.1% |
| `project/conventions` | 88 | 23.8% |
| `writing/japanese` | 33 | 8.9% |
| `research/web-search` | 7 | 1.9% |
| `delivery/pipeline-setup` | 3 | 0.8% |
| `docs/customer-doc` | 3 | 0.8% |
| `engineering/secrets-in-a-check` | 3 | 0.8% |
| `engineering/environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `visual-design` | 1 | 0.3% |
| `web-search` | 1 | 0.3% |

## Last year

490 sessions.

**Ran to an end without a report:** 113 of 475 sessions whose last run the core recorded as `completed` — 23.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,372,640,304 tokens** over 569 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.5% of that prompt was served from cache**, over the 567 of 569 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,189,880 | 5,490,451 | 21,812,397 | 73,718,100 | 1,372,640,304 |
| messages per session | 117 | 293 | 571 | 731 | 73,251 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 202 | 41.2% |
| `engineer` | 159 | 32.4% |
| `atomaton` | 127 | 25.9% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,121 | 256 | 190 | 2.1% |
| `read` | 8,807 | 49 | 8 | 0.6% |
| `grep` | 6,366 | 134 | 26 | 2.1% |
| `edit` | 3,147 | 62 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,304 | 106 | 0 | 8.1% |
| `list` | 549 | 8 | 0 | 1.5% |
| `get_pr` | 527 | 10 | 6 | 1.9% |
| `get_check_runs` | 523 | 20 | 0 | 3.8% |
| `get_issue` | 523 | 15 | 5 | 2.9% |
| `get_issue_comments` | 518 | 0 | 10 | 0% |
| `glob` | 456 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 336 | 0 | 0 | 0% |
| `load_skill` | 333 | 9 | 0 | 2.7% |
| `commit_and_push` | 320 | 17 | 0 | 5.3% |
| `write` | 297 | 6 | 0 | 2% |
| `get_branch` | 296 | 0 | 0 | 0% |
| `create_pr` | 277 | 77 | 0 | 27.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 204 | 3 | 0 | 1.5% |
| `request_close_issue` | 177 | 1 | 0 | 0.6% |
| `search_issues` | 176 | 0 | 3 | 0% |
| `get_pr_reviews` | 169 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 129 | 0 | 0 | 0% |
| `merge_pr` | 127 | 0 | 0 | 0% |
| `list_pr_review_comments` | 116 | 0 | 0 | 0% |
| `list_prs` | 94 | 0 | 0 | 0% |
| `search_remote_code` | 78 | 29 | 0 | 37.2% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 55 | 0 | 0 | 0% |
| `create_root_issue` | 50 | 1 | 0 | 2% |
| `create_sub_issue` | 46 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `launch_sub_agent` | 40 | 2 | 0 | 5% |
| `delegate` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `delegate_readonly_large` | 18 | 0 | 3 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_large` | 13 | 0 | 0 | 0% |
| `merge_base_into_branch` | 13 | 2 | 0 | 15.4% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `publish_draft` | 9 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `attach_file` | 2 | 2 | 0 | 100% |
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
| `other` | 9,465 | 78.1% |
| `edit` | 1,084 | 8.9% |
| `search` | 830 | 6.8% |
| `verify` | 375 | 3.1% |
| `open` | 367 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 44.4% |
| `conventions` | 124 | 22.8% |
| `japanese` | 104 | 19.2% |
| `writing/japanese` | 33 | 6.1% |
| `delivery/pipeline-setup` | 10 | 1.8% |
| `research/web-search` | 10 | 1.8% |
| `engineering/environment` | 7 | 1.3% |
| `engineering/secrets-in-a-check` | 6 | 1.1% |
| `docs/customer-doc` | 3 | 0.6% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## All time

514 sessions.

**Ran to an end without a report:** 113 of 475 sessions whose last run the core recorded as `completed` — 23.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 24 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,372,640,304 tokens** over 569 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.5% of that prompt was served from cache**, over the 567 of 569 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,189,880 | 5,490,451 | 21,812,397 | 73,718,100 | 1,372,640,304 |
| messages per session | 111 | 290 | 557 | 731 | 73,393 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 208 | 40.5% |
| `engineer` | 172 | 33.5% |
| `atomaton` | 132 | 25.7% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,121 | 256 | 190 | 2.1% |
| `read` | 8,807 | 49 | 8 | 0.6% |
| `grep` | 6,366 | 134 | 26 | 2.1% |
| `edit` | 3,147 | 62 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,304 | 106 | 0 | 8.1% |
| `list` | 549 | 8 | 0 | 1.5% |
| `get_pr` | 527 | 10 | 6 | 1.9% |
| `get_check_runs` | 523 | 20 | 0 | 3.8% |
| `get_issue` | 523 | 15 | 5 | 2.9% |
| `get_issue_comments` | 518 | 0 | 10 | 0% |
| `glob` | 456 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 336 | 0 | 0 | 0% |
| `load_skill` | 333 | 9 | 0 | 2.7% |
| `commit_and_push` | 320 | 17 | 0 | 5.3% |
| `write` | 297 | 6 | 0 | 2% |
| `get_branch` | 296 | 0 | 0 | 0% |
| `create_pr` | 277 | 77 | 0 | 27.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 204 | 3 | 0 | 1.5% |
| `request_close_issue` | 177 | 1 | 0 | 0.6% |
| `search_issues` | 176 | 0 | 3 | 0% |
| `get_pr_reviews` | 169 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 129 | 0 | 0 | 0% |
| `merge_pr` | 127 | 0 | 0 | 0% |
| `list_pr_review_comments` | 116 | 0 | 0 | 0% |
| `list_prs` | 94 | 0 | 0 | 0% |
| `search_remote_code` | 78 | 29 | 0 | 37.2% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 55 | 0 | 0 | 0% |
| `create_root_issue` | 50 | 1 | 0 | 2% |
| `create_sub_issue` | 46 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `launch_sub_agent` | 40 | 2 | 0 | 5% |
| `delegate` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `delegate_readonly_large` | 18 | 0 | 3 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_large` | 13 | 0 | 0 | 0% |
| `merge_base_into_branch` | 13 | 2 | 0 | 15.4% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `publish_draft` | 9 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `attach_file` | 2 | 2 | 0 | 100% |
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
| `other` | 9,465 | 78.1% |
| `edit` | 1,084 | 8.9% |
| `search` | 830 | 6.8% |
| `verify` | 375 | 3.1% |
| `open` | 367 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 44.4% |
| `conventions` | 124 | 22.8% |
| `japanese` | 104 | 19.2% |
| `writing/japanese` | 33 | 6.1% |
| `delivery/pipeline-setup` | 10 | 1.8% |
| `research/web-search` | 10 | 1.8% |
| `engineering/environment` | 7 | 1.3% |
| `engineering/secrets-in-a-check` | 6 | 1.1% |
| `docs/customer-doc` | 3 | 0.6% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-11-30 | `search` | 2 | 2 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `environment`
- `gh-actions-surface`
- `secrets-in-a-check`
