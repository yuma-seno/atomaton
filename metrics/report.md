# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-03.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 631 | 6.5% | 220 | 4,475 | 15 | 12.3 |
| Last 30 days | 1,030 | 8.7% | 240 | 6,099 | 13 | 15.1 |
| Last year | 1,476 | 7.9% | 247 | 10,246 | 14 | 15.8 |
| All time | 1,476 | 7.9% | 247 | 10,246 | 14 | 15.8 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,360 |
| `failed` | 102 |
| `stopped` | 12 |
| `context_limit` | 2 |

## Last 7 days

325 sessions.

**Ran to an end without a report:** 105 of 320 sessions whose last run the core recorded as `completed` — 32.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**500,452,506 tokens** over 277 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,184,652 | 3,832,760 | 9,186,465 | 12,578,255 | 500,452,506 |
| messages per session | 103 | 230 | 315 | 395 | 40,112 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 127 | 39.1% |
| `engineer` | 104 | 32% |
| `atomaton` | 93 | 28.6% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,403 | 167 | 122 | 2.3% |
| `read` | 5,157 | 45 | 6 | 0.9% |
| `grep` | 2,721 | 45 | 9 | 1.7% |
| `edit` | 1,582 | 36 | 0 | 2.3% |
| `fetch` | 494 | 27 | 0 | 5.5% |
| `load_skill` | 447 | 0 | 0 | 0% |
| `list` | 338 | 3 | 0 | 0.9% |
| `get_issue_comments` | 311 | 1 | 1 | 0.3% |
| `get_issue` | 287 | 1 | 0 | 0.3% |
| `get_pr` | 287 | 1 | 1 | 0.3% |
| `get_check_runs` | 285 | 13 | 0 | 4.6% |
| `glob` | 244 | 0 | 0 | 0% |
| `write` | 208 | 4 | 0 | 1.9% |
| `commit_and_push` | 205 | 16 | 0 | 7.8% |
| `check_merge_readiness` | 200 | 0 | 0 | 0% |
| `create_pr` | 166 | 23 | 0 | 13.9% |
| `get_branch` | 158 | 0 | 0 | 0% |
| `get_pr_reviews` | 141 | 0 | 0 | 0% |
| `search_issues` | 119 | 0 | 0 | 0% |
| `get_pr_diff` | 108 | 0 | 0 | 0% |
| `request_close_issue` | 102 | 1 | 0 | 1% |
| `merge_pr` | 94 | 0 | 0 | 0% |
| `search_code` | 93 | 0 | 1 | 0% |
| `list_pr_review_comments` | 80 | 0 | 0 | 0% |
| `search_remote_code` | 54 | 20 | 0 | 37% |
| `list_prs` | 44 | 0 | 1 | 0% |
| `create_sub_issue` | 40 | 2 | 0 | 5% |
| `delegate_readonly` | 34 | 0 | 0 | 0% |
| `create_root_issue` | 23 | 0 | 0 | 0% |
| `launch_sub_agent` | 23 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 15 | 1 | 0 | 6.7% |
| `merge_base_into_branch` | 15 | 2 | 0 | 13.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `list_issues` | 11 | 1 | 0 | 9.1% |
| `delegate_large` | 9 | 1 | 0 | 11.1% |
| `sync_branch` | 9 | 2 | 0 | 22.2% |
| `update_pr` | 9 | 1 | 0 | 11.1% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,621 | 75.9% |
| `edit` | 705 | 9.5% |
| `search` | 632 | 8.5% |
| `open` | 266 | 3.6% |
| `verify` | 179 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 238 | 53.2% |
| `japanese` | 195 | 43.6% |
| `web-search` | 7 | 1.6% |
| `pipeline-setup` | 2 | 0.4% |
| `environment` | 1 | 0.2% |
| `invariant-shape` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

459 sessions.

**Ran to an end without a report:** 125 of 447 sessions whose last run the core recorded as `completed` — 28%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**980,112,802 tokens** over 446 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 444 of 446 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,645 | 4,889,268 | 13,863,651 | 29,805,044 | 980,112,802 |
| messages per session | 111 | 266 | 395 | 439 | 62,523 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 182 | 39.7% |
| `engineer` | 157 | 34.2% |
| `atomaton` | 118 | 25.7% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,700 | 266 | 181 | 2.3% |
| `read` | 7,684 | 57 | 6 | 0.7% |
| `grep` | 4,902 | 88 | 22 | 1.8% |
| `edit` | 2,320 | 50 | 0 | 2.2% |
| `fetch` | 1,120 | 86 | 0 | 7.7% |
| `load_skill` | 548 | 7 | 0 | 1.3% |
| `list` | 491 | 5 | 0 | 1% |
| `get_pr` | 435 | 1 | 1 | 0.2% |
| `get_check_runs` | 426 | 16 | 0 | 3.8% |
| `get_issue_comments` | 423 | 1 | 1 | 0.2% |
| `glob` | 396 | 0 | 0 | 0% |
| `get_issue` | 383 | 2 | 0 | 0.5% |
| `commit_and_push` | 303 | 18 | 0 | 5.9% |
| `write` | 301 | 5 | 0 | 1.7% |
| `check_merge_readiness` | 294 | 0 | 0 | 0% |
| `create_pr` | 249 | 50 | 0 | 20.1% |
| `get_branch` | 228 | 0 | 0 | 0% |
| `get_pr_reviews` | 197 | 0 | 0 | 0% |
| `get_pr_diff` | 161 | 0 | 0 | 0% |
| `request_close_issue` | 152 | 1 | 0 | 0.7% |
| `search_issues` | 145 | 0 | 0 | 0% |
| `merge_pr` | 129 | 0 | 0 | 0% |
| `search_code` | 121 | 0 | 1 | 0% |
| `list_pr_review_comments` | 120 | 0 | 0 | 0% |
| `search_remote_code` | 79 | 31 | 0 | 39.2% |
| `list_prs` | 68 | 0 | 1 | 0% |
| `create_sub_issue` | 58 | 2 | 0 | 3.4% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `create_root_issue` | 36 | 0 | 0 | 0% |
| `launch_sub_agent` | 36 | 0 | 0 | 0% |
| `delegate` | 24 | 1 | 0 | 4.2% |
| `render` | 21 | 0 | 0 | 0% |
| `merge_base_into_branch` | 18 | 2 | 0 | 11.1% |
| `list_issues` | 15 | 1 | 0 | 6.7% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `publish_draft` | 15 | 5 | 0 | 33.3% |
| `delegate_large` | 14 | 1 | 0 | 7.1% |
| `sync_branch` | 14 | 6 | 0 | 42.9% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `update_pr` | 9 | 1 | 0 | 11.1% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 9,286 | 79.4% |
| `edit` | 1,055 | 9% |
| `search` | 771 | 6.6% |
| `open` | 386 | 3.3% |
| `verify` | 202 | 1.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 240 | 40.9% |
| `japanese` | 195 | 33.2% |
| `project/conventions` | 88 | 15% |
| `writing/japanese` | 33 | 5.6% |
| `research/web-search` | 7 | 1.2% |
| `web-search` | 7 | 1.2% |
| `delivery/pipeline-setup` | 3 | 0.5% |
| `docs/customer-doc` | 3 | 0.5% |
| `engineering/secrets-in-a-check` | 3 | 0.5% |
| `pipeline-setup` | 2 | 0.3% |
| `engineering/environment` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `invariant-shape` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last year

650 sessions.

**Ran to an end without a report:** 167 of 632 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,638,579,883 tokens** over 688 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 686 of 688 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,645 | 5,246,133 | 20,308,488 | 73,718,100 | 1,638,579,883 |
| messages per session | 112 | 281 | 528 | 731 | 93,875 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 263 | 40.5% |
| `engineer` | 212 | 32.6% |
| `atomaton` | 173 | 26.6% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 16,000 | 339 | 245 | 2.1% |
| `read` | 11,691 | 79 | 6 | 0.7% |
| `grep` | 7,717 | 157 | 29 | 2% |
| `edit` | 3,826 | 74 | 0 | 1.9% |
| `fetch` | 1,565 | 126 | 0 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 730 | 8 | 0 | 1.1% |
| `get_issue_comments` | 673 | 1 | 11 | 0.1% |
| `get_issue` | 654 | 15 | 5 | 2.3% |
| `get_pr` | 653 | 10 | 1 | 1.5% |
| `get_check_runs` | 640 | 26 | 0 | 4.1% |
| `glob` | 577 | 1 | 1 | 0.2% |
| `load_skill` | 550 | 9 | 0 | 1.6% |
| `check_merge_readiness` | 423 | 0 | 0 | 0% |
| `commit_and_push` | 414 | 26 | 0 | 6.3% |
| `write` | 413 | 6 | 0 | 1.5% |
| `get_branch` | 371 | 0 | 0 | 0% |
| `create_pr` | 350 | 82 | 0 | 23.4% |
| `search_issues` | 253 | 0 | 3 | 0% |
| `get_pr_diff` | 252 | 3 | 0 | 1.2% |
| `get_pr_reviews` | 234 | 0 | 0 | 0% |
| `request_close_issue` | 215 | 2 | 0 | 0.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 166 | 0 | 0 | 0% |
| `list_pr_review_comments` | 149 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 145 | 0 | 1 | 0% |
| `list_prs` | 112 | 0 | 1 | 0% |
| `search_remote_code` | 102 | 37 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 64 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `create_root_issue` | 59 | 1 | 0 | 1.7% |
| `launch_sub_agent` | 49 | 2 | 0 | 4.1% |
| `delegate` | 44 | 1 | 0 | 2.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `list_issues` | 28 | 1 | 0 | 3.6% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
| `merge_base_into_branch` | 20 | 2 | 0 | 10% |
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
| `other` | 12,488 | 78.1% |
| `edit` | 1,378 | 8.6% |
| `search` | 1,169 | 7.3% |
| `open` | 539 | 3.4% |
| `verify` | 426 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 31.7% |
| `conventions` | 240 | 31.6% |
| `japanese` | 195 | 25.7% |
| `writing/japanese` | 33 | 4.3% |
| `delivery/pipeline-setup` | 10 | 1.3% |
| `research/web-search` | 10 | 1.3% |
| `engineering/environment` | 7 | 0.9% |
| `web-search` | 7 | 0.9% |
| `engineering/secrets-in-a-check` | 6 | 0.8% |
| `docs/customer-doc` | 3 | 0.4% |
| `pipeline-setup` | 2 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `invariant-shape` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

681 sessions.

**Ran to an end without a report:** 167 of 632 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 31 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,638,579,883 tokens** over 688 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 686 of 688 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,645 | 5,246,133 | 20,308,488 | 73,718,100 | 1,638,579,883 |
| messages per session | 108 | 277 | 528 | 731 | 94,043 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 270 | 39.6% |
| `engineer` | 231 | 33.9% |
| `atomaton` | 178 | 26.1% |
| `architect` | 1 | 0.1% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 16,000 | 339 | 245 | 2.1% |
| `read` | 11,691 | 79 | 6 | 0.7% |
| `grep` | 7,717 | 157 | 29 | 2% |
| `edit` | 3,826 | 74 | 0 | 1.9% |
| `fetch` | 1,565 | 126 | 0 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 730 | 8 | 0 | 1.1% |
| `get_issue_comments` | 673 | 1 | 11 | 0.1% |
| `get_issue` | 654 | 15 | 5 | 2.3% |
| `get_pr` | 653 | 10 | 1 | 1.5% |
| `get_check_runs` | 640 | 26 | 0 | 4.1% |
| `glob` | 577 | 1 | 1 | 0.2% |
| `load_skill` | 550 | 9 | 0 | 1.6% |
| `check_merge_readiness` | 423 | 0 | 0 | 0% |
| `commit_and_push` | 414 | 26 | 0 | 6.3% |
| `write` | 413 | 6 | 0 | 1.5% |
| `get_branch` | 371 | 0 | 0 | 0% |
| `create_pr` | 350 | 82 | 0 | 23.4% |
| `search_issues` | 253 | 0 | 3 | 0% |
| `get_pr_diff` | 252 | 3 | 0 | 1.2% |
| `get_pr_reviews` | 234 | 0 | 0 | 0% |
| `request_close_issue` | 215 | 2 | 0 | 0.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 166 | 0 | 0 | 0% |
| `list_pr_review_comments` | 149 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 145 | 0 | 1 | 0% |
| `list_prs` | 112 | 0 | 1 | 0% |
| `search_remote_code` | 102 | 37 | 0 | 36.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 64 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `create_root_issue` | 59 | 1 | 0 | 1.7% |
| `launch_sub_agent` | 49 | 2 | 0 | 4.1% |
| `delegate` | 44 | 1 | 0 | 2.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `list_issues` | 28 | 1 | 0 | 3.6% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
| `merge_base_into_branch` | 20 | 2 | 0 | 10% |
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
| `other` | 12,488 | 78.1% |
| `edit` | 1,378 | 8.6% |
| `search` | 1,169 | 7.3% |
| `open` | 539 | 3.4% |
| `verify` | 426 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 31.7% |
| `conventions` | 240 | 31.6% |
| `japanese` | 195 | 25.7% |
| `writing/japanese` | 33 | 4.3% |
| `delivery/pipeline-setup` | 10 | 1.3% |
| `research/web-search` | 10 | 1.3% |
| `engineering/environment` | 7 | 0.9% |
| `web-search` | 7 | 0.9% |
| `engineering/secrets-in-a-check` | 6 | 0.8% |
| `docs/customer-doc` | 3 | 0.4% |
| `pipeline-setup` | 2 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `invariant-shape` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-03 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-03 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
