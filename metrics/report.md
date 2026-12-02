# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-02.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 516 | 7.8% | 191 | 3,219 | 12 | 11.7 |
| Last 30 days | 910 | 9.5% | 225 | 6,099 | 12 | 14.9 |
| Last year | 1,350 | 8.3% | 238 | 10,246 | 13 | 16.0 |
| All time | 1,350 | 8.3% | 238 | 10,246 | 13 | 16.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,238 |
| `failed` | 99 |
| `stopped` | 11 |
| `context_limit` | 2 |

## Last 7 days

232 sessions.

**Ran to an end without a report:** 72 of 228 sessions whose last run the core recorded as `completed` — 31.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**395,373,383 tokens** over 221 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,131,976 | 4,154,222 | 9,186,465 | 12,578,255 | 395,373,383 |
| messages per session | 111 | 238 | 343 | 395 | 29,619 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 93 | 40.1% |
| `engineer` | 75 | 32.3% |
| `atomaton` | 63 | 27.2% |
| `designer` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,683 | 135 | 96 | 2.4% |
| `read` | 3,470 | 30 | 1 | 0.9% |
| `grep` | 1,934 | 33 | 5 | 1.7% |
| `edit` | 1,175 | 30 | 0 | 2.6% |
| `fetch` | 389 | 24 | 0 | 6.2% |
| `load_skill` | 318 | 0 | 0 | 0% |
| `get_pr` | 230 | 1 | 0 | 0.4% |
| `get_issue_comments` | 228 | 0 | 0 | 0% |
| `get_check_runs` | 227 | 9 | 0 | 4% |
| `list` | 226 | 3 | 0 | 1.3% |
| `get_issue` | 207 | 1 | 0 | 0.5% |
| `check_merge_readiness` | 166 | 0 | 0 | 0% |
| `commit_and_push` | 163 | 11 | 0 | 6.7% |
| `glob` | 163 | 0 | 0 | 0% |
| `write` | 145 | 4 | 0 | 2.8% |
| `create_pr` | 130 | 22 | 0 | 16.9% |
| `get_branch` | 113 | 0 | 0 | 0% |
| `get_pr_reviews` | 106 | 0 | 0 | 0% |
| `get_pr_diff` | 88 | 0 | 0 | 0% |
| `search_code` | 86 | 0 | 0 | 0% |
| `request_close_issue` | 84 | 1 | 0 | 1.2% |
| `merge_pr` | 71 | 0 | 0 | 0% |
| `search_issues` | 60 | 0 | 0 | 0% |
| `list_pr_review_comments` | 59 | 0 | 0 | 0% |
| `search_remote_code` | 50 | 17 | 0 | 34% |
| `list_prs` | 35 | 0 | 0 | 0% |
| `delegate_readonly` | 31 | 0 | 0 | 0% |
| `create_sub_issue` | 25 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `create_root_issue` | 20 | 0 | 0 | 0% |
| `launch_sub_agent` | 15 | 0 | 0 | 0% |
| `merge_base_into_branch` | 15 | 2 | 0 | 13.3% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `delegate_readonly_large` | 12 | 0 | 0 | 0% |
| `sync_branch` | 9 | 2 | 0 | 22.2% |
| `delegate` | 8 | 0 | 0 | 0% |
| `update_pr` | 8 | 1 | 0 | 12.5% |
| `delegate_large` | 7 | 0 | 0 | 0% |
| `list_issues` | 6 | 1 | 0 | 16.7% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `publish_draft` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,189 | 73.7% |
| `edit` | 573 | 10.1% |
| `search` | 527 | 9.3% |
| `open` | 235 | 4.1% |
| `verify` | 159 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 164 | 51.6% |
| `japanese` | 143 | 45% |
| `web-search` | 6 | 1.9% |
| `environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `vector-design` | 1 | 0.3% |
| `visual-design` | 1 | 0.3% |

## Last 30 days

364 sessions.

**Ran to an end without a report:** 92 of 353 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**871,826,812 tokens** over 390 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 388 of 390 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,187,257 | 5,813,909 | 17,629,142 | 29,805,044 | 871,826,812 |
| messages per session | 119 | 279 | 400 | 439 | 51,828 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 147 | 40.4% |
| `engineer` | 127 | 34.9% |
| `atomaton` | 88 | 24.2% |
| `architect` | 1 | 0.3% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,960 | 234 | 155 | 2.3% |
| `read` | 5,955 | 42 | 1 | 0.7% |
| `grep` | 4,100 | 76 | 18 | 1.9% |
| `edit` | 1,902 | 44 | 0 | 2.3% |
| `fetch` | 1,005 | 82 | 0 | 8.2% |
| `load_skill` | 417 | 7 | 0 | 1.7% |
| `list` | 379 | 5 | 0 | 1.3% |
| `get_pr` | 377 | 1 | 0 | 0.3% |
| `get_check_runs` | 368 | 12 | 0 | 3.3% |
| `get_issue_comments` | 340 | 0 | 0 | 0% |
| `glob` | 314 | 0 | 0 | 0% |
| `get_issue` | 303 | 2 | 0 | 0.7% |
| `commit_and_push` | 260 | 13 | 0 | 5% |
| `check_merge_readiness` | 259 | 0 | 0 | 0% |
| `write` | 238 | 5 | 0 | 2.1% |
| `create_pr` | 211 | 48 | 0 | 22.7% |
| `get_branch` | 183 | 0 | 0 | 0% |
| `get_pr_reviews` | 161 | 0 | 0 | 0% |
| `get_pr_diff` | 140 | 0 | 0 | 0% |
| `request_close_issue` | 133 | 1 | 0 | 0.8% |
| `search_code` | 114 | 0 | 0 | 0% |
| `merge_pr` | 105 | 0 | 0 | 0% |
| `list_pr_review_comments` | 99 | 0 | 0 | 0% |
| `search_issues` | 86 | 0 | 0 | 0% |
| `search_remote_code` | 75 | 28 | 0 | 37.3% |
| `list_prs` | 59 | 0 | 0 | 0% |
| `create_sub_issue` | 43 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `delegate_readonly` | 39 | 0 | 0 | 0% |
| `create_root_issue` | 32 | 0 | 0 | 0% |
| `launch_sub_agent` | 28 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `merge_base_into_branch` | 18 | 2 | 0 | 11.1% |
| `delegate` | 17 | 0 | 0 | 0% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `sync_branch` | 14 | 6 | 0 | 42.9% |
| `delegate_large` | 12 | 0 | 0 | 0% |
| `delegate_readonly_large` | 12 | 0 | 0 | 0% |
| `list_issues` | 10 | 1 | 0 | 10% |
| `publish_draft` | 9 | 0 | 0 | 0% |
| `update_pr` | 8 | 1 | 0 | 12.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,834 | 78.7% |
| `edit` | 923 | 9.3% |
| `search` | 666 | 6.7% |
| `open` | 355 | 3.6% |
| `verify` | 182 | 1.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 164 | 36% |
| `japanese` | 143 | 31.4% |
| `project/conventions` | 88 | 19.3% |
| `writing/japanese` | 33 | 7.2% |
| `research/web-search` | 7 | 1.5% |
| `web-search` | 6 | 1.3% |
| `delivery/pipeline-setup` | 3 | 0.7% |
| `docs/customer-doc` | 3 | 0.7% |
| `engineering/secrets-in-a-check` | 3 | 0.7% |
| `engineering/environment` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last year

555 sessions.

**Ran to an end without a report:** 134 of 538 sessions whose last run the core recorded as `completed` — 24.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,529,818,475 tokens** over 630 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 628 of 630 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,221,711 | 5,619,407 | 20,308,488 | 73,718,100 | 1,529,818,475 |
| messages per session | 119 | 292 | 557 | 731 | 83,180 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 228 | 41.1% |
| `engineer` | 182 | 32.8% |
| `atomaton` | 143 | 25.8% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 14,260 | 307 | 219 | 2.2% |
| `read` | 9,962 | 64 | 1 | 0.6% |
| `grep` | 6,915 | 145 | 25 | 2.1% |
| `edit` | 3,408 | 68 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,450 | 122 | 0 | 8.4% |
| `list` | 618 | 8 | 0 | 1.3% |
| `get_pr` | 595 | 10 | 0 | 1.7% |
| `get_issue_comments` | 590 | 0 | 10 | 0% |
| `get_check_runs` | 582 | 22 | 0 | 3.8% |
| `get_issue` | 574 | 15 | 5 | 2.6% |
| `glob` | 495 | 1 | 1 | 0.2% |
| `load_skill` | 419 | 9 | 0 | 2.1% |
| `check_merge_readiness` | 388 | 0 | 0 | 0% |
| `commit_and_push` | 371 | 21 | 0 | 5.7% |
| `write` | 350 | 6 | 0 | 1.7% |
| `get_branch` | 326 | 0 | 0 | 0% |
| `create_pr` | 312 | 80 | 0 | 25.6% |
| `get_pr_diff` | 231 | 3 | 0 | 1.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_reviews` | 198 | 0 | 0 | 0% |
| `request_close_issue` | 196 | 2 | 0 | 1% |
| `search_issues` | 194 | 0 | 3 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 142 | 0 | 0 | 0% |
| `search_code` | 138 | 0 | 0 | 0% |
| `list_pr_review_comments` | 128 | 0 | 0 | 0% |
| `list_prs` | 103 | 0 | 0 | 0% |
| `search_remote_code` | 98 | 34 | 0 | 34.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 60 | 0 | 0 | 0% |
| `create_root_issue` | 55 | 1 | 0 | 1.8% |
| `create_sub_issue` | 47 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `launch_sub_agent` | 41 | 2 | 0 | 4.9% |
| `delegate` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `list_issues` | 23 | 1 | 0 | 4.3% |
| `render` | 21 | 0 | 0 | 0% |
| `merge_base_into_branch` | 20 | 2 | 0 | 10% |
| `delegate_readonly_large` | 19 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `delegate_large` | 15 | 0 | 0 | 0% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `publish_draft` | 11 | 0 | 0 | 0% |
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
| `other` | 11,036 | 77.4% |
| `edit` | 1,246 | 8.7% |
| `search` | 1,064 | 7.5% |
| `open` | 508 | 3.6% |
| `verify` | 406 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 38.3% |
| `conventions` | 164 | 26.1% |
| `japanese` | 143 | 22.7% |
| `writing/japanese` | 33 | 5.2% |
| `delivery/pipeline-setup` | 10 | 1.6% |
| `research/web-search` | 10 | 1.6% |
| `engineering/environment` | 7 | 1.1% |
| `engineering/secrets-in-a-check` | 6 | 1% |
| `web-search` | 6 | 1% |
| `docs/customer-doc` | 3 | 0.5% |
| `docs/design-doc` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## All time

581 sessions.

**Ran to an end without a report:** 134 of 538 sessions whose last run the core recorded as `completed` — 24.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 26 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,529,818,475 tokens** over 630 runs that reported them, **98% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 628 of 630 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,221,711 | 5,619,407 | 20,308,488 | 73,718,100 | 1,529,818,475 |
| messages per session | 113 | 289 | 557 | 731 | 83,330 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 234 | 40.3% |
| `engineer` | 197 | 33.9% |
| `atomaton` | 148 | 25.5% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 14,260 | 307 | 219 | 2.2% |
| `read` | 9,962 | 64 | 1 | 0.6% |
| `grep` | 6,915 | 145 | 25 | 2.1% |
| `edit` | 3,408 | 68 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `fetch` | 1,450 | 122 | 0 | 8.4% |
| `list` | 618 | 8 | 0 | 1.3% |
| `get_pr` | 595 | 10 | 0 | 1.7% |
| `get_issue_comments` | 590 | 0 | 10 | 0% |
| `get_check_runs` | 582 | 22 | 0 | 3.8% |
| `get_issue` | 574 | 15 | 5 | 2.6% |
| `glob` | 495 | 1 | 1 | 0.2% |
| `load_skill` | 419 | 9 | 0 | 2.1% |
| `check_merge_readiness` | 388 | 0 | 0 | 0% |
| `commit_and_push` | 371 | 21 | 0 | 5.7% |
| `write` | 350 | 6 | 0 | 1.7% |
| `get_branch` | 326 | 0 | 0 | 0% |
| `create_pr` | 312 | 80 | 0 | 25.6% |
| `get_pr_diff` | 231 | 3 | 0 | 1.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_reviews` | 198 | 0 | 0 | 0% |
| `request_close_issue` | 196 | 2 | 0 | 1% |
| `search_issues` | 194 | 0 | 3 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `merge_pr` | 142 | 0 | 0 | 0% |
| `search_code` | 138 | 0 | 0 | 0% |
| `list_pr_review_comments` | 128 | 0 | 0 | 0% |
| `list_prs` | 103 | 0 | 0 | 0% |
| `search_remote_code` | 98 | 34 | 0 | 34.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate_readonly` | 60 | 0 | 0 | 0% |
| `create_root_issue` | 55 | 1 | 0 | 1.8% |
| `create_sub_issue` | 47 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `launch_sub_agent` | 41 | 2 | 0 | 4.9% |
| `delegate` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `list_issues` | 23 | 1 | 0 | 4.3% |
| `render` | 21 | 0 | 0 | 0% |
| `merge_base_into_branch` | 20 | 2 | 0 | 10% |
| `delegate_readonly_large` | 19 | 0 | 3 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `delegate_large` | 15 | 0 | 0 | 0% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `open_base_edit_pr` | 14 | 12 | 0 | 85.7% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `publish_draft` | 11 | 0 | 0 | 0% |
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
| `other` | 11,036 | 77.4% |
| `edit` | 1,246 | 8.7% |
| `search` | 1,064 | 7.5% |
| `open` | 508 | 3.6% |
| `verify` | 406 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 38.3% |
| `conventions` | 164 | 26.1% |
| `japanese` | 143 | 22.7% |
| `writing/japanese` | 33 | 5.2% |
| `delivery/pipeline-setup` | 10 | 1.6% |
| `research/web-search` | 10 | 1.6% |
| `engineering/environment` | 7 | 1.1% |
| `engineering/secrets-in-a-check` | 6 | 1% |
| `web-search` | 6 | 1% |
| `docs/customer-doc` | 3 | 0.5% |
| `docs/design-doc` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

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
- `gh-actions-surface`
- `secrets-in-a-check`
