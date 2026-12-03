# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-03.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 680 | 6.2% | 220 | 4,475 | 14 | 12.3 |
| Last 30 days | 1,079 | 8.4% | 240 | 6,099 | 13 | 14.8 |
| Last year | 1,525 | 7.7% | 247 | 10,246 | 14 | 15.5 |
| All time | 1,525 | 7.7% | 247 | 10,246 | 14 | 15.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,408 |
| `failed` | 103 |
| `stopped` | 12 |
| `context_limit` | 2 |

## Last 7 days

337 sessions.

**Ran to an end without a report:** 97 of 331 sessions whose last run the core recorded as `completed` — 29.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**567,928,853 tokens** over 301 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.4% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,239,058 | 4,200,006 | 8,883,240 | 12,578,255 | 567,928,853 |
| messages per session | 105 | 236 | 322 | 395 | 42,649 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 133 | 39.5% |
| `engineer` | 109 | 32.3% |
| `atomaton` | 94 | 27.9% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,824 | 179 | 129 | 2.3% |
| `read` | 5,466 | 50 | 6 | 0.9% |
| `grep` | 2,844 | 48 | 9 | 1.7% |
| `edit` | 1,721 | 38 | 0 | 2.2% |
| `fetch` | 532 | 27 | 0 | 5.1% |
| `load_skill` | 459 | 0 | 0 | 0% |
| `list` | 345 | 3 | 0 | 0.9% |
| `get_issue_comments` | 326 | 1 | 1 | 0.3% |
| `get_check_runs` | 311 | 13 | 0 | 4.2% |
| `get_pr` | 306 | 1 | 2 | 0.3% |
| `get_issue` | 295 | 1 | 0 | 0.3% |
| `glob` | 249 | 0 | 0 | 0% |
| `check_merge_readiness` | 232 | 1 | 0 | 0.4% |
| `commit_and_push` | 222 | 16 | 0 | 7.2% |
| `write` | 214 | 4 | 0 | 1.9% |
| `get_branch` | 179 | 0 | 0 | 0% |
| `create_pr` | 175 | 24 | 0 | 13.7% |
| `get_pr_reviews` | 149 | 0 | 0 | 0% |
| `search_issues` | 122 | 0 | 0 | 0% |
| `get_pr_diff` | 117 | 0 | 0 | 0% |
| `request_close_issue` | 111 | 1 | 0 | 0.9% |
| `merge_pr` | 99 | 0 | 0 | 0% |
| `search_code` | 95 | 0 | 1 | 0% |
| `list_pr_review_comments` | 84 | 0 | 0 | 0% |
| `search_remote_code` | 59 | 21 | 0 | 35.6% |
| `list_prs` | 47 | 0 | 4 | 0% |
| `create_sub_issue` | 40 | 2 | 0 | 5% |
| `delegate_readonly` | 34 | 0 | 0 | 0% |
| `create_root_issue` | 24 | 0 | 0 | 0% |
| `launch_sub_agent` | 24 | 0 | 0 | 0% |
| `merge_base_into_branch` | 21 | 2 | 0 | 9.5% |
| `render` | 21 | 0 | 0 | 0% |
| `update_pr` | 20 | 1 | 0 | 5% |
| `delegate` | 15 | 1 | 0 | 6.7% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `list_issues` | 12 | 1 | 0 | 8.3% |
| `delegate_large` | 10 | 1 | 0 | 10% |
| `sync_branch` | 9 | 2 | 0 | 22.2% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,988 | 76.5% |
| `edit` | 748 | 9.6% |
| `search` | 635 | 8.1% |
| `open` | 267 | 3.4% |
| `verify` | 186 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 241 | 52.5% |
| `japanese` | 203 | 44.2% |
| `web-search` | 7 | 1.5% |
| `pipeline-setup` | 3 | 0.7% |
| `environment` | 1 | 0.2% |
| `invariant-shape` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

471 sessions.

**Ran to an end without a report:** 117 of 458 sessions whose last run the core recorded as `completed` — 25.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,047,589,149 tokens** over 470 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 468 of 470 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,268,343 | 5,141,427 | 13,863,651 | 29,805,044 | 1,047,589,149 |
| messages per session | 113 | 264 | 395 | 439 | 65,060 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 188 | 39.9% |
| `engineer` | 162 | 34.4% |
| `atomaton` | 119 | 25.3% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,121 | 278 | 188 | 2.3% |
| `read` | 7,993 | 62 | 6 | 0.8% |
| `grep` | 5,025 | 91 | 22 | 1.8% |
| `edit` | 2,459 | 52 | 0 | 2.1% |
| `fetch` | 1,158 | 86 | 0 | 7.4% |
| `load_skill` | 560 | 7 | 0 | 1.3% |
| `list` | 498 | 5 | 0 | 1% |
| `get_pr` | 454 | 1 | 2 | 0.2% |
| `get_check_runs` | 452 | 16 | 0 | 3.5% |
| `get_issue_comments` | 438 | 1 | 1 | 0.2% |
| `glob` | 401 | 0 | 0 | 0% |
| `get_issue` | 391 | 2 | 0 | 0.5% |
| `check_merge_readiness` | 326 | 1 | 0 | 0.3% |
| `commit_and_push` | 320 | 18 | 0 | 5.6% |
| `write` | 307 | 5 | 0 | 1.6% |
| `create_pr` | 258 | 51 | 0 | 19.8% |
| `get_branch` | 249 | 0 | 0 | 0% |
| `get_pr_reviews` | 205 | 0 | 0 | 0% |
| `get_pr_diff` | 170 | 0 | 0 | 0% |
| `request_close_issue` | 161 | 1 | 0 | 0.6% |
| `search_issues` | 148 | 0 | 0 | 0% |
| `merge_pr` | 134 | 0 | 0 | 0% |
| `list_pr_review_comments` | 124 | 0 | 0 | 0% |
| `search_code` | 123 | 0 | 1 | 0% |
| `search_remote_code` | 84 | 32 | 0 | 38.1% |
| `list_prs` | 71 | 0 | 4 | 0% |
| `create_sub_issue` | 58 | 2 | 0 | 3.4% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `create_root_issue` | 37 | 0 | 0 | 0% |
| `launch_sub_agent` | 37 | 0 | 0 | 0% |
| `delegate` | 24 | 1 | 0 | 4.2% |
| `merge_base_into_branch` | 24 | 2 | 0 | 8.3% |
| `render` | 21 | 0 | 0 | 0% |
| `update_pr` | 20 | 1 | 0 | 5% |
| `list_issues` | 16 | 1 | 0 | 6.3% |
| `delegate_large` | 15 | 1 | 0 | 6.7% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `publish_draft` | 15 | 5 | 0 | 33.3% |
| `sync_branch` | 14 | 6 | 0 | 42.9% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 9,653 | 79.6% |
| `edit` | 1,098 | 9.1% |
| `search` | 774 | 6.4% |
| `open` | 387 | 3.2% |
| `verify` | 209 | 1.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 243 | 40.6% |
| `japanese` | 203 | 33.9% |
| `project/conventions` | 88 | 14.7% |
| `writing/japanese` | 33 | 5.5% |
| `research/web-search` | 7 | 1.2% |
| `web-search` | 7 | 1.2% |
| `delivery/pipeline-setup` | 3 | 0.5% |
| `docs/customer-doc` | 3 | 0.5% |
| `engineering/secrets-in-a-check` | 3 | 0.5% |
| `pipeline-setup` | 3 | 0.5% |
| `engineering/environment` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `invariant-shape` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last year

662 sessions.

**Ran to an end without a report:** 159 of 643 sessions whose last run the core recorded as `completed` — 24.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,706,056,230 tokens** over 712 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 710 of 712 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,266,684 | 5,255,408 | 17,629,142 | 73,718,100 | 1,706,056,230 |
| messages per session | 114 | 281 | 528 | 731 | 96,412 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 269 | 40.6% |
| `engineer` | 217 | 32.8% |
| `atomaton` | 174 | 26.3% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 16,421 | 351 | 252 | 2.1% |
| `read` | 12,000 | 84 | 6 | 0.7% |
| `grep` | 7,840 | 160 | 29 | 2% |
| `edit` | 3,965 | 76 | 0 | 1.9% |
| `fetch` | 1,603 | 126 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 737 | 8 | 0 | 1.1% |
| `get_issue_comments` | 688 | 1 | 11 | 0.1% |
| `get_pr` | 672 | 10 | 2 | 1.5% |
| `get_check_runs` | 666 | 26 | 0 | 3.9% |
| `get_issue` | 662 | 15 | 5 | 2.3% |
| `glob` | 582 | 1 | 1 | 0.2% |
| `load_skill` | 562 | 9 | 0 | 1.6% |
| `check_merge_readiness` | 455 | 1 | 0 | 0.2% |
| `commit_and_push` | 431 | 26 | 0 | 6% |
| `write` | 419 | 6 | 0 | 1.4% |
| `get_branch` | 392 | 0 | 0 | 0% |
| `create_pr` | 359 | 83 | 0 | 23.1% |
| `get_pr_diff` | 261 | 3 | 0 | 1.1% |
| `search_issues` | 256 | 0 | 3 | 0% |
| `get_pr_reviews` | 242 | 0 | 0 | 0% |
| `request_close_issue` | 224 | 2 | 0 | 0.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 171 | 0 | 0 | 0% |
| `list_pr_review_comments` | 153 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 147 | 0 | 1 | 0% |
| `list_prs` | 115 | 0 | 4 | 0% |
| `search_remote_code` | 107 | 38 | 0 | 35.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 64 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `create_root_issue` | 60 | 1 | 0 | 1.7% |
| `launch_sub_agent` | 50 | 2 | 0 | 4% |
| `delegate` | 44 | 1 | 0 | 2.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `list_issues` | 29 | 1 | 0 | 3.4% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `merge_base_into_branch` | 26 | 2 | 0 | 7.7% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
| `update_pr` | 20 | 1 | 0 | 5% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `delegate_large` | 18 | 1 | 0 | 5.6% |
| `publish_draft` | 17 | 5 | 0 | 29.4% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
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
| `other` | 12,855 | 78.3% |
| `edit` | 1,421 | 8.7% |
| `search` | 1,172 | 7.1% |
| `open` | 540 | 3.3% |
| `verify` | 433 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 243 | 31.5% |
| `project/conventions` | 241 | 31.2% |
| `japanese` | 203 | 26.3% |
| `writing/japanese` | 33 | 4.3% |
| `delivery/pipeline-setup` | 10 | 1.3% |
| `research/web-search` | 10 | 1.3% |
| `engineering/environment` | 7 | 0.9% |
| `web-search` | 7 | 0.9% |
| `engineering/secrets-in-a-check` | 6 | 0.8% |
| `docs/customer-doc` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `invariant-shape` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

694 sessions.

**Ran to an end without a report:** 159 of 643 sessions whose last run the core recorded as `completed` — 24.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 32 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,706,056,230 tokens** over 712 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 710 of 712 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,266,684 | 5,255,408 | 17,629,142 | 73,718,100 | 1,706,056,230 |
| messages per session | 110 | 277 | 528 | 731 | 96,583 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 276 | 39.8% |
| `engineer` | 237 | 34.1% |
| `atomaton` | 179 | 25.8% |
| `architect` | 1 | 0.1% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 16,421 | 351 | 252 | 2.1% |
| `read` | 12,000 | 84 | 6 | 0.7% |
| `grep` | 7,840 | 160 | 29 | 2% |
| `edit` | 3,965 | 76 | 0 | 1.9% |
| `fetch` | 1,603 | 126 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 737 | 8 | 0 | 1.1% |
| `get_issue_comments` | 688 | 1 | 11 | 0.1% |
| `get_pr` | 672 | 10 | 2 | 1.5% |
| `get_check_runs` | 666 | 26 | 0 | 3.9% |
| `get_issue` | 662 | 15 | 5 | 2.3% |
| `glob` | 582 | 1 | 1 | 0.2% |
| `load_skill` | 562 | 9 | 0 | 1.6% |
| `check_merge_readiness` | 455 | 1 | 0 | 0.2% |
| `commit_and_push` | 431 | 26 | 0 | 6% |
| `write` | 419 | 6 | 0 | 1.4% |
| `get_branch` | 392 | 0 | 0 | 0% |
| `create_pr` | 359 | 83 | 0 | 23.1% |
| `get_pr_diff` | 261 | 3 | 0 | 1.1% |
| `search_issues` | 256 | 0 | 3 | 0% |
| `get_pr_reviews` | 242 | 0 | 0 | 0% |
| `request_close_issue` | 224 | 2 | 0 | 0.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 171 | 0 | 0 | 0% |
| `list_pr_review_comments` | 153 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_code` | 147 | 0 | 1 | 0% |
| `list_prs` | 115 | 0 | 4 | 0% |
| `search_remote_code` | 107 | 38 | 0 | 35.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 64 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `create_sub_issue` | 62 | 2 | 0 | 3.2% |
| `create_root_issue` | 60 | 1 | 0 | 1.7% |
| `launch_sub_agent` | 50 | 2 | 0 | 4% |
| `delegate` | 44 | 1 | 0 | 2.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `list_issues` | 29 | 1 | 0 | 3.4% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `merge_base_into_branch` | 26 | 2 | 0 | 7.7% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
| `update_pr` | 20 | 1 | 0 | 5% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `delegate_large` | 18 | 1 | 0 | 5.6% |
| `publish_draft` | 17 | 5 | 0 | 29.4% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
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
| `other` | 12,855 | 78.3% |
| `edit` | 1,421 | 8.7% |
| `search` | 1,172 | 7.1% |
| `open` | 540 | 3.3% |
| `verify` | 433 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 243 | 31.5% |
| `project/conventions` | 241 | 31.2% |
| `japanese` | 203 | 26.3% |
| `writing/japanese` | 33 | 4.3% |
| `delivery/pipeline-setup` | 10 | 1.3% |
| `research/web-search` | 10 | 1.3% |
| `engineering/environment` | 7 | 0.9% |
| `web-search` | 7 | 0.9% |
| `engineering/secrets-in-a-check` | 6 | 0.8% |
| `docs/customer-doc` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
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
| 2026-12-03 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-03 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
