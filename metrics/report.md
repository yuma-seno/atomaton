# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-02.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 530 | 7.5% | 197 | 3,219 | 13 | 12.0 |
| Last 30 days | 924 | 9.3% | 230 | 6,099 | 12 | 15.2 |
| Last year | 1,364 | 8.2% | 241 | 10,246 | 14 | 16.0 |
| All time | 1,364 | 8.2% | 241 | 10,246 | 14 | 16.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,252 |
| `failed` | 99 |
| `stopped` | 11 |
| `context_limit` | 2 |

## Last 7 days

244 sessions.

**Ran to an end without a report:** 74 of 240 sessions whose last run the core recorded as `completed` — 30.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**414,821,325 tokens** over 231 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,146,767 | 4,154,222 | 9,186,465 | 12,578,255 | 414,821,325 |
| messages per session | 105 | 238 | 343 | 395 | 30,635 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 94 | 38.5% |
| `engineer` | 76 | 31.1% |
| `atomaton` | 73 | 29.9% |
| `designer` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,733 | 136 | 96 | 2.4% |
| `read` | 3,689 | 32 | 1 | 0.9% |
| `grep` | 2,062 | 36 | 5 | 1.7% |
| `edit` | 1,197 | 30 | 0 | 2.5% |
| `fetch` | 391 | 24 | 0 | 6.1% |
| `load_skill` | 338 | 0 | 0 | 0% |
| `get_issue_comments` | 242 | 0 | 0 | 0% |
| `list` | 237 | 3 | 0 | 1.3% |
| `get_pr` | 234 | 1 | 0 | 0.4% |
| `get_issue` | 232 | 1 | 0 | 0.4% |
| `get_check_runs` | 228 | 9 | 0 | 3.9% |
| `glob` | 179 | 0 | 0 | 0% |
| `check_merge_readiness` | 167 | 0 | 0 | 0% |
| `commit_and_push` | 164 | 11 | 0 | 6.7% |
| `write` | 146 | 4 | 0 | 2.7% |
| `create_pr` | 131 | 22 | 0 | 16.8% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `get_pr_diff` | 89 | 0 | 0 | 0% |
| `search_code` | 86 | 0 | 0 | 0% |
| `request_close_issue` | 85 | 1 | 0 | 1.2% |
| `search_issues` | 84 | 0 | 0 | 0% |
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
| `sync_branch` | 9 | 2 | 0 | 22.2% |
| `update_pr` | 8 | 1 | 0 | 12.5% |
| `list_issues` | 7 | 1 | 0 | 14.3% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `publish_draft` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,215 | 73.5% |
| `edit` | 573 | 10% |
| `search` | 543 | 9.5% |
| `open` | 240 | 4.2% |
| `verify` | 162 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 173 | 51.2% |
| `japanese` | 154 | 45.6% |
| `web-search` | 6 | 1.8% |
| `environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `vector-design` | 1 | 0.3% |
| `visual-design` | 1 | 0.3% |

## Last 30 days

376 sessions.

**Ran to an end without a report:** 94 of 365 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**891,274,754 tokens** over 400 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 398 of 400 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,221,711 | 5,490,451 | 17,629,142 | 29,805,044 | 891,274,754 |
| messages per session | 115 | 277 | 400 | 439 | 52,844 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 148 | 39.4% |
| `engineer` | 128 | 34% |
| `atomaton` | 98 | 26.1% |
| `architect` | 1 | 0.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,010 | 235 | 155 | 2.3% |
| `read` | 6,174 | 44 | 1 | 0.7% |
| `grep` | 4,228 | 79 | 18 | 1.9% |
| `edit` | 1,924 | 44 | 0 | 2.3% |
| `fetch` | 1,007 | 82 | 0 | 8.1% |
| `load_skill` | 437 | 7 | 0 | 1.6% |
| `list` | 390 | 5 | 0 | 1.3% |
| `get_pr` | 381 | 1 | 0 | 0.3% |
| `get_check_runs` | 369 | 12 | 0 | 3.3% |
| `get_issue_comments` | 354 | 0 | 0 | 0% |
| `glob` | 330 | 0 | 0 | 0% |
| `get_issue` | 328 | 2 | 0 | 0.6% |
| `commit_and_push` | 261 | 13 | 0 | 5% |
| `check_merge_readiness` | 260 | 0 | 0 | 0% |
| `write` | 239 | 5 | 0 | 2.1% |
| `create_pr` | 212 | 48 | 0 | 22.6% |
| `get_branch` | 183 | 0 | 0 | 0% |
| `get_pr_reviews` | 163 | 0 | 0 | 0% |
| `get_pr_diff` | 141 | 0 | 0 | 0% |
| `request_close_issue` | 134 | 1 | 0 | 0.7% |
| `search_code` | 114 | 0 | 0 | 0% |
| `search_issues` | 110 | 0 | 0 | 0% |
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
| `delegate_readonly_large` | 12 | 0 | 0 | 0% |
| `list_issues` | 11 | 1 | 0 | 9.1% |
| `publish_draft` | 9 | 0 | 0 | 0% |
| `update_pr` | 8 | 1 | 0 | 12.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,860 | 78.5% |
| `edit` | 923 | 9.2% |
| `search` | 682 | 6.8% |
| `open` | 360 | 3.6% |
| `verify` | 185 | 1.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 173 | 36.3% |
| `japanese` | 154 | 32.4% |
| `project/conventions` | 88 | 18.5% |
| `writing/japanese` | 33 | 6.9% |
| `research/web-search` | 7 | 1.5% |
| `web-search` | 6 | 1.3% |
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

567 sessions.

**Ran to an end without a report:** 136 of 550 sessions whose last run the core recorded as `completed` — 24.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,549,266,417 tokens** over 640 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 638 of 640 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,232,143 | 5,530,003 | 20,308,488 | 73,718,100 | 1,549,266,417 |
| messages per session | 115 | 291 | 557 | 731 | 84,196 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 229 | 40.4% |
| `engineer` | 183 | 32.3% |
| `atomaton` | 153 | 27% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 14,310 | 308 | 219 | 2.2% |
| `read` | 10,181 | 66 | 1 | 0.6% |
| `grep` | 7,043 | 148 | 25 | 2.1% |
| `edit` | 3,430 | 68 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,452 | 122 | 0 | 8.4% |
| `list` | 629 | 8 | 0 | 1.3% |
| `get_issue_comments` | 604 | 0 | 10 | 0% |
| `get_issue` | 599 | 15 | 5 | 2.5% |
| `get_pr` | 599 | 10 | 0 | 1.7% |
| `get_check_runs` | 583 | 22 | 0 | 3.8% |
| `glob` | 511 | 1 | 1 | 0.2% |
| `load_skill` | 439 | 9 | 0 | 2.1% |
| `check_merge_readiness` | 389 | 0 | 0 | 0% |
| `commit_and_push` | 372 | 21 | 0 | 5.6% |
| `write` | 351 | 6 | 0 | 1.7% |
| `get_branch` | 326 | 0 | 0 | 0% |
| `create_pr` | 313 | 80 | 0 | 25.6% |
| `get_pr_diff` | 232 | 3 | 0 | 1.3% |
| `search_issues` | 218 | 0 | 3 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_reviews` | 200 | 0 | 0 | 0% |
| `request_close_issue` | 197 | 2 | 0 | 1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 143 | 0 | 0 | 0% |
| `search_code` | 138 | 0 | 0 | 0% |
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
| `sync_branch` | 25 | 9 | 0 | 36% |
| `list_issues` | 24 | 1 | 0 | 4.2% |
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
| `other` | 11,062 | 77.3% |
| `edit` | 1,246 | 8.7% |
| `search` | 1,080 | 7.5% |
| `open` | 513 | 3.6% |
| `verify` | 409 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 37.1% |
| `conventions` | 173 | 26.7% |
| `japanese` | 154 | 23.7% |
| `writing/japanese` | 33 | 5.1% |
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

593 sessions.

**Ran to an end without a report:** 136 of 550 sessions whose last run the core recorded as `completed` — 24.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 26 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,549,266,417 tokens** over 640 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 638 of 640 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,232,143 | 5,530,003 | 20,308,488 | 73,718,100 | 1,549,266,417 |
| messages per session | 111 | 288 | 557 | 731 | 84,346 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 235 | 39.6% |
| `engineer` | 198 | 33.4% |
| `atomaton` | 158 | 26.6% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 14,310 | 308 | 219 | 2.2% |
| `read` | 10,181 | 66 | 1 | 0.6% |
| `grep` | 7,043 | 148 | 25 | 2.1% |
| `edit` | 3,430 | 68 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,452 | 122 | 0 | 8.4% |
| `list` | 629 | 8 | 0 | 1.3% |
| `get_issue_comments` | 604 | 0 | 10 | 0% |
| `get_issue` | 599 | 15 | 5 | 2.5% |
| `get_pr` | 599 | 10 | 0 | 1.7% |
| `get_check_runs` | 583 | 22 | 0 | 3.8% |
| `glob` | 511 | 1 | 1 | 0.2% |
| `load_skill` | 439 | 9 | 0 | 2.1% |
| `check_merge_readiness` | 389 | 0 | 0 | 0% |
| `commit_and_push` | 372 | 21 | 0 | 5.6% |
| `write` | 351 | 6 | 0 | 1.7% |
| `get_branch` | 326 | 0 | 0 | 0% |
| `create_pr` | 313 | 80 | 0 | 25.6% |
| `get_pr_diff` | 232 | 3 | 0 | 1.3% |
| `search_issues` | 218 | 0 | 3 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_reviews` | 200 | 0 | 0 | 0% |
| `request_close_issue` | 197 | 2 | 0 | 1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 143 | 0 | 0 | 0% |
| `search_code` | 138 | 0 | 0 | 0% |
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
| `sync_branch` | 25 | 9 | 0 | 36% |
| `list_issues` | 24 | 1 | 0 | 4.2% |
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
| `other` | 11,062 | 77.3% |
| `edit` | 1,246 | 8.7% |
| `search` | 1,080 | 7.5% |
| `open` | 513 | 3.6% |
| `verify` | 409 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 37.1% |
| `conventions` | 173 | 26.7% |
| `japanese` | 154 | 23.7% |
| `writing/japanese` | 33 | 5.1% |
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
| 2026-12-02 | `search` | 6 | 5 | could not save the search index; every search from here rebuilds it |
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
