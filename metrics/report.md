# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-11-29.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 261 | 17.6% | 111 | 3,219 | 9 | 7.8 |
| Last 30 days | 615 | 13.2% | 227 | 6,099 | 10 | 18.0 |
| Last year | 1,053 | 10.2% | 241 | 10,246 | 12 | 17.7 |
| All time | 1,053 | 10.2% | 241 | 10,246 | 12 | 17.7 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 946 |
| `failed` | 96 |
| `stopped` | 11 |

## Last 7 days

109 sessions.

**Ran to an end without a report:** 36 of 107 sessions whose last run the core recorded as `completed` — 33.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**145,866,875 tokens** over 103 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.5% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 884,958 | 3,174,001 | 6,301,416 | 8,244,501 | 145,866,875 |
| messages per session | 95 | 236 | 293 | 315 | 12,674 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 41 | 37.6% |
| `engineer` | 40 | 36.7% |
| `atomaton` | 28 | 25.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,367 | 45 | 29 | 1.9% |
| `read` | 1,437 | 9 | 0 | 0.6% |
| `grep` | 906 | 18 | 4 | 2% |
| `edit` | 567 | 17 | 0 | 3% |
| `load_skill` | 133 | 0 | 0 | 0% |
| `fetch` | 126 | 3 | 0 | 2.4% |
| `get_issue_comments` | 101 | 0 | 0 | 0% |
| `get_issue` | 94 | 0 | 0 | 0% |
| `get_pr` | 87 | 1 | 0 | 1.1% |
| `list` | 85 | 1 | 0 | 1.2% |
| `get_check_runs` | 82 | 3 | 0 | 3.7% |
| `commit_and_push` | 69 | 4 | 0 | 5.8% |
| `search_code` | 69 | 0 | 0 | 0% |
| `check_merge_readiness` | 63 | 0 | 0 | 0% |
| `create_pr` | 59 | 12 | 0 | 20.3% |
| `glob` | 54 | 0 | 0 | 0% |
| `write` | 53 | 1 | 0 | 1.9% |
| `get_pr_reviews` | 44 | 0 | 0 | 0% |
| `request_close_issue` | 44 | 0 | 0 | 0% |
| `get_branch` | 39 | 0 | 0 | 0% |
| `merge_pr` | 37 | 0 | 0 | 0% |
| `get_pr_diff` | 35 | 0 | 0 | 0% |
| `search_issues` | 31 | 0 | 0 | 0% |
| `list_pr_review_comments` | 27 | 0 | 0 | 0% |
| `delegate_readonly` | 18 | 0 | 0 | 0% |
| `list_prs` | 15 | 0 | 0 | 0% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `search_remote_code` | 8 | 4 | 0 | 50% |
| `create_sub_issue` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `launch_sub_agent` | 6 | 0 | 0 | 0% |
| `merge_base_into_branch` | 6 | 2 | 0 | 33.3% |
| `sync_branch` | 5 | 2 | 0 | 40% |
| `list_issues` | 3 | 0 | 0 | 0% |
| `delegate` | 2 | 0 | 0 | 0% |
| `delegate_large` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,789 | 75.6% |
| `edit` | 289 | 12.2% |
| `search` | 176 | 7.4% |
| `open` | 63 | 2.7% |
| `verify` | 50 | 2.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 62 | 46.6% |
| `japanese` | 56 | 42.1% |
| `project/conventions` | 13 | 9.8% |
| `on-demand-audit` | 1 | 0.8% |
| `web-search` | 1 | 0.8% |

## Last 30 days

223 sessions.

**Ran to an end without a report:** 49 of 214 sessions whose last run the core recorded as `completed` — 22.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**615,851,052 tokens** over 261 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.2% of that prompt was served from cache**, over the 259 of 261 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,149,579 | 6,119,077 | 20,308,488 | 29,805,044 | 615,851,052 |
| messages per session | 125 | 292 | 408 | 439 | 33,442 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 86 | 38.6% |
| `engineer` | 83 | 37.2% |
| `atomaton` | 53 | 23.8% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,414 | 140 | 86 | 2.2% |
| `read` | 3,721 | 20 | 0 | 0.5% |
| `grep` | 2,947 | 61 | 17 | 2.1% |
| `edit` | 1,235 | 28 | 0 | 2.3% |
| `fetch` | 734 | 61 | 0 | 8.3% |
| `list` | 230 | 3 | 0 | 1.3% |
| `get_pr` | 221 | 1 | 0 | 0.5% |
| `load_skill` | 219 | 7 | 0 | 3.2% |
| `get_check_runs` | 214 | 6 | 0 | 2.8% |
| `get_issue_comments` | 208 | 0 | 0 | 0% |
| `glob` | 196 | 0 | 0 | 0% |
| `get_issue` | 188 | 1 | 0 | 0.5% |
| `commit_and_push` | 155 | 6 | 0 | 3.9% |
| `check_merge_readiness` | 144 | 0 | 0 | 0% |
| `write` | 141 | 2 | 0 | 1.4% |
| `create_pr` | 128 | 35 | 0 | 27.3% |
| `get_branch` | 104 | 0 | 0 | 0% |
| `search_code` | 97 | 0 | 0 | 0% |
| `get_pr_reviews` | 90 | 0 | 0 | 0% |
| `get_pr_diff` | 84 | 0 | 0 | 0% |
| `request_close_issue` | 84 | 0 | 0 | 0% |
| `merge_pr` | 65 | 0 | 0 | 0% |
| `list_pr_review_comments` | 61 | 0 | 0 | 0% |
| `search_issues` | 55 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `list_prs` | 38 | 0 | 0 | 0% |
| `search_remote_code` | 30 | 14 | 0 | 46.7% |
| `delegate_readonly` | 26 | 0 | 0 | 0% |
| `create_sub_issue` | 25 | 0 | 0 | 0% |
| `create_root_issue` | 19 | 0 | 0 | 0% |
| `launch_sub_agent` | 19 | 0 | 0 | 0% |
| `delegate` | 11 | 0 | 0 | 0% |
| `sync_branch` | 10 | 6 | 0 | 60% |
| `merge_base_into_branch` | 8 | 2 | 0 | 25% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `publish_draft` | 7 | 0 | 0 | 0% |
| `delegate_large` | 6 | 0 | 0 | 0% |
| `attach_file` | 2 | 2 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,248 | 81.8% |
| `edit` | 621 | 9.7% |
| `search` | 305 | 4.8% |
| `open` | 173 | 2.7% |
| `verify` | 67 | 1% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 88 | 34.1% |
| `conventions` | 62 | 24% |
| `japanese` | 56 | 21.7% |
| `writing/japanese` | 33 | 12.8% |
| `research/web-search` | 7 | 2.7% |
| `delivery/pipeline-setup` | 3 | 1.2% |
| `docs/customer-doc` | 3 | 1.2% |
| `engineering/secrets-in-a-check` | 3 | 1.2% |
| `engineering/environment` | 1 | 0.4% |
| `on-demand-audit` | 1 | 0.4% |
| `web-search` | 1 | 0.4% |

## Last year

414 sessions.

**Ran to an end without a report:** 91 of 399 sessions whose last run the core recorded as `completed` — 22.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,273,201,069 tokens** over 499 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.7% of that prompt was served from cache**, over the 497 of 499 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,224,669 | 5,813,909 | 27,846,035 | 73,718,100 | 1,273,201,069 |
| messages per session | 121 | 307 | 571 | 731 | 64,794 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 167 | 40.3% |
| `engineer` | 138 | 33.3% |
| `atomaton` | 108 | 26.1% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,714 | 213 | 155 | 2% |
| `read` | 7,728 | 42 | 8 | 0.5% |
| `grep` | 5,762 | 130 | 25 | 2.3% |
| `edit` | 2,741 | 52 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,179 | 101 | 0 | 8.6% |
| `list` | 469 | 6 | 0 | 1.3% |
| `get_issue` | 459 | 14 | 5 | 3.1% |
| `get_issue_comments` | 458 | 0 | 10 | 0% |
| `get_pr` | 439 | 10 | 3 | 2.3% |
| `get_check_runs` | 428 | 16 | 0 | 3.7% |
| `glob` | 377 | 1 | 1 | 0.3% |
| `check_merge_readiness` | 273 | 0 | 0 | 0% |
| `commit_and_push` | 266 | 14 | 0 | 5.3% |
| `write` | 253 | 3 | 0 | 1.2% |
| `get_branch` | 247 | 0 | 0 | 0% |
| `create_pr` | 229 | 67 | 0 | 29.3% |
| `load_skill` | 221 | 9 | 0 | 4.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 175 | 3 | 0 | 1.7% |
| `search_issues` | 163 | 0 | 3 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `request_close_issue` | 147 | 1 | 0 | 0.7% |
| `get_pr_reviews` | 127 | 0 | 0 | 0% |
| `search_code` | 121 | 0 | 0 | 0% |
| `merge_pr` | 102 | 0 | 0 | 0% |
| `list_pr_review_comments` | 90 | 0 | 0 | 0% |
| `list_prs` | 82 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 53 | 20 | 0 | 37.7% |
| `delegate_readonly` | 47 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `create_root_issue` | 42 | 1 | 0 | 2.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `launch_sub_agent` | 32 | 2 | 0 | 6.3% |
| `delegate` | 31 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `create_sub_issue` | 29 | 0 | 0 | 0% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `list_issues` | 20 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_readonly_large` | 14 | 0 | 3 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `merge_base_into_branch` | 10 | 2 | 0 | 20% |
| `delegate_large` | 9 | 0 | 0 | 0% |
| `publish_draft` | 9 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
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
| `other` | 8,450 | 78.9% |
| `edit` | 944 | 8.8% |
| `search` | 703 | 6.6% |
| `open` | 326 | 3% |
| `verify` | 291 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 55.9% |
| `conventions` | 62 | 14.4% |
| `japanese` | 56 | 13% |
| `writing/japanese` | 33 | 7.7% |
| `delivery/pipeline-setup` | 10 | 2.3% |
| `research/web-search` | 10 | 2.3% |
| `engineering/environment` | 7 | 1.6% |
| `engineering/secrets-in-a-check` | 6 | 1.4% |
| `docs/customer-doc` | 3 | 0.7% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## All time

437 sessions.

**Ran to an end without a report:** 91 of 399 sessions whose last run the core recorded as `completed` — 22.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 23 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,273,201,069 tokens** over 499 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.7% of that prompt was served from cache**, over the 497 of 499 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,224,669 | 5,813,909 | 27,846,035 | 73,718,100 | 1,273,201,069 |
| messages per session | 113 | 303 | 571 | 731 | 64,933 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 173 | 39.6% |
| `engineer` | 151 | 34.6% |
| `atomaton` | 112 | 25.6% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,714 | 213 | 155 | 2% |
| `read` | 7,728 | 42 | 8 | 0.5% |
| `grep` | 5,762 | 130 | 25 | 2.3% |
| `edit` | 2,741 | 52 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,179 | 101 | 0 | 8.6% |
| `list` | 469 | 6 | 0 | 1.3% |
| `get_issue` | 459 | 14 | 5 | 3.1% |
| `get_issue_comments` | 458 | 0 | 10 | 0% |
| `get_pr` | 439 | 10 | 3 | 2.3% |
| `get_check_runs` | 428 | 16 | 0 | 3.7% |
| `glob` | 377 | 1 | 1 | 0.3% |
| `check_merge_readiness` | 273 | 0 | 0 | 0% |
| `commit_and_push` | 266 | 14 | 0 | 5.3% |
| `write` | 253 | 3 | 0 | 1.2% |
| `get_branch` | 247 | 0 | 0 | 0% |
| `create_pr` | 229 | 67 | 0 | 29.3% |
| `load_skill` | 221 | 9 | 0 | 4.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 175 | 3 | 0 | 1.7% |
| `search_issues` | 163 | 0 | 3 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `request_close_issue` | 147 | 1 | 0 | 0.7% |
| `get_pr_reviews` | 127 | 0 | 0 | 0% |
| `search_code` | 121 | 0 | 0 | 0% |
| `merge_pr` | 102 | 0 | 0 | 0% |
| `list_pr_review_comments` | 90 | 0 | 0 | 0% |
| `list_prs` | 82 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 53 | 20 | 0 | 37.7% |
| `delegate_readonly` | 47 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `create_root_issue` | 42 | 1 | 0 | 2.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `launch_sub_agent` | 32 | 2 | 0 | 6.3% |
| `delegate` | 31 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `create_sub_issue` | 29 | 0 | 0 | 0% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `list_issues` | 20 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_readonly_large` | 14 | 0 | 3 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `merge_base_into_branch` | 10 | 2 | 0 | 20% |
| `delegate_large` | 9 | 0 | 0 | 0% |
| `publish_draft` | 9 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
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
| `other` | 8,450 | 78.9% |
| `edit` | 944 | 8.8% |
| `search` | 703 | 6.6% |
| `open` | 326 | 3% |
| `verify` | 291 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 55.9% |
| `conventions` | 62 | 14.4% |
| `japanese` | 56 | 13% |
| `writing/japanese` | 33 | 7.7% |
| `delivery/pipeline-setup` | 10 | 2.3% |
| `research/web-search` | 10 | 2.3% |
| `engineering/environment` | 7 | 1.6% |
| `engineering/secrets-in-a-check` | 6 | 1.4% |
| `docs/customer-doc` | 3 | 0.7% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-11-29 | `search` | 1 | 1 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `environment`
- `gh-actions-surface`
- `pipeline-setup`
- `secrets-in-a-check`
