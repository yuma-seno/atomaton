# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-10.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 706 | 6.2% | 201 | 5,108 | 15 | 12.5 |
| Last 30 days | 1,695 | 7.7% | 220 | 5,108 | 14 | 13.2 |
| Last year | 2,365 | 7% | 240 | 10,246 | 14 | 14.7 |
| All time | 2,365 | 7% | 240 | 10,246 | 14 | 14.7 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,200 |
| `failed` | 131 |
| `stopped` | 31 |
| `context_limit` | 3 |

## Last 7 days

340 sessions.

**Ran to an end without a report:** 98 of 315 sessions whose last run the core recorded as `completed` — 31.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**754,463,360 tokens** over 303 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.1% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,455,662 | 5,224,807 | 21,326,450 | 35,882,108 | 754,463,360 |
| messages per session | 115 | 259 | 355 | 403 | 45,546 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 119 | 35% |
| `engineer` | 112 | 32.9% |
| `atomaton` | 105 | 30.9% |
| `architect` | 4 | 1.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,735 | 178 | 125 | 2% |
| `read` | 6,115 | 42 | 2 | 0.7% |
| `grep` | 2,842 | 18 | 6 | 0.6% |
| `edit` | 1,594 | 51 | 0 | 3.2% |
| `load_skill` | 405 | 0 | 0 | 0% |
| `get_issue_comments` | 316 | 0 | 0 | 0% |
| `get_check_runs` | 295 | 16 | 0 | 5.4% |
| `get_pr` | 290 | 0 | 0 | 0% |
| `fetch` | 261 | 16 | 0 | 6.1% |
| `get_issue` | 251 | 0 | 0 | 0% |
| `check_merge_readiness` | 228 | 3 | 0 | 1.3% |
| `commit_and_push` | 211 | 11 | 0 | 5.2% |
| `get_branch` | 172 | 0 | 0 | 0% |
| `write` | 167 | 2 | 0 | 1.2% |
| `get_pr_diff` | 165 | 0 | 0 | 0% |
| `create_pr` | 141 | 7 | 0 | 5% |
| `get_pr_reviews` | 138 | 0 | 0 | 0% |
| `glob` | 119 | 0 | 0 | 0% |
| `list` | 107 | 0 | 0 | 0% |
| `request_close_issue` | 99 | 2 | 0 | 2% |
| `merge_pr` | 97 | 0 | 0 | 0% |
| `search_code` | 93 | 0 | 0 | 0% |
| `list_pr_review_comments` | 83 | 0 | 0 | 0% |
| `search_issues` | 75 | 0 | 0 | 0% |
| `update_pr` | 70 | 9 | 0 | 12.9% |
| `create_sub_issue` | 57 | 0 | 0 | 0% |
| `launch_sub_agent` | 28 | 0 | 0 | 0% |
| `list_prs` | 28 | 0 | 0 | 0% |
| `merge_base_into_branch` | 21 | 2 | 0 | 9.5% |
| `delegate` | 19 | 0 | 0 | 0% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `search_remote_code` | 16 | 3 | 0 | 18.8% |
| `sync_branch` | 14 | 5 | 0 | 35.7% |
| `delegate_readonly` | 12 | 0 | 0 | 0% |
| `list_issues` | 8 | 1 | 0 | 12.5% |
| `create_root_issue` | 6 | 0 | 0 | 0% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,220 | 71.2% |
| `edit` | 866 | 9.9% |
| `search` | 858 | 9.8% |
| `open` | 406 | 4.6% |
| `verify` | 385 | 4.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 221 | 54.6% |
| `japanese` | 172 | 42.5% |
| `invariant-shape` | 6 | 1.5% |
| `web-search` | 4 | 1% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |

## Last 30 days

768 sessions.

**Ran to an end without a report:** 221 of 732 sessions whose last run the core recorded as `completed` — 30.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,583,042,707 tokens** over 719 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 717 of 719 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,268,343 | 5,023,523 | 12,578,255 | 35,882,108 | 1,583,042,707 |
| messages per session | 113 | 256 | 397 | 598 | 103,650 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 294 | 38.3% |
| `engineer` | 251 | 32.7% |
| `atomaton` | 216 | 28.1% |
| `architect` | 6 | 0.8% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 19,357 | 412 | 297 | 2.1% |
| `read` | 13,569 | 101 | 11 | 0.7% |
| `grep` | 7,045 | 76 | 20 | 1.1% |
| `edit` | 3,775 | 94 | 0 | 2.5% |
| `fetch` | 1,158 | 91 | 0 | 7.9% |
| `load_skill` | 980 | 0 | 0 | 0% |
| `get_check_runs` | 721 | 30 | 0 | 4.2% |
| `get_issue_comments` | 710 | 1 | 1 | 0.1% |
| `get_pr` | 706 | 1 | 2 | 0.1% |
| `get_issue` | 613 | 1 | 2 | 0.2% |
| `check_merge_readiness` | 561 | 7 | 0 | 1.2% |
| `list` | 535 | 5 | 0 | 0.9% |
| `commit_and_push` | 504 | 28 | 0 | 5.6% |
| `glob` | 451 | 0 | 0 | 0% |
| `get_branch` | 420 | 0 | 0 | 0% |
| `write` | 417 | 6 | 0 | 1.4% |
| `create_pr` | 375 | 46 | 0 | 12.3% |
| `get_pr_reviews` | 337 | 0 | 0 | 0% |
| `get_pr_diff` | 331 | 0 | 0 | 0% |
| `request_close_issue` | 254 | 3 | 0 | 1.2% |
| `merge_pr` | 230 | 0 | 0 | 0% |
| `search_issues` | 217 | 0 | 0 | 0% |
| `search_code` | 204 | 0 | 2 | 0% |
| `list_pr_review_comments` | 193 | 0 | 0 | 0% |
| `update_pr` | 107 | 10 | 0 | 9.3% |
| `create_sub_issue` | 105 | 3 | 0 | 2.9% |
| `list_prs` | 96 | 0 | 4 | 0% |
| `search_remote_code` | 90 | 29 | 0 | 32.2% |
| `merge_base_into_branch` | 58 | 4 | 0 | 6.9% |
| `launch_sub_agent` | 57 | 0 | 0 | 0% |
| `delegate_readonly` | 52 | 0 | 0 | 0% |
| `create_root_issue` | 41 | 1 | 0 | 2.4% |
| `delegate` | 39 | 1 | 0 | 2.6% |
| `delegate_large` | 28 | 2 | 0 | 7.1% |
| `sync_branch` | 25 | 7 | 0 | 28% |
| `list_issues` | 23 | 2 | 0 | 8.7% |
| `render` | 21 | 0 | 0 | 0% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
| `delegate_readonly_large` | 15 | 0 | 0 | 0% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 14,219 | 73.5% |
| `edit` | 1,830 | 9.5% |
| `search` | 1,776 | 9.2% |
| `open` | 785 | 4.1% |
| `verify` | 747 | 3.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 488 | 49.8% |
| `japanese` | 396 | 40.4% |
| `project/conventions` | 35 | 3.6% |
| `writing/japanese` | 27 | 2.8% |
| `web-search` | 12 | 1.2% |
| `invariant-shape` | 8 | 0.8% |
| `research/web-search` | 5 | 0.5% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

1,038 sessions.

**Ran to an end without a report:** 273 of 992 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,550,212,337 tokens** over 1,065 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,063 of 1,065 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,288,472 | 5,230,846 | 20,308,488 | 73,718,100 | 2,550,212,337 |
| messages per session | 115 | 277 | 463 | 731 | 148,552 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 403 | 38.8% |
| `engineer` | 338 | 32.6% |
| `atomaton` | 290 | 27.9% |
| `architect` | 6 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 26,501 | 557 | 405 | 2.1% |
| `read` | 18,881 | 129 | 11 | 0.7% |
| `grep` | 10,967 | 179 | 37 | 1.6% |
| `edit` | 5,814 | 128 | 0 | 2.2% |
| `fetch` | 1,918 | 147 | 0 | 7.7% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,033 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,028 | 42 | 0 | 4.1% |
| `get_pr` | 1,015 | 10 | 2 | 1% |
| `load_skill` | 1,013 | 9 | 0 | 0.9% |
| `get_issue` | 949 | 15 | 7 | 1.6% |
| `list` | 859 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 747 | 7 | 0 | 0.9% |
| `glob` | 712 | 1 | 1 | 0.1% |
| `commit_and_push` | 677 | 37 | 0 | 5.5% |
| `get_branch` | 608 | 0 | 0 | 0% |
| `write` | 596 | 8 | 0 | 1.3% |
| `create_pr` | 523 | 92 | 0 | 17.6% |
| `get_pr_diff` | 455 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 405 | 0 | 0 | 0% |
| `request_close_issue` | 346 | 4 | 0 | 1.2% |
| `search_issues` | 342 | 0 | 3 | 0% |
| `merge_pr` | 291 | 0 | 0 | 0% |
| `list_pr_review_comments` | 245 | 0 | 0 | 0% |
| `search_code` | 244 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 155 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 131 | 41 | 0 | 31.3% |
| `create_sub_issue` | 125 | 3 | 0 | 2.4% |
| `update_pr` | 107 | 10 | 0 | 9.3% |
| `launch_sub_agent` | 82 | 2 | 0 | 2.4% |
| `delegate_readonly` | 78 | 0 | 0 | 0% |
| `create_root_issue` | 71 | 2 | 0 | 2.8% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate` | 67 | 1 | 0 | 1.5% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `merge_base_into_branch` | 62 | 4 | 0 | 6.5% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 40 | 14 | 0 | 35% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 22 | 0 | 3 | 0% |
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
| `other` | 19,901 | 75.1% |
| `edit` | 2,364 | 8.9% |
| `search` | 2,259 | 8.5% |
| `open` | 993 | 3.7% |
| `verify` | 984 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 488 | 39.9% |
| `japanese` | 396 | 32.4% |
| `project/conventions` | 241 | 19.7% |
| `writing/japanese` | 33 | 2.7% |
| `web-search` | 12 | 1% |
| `delivery/pipeline-setup` | 10 | 0.8% |
| `research/web-search` | 10 | 0.8% |
| `invariant-shape` | 8 | 0.7% |
| `engineering/environment` | 7 | 0.6% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

1,116 sessions.

**Ran to an end without a report:** 273 of 992 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 78 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,550,212,337 tokens** over 1,065 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,063 of 1,065 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,288,472 | 5,230,846 | 20,308,488 | 73,718,100 | 2,550,212,337 |
| messages per session | 108 | 273 | 459 | 731 | 148,876 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 412 | 36.9% |
| `engineer` | 389 | 34.9% |
| `atomaton` | 308 | 27.6% |
| `architect` | 6 | 0.5% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 26,501 | 557 | 405 | 2.1% |
| `read` | 18,881 | 129 | 11 | 0.7% |
| `grep` | 10,967 | 179 | 37 | 1.6% |
| `edit` | 5,814 | 128 | 0 | 2.2% |
| `fetch` | 1,918 | 147 | 0 | 7.7% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,033 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,028 | 42 | 0 | 4.1% |
| `get_pr` | 1,015 | 10 | 2 | 1% |
| `load_skill` | 1,013 | 9 | 0 | 0.9% |
| `get_issue` | 949 | 15 | 7 | 1.6% |
| `list` | 859 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 747 | 7 | 0 | 0.9% |
| `glob` | 712 | 1 | 1 | 0.1% |
| `commit_and_push` | 677 | 37 | 0 | 5.5% |
| `get_branch` | 608 | 0 | 0 | 0% |
| `write` | 596 | 8 | 0 | 1.3% |
| `create_pr` | 523 | 92 | 0 | 17.6% |
| `get_pr_diff` | 455 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 405 | 0 | 0 | 0% |
| `request_close_issue` | 346 | 4 | 0 | 1.2% |
| `search_issues` | 342 | 0 | 3 | 0% |
| `merge_pr` | 291 | 0 | 0 | 0% |
| `list_pr_review_comments` | 245 | 0 | 0 | 0% |
| `search_code` | 244 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 155 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 131 | 41 | 0 | 31.3% |
| `create_sub_issue` | 125 | 3 | 0 | 2.4% |
| `update_pr` | 107 | 10 | 0 | 9.3% |
| `launch_sub_agent` | 82 | 2 | 0 | 2.4% |
| `delegate_readonly` | 78 | 0 | 0 | 0% |
| `create_root_issue` | 71 | 2 | 0 | 2.8% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate` | 67 | 1 | 0 | 1.5% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `merge_base_into_branch` | 62 | 4 | 0 | 6.5% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 40 | 14 | 0 | 35% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 22 | 0 | 3 | 0% |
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
| `other` | 19,901 | 75.1% |
| `edit` | 2,364 | 8.9% |
| `search` | 2,259 | 8.5% |
| `open` | 993 | 3.7% |
| `verify` | 984 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 488 | 39.9% |
| `japanese` | 396 | 32.4% |
| `project/conventions` | 241 | 19.7% |
| `writing/japanese` | 33 | 2.7% |
| `web-search` | 12 | 1% |
| `delivery/pipeline-setup` | 10 | 0.8% |
| `research/web-search` | 10 | 0.8% |
| `invariant-shape` | 8 | 0.7% |
| `engineering/environment` | 7 | 0.6% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-10 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-10 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-10 | `github` | 1 | 1 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
