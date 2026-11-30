# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-11-30.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 355 | 10.1% | 157 | 3,219 | 10 | 11.8 |
| Last 30 days | 745 | 10.9% | 222 | 6,099 | 11 | 16.4 |
| Last year | 1,185 | 9% | 237 | 10,246 | 12 | 16.9 |
| All time | 1,185 | 9% | 237 | 10,246 | 12 | 16.9 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,078 |
| `failed` | 96 |
| `stopped` | 11 |

## Last 7 days

162 sessions.

**Ran to an end without a report:** 49 of 160 sessions whose last run the core recorded as `completed` — 30.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**211,789,337 tokens** over 150 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 922,717 | 3,174,001 | 8,244,501 | 8,883,240 | 211,789,337 |
| messages per session | 98 | 232 | 293 | 315 | 18,726 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 64 | 39.5% |
| `engineer` | 53 | 32.7% |
| `atomaton` | 45 | 27.8% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,456 | 82 | 60 | 2.4% |
| `read` | 2,190 | 15 | 0 | 0.7% |
| `grep` | 1,303 | 21 | 5 | 1.6% |
| `edit` | 862 | 20 | 0 | 2.3% |
| `load_skill` | 223 | 0 | 0 | 0% |
| `fetch` | 211 | 5 | 0 | 2.4% |
| `get_check_runs` | 159 | 7 | 0 | 4.4% |
| `get_pr` | 154 | 1 | 2 | 0.6% |
| `get_issue` | 151 | 0 | 0 | 0% |
| `get_issue_comments` | 151 | 0 | 0 | 0% |
| `list` | 143 | 3 | 0 | 2.1% |
| `glob` | 116 | 0 | 0 | 0% |
| `commit_and_push` | 108 | 6 | 0 | 5.6% |
| `check_merge_readiness` | 107 | 0 | 0 | 0% |
| `create_pr` | 91 | 18 | 0 | 19.8% |
| `get_branch` | 76 | 0 | 0 | 0% |
| `search_code` | 76 | 0 | 0 | 0% |
| `write` | 74 | 1 | 0 | 1.4% |
| `get_pr_reviews` | 72 | 0 | 0 | 0% |
| `request_close_issue` | 64 | 1 | 0 | 1.6% |
| `get_pr_diff` | 58 | 0 | 0 | 0% |
| `merge_pr` | 56 | 0 | 0 | 0% |
| `list_pr_review_comments` | 44 | 0 | 0 | 0% |
| `search_issues` | 42 | 0 | 0 | 0% |
| `list_prs` | 24 | 0 | 0 | 0% |
| `create_sub_issue` | 23 | 0 | 0 | 0% |
| `delegate_readonly` | 22 | 0 | 0 | 0% |
| `search_remote_code` | 14 | 8 | 0 | 57.1% |
| `create_root_issue` | 13 | 0 | 0 | 0% |
| `launch_sub_agent` | 13 | 0 | 0 | 0% |
| `delegate` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 8 | 0 | 0 | 0% |
| `merge_base_into_branch` | 7 | 2 | 0 | 28.6% |
| `delegate_large` | 5 | 0 | 0 | 0% |
| `sync_branch` | 5 | 2 | 0 | 40% |
| `list_issues` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,571 | 74.4% |
| `edit` | 405 | 11.7% |
| `search` | 280 | 8.1% |
| `verify` | 112 | 3.2% |
| `open` | 88 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 119 | 53.4% |
| `japanese` | 100 | 44.8% |
| `on-demand-audit` | 1 | 0.4% |
| `pipeline-setup` | 1 | 0.4% |
| `project/conventions` | 1 | 0.4% |
| `web-search` | 1 | 0.4% |

## Last 30 days

292 sessions.

**Ran to an end without a report:** 68 of 283 sessions whose last run the core recorded as `completed` — 24%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**688,040,139 tokens** over 318 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 316 of 318 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,087,433 | 5,175,119 | 17,629,142 | 29,805,044 | 688,040,139 |
| messages per session | 115 | 279 | 408 | 439 | 40,749 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 117 | 40.1% |
| `engineer` | 104 | 35.6% |
| `atomaton` | 70 | 24% |
| `architect` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,686 | 181 | 119 | 2.4% |
| `read` | 4,654 | 27 | 0 | 0.6% |
| `grep` | 3,458 | 64 | 18 | 1.9% |
| `edit` | 1,586 | 34 | 0 | 2.1% |
| `fetch` | 822 | 63 | 0 | 7.7% |
| `load_skill` | 321 | 7 | 0 | 2.2% |
| `get_pr` | 300 | 1 | 2 | 0.3% |
| `get_check_runs` | 299 | 10 | 0 | 3.3% |
| `list` | 295 | 5 | 0 | 1.7% |
| `glob` | 266 | 0 | 0 | 0% |
| `get_issue_comments` | 262 | 0 | 0 | 0% |
| `get_issue` | 245 | 1 | 0 | 0.4% |
| `commit_and_push` | 204 | 8 | 0 | 3.9% |
| `check_merge_readiness` | 199 | 0 | 0 | 0% |
| `create_pr` | 171 | 44 | 0 | 25.7% |
| `write` | 167 | 2 | 0 | 1.2% |
| `get_branch` | 146 | 0 | 0 | 0% |
| `get_pr_reviews` | 126 | 0 | 0 | 0% |
| `request_close_issue` | 112 | 1 | 0 | 0.9% |
| `get_pr_diff` | 110 | 0 | 0 | 0% |
| `search_code` | 104 | 0 | 0 | 0% |
| `merge_pr` | 90 | 0 | 0 | 0% |
| `list_pr_review_comments` | 83 | 0 | 0 | 0% |
| `search_issues` | 68 | 0 | 0 | 0% |
| `list_prs` | 48 | 0 | 0 | 0% |
| `create_sub_issue` | 41 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `search_remote_code` | 39 | 19 | 0 | 48.7% |
| `delegate_readonly` | 30 | 0 | 0 | 0% |
| `launch_sub_agent` | 26 | 0 | 0 | 0% |
| `create_root_issue` | 25 | 0 | 0 | 0% |
| `delegate` | 17 | 0 | 0 | 0% |
| `delegate_large` | 10 | 0 | 0 | 0% |
| `merge_base_into_branch` | 10 | 2 | 0 | 20% |
| `sync_branch` | 10 | 6 | 0 | 60% |
| `delegate_readonly_large` | 8 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `publish_draft` | 7 | 0 | 0 | 0% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |
| `attach_file` | 2 | 2 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,171 | 80.3% |
| `edit` | 753 | 9.8% |
| `search` | 419 | 5.5% |
| `open` | 208 | 2.7% |
| `verify` | 135 | 1.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 119 | 33.1% |
| `japanese` | 100 | 27.8% |
| `project/conventions` | 88 | 24.4% |
| `writing/japanese` | 33 | 9.2% |
| `research/web-search` | 7 | 1.9% |
| `delivery/pipeline-setup` | 3 | 0.8% |
| `docs/customer-doc` | 3 | 0.8% |
| `engineering/secrets-in-a-check` | 3 | 0.8% |
| `engineering/environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `web-search` | 1 | 0.3% |

## Last year

483 sessions.

**Ran to an end without a report:** 110 of 468 sessions whose last run the core recorded as `completed` — 23.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,346,031,802 tokens** over 558 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.6% of that prompt was served from cache**, over the 556 of 558 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,173,182 | 5,530,003 | 21,812,397 | 73,718,100 | 1,346,031,802 |
| messages per session | 115 | 292 | 571 | 731 | 72,101 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 198 | 41% |
| `engineer` | 159 | 32.9% |
| `atomaton` | 125 | 25.9% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,986 | 254 | 188 | 2.1% |
| `read` | 8,661 | 49 | 8 | 0.6% |
| `grep` | 6,273 | 133 | 26 | 2.1% |
| `edit` | 3,092 | 58 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,267 | 103 | 0 | 8.1% |
| `list` | 534 | 8 | 0 | 1.5% |
| `get_pr` | 518 | 10 | 5 | 1.9% |
| `get_issue` | 516 | 14 | 5 | 2.7% |
| `get_check_runs` | 513 | 20 | 0 | 3.9% |
| `get_issue_comments` | 512 | 0 | 10 | 0% |
| `glob` | 447 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 328 | 0 | 0 | 0% |
| `load_skill` | 323 | 9 | 0 | 2.8% |
| `commit_and_push` | 315 | 16 | 0 | 5.1% |
| `get_branch` | 289 | 0 | 0 | 0% |
| `write` | 279 | 3 | 0 | 1.1% |
| `create_pr` | 272 | 76 | 0 | 27.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 201 | 3 | 0 | 1.5% |
| `search_issues` | 176 | 0 | 3 | 0% |
| `request_close_issue` | 175 | 2 | 0 | 1.1% |
| `get_pr_reviews` | 163 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 128 | 0 | 0 | 0% |
| `merge_pr` | 127 | 0 | 0 | 0% |
| `list_pr_review_comments` | 112 | 0 | 0 | 0% |
| `list_prs` | 92 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 62 | 25 | 0 | 40.3% |
| `delegate_readonly` | 51 | 0 | 0 | 0% |
| `create_root_issue` | 48 | 1 | 0 | 2.1% |
| `create_sub_issue` | 45 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `launch_sub_agent` | 39 | 2 | 0 | 5.1% |
| `delegate` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `delegate_readonly_large` | 15 | 0 | 3 | 0% |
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
| `other` | 9,373 | 78.2% |
| `edit` | 1,076 | 9% |
| `search` | 817 | 6.8% |
| `open` | 361 | 3% |
| `verify` | 359 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 45.2% |
| `conventions` | 119 | 22.3% |
| `japanese` | 100 | 18.8% |
| `writing/japanese` | 33 | 6.2% |
| `delivery/pipeline-setup` | 10 | 1.9% |
| `research/web-search` | 10 | 1.9% |
| `engineering/environment` | 7 | 1.3% |
| `engineering/secrets-in-a-check` | 6 | 1.1% |
| `docs/customer-doc` | 3 | 0.6% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## All time

507 sessions.

**Ran to an end without a report:** 110 of 468 sessions whose last run the core recorded as `completed` — 23.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 24 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,346,031,802 tokens** over 558 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.6% of that prompt was served from cache**, over the 556 of 558 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,173,182 | 5,530,003 | 21,812,397 | 73,718,100 | 1,346,031,802 |
| messages per session | 110 | 290 | 557 | 731 | 72,243 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 204 | 40.2% |
| `engineer` | 172 | 33.9% |
| `atomaton` | 130 | 25.6% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,986 | 254 | 188 | 2.1% |
| `read` | 8,661 | 49 | 8 | 0.6% |
| `grep` | 6,273 | 133 | 26 | 2.1% |
| `edit` | 3,092 | 58 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,267 | 103 | 0 | 8.1% |
| `list` | 534 | 8 | 0 | 1.5% |
| `get_pr` | 518 | 10 | 5 | 1.9% |
| `get_issue` | 516 | 14 | 5 | 2.7% |
| `get_check_runs` | 513 | 20 | 0 | 3.9% |
| `get_issue_comments` | 512 | 0 | 10 | 0% |
| `glob` | 447 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 328 | 0 | 0 | 0% |
| `load_skill` | 323 | 9 | 0 | 2.8% |
| `commit_and_push` | 315 | 16 | 0 | 5.1% |
| `get_branch` | 289 | 0 | 0 | 0% |
| `write` | 279 | 3 | 0 | 1.1% |
| `create_pr` | 272 | 76 | 0 | 27.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 201 | 3 | 0 | 1.5% |
| `search_issues` | 176 | 0 | 3 | 0% |
| `request_close_issue` | 175 | 2 | 0 | 1.1% |
| `get_pr_reviews` | 163 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 128 | 0 | 0 | 0% |
| `merge_pr` | 127 | 0 | 0 | 0% |
| `list_pr_review_comments` | 112 | 0 | 0 | 0% |
| `list_prs` | 92 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 62 | 25 | 0 | 40.3% |
| `delegate_readonly` | 51 | 0 | 0 | 0% |
| `create_root_issue` | 48 | 1 | 0 | 2.1% |
| `create_sub_issue` | 45 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `launch_sub_agent` | 39 | 2 | 0 | 5.1% |
| `delegate` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `delegate_readonly_large` | 15 | 0 | 3 | 0% |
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
| `other` | 9,373 | 78.2% |
| `edit` | 1,076 | 9% |
| `search` | 817 | 6.8% |
| `open` | 361 | 3% |
| `verify` | 359 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 45.2% |
| `conventions` | 119 | 22.3% |
| `japanese` | 100 | 18.8% |
| `writing/japanese` | 33 | 6.2% |
| `delivery/pipeline-setup` | 10 | 1.9% |
| `research/web-search` | 10 | 1.9% |
| `engineering/environment` | 7 | 1.3% |
| `engineering/secrets-in-a-check` | 6 | 1.1% |
| `docs/customer-doc` | 3 | 0.6% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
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
