# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-02.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 563 | 7.5% | 212 | 3,219 | 14 | 12.3 |
| Last 30 days | 957 | 9.2% | 241 | 6,099 | 12 | 15.3 |
| Last year | 1,397 | 8.2% | 247 | 10,246 | 14 | 16.1 |
| All time | 1,397 | 8.2% | 247 | 10,246 | 14 | 16.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,283 |
| `failed` | 101 |
| `stopped` | 11 |
| `context_limit` | 2 |

## Last 7 days

276 sessions.

**Ran to an end without a report:** 96 of 270 sessions whose last run the core recorded as `completed` — 35.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**430,035,050 tokens** over 238 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.2% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,179,634 | 4,154,222 | 9,186,465 | 12,578,255 | 430,035,050 |
| messages per session | 111 | 238 | 343 | 395 | 35,175 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 96 | 34.8% |
| `reviewer` | 95 | 34.4% |
| `atomaton` | 84 | 30.4% |
| `designer` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,796 | 150 | 110 | 2.2% |
| `read` | 4,301 | 37 | 3 | 0.9% |
| `grep` | 2,221 | 41 | 6 | 1.8% |
| `edit` | 1,488 | 33 | 0 | 2.2% |
| `fetch` | 393 | 24 | 0 | 6.1% |
| `load_skill` | 372 | 0 | 0 | 0% |
| `list` | 269 | 3 | 0 | 1.1% |
| `get_issue_comments` | 267 | 1 | 0 | 0.4% |
| `get_issue` | 257 | 1 | 0 | 0.4% |
| `get_pr` | 237 | 1 | 0 | 0.4% |
| `get_check_runs` | 229 | 9 | 0 | 3.9% |
| `glob` | 200 | 0 | 0 | 0% |
| `commit_and_push` | 187 | 15 | 0 | 8% |
| `write` | 187 | 4 | 0 | 2.1% |
| `check_merge_readiness` | 168 | 0 | 0 | 0% |
| `create_pr` | 150 | 22 | 0 | 14.7% |
| `get_branch` | 122 | 0 | 0 | 0% |
| `search_issues` | 110 | 0 | 0 | 0% |
| `get_pr_reviews` | 109 | 0 | 0 | 0% |
| `search_code` | 91 | 0 | 1 | 0% |
| `get_pr_diff` | 90 | 0 | 0 | 0% |
| `request_close_issue` | 86 | 1 | 0 | 1.2% |
| `merge_pr` | 73 | 0 | 0 | 0% |
| `list_pr_review_comments` | 61 | 0 | 0 | 0% |
| `search_remote_code` | 51 | 18 | 0 | 35.3% |
| `list_prs` | 41 | 0 | 1 | 0% |
| `create_sub_issue` | 37 | 2 | 0 | 5.4% |
| `delegate_readonly` | 31 | 0 | 0 | 0% |
| `create_root_issue` | 23 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `launch_sub_agent` | 20 | 0 | 0 | 0% |
| `merge_base_into_branch` | 15 | 2 | 0 | 13.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate` | 13 | 1 | 0 | 7.7% |
| `delegate_readonly_large` | 12 | 0 | 0 | 0% |
| `list_issues` | 10 | 1 | 0 | 10% |
| `delegate_large` | 9 | 1 | 0 | 11.1% |
| `sync_branch` | 9 | 2 | 0 | 22.2% |
| `update_pr` | 8 | 1 | 0 | 12.5% |
| `publish_draft` | 5 | 3 | 0 | 60% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,107 | 75.1% |
| `edit` | 657 | 9.7% |
| `search` | 609 | 9% |
| `open` | 260 | 3.8% |
| `verify` | 163 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 201 | 54% |
| `japanese` | 160 | 43% |
| `web-search` | 6 | 1.6% |
| `environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `vector-design` | 1 | 0.3% |
| `visual-design` | 1 | 0.3% |

## Last 30 days

408 sessions.

**Ran to an end without a report:** 116 of 395 sessions whose last run the core recorded as `completed` — 29.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**906,488,479 tokens** over 407 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.7% of that prompt was served from cache**, over the 405 of 407 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,224,669 | 5,175,119 | 13,863,651 | 29,805,044 | 906,488,479 |
| messages per session | 116 | 273 | 395 | 439 | 57,384 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 149 | 36.5% |
| `engineer` | 148 | 36.3% |
| `atomaton` | 109 | 26.7% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,073 | 249 | 169 | 2.2% |
| `read` | 6,786 | 49 | 3 | 0.7% |
| `grep` | 4,387 | 84 | 19 | 1.9% |
| `edit` | 2,215 | 47 | 0 | 2.1% |
| `fetch` | 1,009 | 82 | 0 | 8.1% |
| `load_skill` | 471 | 7 | 0 | 1.5% |
| `list` | 422 | 5 | 0 | 1.2% |
| `get_pr` | 384 | 1 | 0 | 0.3% |
| `get_issue_comments` | 379 | 1 | 0 | 0.3% |
| `get_check_runs` | 370 | 12 | 0 | 3.2% |
| `get_issue` | 353 | 2 | 0 | 0.6% |
| `glob` | 351 | 0 | 0 | 0% |
| `commit_and_push` | 284 | 17 | 0 | 6% |
| `write` | 280 | 5 | 0 | 1.8% |
| `check_merge_readiness` | 261 | 0 | 0 | 0% |
| `create_pr` | 231 | 48 | 0 | 20.8% |
| `get_branch` | 192 | 0 | 0 | 0% |
| `get_pr_reviews` | 164 | 0 | 0 | 0% |
| `get_pr_diff` | 142 | 0 | 0 | 0% |
| `search_issues` | 136 | 0 | 0 | 0% |
| `request_close_issue` | 135 | 1 | 0 | 0.7% |
| `search_code` | 119 | 0 | 1 | 0% |
| `merge_pr` | 107 | 0 | 0 | 0% |
| `list_pr_review_comments` | 101 | 0 | 0 | 0% |
| `search_remote_code` | 76 | 29 | 0 | 38.2% |
| `list_prs` | 65 | 0 | 1 | 0% |
| `create_sub_issue` | 55 | 2 | 0 | 3.6% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `delegate_readonly` | 39 | 0 | 0 | 0% |
| `create_root_issue` | 35 | 0 | 0 | 0% |
| `launch_sub_agent` | 33 | 0 | 0 | 0% |
| `delegate` | 22 | 1 | 0 | 4.5% |
| `render` | 21 | 0 | 0 | 0% |
| `merge_base_into_branch` | 18 | 2 | 0 | 11.1% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate_large` | 14 | 1 | 0 | 7.1% |
| `list_issues` | 14 | 1 | 0 | 7.1% |
| `sync_branch` | 14 | 6 | 0 | 42.9% |
| `delegate_readonly_large` | 12 | 0 | 0 | 0% |
| `publish_draft` | 12 | 3 | 0 | 25% |
| `update_pr` | 8 | 1 | 0 | 12.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 8,752 | 79% |
| `edit` | 1,007 | 9.1% |
| `search` | 748 | 6.8% |
| `open` | 380 | 3.4% |
| `verify` | 186 | 1.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 201 | 39.4% |
| `japanese` | 160 | 31.4% |
| `project/conventions` | 88 | 17.3% |
| `writing/japanese` | 33 | 6.5% |
| `research/web-search` | 7 | 1.4% |
| `web-search` | 6 | 1.2% |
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

599 sessions.

**Ran to an end without a report:** 158 of 580 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,564,480,142 tokens** over 647 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 645 of 647 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,239,058 | 5,490,451 | 20,308,488 | 73,718,100 | 1,564,480,142 |
| messages per session | 117 | 289 | 557 | 731 | 88,736 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 230 | 38.4% |
| `engineer` | 203 | 33.9% |
| `atomaton` | 164 | 27.4% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 15,373 | 322 | 233 | 2.1% |
| `read` | 10,793 | 71 | 3 | 0.7% |
| `grep` | 7,202 | 153 | 26 | 2.1% |
| `edit` | 3,721 | 71 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,454 | 122 | 0 | 8.4% |
| `list` | 661 | 8 | 0 | 1.2% |
| `get_issue_comments` | 629 | 1 | 10 | 0.2% |
| `get_issue` | 624 | 15 | 5 | 2.4% |
| `get_pr` | 602 | 10 | 0 | 1.7% |
| `get_check_runs` | 584 | 22 | 0 | 3.8% |
| `glob` | 532 | 1 | 1 | 0.2% |
| `load_skill` | 473 | 9 | 0 | 1.9% |
| `commit_and_push` | 395 | 25 | 0 | 6.3% |
| `write` | 392 | 6 | 0 | 1.5% |
| `check_merge_readiness` | 390 | 0 | 0 | 0% |
| `get_branch` | 335 | 0 | 0 | 0% |
| `create_pr` | 332 | 80 | 0 | 24.1% |
| `search_issues` | 244 | 0 | 3 | 0% |
| `get_pr_diff` | 233 | 3 | 0 | 1.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_reviews` | 201 | 0 | 0 | 0% |
| `request_close_issue` | 198 | 2 | 0 | 1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 144 | 0 | 0 | 0% |
| `search_code` | 143 | 0 | 1 | 0% |
| `list_pr_review_comments` | 130 | 0 | 0 | 0% |
| `list_prs` | 109 | 0 | 1 | 0% |
| `search_remote_code` | 99 | 35 | 0 | 35.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 60 | 0 | 0 | 0% |
| `create_sub_issue` | 59 | 2 | 0 | 3.4% |
| `create_root_issue` | 58 | 1 | 0 | 1.7% |
| `launch_sub_agent` | 46 | 2 | 0 | 4.3% |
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
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `publish_draft` | 14 | 3 | 0 | 21.4% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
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
| `other` | 11,954 | 77.8% |
| `edit` | 1,330 | 8.7% |
| `search` | 1,146 | 7.5% |
| `open` | 533 | 3.5% |
| `verify` | 410 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 35.3% |
| `conventions` | 201 | 29.4% |
| `japanese` | 160 | 23.4% |
| `writing/japanese` | 33 | 4.8% |
| `delivery/pipeline-setup` | 10 | 1.5% |
| `research/web-search` | 10 | 1.5% |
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

628 sessions.

**Ran to an end without a report:** 158 of 580 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 29 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,564,480,142 tokens** over 647 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 645 of 647 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,239,058 | 5,490,451 | 20,308,488 | 73,718,100 | 1,564,480,142 |
| messages per session | 111 | 284 | 528 | 731 | 88,897 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 236 | 37.6% |
| `engineer` | 221 | 35.2% |
| `atomaton` | 169 | 26.9% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 15,373 | 322 | 233 | 2.1% |
| `read` | 10,793 | 71 | 3 | 0.7% |
| `grep` | 7,202 | 153 | 26 | 2.1% |
| `edit` | 3,721 | 71 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,454 | 122 | 0 | 8.4% |
| `list` | 661 | 8 | 0 | 1.2% |
| `get_issue_comments` | 629 | 1 | 10 | 0.2% |
| `get_issue` | 624 | 15 | 5 | 2.4% |
| `get_pr` | 602 | 10 | 0 | 1.7% |
| `get_check_runs` | 584 | 22 | 0 | 3.8% |
| `glob` | 532 | 1 | 1 | 0.2% |
| `load_skill` | 473 | 9 | 0 | 1.9% |
| `commit_and_push` | 395 | 25 | 0 | 6.3% |
| `write` | 392 | 6 | 0 | 1.5% |
| `check_merge_readiness` | 390 | 0 | 0 | 0% |
| `get_branch` | 335 | 0 | 0 | 0% |
| `create_pr` | 332 | 80 | 0 | 24.1% |
| `search_issues` | 244 | 0 | 3 | 0% |
| `get_pr_diff` | 233 | 3 | 0 | 1.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_reviews` | 201 | 0 | 0 | 0% |
| `request_close_issue` | 198 | 2 | 0 | 1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 144 | 0 | 0 | 0% |
| `search_code` | 143 | 0 | 1 | 0% |
| `list_pr_review_comments` | 130 | 0 | 0 | 0% |
| `list_prs` | 109 | 0 | 1 | 0% |
| `search_remote_code` | 99 | 35 | 0 | 35.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 60 | 0 | 0 | 0% |
| `create_sub_issue` | 59 | 2 | 0 | 3.4% |
| `create_root_issue` | 58 | 1 | 0 | 1.7% |
| `launch_sub_agent` | 46 | 2 | 0 | 4.3% |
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
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `publish_draft` | 14 | 3 | 0 | 21.4% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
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
| `other` | 11,954 | 77.8% |
| `edit` | 1,330 | 8.7% |
| `search` | 1,146 | 7.5% |
| `open` | 533 | 3.5% |
| `verify` | 410 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 35.3% |
| `conventions` | 201 | 29.4% |
| `japanese` | 160 | 23.4% |
| `writing/japanese` | 33 | 4.8% |
| `delivery/pipeline-setup` | 10 | 1.5% |
| `research/web-search` | 10 | 1.5% |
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
