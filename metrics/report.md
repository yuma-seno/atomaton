# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-01.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 497 | 7.8% | 188 | 3,219 | 12 | 11.4 |
| Last 30 days | 891 | 9.5% | 222 | 6,099 | 11 | 15.0 |
| Last year | 1,331 | 8.3% | 235 | 10,246 | 13 | 16.0 |
| All time | 1,331 | 8.3% | 235 | 10,246 | 13 | 16.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,220 |
| `failed` | 98 |
| `stopped` | 11 |
| `context_limit` | 2 |

## Last 7 days

218 sessions.

**Ran to an end without a report:** 67 of 214 sessions whose last run the core recorded as `completed` — 31.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**359,376,394 tokens** over 211 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,061,030 | 3,818,849 | 8,883,240 | 12,578,255 | 359,376,394 |
| messages per session | 111 | 238 | 343 | 395 | 27,544 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 88 | 40.4% |
| `engineer` | 70 | 32.1% |
| `atomaton` | 59 | 27.1% |
| `designer` | 1 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,256 | 128 | 92 | 2.4% |
| `read` | 3,192 | 25 | 1 | 0.8% |
| `grep` | 1,818 | 28 | 5 | 1.5% |
| `edit` | 1,067 | 29 | 0 | 2.7% |
| `fetch` | 374 | 21 | 0 | 5.6% |
| `load_skill` | 300 | 0 | 0 | 0% |
| `get_pr` | 222 | 1 | 0 | 0.5% |
| `get_check_runs` | 219 | 8 | 0 | 3.7% |
| `get_issue_comments` | 214 | 0 | 0 | 0% |
| `list` | 206 | 3 | 0 | 1.5% |
| `get_issue` | 197 | 1 | 0 | 0.5% |
| `check_merge_readiness` | 160 | 0 | 0 | 0% |
| `commit_and_push` | 157 | 11 | 0 | 7% |
| `glob` | 155 | 0 | 0 | 0% |
| `write` | 138 | 4 | 0 | 2.9% |
| `create_pr` | 125 | 22 | 0 | 17.6% |
| `get_branch` | 111 | 0 | 0 | 0% |
| `get_pr_reviews` | 101 | 0 | 0 | 0% |
| `get_pr_diff` | 83 | 0 | 0 | 0% |
| `search_code` | 82 | 0 | 0 | 0% |
| `request_close_issue` | 81 | 1 | 0 | 1.2% |
| `merge_pr` | 69 | 0 | 0 | 0% |
| `search_issues` | 60 | 0 | 0 | 0% |
| `list_pr_review_comments` | 58 | 0 | 0 | 0% |
| `search_remote_code` | 47 | 16 | 0 | 34% |
| `list_prs` | 34 | 0 | 0 | 0% |
| `delegate_readonly` | 30 | 0 | 0 | 0% |
| `create_sub_issue` | 25 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `create_root_issue` | 20 | 0 | 0 | 0% |
| `launch_sub_agent` | 15 | 0 | 0 | 0% |
| `merge_base_into_branch` | 14 | 2 | 0 | 14.3% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `delegate_readonly_large` | 12 | 0 | 0 | 0% |
| `sync_branch` | 9 | 2 | 0 | 22.2% |
| `delegate` | 8 | 0 | 0 | 0% |
| `delegate_large` | 7 | 0 | 0 | 0% |
| `update_pr` | 7 | 1 | 0 | 14.3% |
| `list_issues` | 6 | 1 | 0 | 16.7% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `publish_draft` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,863 | 73.5% |
| `edit` | 553 | 10.5% |
| `search` | 482 | 9.2% |
| `open` | 199 | 3.8% |
| `verify` | 159 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 152 | 50.7% |
| `japanese` | 137 | 45.7% |
| `web-search` | 6 | 2% |
| `environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `vector-design` | 1 | 0.3% |
| `visual-design` | 1 | 0.3% |

## Last 30 days

350 sessions.

**Ran to an end without a report:** 87 of 339 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**835,829,823 tokens** over 380 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 378 of 380 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,146,767 | 5,490,451 | 17,629,142 | 29,805,044 | 835,829,823 |
| messages per session | 119 | 281 | 400 | 439 | 49,753 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 142 | 40.6% |
| `engineer` | 122 | 34.9% |
| `atomaton` | 84 | 24% |
| `architect` | 1 | 0.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,533 | 227 | 151 | 2.4% |
| `read` | 5,677 | 37 | 1 | 0.7% |
| `grep` | 3,984 | 71 | 18 | 1.8% |
| `edit` | 1,794 | 43 | 0 | 2.4% |
| `fetch` | 990 | 79 | 0 | 8% |
| `load_skill` | 399 | 7 | 0 | 1.8% |
| `get_pr` | 369 | 1 | 0 | 0.3% |
| `get_check_runs` | 360 | 11 | 0 | 3.1% |
| `list` | 359 | 5 | 0 | 1.4% |
| `get_issue_comments` | 326 | 0 | 0 | 0% |
| `glob` | 306 | 0 | 0 | 0% |
| `get_issue` | 293 | 2 | 0 | 0.7% |
| `commit_and_push` | 254 | 13 | 0 | 5.1% |
| `check_merge_readiness` | 253 | 0 | 0 | 0% |
| `write` | 231 | 5 | 0 | 2.2% |
| `create_pr` | 206 | 48 | 0 | 23.3% |
| `get_branch` | 181 | 0 | 0 | 0% |
| `get_pr_reviews` | 156 | 0 | 0 | 0% |
| `get_pr_diff` | 135 | 0 | 0 | 0% |
| `request_close_issue` | 130 | 1 | 0 | 0.8% |
| `search_code` | 110 | 0 | 0 | 0% |
| `merge_pr` | 103 | 0 | 0 | 0% |
| `list_pr_review_comments` | 98 | 0 | 0 | 0% |
| `search_issues` | 86 | 0 | 0 | 0% |
| `search_remote_code` | 72 | 27 | 0 | 37.5% |
| `list_prs` | 58 | 0 | 0 | 0% |
| `create_sub_issue` | 43 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `delegate_readonly` | 38 | 0 | 0 | 0% |
| `create_root_issue` | 32 | 0 | 0 | 0% |
| `launch_sub_agent` | 28 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 17 | 0 | 0 | 0% |
| `merge_base_into_branch` | 17 | 2 | 0 | 11.8% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `sync_branch` | 14 | 6 | 0 | 42.9% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `delegate_readonly_large` | 12 | 0 | 0 | 0% |
| `list_issues` | 10 | 1 | 0 | 10% |
| `publish_draft` | 9 | 0 | 0 | 0% |
| `update_pr` | 7 | 1 | 0 | 14.3% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,508 | 78.8% |
| `edit` | 903 | 9.5% |
| `search` | 621 | 6.5% |
| `open` | 319 | 3.3% |
| `verify` | 182 | 1.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 152 | 34.7% |
| `japanese` | 137 | 31.3% |
| `project/conventions` | 88 | 20.1% |
| `writing/japanese` | 33 | 7.5% |
| `research/web-search` | 7 | 1.6% |
| `web-search` | 6 | 1.4% |
| `delivery/pipeline-setup` | 3 | 0.7% |
| `docs/customer-doc` | 3 | 0.7% |
| `engineering/secrets-in-a-check` | 3 | 0.7% |
| `engineering/environment` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last year

541 sessions.

**Ran to an end without a report:** 129 of 524 sessions whose last run the core recorded as `completed` — 24.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,493,821,486 tokens** over 620 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.1% of that prompt was served from cache**, over the 618 of 620 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,201,847 | 5,530,003 | 20,308,488 | 73,718,100 | 1,493,821,486 |
| messages per session | 119 | 292 | 557 | 731 | 81,105 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 223 | 41.2% |
| `engineer` | 177 | 32.7% |
| `atomaton` | 139 | 25.7% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,833 | 300 | 215 | 2.2% |
| `read` | 9,684 | 59 | 1 | 0.6% |
| `grep` | 6,799 | 140 | 25 | 2.1% |
| `edit` | 3,300 | 67 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,435 | 119 | 0 | 8.3% |
| `list` | 598 | 8 | 0 | 1.3% |
| `get_pr` | 587 | 10 | 0 | 1.7% |
| `get_issue_comments` | 576 | 0 | 10 | 0% |
| `get_check_runs` | 574 | 21 | 0 | 3.7% |
| `get_issue` | 564 | 15 | 5 | 2.7% |
| `glob` | 487 | 1 | 1 | 0.2% |
| `load_skill` | 401 | 9 | 0 | 2.2% |
| `check_merge_readiness` | 382 | 0 | 0 | 0% |
| `commit_and_push` | 365 | 21 | 0 | 5.8% |
| `write` | 343 | 6 | 0 | 1.7% |
| `get_branch` | 324 | 0 | 0 | 0% |
| `create_pr` | 307 | 80 | 0 | 26.1% |
| `get_pr_diff` | 226 | 3 | 0 | 1.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_issues` | 194 | 0 | 3 | 0% |
| `get_pr_reviews` | 193 | 0 | 0 | 0% |
| `request_close_issue` | 193 | 2 | 0 | 1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 140 | 0 | 0 | 0% |
| `search_code` | 134 | 0 | 0 | 0% |
| `list_pr_review_comments` | 127 | 0 | 0 | 0% |
| `list_prs` | 102 | 0 | 0 | 0% |
| `search_remote_code` | 95 | 33 | 0 | 34.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 59 | 0 | 0 | 0% |
| `create_root_issue` | 55 | 1 | 0 | 1.8% |
| `create_sub_issue` | 47 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `launch_sub_agent` | 41 | 2 | 0 | 4.9% |
| `delegate` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `list_issues` | 23 | 1 | 0 | 4.3% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 19 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `merge_base_into_branch` | 19 | 2 | 0 | 10.5% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `delegate_large` | 15 | 0 | 0 | 0% |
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
| `update_pr` | 7 | 1 | 0 | 14.3% |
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
| `other` | 10,710 | 77.4% |
| `edit` | 1,226 | 8.9% |
| `search` | 1,019 | 7.4% |
| `open` | 472 | 3.4% |
| `verify` | 406 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 39.4% |
| `conventions` | 152 | 24.9% |
| `japanese` | 137 | 22.4% |
| `writing/japanese` | 33 | 5.4% |
| `delivery/pipeline-setup` | 10 | 1.6% |
| `research/web-search` | 10 | 1.6% |
| `engineering/environment` | 7 | 1.1% |
| `engineering/secrets-in-a-check` | 6 | 1% |
| `web-search` | 6 | 1% |
| `docs/customer-doc` | 3 | 0.5% |
| `docs/design-doc` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## All time

566 sessions.

**Ran to an end without a report:** 129 of 524 sessions whose last run the core recorded as `completed` — 24.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 25 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,493,821,486 tokens** over 620 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.1% of that prompt was served from cache**, over the 618 of 620 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,201,847 | 5,530,003 | 20,308,488 | 73,718,100 | 1,493,821,486 |
| messages per session | 113 | 290 | 557 | 731 | 81,251 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 229 | 40.5% |
| `engineer` | 191 | 33.7% |
| `atomaton` | 144 | 25.4% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,833 | 300 | 215 | 2.2% |
| `read` | 9,684 | 59 | 1 | 0.6% |
| `grep` | 6,799 | 140 | 25 | 2.1% |
| `edit` | 3,300 | 67 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,435 | 119 | 0 | 8.3% |
| `list` | 598 | 8 | 0 | 1.3% |
| `get_pr` | 587 | 10 | 0 | 1.7% |
| `get_issue_comments` | 576 | 0 | 10 | 0% |
| `get_check_runs` | 574 | 21 | 0 | 3.7% |
| `get_issue` | 564 | 15 | 5 | 2.7% |
| `glob` | 487 | 1 | 1 | 0.2% |
| `load_skill` | 401 | 9 | 0 | 2.2% |
| `check_merge_readiness` | 382 | 0 | 0 | 0% |
| `commit_and_push` | 365 | 21 | 0 | 5.8% |
| `write` | 343 | 6 | 0 | 1.7% |
| `get_branch` | 324 | 0 | 0 | 0% |
| `create_pr` | 307 | 80 | 0 | 26.1% |
| `get_pr_diff` | 226 | 3 | 0 | 1.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_issues` | 194 | 0 | 3 | 0% |
| `get_pr_reviews` | 193 | 0 | 0 | 0% |
| `request_close_issue` | 193 | 2 | 0 | 1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 140 | 0 | 0 | 0% |
| `search_code` | 134 | 0 | 0 | 0% |
| `list_pr_review_comments` | 127 | 0 | 0 | 0% |
| `list_prs` | 102 | 0 | 0 | 0% |
| `search_remote_code` | 95 | 33 | 0 | 34.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 59 | 0 | 0 | 0% |
| `create_root_issue` | 55 | 1 | 0 | 1.8% |
| `create_sub_issue` | 47 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `launch_sub_agent` | 41 | 2 | 0 | 4.9% |
| `delegate` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `list_issues` | 23 | 1 | 0 | 4.3% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 19 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `merge_base_into_branch` | 19 | 2 | 0 | 10.5% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `delegate_large` | 15 | 0 | 0 | 0% |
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
| `update_pr` | 7 | 1 | 0 | 14.3% |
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
| `other` | 10,710 | 77.4% |
| `edit` | 1,226 | 8.9% |
| `search` | 1,019 | 7.4% |
| `open` | 472 | 3.4% |
| `verify` | 406 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 39.4% |
| `conventions` | 152 | 24.9% |
| `japanese` | 137 | 22.4% |
| `writing/japanese` | 33 | 5.4% |
| `delivery/pipeline-setup` | 10 | 1.6% |
| `research/web-search` | 10 | 1.6% |
| `engineering/environment` | 7 | 1.1% |
| `engineering/secrets-in-a-check` | 6 | 1% |
| `web-search` | 6 | 1% |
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
| 2026-12-01 | `search` | 2 | 2 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
