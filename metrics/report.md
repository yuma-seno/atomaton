# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-02.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 578 | 7.3% | 227 | 4,475 | 14 | 12.4 |
| Last 30 days | 972 | 9.1% | 244 | 6,099 | 13 | 15.5 |
| Last year | 1,412 | 8.1% | 249 | 10,246 | 14 | 16.3 |
| All time | 1,412 | 8.1% | 249 | 10,246 | 14 | 16.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,298 |
| `failed` | 101 |
| `stopped` | 11 |
| `context_limit` | 2 |

## Last 7 days

287 sessions.

**Ran to an end without a report:** 99 of 281 sessions whose last run the core recorded as `completed` — 35.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**451,820,942 tokens** over 246 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.5% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,184,652 | 4,200,006 | 9,186,465 | 12,578,255 | 451,820,942 |
| messages per session | 109 | 237 | 343 | 395 | 36,442 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 101 | 35.2% |
| `engineer` | 98 | 34.1% |
| `atomaton` | 87 | 30.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,020 | 159 | 113 | 2.3% |
| `read` | 4,504 | 39 | 3 | 0.9% |
| `grep` | 2,343 | 43 | 6 | 1.8% |
| `edit` | 1,511 | 34 | 0 | 2.3% |
| `fetch` | 394 | 24 | 0 | 6.1% |
| `load_skill` | 386 | 0 | 0 | 0% |
| `list` | 284 | 3 | 0 | 1.1% |
| `get_issue_comments` | 276 | 1 | 0 | 0.4% |
| `get_issue` | 263 | 1 | 0 | 0.4% |
| `get_pr` | 246 | 1 | 0 | 0.4% |
| `get_check_runs` | 237 | 9 | 0 | 3.8% |
| `glob` | 214 | 0 | 0 | 0% |
| `write` | 195 | 4 | 0 | 2.1% |
| `commit_and_push` | 192 | 15 | 0 | 7.8% |
| `check_merge_readiness` | 173 | 0 | 0 | 0% |
| `create_pr` | 154 | 22 | 0 | 14.3% |
| `get_branch` | 131 | 0 | 0 | 0% |
| `get_pr_reviews` | 115 | 0 | 0 | 0% |
| `search_issues` | 113 | 0 | 0 | 0% |
| `get_pr_diff` | 94 | 0 | 0 | 0% |
| `search_code` | 91 | 0 | 1 | 0% |
| `request_close_issue` | 89 | 1 | 0 | 1.1% |
| `merge_pr` | 77 | 0 | 0 | 0% |
| `list_pr_review_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 51 | 18 | 0 | 35.3% |
| `list_prs` | 41 | 0 | 1 | 0% |
| `create_sub_issue` | 38 | 2 | 0 | 5.3% |
| `delegate_readonly` | 32 | 0 | 0 | 0% |
| `create_root_issue` | 24 | 0 | 0 | 0% |
| `launch_sub_agent` | 21 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `merge_base_into_branch` | 15 | 2 | 0 | 13.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate` | 13 | 1 | 0 | 7.7% |
| `delegate_readonly_large` | 12 | 0 | 0 | 0% |
| `list_issues` | 10 | 1 | 0 | 10% |
| `delegate_large` | 9 | 1 | 0 | 11.1% |
| `sync_branch` | 9 | 2 | 0 | 22.2% |
| `update_pr` | 9 | 1 | 0 | 11.1% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,288 | 75.3% |
| `edit` | 681 | 9.7% |
| `search` | 621 | 8.8% |
| `open` | 260 | 3.7% |
| `verify` | 170 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 208 | 53.9% |
| `japanese` | 167 | 43.3% |
| `web-search` | 6 | 1.6% |
| `environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `vector-design` | 1 | 0.3% |
| `visual-design` | 1 | 0.3% |

## Last 30 days

419 sessions.

**Ran to an end without a report:** 119 of 406 sessions whose last run the core recorded as `completed` — 29.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**928,274,371 tokens** over 415 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the 413 of 415 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,239,058 | 5,175,119 | 13,863,651 | 29,805,044 | 928,274,371 |
| messages per session | 115 | 269 | 395 | 439 | 58,651 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 155 | 37% |
| `engineer` | 150 | 35.8% |
| `atomaton` | 112 | 26.7% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,297 | 258 | 172 | 2.3% |
| `read` | 6,989 | 51 | 3 | 0.7% |
| `grep` | 4,509 | 86 | 19 | 1.9% |
| `edit` | 2,238 | 48 | 0 | 2.1% |
| `fetch` | 1,010 | 82 | 0 | 8.1% |
| `load_skill` | 485 | 7 | 0 | 1.4% |
| `list` | 437 | 5 | 0 | 1.1% |
| `get_pr` | 393 | 1 | 0 | 0.3% |
| `get_issue_comments` | 388 | 1 | 0 | 0.3% |
| `get_check_runs` | 378 | 12 | 0 | 3.2% |
| `glob` | 365 | 0 | 0 | 0% |
| `get_issue` | 359 | 2 | 0 | 0.6% |
| `commit_and_push` | 289 | 17 | 0 | 5.9% |
| `write` | 288 | 5 | 0 | 1.7% |
| `check_merge_readiness` | 266 | 0 | 0 | 0% |
| `create_pr` | 235 | 48 | 0 | 20.4% |
| `get_branch` | 201 | 0 | 0 | 0% |
| `get_pr_reviews` | 170 | 0 | 0 | 0% |
| `get_pr_diff` | 146 | 0 | 0 | 0% |
| `search_issues` | 139 | 0 | 0 | 0% |
| `request_close_issue` | 138 | 1 | 0 | 0.7% |
| `search_code` | 119 | 0 | 1 | 0% |
| `merge_pr` | 111 | 0 | 0 | 0% |
| `list_pr_review_comments` | 104 | 0 | 0 | 0% |
| `search_remote_code` | 76 | 29 | 0 | 38.2% |
| `list_prs` | 65 | 0 | 1 | 0% |
| `create_sub_issue` | 56 | 2 | 0 | 3.6% |
| `delegate_readonly` | 40 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `create_root_issue` | 36 | 0 | 0 | 0% |
| `launch_sub_agent` | 34 | 0 | 0 | 0% |
| `delegate` | 22 | 1 | 0 | 4.5% |
| `render` | 21 | 0 | 0 | 0% |
| `merge_base_into_branch` | 18 | 2 | 0 | 11.1% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `publish_draft` | 15 | 5 | 0 | 33.3% |
| `delegate_large` | 14 | 1 | 0 | 7.1% |
| `list_issues` | 14 | 1 | 0 | 7.1% |
| `sync_branch` | 14 | 6 | 0 | 42.9% |
| `delegate_readonly_large` | 12 | 0 | 0 | 0% |
| `update_pr` | 9 | 1 | 0 | 11.1% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 8,933 | 79.1% |
| `edit` | 1,031 | 9.1% |
| `search` | 760 | 6.7% |
| `open` | 380 | 3.4% |
| `verify` | 193 | 1.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 208 | 39.7% |
| `japanese` | 167 | 31.9% |
| `project/conventions` | 88 | 16.8% |
| `writing/japanese` | 33 | 6.3% |
| `research/web-search` | 7 | 1.3% |
| `web-search` | 6 | 1.1% |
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

610 sessions.

**Ran to an end without a report:** 161 of 591 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,586,266,034 tokens** over 655 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 653 of 655 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,560 | 5,490,451 | 20,308,488 | 73,718,100 | 1,586,266,034 |
| messages per session | 115 | 288 | 528 | 731 | 90,003 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 236 | 38.7% |
| `engineer` | 205 | 33.6% |
| `atomaton` | 167 | 27.4% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 15,597 | 331 | 236 | 2.1% |
| `read` | 10,996 | 73 | 3 | 0.7% |
| `grep` | 7,324 | 155 | 26 | 2.1% |
| `edit` | 3,744 | 72 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,455 | 122 | 0 | 8.4% |
| `list` | 676 | 8 | 0 | 1.2% |
| `get_issue_comments` | 638 | 1 | 10 | 0.2% |
| `get_issue` | 630 | 15 | 5 | 2.4% |
| `get_pr` | 611 | 10 | 0 | 1.6% |
| `get_check_runs` | 592 | 22 | 0 | 3.7% |
| `glob` | 546 | 1 | 1 | 0.2% |
| `load_skill` | 487 | 9 | 0 | 1.8% |
| `commit_and_push` | 400 | 25 | 0 | 6.3% |
| `write` | 400 | 6 | 0 | 1.5% |
| `check_merge_readiness` | 395 | 0 | 0 | 0% |
| `get_branch` | 344 | 0 | 0 | 0% |
| `create_pr` | 336 | 80 | 0 | 23.8% |
| `search_issues` | 247 | 0 | 3 | 0% |
| `get_pr_diff` | 237 | 3 | 0 | 1.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_reviews` | 207 | 0 | 0 | 0% |
| `request_close_issue` | 201 | 2 | 0 | 1% |
| `merge_pr` | 148 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 143 | 0 | 1 | 0% |
| `list_pr_review_comments` | 133 | 0 | 0 | 0% |
| `list_prs` | 109 | 0 | 1 | 0% |
| `search_remote_code` | 99 | 35 | 0 | 35.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 61 | 0 | 0 | 0% |
| `create_sub_issue` | 60 | 2 | 0 | 3.3% |
| `create_root_issue` | 59 | 1 | 0 | 1.7% |
| `launch_sub_agent` | 47 | 2 | 0 | 4.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate` | 42 | 1 | 0 | 2.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `list_issues` | 27 | 1 | 0 | 3.7% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `render` | 21 | 0 | 0 | 0% |
| `merge_base_into_branch` | 20 | 2 | 0 | 10% |
| `delegate_readonly_large` | 19 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `delegate_large` | 17 | 1 | 0 | 5.9% |
| `publish_draft` | 17 | 5 | 0 | 29.4% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `update_pr` | 9 | 1 | 0 | 11.1% |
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
| `other` | 12,135 | 77.8% |
| `edit` | 1,354 | 8.7% |
| `search` | 1,158 | 7.4% |
| `open` | 533 | 3.4% |
| `verify` | 417 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 34.6% |
| `conventions` | 208 | 29.8% |
| `japanese` | 167 | 24% |
| `writing/japanese` | 33 | 4.7% |
| `delivery/pipeline-setup` | 10 | 1.4% |
| `research/web-search` | 10 | 1.4% |
| `engineering/environment` | 7 | 1% |
| `engineering/secrets-in-a-check` | 6 | 0.9% |
| `web-search` | 6 | 0.9% |
| `docs/customer-doc` | 3 | 0.4% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `pipeline-setup` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

641 sessions.

**Ran to an end without a report:** 161 of 591 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 31 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,586,266,034 tokens** over 655 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 653 of 655 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,560 | 5,490,451 | 20,308,488 | 73,718,100 | 1,586,266,034 |
| messages per session | 111 | 281 | 528 | 731 | 90,171 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 243 | 37.9% |
| `engineer` | 224 | 34.9% |
| `atomaton` | 172 | 26.8% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 15,597 | 331 | 236 | 2.1% |
| `read` | 10,996 | 73 | 3 | 0.7% |
| `grep` | 7,324 | 155 | 26 | 2.1% |
| `edit` | 3,744 | 72 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,455 | 122 | 0 | 8.4% |
| `list` | 676 | 8 | 0 | 1.2% |
| `get_issue_comments` | 638 | 1 | 10 | 0.2% |
| `get_issue` | 630 | 15 | 5 | 2.4% |
| `get_pr` | 611 | 10 | 0 | 1.6% |
| `get_check_runs` | 592 | 22 | 0 | 3.7% |
| `glob` | 546 | 1 | 1 | 0.2% |
| `load_skill` | 487 | 9 | 0 | 1.8% |
| `commit_and_push` | 400 | 25 | 0 | 6.3% |
| `write` | 400 | 6 | 0 | 1.5% |
| `check_merge_readiness` | 395 | 0 | 0 | 0% |
| `get_branch` | 344 | 0 | 0 | 0% |
| `create_pr` | 336 | 80 | 0 | 23.8% |
| `search_issues` | 247 | 0 | 3 | 0% |
| `get_pr_diff` | 237 | 3 | 0 | 1.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_reviews` | 207 | 0 | 0 | 0% |
| `request_close_issue` | 201 | 2 | 0 | 1% |
| `merge_pr` | 148 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 143 | 0 | 1 | 0% |
| `list_pr_review_comments` | 133 | 0 | 0 | 0% |
| `list_prs` | 109 | 0 | 1 | 0% |
| `search_remote_code` | 99 | 35 | 0 | 35.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 61 | 0 | 0 | 0% |
| `create_sub_issue` | 60 | 2 | 0 | 3.3% |
| `create_root_issue` | 59 | 1 | 0 | 1.7% |
| `launch_sub_agent` | 47 | 2 | 0 | 4.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate` | 42 | 1 | 0 | 2.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `list_issues` | 27 | 1 | 0 | 3.7% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `render` | 21 | 0 | 0 | 0% |
| `merge_base_into_branch` | 20 | 2 | 0 | 10% |
| `delegate_readonly_large` | 19 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `delegate_large` | 17 | 1 | 0 | 5.9% |
| `publish_draft` | 17 | 5 | 0 | 29.4% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `update_pr` | 9 | 1 | 0 | 11.1% |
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
| `other` | 12,135 | 77.8% |
| `edit` | 1,354 | 8.7% |
| `search` | 1,158 | 7.4% |
| `open` | 533 | 3.4% |
| `verify` | 417 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 34.6% |
| `conventions` | 208 | 29.8% |
| `japanese` | 167 | 24% |
| `writing/japanese` | 33 | 4.7% |
| `delivery/pipeline-setup` | 10 | 1.4% |
| `research/web-search` | 10 | 1.4% |
| `engineering/environment` | 7 | 1% |
| `engineering/secrets-in-a-check` | 6 | 0.9% |
| `web-search` | 6 | 0.9% |
| `docs/customer-doc` | 3 | 0.4% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `pipeline-setup` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-02 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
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
