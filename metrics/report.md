# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-11-30.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 291 | 12.7% | 136 | 3,219 | 9 | 9.9 |
| Last 30 days | 680 | 11.9% | 215 | 6,099 | 10 | 17.1 |
| Last year | 1,120 | 9.6% | 236 | 10,246 | 12 | 17.3 |
| All time | 1,120 | 9.6% | 236 | 10,246 | 12 | 17.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,013 |
| `failed` | 96 |
| `stopped` | 11 |

## Last 7 days

127 sessions.

**Ran to an end without a report:** 36 of 125 sessions whose last run the core recorded as `completed` — 28.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**166,019,352 tokens** over 123 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.4% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 835,294 | 2,879,093 | 6,301,416 | 8,244,501 | 166,019,352 |
| messages per session | 93 | 235 | 293 | 315 | 14,477 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 47 | 37% |
| `atomaton` | 44 | 34.6% |
| `engineer` | 36 | 28.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,519 | 49 | 45 | 1.9% |
| `read` | 1,704 | 12 | 0 | 0.7% |
| `grep` | 1,117 | 21 | 4 | 1.9% |
| `edit` | 667 | 20 | 0 | 3% |
| `load_skill` | 167 | 0 | 0 | 0% |
| `fetch` | 140 | 4 | 0 | 2.9% |
| `get_issue` | 122 | 0 | 0 | 0% |
| `list` | 120 | 2 | 0 | 1.7% |
| `get_issue_comments` | 119 | 0 | 0 | 0% |
| `get_check_runs` | 113 | 5 | 0 | 4.4% |
| `get_pr` | 112 | 1 | 0 | 0.9% |
| `glob` | 88 | 0 | 0 | 0% |
| `commit_and_push` | 78 | 4 | 0 | 5.1% |
| `check_merge_readiness` | 76 | 0 | 0 | 0% |
| `search_code` | 75 | 0 | 0 | 0% |
| `create_pr` | 65 | 12 | 0 | 18.5% |
| `get_branch` | 53 | 0 | 0 | 0% |
| `get_pr_reviews` | 53 | 0 | 0 | 0% |
| `write` | 51 | 1 | 0 | 2% |
| `request_close_issue` | 49 | 0 | 0 | 0% |
| `get_pr_diff` | 45 | 0 | 0 | 0% |
| `merge_pr` | 40 | 0 | 0 | 0% |
| `search_issues` | 40 | 0 | 0 | 0% |
| `list_pr_review_comments` | 33 | 0 | 0 | 0% |
| `create_sub_issue` | 23 | 0 | 0 | 0% |
| `delegate_readonly` | 18 | 0 | 0 | 0% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `launch_sub_agent` | 11 | 0 | 0 | 0% |
| `delegate` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `merge_base_into_branch` | 6 | 2 | 0 | 33.3% |
| `search_remote_code` | 6 | 3 | 0 | 50% |
| `delegate_large` | 5 | 0 | 0 | 0% |
| `sync_branch` | 5 | 2 | 0 | 40% |
| `list_issues` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,833 | 72.8% |
| `edit` | 293 | 11.6% |
| `search` | 249 | 9.9% |
| `verify` | 77 | 3.1% |
| `open` | 67 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 90 | 53.9% |
| `japanese` | 73 | 43.7% |
| `on-demand-audit` | 1 | 0.6% |
| `pipeline-setup` | 1 | 0.6% |
| `project/conventions` | 1 | 0.6% |
| `web-search` | 1 | 0.6% |

## Last 30 days

257 sessions.

**Ran to an end without a report:** 55 of 248 sessions whose last run the core recorded as `completed` — 22.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**642,270,154 tokens** over 291 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 289 of 291 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 997,550 | 5,813,909 | 20,308,488 | 29,805,044 | 642,270,154 |
| messages per session | 115 | 286 | 408 | 439 | 36,500 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 100 | 38.9% |
| `engineer` | 87 | 33.9% |
| `atomaton` | 69 | 26.8% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,749 | 148 | 104 | 2.2% |
| `read` | 4,168 | 24 | 0 | 0.6% |
| `grep` | 3,272 | 64 | 17 | 2% |
| `edit` | 1,391 | 34 | 0 | 2.4% |
| `fetch` | 751 | 62 | 0 | 8.3% |
| `list` | 272 | 4 | 0 | 1.5% |
| `load_skill` | 265 | 7 | 0 | 2.6% |
| `get_pr` | 258 | 1 | 0 | 0.4% |
| `get_check_runs` | 253 | 8 | 0 | 3.2% |
| `glob` | 238 | 0 | 0 | 0% |
| `get_issue_comments` | 230 | 0 | 0 | 0% |
| `get_issue` | 216 | 1 | 0 | 0.5% |
| `commit_and_push` | 174 | 6 | 0 | 3.4% |
| `check_merge_readiness` | 168 | 0 | 0 | 0% |
| `create_pr` | 145 | 38 | 0 | 26.2% |
| `write` | 144 | 2 | 0 | 1.4% |
| `get_branch` | 123 | 0 | 0 | 0% |
| `get_pr_reviews` | 107 | 0 | 0 | 0% |
| `search_code` | 103 | 0 | 0 | 0% |
| `get_pr_diff` | 97 | 0 | 0 | 0% |
| `request_close_issue` | 97 | 0 | 0 | 0% |
| `merge_pr` | 74 | 0 | 0 | 0% |
| `list_pr_review_comments` | 72 | 0 | 0 | 0% |
| `search_issues` | 66 | 0 | 0 | 0% |
| `create_sub_issue` | 41 | 0 | 0 | 0% |
| `list_prs` | 40 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `search_remote_code` | 31 | 14 | 0 | 45.2% |
| `delegate_readonly` | 26 | 0 | 0 | 0% |
| `create_root_issue` | 24 | 0 | 0 | 0% |
| `launch_sub_agent` | 24 | 0 | 0 | 0% |
| `delegate` | 16 | 0 | 0 | 0% |
| `delegate_large` | 10 | 0 | 0 | 0% |
| `sync_branch` | 10 | 6 | 0 | 60% |
| `merge_base_into_branch` | 9 | 2 | 0 | 22.2% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `publish_draft` | 7 | 0 | 0 | 0% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |
| `attach_file` | 2 | 2 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,433 | 80.5% |
| `edit` | 641 | 9.5% |
| `search` | 388 | 5.7% |
| `open` | 187 | 2.8% |
| `verify` | 100 | 1.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 90 | 29.6% |
| `project/conventions` | 88 | 28.9% |
| `japanese` | 73 | 24% |
| `writing/japanese` | 33 | 10.9% |
| `research/web-search` | 7 | 2.3% |
| `delivery/pipeline-setup` | 3 | 1% |
| `docs/customer-doc` | 3 | 1% |
| `engineering/secrets-in-a-check` | 3 | 1% |
| `engineering/environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `web-search` | 1 | 0.3% |

## Last year

448 sessions.

**Ran to an end without a report:** 97 of 433 sessions whose last run the core recorded as `completed` — 22.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,300,261,817 tokens** over 531 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.6% of that prompt was served from cache**, over the 529 of 531 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,149,579 | 5,619,407 | 21,812,397 | 73,718,100 | 1,300,261,817 |
| messages per session | 117 | 301 | 571 | 731 | 67,852 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 181 | 40.4% |
| `engineer` | 142 | 31.7% |
| `atomaton` | 124 | 27.7% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,049 | 221 | 173 | 2% |
| `read` | 8,175 | 46 | 8 | 0.6% |
| `grep` | 6,087 | 133 | 25 | 2.2% |
| `edit` | 2,897 | 58 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,196 | 102 | 0 | 8.5% |
| `list` | 511 | 7 | 0 | 1.4% |
| `get_issue` | 487 | 14 | 5 | 2.9% |
| `get_issue_comments` | 480 | 0 | 10 | 0% |
| `get_pr` | 476 | 10 | 3 | 2.1% |
| `get_check_runs` | 467 | 18 | 0 | 3.9% |
| `glob` | 419 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 297 | 0 | 0 | 0% |
| `commit_and_push` | 285 | 14 | 0 | 4.9% |
| `load_skill` | 267 | 9 | 0 | 3.4% |
| `get_branch` | 266 | 0 | 0 | 0% |
| `write` | 256 | 3 | 0 | 1.2% |
| `create_pr` | 246 | 70 | 0 | 28.5% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 188 | 3 | 0 | 1.6% |
| `search_issues` | 174 | 0 | 3 | 0% |
| `request_close_issue` | 160 | 1 | 0 | 0.6% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_pr_reviews` | 144 | 0 | 0 | 0% |
| `search_code` | 127 | 0 | 0 | 0% |
| `merge_pr` | 111 | 0 | 0 | 0% |
| `list_pr_review_comments` | 101 | 0 | 0 | 0% |
| `list_prs` | 84 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 54 | 20 | 0 | 37% |
| `create_root_issue` | 47 | 1 | 0 | 2.1% |
| `delegate_readonly` | 47 | 0 | 0 | 0% |
| `create_sub_issue` | 45 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `launch_sub_agent` | 37 | 2 | 0 | 5.4% |
| `delegate` | 36 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_readonly_large` | 14 | 0 | 3 | 0% |
| `delegate_large` | 13 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 2 | 0 | 18.2% |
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
| `other` | 8,635 | 78.2% |
| `edit` | 964 | 8.7% |
| `search` | 786 | 7.1% |
| `open` | 340 | 3.1% |
| `verify` | 324 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 50.5% |
| `conventions` | 90 | 18.9% |
| `japanese` | 73 | 15.3% |
| `writing/japanese` | 33 | 6.9% |
| `delivery/pipeline-setup` | 10 | 2.1% |
| `research/web-search` | 10 | 2.1% |
| `engineering/environment` | 7 | 1.5% |
| `engineering/secrets-in-a-check` | 6 | 1.3% |
| `docs/customer-doc` | 3 | 0.6% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## All time

471 sessions.

**Ran to an end without a report:** 97 of 433 sessions whose last run the core recorded as `completed` — 22.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 23 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,300,261,817 tokens** over 531 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.6% of that prompt was served from cache**, over the 529 of 531 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,149,579 | 5,619,407 | 21,812,397 | 73,718,100 | 1,300,261,817 |
| messages per session | 110 | 293 | 571 | 731 | 67,991 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 187 | 39.7% |
| `engineer` | 155 | 32.9% |
| `atomaton` | 128 | 27.2% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,049 | 221 | 173 | 2% |
| `read` | 8,175 | 46 | 8 | 0.6% |
| `grep` | 6,087 | 133 | 25 | 2.2% |
| `edit` | 2,897 | 58 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,196 | 102 | 0 | 8.5% |
| `list` | 511 | 7 | 0 | 1.4% |
| `get_issue` | 487 | 14 | 5 | 2.9% |
| `get_issue_comments` | 480 | 0 | 10 | 0% |
| `get_pr` | 476 | 10 | 3 | 2.1% |
| `get_check_runs` | 467 | 18 | 0 | 3.9% |
| `glob` | 419 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 297 | 0 | 0 | 0% |
| `commit_and_push` | 285 | 14 | 0 | 4.9% |
| `load_skill` | 267 | 9 | 0 | 3.4% |
| `get_branch` | 266 | 0 | 0 | 0% |
| `write` | 256 | 3 | 0 | 1.2% |
| `create_pr` | 246 | 70 | 0 | 28.5% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 188 | 3 | 0 | 1.6% |
| `search_issues` | 174 | 0 | 3 | 0% |
| `request_close_issue` | 160 | 1 | 0 | 0.6% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_pr_reviews` | 144 | 0 | 0 | 0% |
| `search_code` | 127 | 0 | 0 | 0% |
| `merge_pr` | 111 | 0 | 0 | 0% |
| `list_pr_review_comments` | 101 | 0 | 0 | 0% |
| `list_prs` | 84 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 54 | 20 | 0 | 37% |
| `create_root_issue` | 47 | 1 | 0 | 2.1% |
| `delegate_readonly` | 47 | 0 | 0 | 0% |
| `create_sub_issue` | 45 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `launch_sub_agent` | 37 | 2 | 0 | 5.4% |
| `delegate` | 36 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_readonly_large` | 14 | 0 | 3 | 0% |
| `delegate_large` | 13 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 2 | 0 | 18.2% |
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
| `other` | 8,635 | 78.2% |
| `edit` | 964 | 8.7% |
| `search` | 786 | 7.1% |
| `open` | 340 | 3.1% |
| `verify` | 324 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 50.5% |
| `conventions` | 90 | 18.9% |
| `japanese` | 73 | 15.3% |
| `writing/japanese` | 33 | 6.9% |
| `delivery/pipeline-setup` | 10 | 2.1% |
| `research/web-search` | 10 | 2.1% |
| `engineering/environment` | 7 | 1.5% |
| `engineering/secrets-in-a-check` | 6 | 1.3% |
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
