# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-02.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 590 | 7.1% | 227 | 4,475 | 14 | 12.4 |
| Last 30 days | 984 | 8.9% | 244 | 6,099 | 13 | 15.4 |
| Last year | 1,424 | 8% | 249 | 10,246 | 14 | 16.2 |
| All time | 1,424 | 8% | 249 | 10,246 | 14 | 16.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,310 |
| `failed` | 101 |
| `stopped` | 11 |
| `context_limit` | 2 |

## Last 7 days

292 sessions.

**Ran to an end without a report:** 100 of 287 sessions whose last run the core recorded as `completed` — 34.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**462,043,457 tokens** over 250 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,187,257 | 4,204,039 | 9,186,465 | 12,578,255 | 462,043,457 |
| messages per session | 110 | 236 | 343 | 395 | 37,129 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 104 | 35.6% |
| `engineer` | 99 | 33.9% |
| `atomaton` | 88 | 30.1% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,108 | 162 | 115 | 2.3% |
| `read` | 4,616 | 39 | 3 | 0.8% |
| `grep` | 2,421 | 44 | 8 | 1.8% |
| `edit` | 1,519 | 35 | 0 | 2.3% |
| `fetch` | 427 | 24 | 0 | 5.6% |
| `load_skill` | 393 | 0 | 0 | 0% |
| `list` | 293 | 3 | 0 | 1% |
| `get_issue_comments` | 278 | 1 | 0 | 0.4% |
| `get_issue` | 266 | 1 | 0 | 0.4% |
| `get_pr` | 253 | 1 | 0 | 0.4% |
| `get_check_runs` | 243 | 9 | 0 | 3.7% |
| `glob` | 216 | 0 | 0 | 0% |
| `write` | 200 | 4 | 0 | 2% |
| `commit_and_push` | 194 | 15 | 0 | 7.7% |
| `check_merge_readiness` | 176 | 0 | 0 | 0% |
| `create_pr` | 156 | 22 | 0 | 14.1% |
| `get_branch` | 138 | 0 | 0 | 0% |
| `get_pr_reviews` | 117 | 0 | 0 | 0% |
| `search_issues` | 113 | 0 | 0 | 0% |
| `get_pr_diff` | 96 | 0 | 0 | 0% |
| `request_close_issue` | 93 | 1 | 0 | 1.1% |
| `search_code` | 91 | 0 | 1 | 0% |
| `merge_pr` | 80 | 0 | 0 | 0% |
| `list_pr_review_comments` | 65 | 0 | 0 | 0% |
| `search_remote_code` | 51 | 18 | 0 | 35.3% |
| `list_prs` | 41 | 0 | 1 | 0% |
| `create_sub_issue` | 39 | 2 | 0 | 5.1% |
| `delegate_readonly` | 33 | 0 | 0 | 0% |
| `create_root_issue` | 24 | 0 | 0 | 0% |
| `launch_sub_agent` | 22 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `merge_base_into_branch` | 15 | 2 | 0 | 13.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate` | 13 | 1 | 0 | 7.7% |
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
| `other` | 5,362 | 75.4% |
| `edit` | 690 | 9.7% |
| `search` | 623 | 8.8% |
| `open` | 260 | 3.7% |
| `verify` | 173 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 211 | 53.7% |
| `japanese` | 171 | 43.5% |
| `web-search` | 6 | 1.5% |
| `environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `vector-design` | 1 | 0.3% |
| `visual-design` | 1 | 0.3% |

## Last 30 days

424 sessions.

**Ran to an end without a report:** 120 of 412 sessions whose last run the core recorded as `completed` — 29.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**938,496,886 tokens** over 419 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the 417 of 419 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,560 | 5,175,119 | 13,863,651 | 29,805,044 | 938,496,886 |
| messages per session | 115 | 268 | 395 | 439 | 59,338 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 158 | 37.3% |
| `engineer` | 151 | 35.6% |
| `atomaton` | 113 | 26.7% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,385 | 261 | 174 | 2.3% |
| `read` | 7,101 | 51 | 3 | 0.7% |
| `grep` | 4,587 | 87 | 21 | 1.9% |
| `edit` | 2,246 | 49 | 0 | 2.2% |
| `fetch` | 1,043 | 82 | 0 | 7.9% |
| `load_skill` | 492 | 7 | 0 | 1.4% |
| `list` | 446 | 5 | 0 | 1.1% |
| `get_pr` | 400 | 1 | 0 | 0.3% |
| `get_issue_comments` | 390 | 1 | 0 | 0.3% |
| `get_check_runs` | 384 | 12 | 0 | 3.1% |
| `glob` | 367 | 0 | 0 | 0% |
| `get_issue` | 362 | 2 | 0 | 0.6% |
| `write` | 293 | 5 | 0 | 1.7% |
| `commit_and_push` | 291 | 17 | 0 | 5.8% |
| `check_merge_readiness` | 269 | 0 | 0 | 0% |
| `create_pr` | 237 | 48 | 0 | 20.3% |
| `get_branch` | 208 | 0 | 0 | 0% |
| `get_pr_reviews` | 172 | 0 | 0 | 0% |
| `get_pr_diff` | 148 | 0 | 0 | 0% |
| `request_close_issue` | 142 | 1 | 0 | 0.7% |
| `search_issues` | 139 | 0 | 0 | 0% |
| `search_code` | 119 | 0 | 1 | 0% |
| `merge_pr` | 114 | 0 | 0 | 0% |
| `list_pr_review_comments` | 105 | 0 | 0 | 0% |
| `search_remote_code` | 76 | 29 | 0 | 38.2% |
| `list_prs` | 65 | 0 | 1 | 0% |
| `create_sub_issue` | 57 | 2 | 0 | 3.5% |
| `delegate_readonly` | 41 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `create_root_issue` | 36 | 0 | 0 | 0% |
| `launch_sub_agent` | 35 | 0 | 0 | 0% |
| `delegate` | 22 | 1 | 0 | 4.5% |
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
| `other` | 9,007 | 79.1% |
| `edit` | 1,040 | 9.1% |
| `search` | 762 | 6.7% |
| `open` | 380 | 3.3% |
| `verify` | 196 | 1.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 211 | 39.7% |
| `japanese` | 171 | 32.2% |
| `project/conventions` | 88 | 16.6% |
| `writing/japanese` | 33 | 6.2% |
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

615 sessions.

**Ran to an end without a report:** 162 of 597 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,596,488,549 tokens** over 659 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 657 of 659 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,645 | 5,490,451 | 20,308,488 | 73,718,100 | 1,596,488,549 |
| messages per session | 115 | 286 | 528 | 731 | 90,690 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 239 | 38.9% |
| `engineer` | 206 | 33.5% |
| `atomaton` | 168 | 27.3% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 15,685 | 334 | 238 | 2.1% |
| `read` | 11,108 | 73 | 3 | 0.7% |
| `grep` | 7,402 | 156 | 28 | 2.1% |
| `edit` | 3,752 | 73 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,488 | 122 | 0 | 8.2% |
| `list` | 685 | 8 | 0 | 1.2% |
| `get_issue_comments` | 640 | 1 | 10 | 0.2% |
| `get_issue` | 633 | 15 | 5 | 2.4% |
| `get_pr` | 618 | 10 | 0 | 1.6% |
| `get_check_runs` | 598 | 22 | 0 | 3.7% |
| `glob` | 548 | 1 | 1 | 0.2% |
| `load_skill` | 494 | 9 | 0 | 1.8% |
| `write` | 405 | 6 | 0 | 1.5% |
| `commit_and_push` | 402 | 25 | 0 | 6.2% |
| `check_merge_readiness` | 398 | 0 | 0 | 0% |
| `get_branch` | 351 | 0 | 0 | 0% |
| `create_pr` | 338 | 80 | 0 | 23.7% |
| `search_issues` | 247 | 0 | 3 | 0% |
| `get_pr_diff` | 239 | 3 | 0 | 1.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_reviews` | 209 | 0 | 0 | 0% |
| `request_close_issue` | 205 | 2 | 0 | 1% |
| `merge_pr` | 151 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 143 | 0 | 1 | 0% |
| `list_pr_review_comments` | 134 | 0 | 0 | 0% |
| `list_prs` | 109 | 0 | 1 | 0% |
| `search_remote_code` | 99 | 35 | 0 | 35.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 62 | 0 | 0 | 0% |
| `create_sub_issue` | 61 | 2 | 0 | 3.3% |
| `create_root_issue` | 59 | 1 | 0 | 1.7% |
| `launch_sub_agent` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate` | 42 | 1 | 0 | 2.4% |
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
| `other` | 12,209 | 77.8% |
| `edit` | 1,363 | 8.7% |
| `search` | 1,160 | 7.4% |
| `open` | 533 | 3.4% |
| `verify` | 420 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 34.2% |
| `conventions` | 211 | 30% |
| `japanese` | 171 | 24.3% |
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

646 sessions.

**Ran to an end without a report:** 162 of 597 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 31 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,596,488,549 tokens** over 659 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 657 of 659 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,645 | 5,490,451 | 20,308,488 | 73,718,100 | 1,596,488,549 |
| messages per session | 111 | 281 | 528 | 731 | 90,858 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 246 | 38.1% |
| `engineer` | 225 | 34.8% |
| `atomaton` | 173 | 26.8% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 15,685 | 334 | 238 | 2.1% |
| `read` | 11,108 | 73 | 3 | 0.7% |
| `grep` | 7,402 | 156 | 28 | 2.1% |
| `edit` | 3,752 | 73 | 0 | 1.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,488 | 122 | 0 | 8.2% |
| `list` | 685 | 8 | 0 | 1.2% |
| `get_issue_comments` | 640 | 1 | 10 | 0.2% |
| `get_issue` | 633 | 15 | 5 | 2.4% |
| `get_pr` | 618 | 10 | 0 | 1.6% |
| `get_check_runs` | 598 | 22 | 0 | 3.7% |
| `glob` | 548 | 1 | 1 | 0.2% |
| `load_skill` | 494 | 9 | 0 | 1.8% |
| `write` | 405 | 6 | 0 | 1.5% |
| `commit_and_push` | 402 | 25 | 0 | 6.2% |
| `check_merge_readiness` | 398 | 0 | 0 | 0% |
| `get_branch` | 351 | 0 | 0 | 0% |
| `create_pr` | 338 | 80 | 0 | 23.7% |
| `search_issues` | 247 | 0 | 3 | 0% |
| `get_pr_diff` | 239 | 3 | 0 | 1.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_reviews` | 209 | 0 | 0 | 0% |
| `request_close_issue` | 205 | 2 | 0 | 1% |
| `merge_pr` | 151 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 143 | 0 | 1 | 0% |
| `list_pr_review_comments` | 134 | 0 | 0 | 0% |
| `list_prs` | 109 | 0 | 1 | 0% |
| `search_remote_code` | 99 | 35 | 0 | 35.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 62 | 0 | 0 | 0% |
| `create_sub_issue` | 61 | 2 | 0 | 3.3% |
| `create_root_issue` | 59 | 1 | 0 | 1.7% |
| `launch_sub_agent` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate` | 42 | 1 | 0 | 2.4% |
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
| `other` | 12,209 | 77.8% |
| `edit` | 1,363 | 8.7% |
| `search` | 1,160 | 7.4% |
| `open` | 533 | 3.4% |
| `verify` | 420 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 34.2% |
| `conventions` | 211 | 30% |
| `japanese` | 171 | 24.3% |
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
