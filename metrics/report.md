# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-11-30.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 368 | 9.5% | 167 | 3,219 | 10 | 12.1 |
| Last 30 days | 762 | 10.6% | 225 | 6,099 | 11 | 16.3 |
| Last year | 1,202 | 8.9% | 237 | 10,246 | 12 | 16.9 |
| All time | 1,202 | 8.9% | 237 | 10,246 | 12 | 16.9 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,095 |
| `failed` | 96 |
| `stopped` | 11 |

## Last 7 days

166 sessions.

**Ran to an end without a report:** 52 of 164 sessions whose last run the core recorded as `completed` — 31.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**232,527,073 tokens** over 158 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 964,856 | 3,293,604 | 8,244,501 | 8,883,240 | 232,527,073 |
| messages per session | 101 | 232 | 294 | 315 | 19,507 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 66 | 39.8% |
| `engineer` | 52 | 31.3% |
| `atomaton` | 47 | 28.3% |
| `designer` | 1 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,520 | 83 | 62 | 2.4% |
| `read` | 2,294 | 15 | 0 | 0.7% |
| `grep` | 1,372 | 22 | 5 | 1.6% |
| `edit` | 904 | 21 | 0 | 2.3% |
| `fetch` | 236 | 8 | 0 | 3.4% |
| `load_skill` | 230 | 0 | 0 | 0% |
| `get_check_runs` | 165 | 7 | 0 | 4.2% |
| `get_pr` | 160 | 1 | 3 | 0.6% |
| `get_issue` | 155 | 0 | 0 | 0% |
| `get_issue_comments` | 155 | 0 | 0 | 0% |
| `list` | 151 | 3 | 0 | 2% |
| `glob` | 123 | 0 | 0 | 0% |
| `check_merge_readiness` | 110 | 0 | 0 | 0% |
| `commit_and_push` | 110 | 6 | 0 | 5.5% |
| `create_pr` | 95 | 19 | 0 | 20% |
| `write` | 90 | 3 | 0 | 3.3% |
| `get_branch` | 83 | 0 | 0 | 0% |
| `search_code` | 77 | 0 | 0 | 0% |
| `get_pr_reviews` | 76 | 0 | 0 | 0% |
| `request_close_issue` | 64 | 0 | 0 | 0% |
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
| `merge_base_into_branch` | 7 | 2 | 0 | 28.6% |
| `delegate_large` | 5 | 0 | 0 | 0% |
| `sync_branch` | 5 | 2 | 0 | 40% |
| `list_issues` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,608 | 74.1% |
| `edit` | 408 | 11.6% |
| `search` | 288 | 8.2% |
| `verify` | 126 | 3.6% |
| `open` | 90 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 123 | 53.5% |
| `japanese` | 103 | 44.8% |
| `on-demand-audit` | 1 | 0.4% |
| `pipeline-setup` | 1 | 0.4% |
| `visual-design` | 1 | 0.4% |
| `web-search` | 1 | 0.4% |

## Last 30 days

298 sessions.

**Ran to an end without a report:** 72 of 289 sessions whose last run the core recorded as `completed` — 24.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**708,980,502 tokens** over 327 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 325 of 327 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,125,200 | 5,175,119 | 17,629,142 | 29,805,044 | 708,980,502 |
| messages per session | 115 | 281 | 408 | 439 | 41,716 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 120 | 40.3% |
| `engineer` | 104 | 34.9% |
| `atomaton` | 72 | 24.2% |
| `architect` | 1 | 0.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,797 | 182 | 121 | 2.3% |
| `read` | 4,779 | 27 | 0 | 0.6% |
| `grep` | 3,538 | 65 | 18 | 1.8% |
| `edit` | 1,631 | 35 | 0 | 2.1% |
| `fetch` | 852 | 66 | 0 | 7.7% |
| `load_skill` | 329 | 7 | 0 | 2.1% |
| `get_pr` | 307 | 1 | 3 | 0.3% |
| `get_check_runs` | 306 | 10 | 0 | 3.3% |
| `list` | 304 | 5 | 0 | 1.6% |
| `glob` | 274 | 0 | 0 | 0% |
| `get_issue_comments` | 267 | 0 | 0 | 0% |
| `get_issue` | 251 | 1 | 0 | 0.4% |
| `commit_and_push` | 207 | 8 | 0 | 3.9% |
| `check_merge_readiness` | 203 | 0 | 0 | 0% |
| `write` | 183 | 4 | 0 | 2.2% |
| `create_pr` | 176 | 45 | 0 | 25.6% |
| `get_branch` | 153 | 0 | 0 | 0% |
| `get_pr_reviews` | 131 | 0 | 0 | 0% |
| `get_pr_diff` | 113 | 0 | 0 | 0% |
| `request_close_issue` | 113 | 0 | 0 | 0% |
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
| `delegate_large` | 10 | 0 | 0 | 0% |
| `merge_base_into_branch` | 10 | 2 | 0 | 20% |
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
| `other` | 6,253 | 80.2% |
| `edit` | 758 | 9.7% |
| `search` | 427 | 5.5% |
| `open` | 210 | 2.7% |
| `verify` | 149 | 1.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 123 | 33.4% |
| `japanese` | 103 | 28% |
| `project/conventions` | 88 | 23.9% |
| `writing/japanese` | 33 | 9% |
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

489 sessions.

**Ran to an end without a report:** 114 of 474 sessions whose last run the core recorded as `completed` — 24.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,366,972,165 tokens** over 567 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.6% of that prompt was served from cache**, over the 565 of 567 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,187,257 | 5,490,451 | 21,812,397 | 73,718,100 | 1,366,972,165 |
| messages per session | 117 | 293 | 571 | 731 | 73,068 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 201 | 41.1% |
| `engineer` | 159 | 32.5% |
| `atomaton` | 127 | 26% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,097 | 255 | 190 | 2.1% |
| `read` | 8,786 | 49 | 8 | 0.6% |
| `grep` | 6,353 | 134 | 26 | 2.1% |
| `edit` | 3,137 | 59 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,297 | 106 | 0 | 8.2% |
| `list` | 543 | 8 | 0 | 1.5% |
| `get_pr` | 525 | 10 | 6 | 1.9% |
| `get_issue` | 522 | 14 | 5 | 2.7% |
| `get_check_runs` | 520 | 20 | 0 | 3.8% |
| `get_issue_comments` | 517 | 0 | 10 | 0% |
| `glob` | 455 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 332 | 0 | 0 | 0% |
| `load_skill` | 331 | 9 | 0 | 2.7% |
| `commit_and_push` | 318 | 16 | 0 | 5% |
| `get_branch` | 296 | 0 | 0 | 0% |
| `write` | 295 | 5 | 0 | 1.7% |
| `create_pr` | 277 | 77 | 0 | 27.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 204 | 3 | 0 | 1.5% |
| `request_close_issue` | 176 | 1 | 0 | 0.6% |
| `search_issues` | 176 | 0 | 3 | 0% |
| `get_pr_reviews` | 168 | 0 | 0 | 0% |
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
| `merge_base_into_branch` | 12 | 2 | 0 | 16.7% |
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
| `other` | 9,455 | 78.2% |
| `edit` | 1,081 | 8.9% |
| `search` | 825 | 6.8% |
| `verify` | 373 | 3.1% |
| `open` | 363 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 44.5% |
| `conventions` | 123 | 22.7% |
| `japanese` | 103 | 19% |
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

513 sessions.

**Ran to an end without a report:** 114 of 474 sessions whose last run the core recorded as `completed` — 24.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 24 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,366,972,165 tokens** over 567 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.6% of that prompt was served from cache**, over the 565 of 567 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,187,257 | 5,490,451 | 21,812,397 | 73,718,100 | 1,366,972,165 |
| messages per session | 110 | 290 | 557 | 731 | 73,210 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 207 | 40.4% |
| `engineer` | 172 | 33.5% |
| `atomaton` | 132 | 25.7% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,097 | 255 | 190 | 2.1% |
| `read` | 8,786 | 49 | 8 | 0.6% |
| `grep` | 6,353 | 134 | 26 | 2.1% |
| `edit` | 3,137 | 59 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,297 | 106 | 0 | 8.2% |
| `list` | 543 | 8 | 0 | 1.5% |
| `get_pr` | 525 | 10 | 6 | 1.9% |
| `get_issue` | 522 | 14 | 5 | 2.7% |
| `get_check_runs` | 520 | 20 | 0 | 3.8% |
| `get_issue_comments` | 517 | 0 | 10 | 0% |
| `glob` | 455 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 332 | 0 | 0 | 0% |
| `load_skill` | 331 | 9 | 0 | 2.7% |
| `commit_and_push` | 318 | 16 | 0 | 5% |
| `get_branch` | 296 | 0 | 0 | 0% |
| `write` | 295 | 5 | 0 | 1.7% |
| `create_pr` | 277 | 77 | 0 | 27.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 204 | 3 | 0 | 1.5% |
| `request_close_issue` | 176 | 1 | 0 | 0.6% |
| `search_issues` | 176 | 0 | 3 | 0% |
| `get_pr_reviews` | 168 | 0 | 0 | 0% |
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
| `merge_base_into_branch` | 12 | 2 | 0 | 16.7% |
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
| `other` | 9,455 | 78.2% |
| `edit` | 1,081 | 8.9% |
| `search` | 825 | 6.8% |
| `verify` | 373 | 3.1% |
| `open` | 363 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 44.5% |
| `conventions` | 123 | 22.7% |
| `japanese` | 103 | 19% |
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
| 2026-11-30 | `search` | 1 | 1 | could not preload the reranker (EACCES), results are first-stage ordered |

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
