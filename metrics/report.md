# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-11-30.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 268 | 13.8% | 130 | 3,219 | 9 | 8.7 |
| Last 30 days | 656 | 12.3% | 215 | 6,099 | 10 | 17.1 |
| Last year | 1,096 | 9.8% | 236 | 10,246 | 12 | 17.3 |
| All time | 1,096 | 9.8% | 236 | 10,246 | 12 | 17.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 989 |
| `failed` | 96 |
| `stopped` | 11 |

## Last 7 days

115 sessions.

**Ran to an end without a report:** 36 of 113 sessions whose last run the core recorded as `completed` — 31.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**157,171,788 tokens** over 111 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 884,958 | 3,174,001 | 6,301,416 | 8,244,501 | 157,171,788 |
| messages per session | 98 | 235 | 293 | 315 | 13,547 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 43 | 37.4% |
| `engineer` | 37 | 32.2% |
| `atomaton` | 35 | 30.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,440 | 49 | 40 | 2% |
| `read` | 1,554 | 9 | 0 | 0.6% |
| `grep` | 1,015 | 19 | 4 | 1.9% |
| `edit` | 647 | 19 | 0 | 2.9% |
| `load_skill` | 154 | 0 | 0 | 0% |
| `fetch` | 141 | 4 | 0 | 2.8% |
| `get_issue` | 111 | 0 | 0 | 0% |
| `get_issue_comments` | 106 | 0 | 0 | 0% |
| `get_check_runs` | 102 | 5 | 0 | 4.9% |
| `get_pr` | 100 | 1 | 0 | 1% |
| `list` | 96 | 2 | 0 | 2.1% |
| `commit_and_push` | 73 | 4 | 0 | 5.5% |
| `search_code` | 72 | 0 | 0 | 0% |
| `check_merge_readiness` | 68 | 0 | 0 | 0% |
| `create_pr` | 63 | 13 | 0 | 20.6% |
| `glob` | 61 | 0 | 0 | 0% |
| `write` | 53 | 1 | 0 | 1.9% |
| `get_branch` | 48 | 0 | 0 | 0% |
| `get_pr_reviews` | 47 | 0 | 0 | 0% |
| `request_close_issue` | 47 | 0 | 0 | 0% |
| `get_pr_diff` | 42 | 0 | 0 | 0% |
| `merge_pr` | 38 | 0 | 0 | 0% |
| `search_issues` | 37 | 0 | 0 | 0% |
| `list_pr_review_comments` | 29 | 0 | 0 | 0% |
| `delegate_readonly` | 18 | 0 | 0 | 0% |
| `list_prs` | 14 | 0 | 0 | 0% |
| `create_sub_issue` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 10 | 0 | 0 | 0% |
| `launch_sub_agent` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `merge_base_into_branch` | 6 | 2 | 0 | 33.3% |
| `search_remote_code` | 6 | 3 | 0 | 50% |
| `sync_branch` | 5 | 2 | 0 | 40% |
| `list_issues` | 3 | 0 | 0 | 0% |
| `delegate` | 2 | 0 | 0 | 0% |
| `delegate_large` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,836 | 75.2% |
| `edit` | 289 | 11.8% |
| `search` | 193 | 7.9% |
| `open` | 63 | 2.6% |
| `verify` | 59 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 80 | 51.9% |
| `japanese` | 69 | 44.8% |
| `project/conventions` | 2 | 1.3% |
| `on-demand-audit` | 1 | 0.6% |
| `pipeline-setup` | 1 | 0.6% |
| `web-search` | 1 | 0.6% |

## Last 30 days

244 sessions.

**Ran to an end without a report:** 54 of 235 sessions whose last run the core recorded as `completed` — 23%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**633,422,590 tokens** over 279 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.2% of that prompt was served from cache**, over the 277 of 279 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,072,289 | 6,099,372 | 20,308,488 | 29,805,044 | 633,422,590 |
| messages per session | 120 | 288 | 408 | 439 | 35,402 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 96 | 39.3% |
| `engineer` | 87 | 35.7% |
| `atomaton` | 60 | 24.6% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,613 | 147 | 98 | 2.2% |
| `read` | 4,011 | 21 | 0 | 0.5% |
| `grep` | 3,170 | 62 | 17 | 2% |
| `edit` | 1,355 | 33 | 0 | 2.4% |
| `fetch` | 750 | 62 | 0 | 8.3% |
| `load_skill` | 251 | 7 | 0 | 2.8% |
| `list` | 248 | 4 | 0 | 1.6% |
| `get_pr` | 245 | 1 | 0 | 0.4% |
| `get_check_runs` | 242 | 8 | 0 | 3.3% |
| `get_issue_comments` | 217 | 0 | 0 | 0% |
| `glob` | 211 | 0 | 0 | 0% |
| `get_issue` | 205 | 1 | 0 | 0.5% |
| `commit_and_push` | 168 | 6 | 0 | 3.6% |
| `check_merge_readiness` | 160 | 0 | 0 | 0% |
| `write` | 144 | 2 | 0 | 1.4% |
| `create_pr` | 141 | 38 | 0 | 27% |
| `get_branch` | 118 | 0 | 0 | 0% |
| `get_pr_reviews` | 101 | 0 | 0 | 0% |
| `search_code` | 100 | 0 | 0 | 0% |
| `get_pr_diff` | 94 | 0 | 0 | 0% |
| `request_close_issue` | 94 | 0 | 0 | 0% |
| `merge_pr` | 72 | 0 | 0 | 0% |
| `list_pr_review_comments` | 68 | 0 | 0 | 0% |
| `search_issues` | 61 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `list_prs` | 38 | 0 | 0 | 0% |
| `search_remote_code` | 31 | 14 | 0 | 45.2% |
| `create_sub_issue` | 29 | 0 | 0 | 0% |
| `delegate_readonly` | 26 | 0 | 0 | 0% |
| `create_root_issue` | 21 | 0 | 0 | 0% |
| `launch_sub_agent` | 21 | 0 | 0 | 0% |
| `delegate` | 11 | 0 | 0 | 0% |
| `sync_branch` | 10 | 6 | 0 | 60% |
| `merge_base_into_branch` | 9 | 2 | 0 | 22.2% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `publish_draft` | 7 | 0 | 0 | 0% |
| `delegate_large` | 6 | 0 | 0 | 0% |
| `attach_file` | 2 | 2 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,386 | 81.4% |
| `edit` | 632 | 9.6% |
| `search` | 331 | 5% |
| `open` | 182 | 2.8% |
| `verify` | 82 | 1.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 88 | 30.3% |
| `conventions` | 80 | 27.6% |
| `japanese` | 69 | 23.8% |
| `writing/japanese` | 33 | 11.4% |
| `research/web-search` | 7 | 2.4% |
| `delivery/pipeline-setup` | 3 | 1% |
| `docs/customer-doc` | 3 | 1% |
| `engineering/secrets-in-a-check` | 3 | 1% |
| `engineering/environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `web-search` | 1 | 0.3% |

## Last year

435 sessions.

**Ran to an end without a report:** 96 of 420 sessions whose last run the core recorded as `completed` — 22.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,291,414,253 tokens** over 519 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.7% of that prompt was served from cache**, over the 517 of 519 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,191,474 | 5,758,740 | 21,812,397 | 73,718,100 | 1,291,414,253 |
| messages per session | 119 | 303 | 571 | 731 | 66,754 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 177 | 40.7% |
| `engineer` | 142 | 32.6% |
| `atomaton` | 115 | 26.4% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,913 | 220 | 167 | 2% |
| `read` | 8,018 | 43 | 8 | 0.5% |
| `grep` | 5,985 | 131 | 25 | 2.2% |
| `edit` | 2,861 | 57 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,195 | 102 | 0 | 8.5% |
| `list` | 487 | 7 | 0 | 1.4% |
| `get_issue` | 476 | 14 | 5 | 2.9% |
| `get_issue_comments` | 467 | 0 | 10 | 0% |
| `get_pr` | 463 | 10 | 3 | 2.2% |
| `get_check_runs` | 456 | 18 | 0 | 3.9% |
| `glob` | 392 | 1 | 1 | 0.3% |
| `check_merge_readiness` | 289 | 0 | 0 | 0% |
| `commit_and_push` | 279 | 14 | 0 | 5% |
| `get_branch` | 261 | 0 | 0 | 0% |
| `write` | 256 | 3 | 0 | 1.2% |
| `load_skill` | 253 | 9 | 0 | 3.6% |
| `create_pr` | 242 | 70 | 0 | 28.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 185 | 3 | 0 | 1.6% |
| `search_issues` | 169 | 0 | 3 | 0% |
| `request_close_issue` | 157 | 1 | 0 | 0.6% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_pr_reviews` | 138 | 0 | 0 | 0% |
| `search_code` | 124 | 0 | 0 | 0% |
| `merge_pr` | 109 | 0 | 0 | 0% |
| `list_pr_review_comments` | 97 | 0 | 0 | 0% |
| `list_prs` | 82 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 54 | 20 | 0 | 37% |
| `delegate_readonly` | 47 | 0 | 0 | 0% |
| `create_root_issue` | 44 | 1 | 0 | 2.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `launch_sub_agent` | 34 | 2 | 0 | 5.9% |
| `create_sub_issue` | 33 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `delegate` | 31 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `list_issues` | 20 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_readonly_large` | 14 | 0 | 3 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 2 | 0 | 18.2% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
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
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 8,588 | 78.7% |
| `edit` | 955 | 8.8% |
| `search` | 729 | 6.7% |
| `open` | 335 | 3.1% |
| `verify` | 306 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 52.1% |
| `conventions` | 80 | 17.3% |
| `japanese` | 69 | 14.9% |
| `writing/japanese` | 33 | 7.1% |
| `delivery/pipeline-setup` | 10 | 2.2% |
| `research/web-search` | 10 | 2.2% |
| `engineering/environment` | 7 | 1.5% |
| `engineering/secrets-in-a-check` | 6 | 1.3% |
| `docs/customer-doc` | 3 | 0.6% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## All time

458 sessions.

**Ran to an end without a report:** 96 of 420 sessions whose last run the core recorded as `completed` — 22.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 23 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,291,414,253 tokens** over 519 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.7% of that prompt was served from cache**, over the 517 of 519 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,191,474 | 5,758,740 | 21,812,397 | 73,718,100 | 1,291,414,253 |
| messages per session | 111 | 299 | 571 | 731 | 66,893 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 183 | 40% |
| `engineer` | 155 | 33.8% |
| `atomaton` | 119 | 26% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,913 | 220 | 167 | 2% |
| `read` | 8,018 | 43 | 8 | 0.5% |
| `grep` | 5,985 | 131 | 25 | 2.2% |
| `edit` | 2,861 | 57 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,195 | 102 | 0 | 8.5% |
| `list` | 487 | 7 | 0 | 1.4% |
| `get_issue` | 476 | 14 | 5 | 2.9% |
| `get_issue_comments` | 467 | 0 | 10 | 0% |
| `get_pr` | 463 | 10 | 3 | 2.2% |
| `get_check_runs` | 456 | 18 | 0 | 3.9% |
| `glob` | 392 | 1 | 1 | 0.3% |
| `check_merge_readiness` | 289 | 0 | 0 | 0% |
| `commit_and_push` | 279 | 14 | 0 | 5% |
| `get_branch` | 261 | 0 | 0 | 0% |
| `write` | 256 | 3 | 0 | 1.2% |
| `load_skill` | 253 | 9 | 0 | 3.6% |
| `create_pr` | 242 | 70 | 0 | 28.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 185 | 3 | 0 | 1.6% |
| `search_issues` | 169 | 0 | 3 | 0% |
| `request_close_issue` | 157 | 1 | 0 | 0.6% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_pr_reviews` | 138 | 0 | 0 | 0% |
| `search_code` | 124 | 0 | 0 | 0% |
| `merge_pr` | 109 | 0 | 0 | 0% |
| `list_pr_review_comments` | 97 | 0 | 0 | 0% |
| `list_prs` | 82 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 54 | 20 | 0 | 37% |
| `delegate_readonly` | 47 | 0 | 0 | 0% |
| `create_root_issue` | 44 | 1 | 0 | 2.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `launch_sub_agent` | 34 | 2 | 0 | 5.9% |
| `create_sub_issue` | 33 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `delegate` | 31 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `list_issues` | 20 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_readonly_large` | 14 | 0 | 3 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 2 | 0 | 18.2% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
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
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 8,588 | 78.7% |
| `edit` | 955 | 8.8% |
| `search` | 729 | 6.7% |
| `open` | 335 | 3.1% |
| `verify` | 306 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 52.1% |
| `conventions` | 80 | 17.3% |
| `japanese` | 69 | 14.9% |
| `writing/japanese` | 33 | 7.1% |
| `delivery/pipeline-setup` | 10 | 2.2% |
| `research/web-search` | 10 | 2.2% |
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
