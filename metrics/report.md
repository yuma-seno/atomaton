# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-01.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 386 | 9.1% | 167 | 3,219 | 10 | 12.2 |
| Last 30 days | 780 | 10.4% | 222 | 6,099 | 11 | 16.3 |
| Last year | 1,220 | 8.8% | 236 | 10,246 | 12 | 16.8 |
| All time | 1,220 | 8.8% | 236 | 10,246 | 12 | 16.8 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,113 |
| `failed` | 96 |
| `stopped` | 11 |

## Last 7 days

172 sessions.

**Ran to an end without a report:** 54 of 170 sessions whose last run the core recorded as `completed` — 31.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**244,596,916 tokens** over 166 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 970,227 | 3,293,604 | 8,244,501 | 8,883,240 | 244,596,916 |
| messages per session | 102 | 234 | 294 | 315 | 20,639 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 69 | 40.1% |
| `engineer` | 54 | 31.4% |
| `atomaton` | 48 | 27.9% |
| `designer` | 1 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 3,800 | 93 | 68 | 2.4% |
| `read` | 2,397 | 18 | 0 | 0.8% |
| `grep` | 1,426 | 23 | 5 | 1.6% |
| `edit` | 947 | 26 | 0 | 2.7% |
| `fetch` | 246 | 8 | 0 | 3.3% |
| `load_skill` | 241 | 0 | 0 | 0% |
| `get_check_runs` | 175 | 7 | 0 | 4% |
| `get_pr` | 170 | 1 | 4 | 0.6% |
| `get_issue_comments` | 162 | 0 | 0 | 0% |
| `get_issue` | 160 | 1 | 0 | 0.6% |
| `list` | 159 | 3 | 0 | 1.9% |
| `glob` | 132 | 0 | 0 | 0% |
| `commit_and_push` | 120 | 10 | 0 | 8.3% |
| `check_merge_readiness` | 119 | 0 | 0 | 0% |
| `write` | 102 | 4 | 0 | 3.9% |
| `create_pr` | 101 | 20 | 0 | 19.8% |
| `get_branch` | 86 | 0 | 0 | 0% |
| `get_pr_reviews` | 79 | 0 | 0 | 0% |
| `search_code` | 77 | 0 | 0 | 0% |
| `request_close_issue` | 66 | 0 | 0 | 0% |
| `get_pr_diff` | 62 | 0 | 0 | 0% |
| `merge_pr` | 58 | 0 | 0 | 0% |
| `list_pr_review_comments` | 48 | 0 | 0 | 0% |
| `search_issues` | 42 | 0 | 0 | 0% |
| `search_remote_code` | 30 | 12 | 0 | 40% |
| `list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly` | 26 | 0 | 0 | 0% |
| `create_sub_issue` | 24 | 0 | 0 | 0% |
| `create_root_issue` | 15 | 0 | 0 | 0% |
| `launch_sub_agent` | 14 | 0 | 0 | 0% |
| `delegate_readonly_large` | 11 | 0 | 0 | 0% |
| `delegate` | 8 | 0 | 0 | 0% |
| `merge_base_into_branch` | 8 | 2 | 0 | 25% |
| `list_issues` | 6 | 1 | 0 | 16.7% |
| `delegate_large` | 5 | 0 | 0 | 0% |
| `sync_branch` | 5 | 2 | 0 | 40% |
| `generate` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 2,770 | 72.9% |
| `edit` | 434 | 11.4% |
| `search` | 330 | 8.7% |
| `verify` | 142 | 3.7% |
| `open` | 124 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 128 | 53.1% |
| `japanese` | 109 | 45.2% |
| `on-demand-audit` | 1 | 0.4% |
| `pipeline-setup` | 1 | 0.4% |
| `visual-design` | 1 | 0.4% |
| `web-search` | 1 | 0.4% |

## Last 30 days

304 sessions.

**Ran to an end without a report:** 74 of 295 sessions whose last run the core recorded as `completed` — 25.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**721,050,345 tokens** over 335 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 333 of 335 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,125,200 | 5,067,507 | 17,629,142 | 29,805,044 | 721,050,345 |
| messages per session | 119 | 281 | 400 | 439 | 42,848 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 123 | 40.5% |
| `engineer` | 106 | 34.9% |
| `atomaton` | 73 | 24% |
| `architect` | 1 | 0.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,077 | 192 | 127 | 2.4% |
| `read` | 4,882 | 30 | 0 | 0.6% |
| `grep` | 3,592 | 66 | 18 | 1.8% |
| `edit` | 1,674 | 40 | 0 | 2.4% |
| `fetch` | 862 | 66 | 0 | 7.7% |
| `load_skill` | 340 | 7 | 0 | 2.1% |
| `get_pr` | 317 | 1 | 4 | 0.3% |
| `get_check_runs` | 316 | 10 | 0 | 3.2% |
| `list` | 312 | 5 | 0 | 1.6% |
| `glob` | 283 | 0 | 0 | 0% |
| `get_issue_comments` | 274 | 0 | 0 | 0% |
| `get_issue` | 256 | 2 | 0 | 0.8% |
| `commit_and_push` | 217 | 12 | 0 | 5.5% |
| `check_merge_readiness` | 212 | 0 | 0 | 0% |
| `write` | 195 | 5 | 0 | 2.6% |
| `create_pr` | 182 | 46 | 0 | 25.3% |
| `get_branch` | 156 | 0 | 0 | 0% |
| `get_pr_reviews` | 134 | 0 | 0 | 0% |
| `request_close_issue` | 115 | 0 | 0 | 0% |
| `get_pr_diff` | 114 | 0 | 0 | 0% |
| `search_code` | 105 | 0 | 0 | 0% |
| `merge_pr` | 92 | 0 | 0 | 0% |
| `list_pr_review_comments` | 88 | 0 | 0 | 0% |
| `search_issues` | 68 | 0 | 0 | 0% |
| `search_remote_code` | 55 | 23 | 0 | 41.8% |
| `list_prs` | 51 | 0 | 0 | 0% |
| `create_sub_issue` | 42 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `delegate_readonly` | 34 | 0 | 0 | 0% |
| `create_root_issue` | 27 | 0 | 0 | 0% |
| `launch_sub_agent` | 27 | 0 | 0 | 0% |
| `delegate` | 17 | 0 | 0 | 0% |
| `delegate_readonly_large` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 2 | 0 | 18.2% |
| `delegate_large` | 10 | 0 | 0 | 0% |
| `list_issues` | 10 | 1 | 0 | 10% |
| `sync_branch` | 10 | 6 | 0 | 60% |
| `publish_draft` | 7 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |
| `attach_file` | 2 | 2 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,415 | 79.4% |
| `edit` | 784 | 9.7% |
| `search` | 469 | 5.8% |
| `open` | 244 | 3% |
| `verify` | 165 | 2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 128 | 33.8% |
| `japanese` | 109 | 28.8% |
| `project/conventions` | 88 | 23.2% |
| `writing/japanese` | 33 | 8.7% |
| `research/web-search` | 7 | 1.8% |
| `delivery/pipeline-setup` | 3 | 0.8% |
| `docs/customer-doc` | 3 | 0.8% |
| `engineering/secrets-in-a-check` | 3 | 0.8% |
| `engineering/environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `visual-design` | 1 | 0.3% |
| `web-search` | 1 | 0.3% |

## Last year

495 sessions.

**Ran to an end without a report:** 116 of 480 sessions whose last run the core recorded as `completed` — 24.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,379,042,008 tokens** over 575 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.5% of that prompt was served from cache**, over the 573 of 575 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,187,257 | 5,484,738 | 21,812,397 | 73,718,100 | 1,379,042,008 |
| messages per session | 119 | 292 | 571 | 731 | 74,200 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 204 | 41.2% |
| `engineer` | 161 | 32.5% |
| `atomaton` | 128 | 25.9% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,377 | 265 | 196 | 2.1% |
| `read` | 8,889 | 52 | 8 | 0.6% |
| `grep` | 6,407 | 135 | 26 | 2.1% |
| `edit` | 3,180 | 64 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,307 | 106 | 0 | 8.1% |
| `list` | 551 | 8 | 0 | 1.5% |
| `get_pr` | 535 | 10 | 7 | 1.9% |
| `get_check_runs` | 530 | 20 | 0 | 3.8% |
| `get_issue` | 527 | 15 | 5 | 2.8% |
| `get_issue_comments` | 524 | 0 | 10 | 0% |
| `glob` | 464 | 1 | 1 | 0.2% |
| `load_skill` | 342 | 9 | 0 | 2.6% |
| `check_merge_readiness` | 341 | 0 | 0 | 0% |
| `commit_and_push` | 328 | 20 | 0 | 6.1% |
| `write` | 307 | 6 | 0 | 2% |
| `get_branch` | 299 | 0 | 0 | 0% |
| `create_pr` | 283 | 78 | 0 | 27.6% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 205 | 3 | 0 | 1.5% |
| `request_close_issue` | 178 | 1 | 0 | 0.6% |
| `search_issues` | 176 | 0 | 3 | 0% |
| `get_pr_reviews` | 171 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 129 | 0 | 0 | 0% |
| `search_code` | 129 | 0 | 0 | 0% |
| `list_pr_review_comments` | 117 | 0 | 0 | 0% |
| `list_prs` | 95 | 0 | 0 | 0% |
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
| `list_issues` | 23 | 1 | 0 | 4.3% |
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
| `other` | 9,617 | 77.7% |
| `edit` | 1,107 | 8.9% |
| `search` | 867 | 7% |
| `open` | 397 | 3.2% |
| `verify` | 389 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 43.7% |
| `conventions` | 128 | 23.2% |
| `japanese` | 109 | 19.7% |
| `writing/japanese` | 33 | 6% |
| `delivery/pipeline-setup` | 10 | 1.8% |
| `research/web-search` | 10 | 1.8% |
| `engineering/environment` | 7 | 1.3% |
| `engineering/secrets-in-a-check` | 6 | 1.1% |
| `docs/customer-doc` | 3 | 0.5% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## All time

519 sessions.

**Ran to an end without a report:** 116 of 480 sessions whose last run the core recorded as `completed` — 24.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 24 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,379,042,008 tokens** over 575 runs that reported them, **97.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.5% of that prompt was served from cache**, over the 573 of 575 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,187,257 | 5,484,738 | 21,812,397 | 73,718,100 | 1,379,042,008 |
| messages per session | 111 | 292 | 557 | 731 | 74,342 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 210 | 40.5% |
| `engineer` | 174 | 33.5% |
| `atomaton` | 133 | 25.6% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,377 | 265 | 196 | 2.1% |
| `read` | 8,889 | 52 | 8 | 0.6% |
| `grep` | 6,407 | 135 | 26 | 2.1% |
| `edit` | 3,180 | 64 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,307 | 106 | 0 | 8.1% |
| `list` | 551 | 8 | 0 | 1.5% |
| `get_pr` | 535 | 10 | 7 | 1.9% |
| `get_check_runs` | 530 | 20 | 0 | 3.8% |
| `get_issue` | 527 | 15 | 5 | 2.8% |
| `get_issue_comments` | 524 | 0 | 10 | 0% |
| `glob` | 464 | 1 | 1 | 0.2% |
| `load_skill` | 342 | 9 | 0 | 2.6% |
| `check_merge_readiness` | 341 | 0 | 0 | 0% |
| `commit_and_push` | 328 | 20 | 0 | 6.1% |
| `write` | 307 | 6 | 0 | 2% |
| `get_branch` | 299 | 0 | 0 | 0% |
| `create_pr` | 283 | 78 | 0 | 27.6% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 205 | 3 | 0 | 1.5% |
| `request_close_issue` | 178 | 1 | 0 | 0.6% |
| `search_issues` | 176 | 0 | 3 | 0% |
| `get_pr_reviews` | 171 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 129 | 0 | 0 | 0% |
| `search_code` | 129 | 0 | 0 | 0% |
| `list_pr_review_comments` | 117 | 0 | 0 | 0% |
| `list_prs` | 95 | 0 | 0 | 0% |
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
| `list_issues` | 23 | 1 | 0 | 4.3% |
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
| `other` | 9,617 | 77.7% |
| `edit` | 1,107 | 8.9% |
| `search` | 867 | 7% |
| `open` | 397 | 3.2% |
| `verify` | 389 | 3.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 43.7% |
| `conventions` | 128 | 23.2% |
| `japanese` | 109 | 19.7% |
| `writing/japanese` | 33 | 6% |
| `delivery/pipeline-setup` | 10 | 1.8% |
| `research/web-search` | 10 | 1.8% |
| `engineering/environment` | 7 | 1.3% |
| `engineering/secrets-in-a-check` | 6 | 1.1% |
| `docs/customer-doc` | 3 | 0.5% |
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
