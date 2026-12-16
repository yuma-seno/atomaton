# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-16.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,191 | 1.8% | 122 | 5,108 | 12 | 10.6 |
| Last 30 days | 2,598 | 4.8% | 170 | 5,108 | 13 | 11.8 |
| Last year | 3,378 | 5.4% | 203 | 10,246 | 13 | 13.3 |
| All time | 3,378 | 5.4% | 203 | 10,246 | 13 | 13.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,194 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

504 sessions.

**Ran to an end without a report:** 146 of 498 sessions whose last run the core recorded as `completed` — 29.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**982,778,088 tokens** over 533 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 532 of 533 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 990,280 | 3,960,230 | 11,979,849 | 30,306,423 | 982,778,088 |
| messages per session | 109 | 245 | 331 | 523 | 62,487 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 189 | 37.5% |
| `reviewer` | 173 | 34.3% |
| `atomaton` | 123 | 24.4% |
| `architect` | 12 | 2.4% |
| `designer` | 7 | 1.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,376 | 314 | 175 | 2.3% |
| `read` | 6,632 | 60 | 6 | 0.9% |
| `grep` | 3,304 | 43 | 2 | 1.3% |
| `edit` | 1,935 | 48 | 1 | 2.5% |
| `fetch` | 521 | 54 | 1 | 10.4% |
| `load_skill` | 458 | 1 | 1 | 0.2% |
| `get_pr` | 426 | 5 | 1 | 1.2% |
| `get_check_runs` | 418 | 16 | 0 | 3.8% |
| `get_issue_comments` | 413 | 0 | 1 | 0% |
| `check_merge_readiness` | 376 | 6 | 0 | 1.6% |
| `commit_and_push` | 369 | 35 | 1 | 9.5% |
| `write` | 330 | 4 | 0 | 1.2% |
| `get_issue` | 312 | 0 | 0 | 0% |
| `create_pr` | 247 | 30 | 1 | 12.1% |
| `get_pr_diff` | 234 | 1 | 0 | 0.4% |
| `get_branch` | 212 | 4 | 0 | 1.9% |
| `get_pr_reviews` | 170 | 1 | 0 | 0.6% |
| `request_close_issue` | 170 | 1 | 0 | 0.6% |
| `glob` | 159 | 0 | 1 | 0% |
| `merge_pr` | 139 | 2 | 0 | 1.4% |
| `update_pr` | 137 | 12 | 0 | 8.8% |
| `list` | 114 | 1 | 0 | 0.9% |
| `render` | 112 | 1 | 0 | 0.9% |
| `search_code` | 95 | 0 | 0 | 0% |
| `search_issues` | 91 | 1 | 0 | 1.1% |
| `list_pr_review_comments` | 89 | 0 | 0 | 0% |
| `create_sub_issue` | 83 | 5 | 1 | 6% |
| `launch_sub_agent` | 51 | 2 | 0 | 3.9% |
| `merge_base_into_branch` | 43 | 10 | 0 | 23.3% |
| `list_prs` | 38 | 0 | 0 | 0% |
| `delegate` | 32 | 1 | 0 | 3.1% |
| `search_remote_code` | 25 | 7 | 0 | 28% |
| `sync_branch` | 20 | 12 | 0 | 60% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `delegate_readonly_large` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 2 | 0 | 16.7% |
| `delegate_readonly` | 12 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `reload_environment` | 6 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 9,915 | 74.1% |
| `edit` | 1,614 | 12.1% |
| `search` | 956 | 7.1% |
| `open` | 515 | 3.9% |
| `verify` | 376 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 249 | 54.4% |
| `japanese` | 183 | 40% |
| `invariant-shape` | 11 | 2.4% |
| `web-search` | 6 | 1.3% |
| `vector-design` | 3 | 0.7% |
| `reference-repos` | 2 | 0.4% |
| `visual-design` | 2 | 0.4% |
| `atomaton-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |

## Last 30 days

1,152 sessions.

**Ran to an end without a report:** 333 of 1,113 sessions whose last run the core recorded as `completed` — 29.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,267,009,822 tokens** over 1,135 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 1,134 of 1,135 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,146,767 | 4,251,358 | 11,979,849 | 35,882,108 | 2,267,009,822 |
| messages per session | 110 | 245 | 355 | 598 | 147,328 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 424 | 36.8% |
| `engineer` | 391 | 33.9% |
| `atomaton` | 313 | 27.2% |
| `architect` | 16 | 1.4% |
| `designer` | 8 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 28,872 | 650 | 430 | 2.3% |
| `read` | 17,914 | 151 | 17 | 0.8% |
| `grep` | 8,839 | 106 | 19 | 1.2% |
| `edit` | 5,191 | 127 | 1 | 2.4% |
| `fetch` | 1,331 | 96 | 1 | 7.2% |
| `load_skill` | 1,280 | 1 | 1 | 0.1% |
| `get_check_runs` | 1,041 | 39 | 0 | 3.7% |
| `get_issue_comments` | 1,025 | 1 | 2 | 0.1% |
| `get_pr` | 1,015 | 6 | 3 | 0.6% |
| `check_merge_readiness` | 858 | 10 | 0 | 1.2% |
| `get_issue` | 850 | 1 | 2 | 0.1% |
| `commit_and_push` | 785 | 59 | 1 | 7.5% |
| `write` | 669 | 10 | 0 | 1.5% |
| `list` | 592 | 4 | 0 | 0.7% |
| `get_branch` | 579 | 4 | 0 | 0.7% |
| `create_pr` | 554 | 65 | 1 | 11.7% |
| `glob` | 527 | 0 | 1 | 0% |
| `get_pr_diff` | 515 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 459 | 1 | 0 | 0.2% |
| `request_close_issue` | 389 | 4 | 0 | 1% |
| `merge_pr` | 344 | 2 | 0 | 0.6% |
| `search_issues` | 272 | 1 | 0 | 0.4% |
| `search_code` | 266 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 225 | 20 | 0 | 8.9% |
| `create_sub_issue` | 171 | 8 | 1 | 4.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 120 | 0 | 4 | 0% |
| `search_remote_code` | 112 | 33 | 0 | 29.5% |
| `launch_sub_agent` | 101 | 2 | 0 | 2% |
| `merge_base_into_branch` | 94 | 12 | 0 | 12.8% |
| `delegate` | 63 | 2 | 0 | 3.2% |
| `delegate_readonly` | 60 | 0 | 0 | 0% |
| `create_root_issue` | 48 | 1 | 0 | 2.1% |
| `sync_branch` | 44 | 19 | 0 | 43.2% |
| `delegate_large` | 34 | 3 | 0 | 8.8% |
| `list_issues` | 31 | 2 | 0 | 6.5% |
| `delegate_readonly_large` | 28 | 0 | 0 | 0% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 21,079 | 73% |
| `edit` | 3,026 | 10.5% |
| `search` | 2,558 | 8.9% |
| `open` | 1,190 | 4.1% |
| `verify` | 1,019 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 683 | 53.4% |
| `japanese` | 529 | 41.3% |
| `invariant-shape` | 16 | 1.3% |
| `project/conventions` | 16 | 1.3% |
| `web-search` | 15 | 1.2% |
| `vector-design` | 4 | 0.3% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `reference-repos` | 2 | 0.2% |
| `research/web-search` | 2 | 0.2% |
| `writing/japanese` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

1,452 sessions.

**Ran to an end without a report:** 388 of 1,400 sessions whose last run the core recorded as `completed` — 27.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,377,944,839 tokens** over 1,525 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,522 of 1,525 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,193,332 | 4,883,044 | 17,629,142 | 73,718,100 | 3,377,944,839 |
| messages per session | 113 | 266 | 450 | 731 | 198,802 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 548 | 37.7% |
| `engineer` | 488 | 33.6% |
| `atomaton` | 391 | 26.9% |
| `architect` | 17 | 1.2% |
| `designer` | 8 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,143 | 818 | 551 | 2.2% |
| `read` | 24,055 | 183 | 17 | 0.8% |
| `grep` | 13,613 | 218 | 39 | 1.6% |
| `edit` | 7,351 | 162 | 1 | 2.2% |
| `fetch` | 2,373 | 194 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,380 | 52 | 0 | 3.8% |
| `get_issue_comments` | 1,378 | 1 | 12 | 0.1% |
| `get_pr` | 1,364 | 15 | 3 | 1.1% |
| `load_skill` | 1,361 | 10 | 1 | 0.7% |
| `get_issue` | 1,210 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,065 | 10 | 0 | 0.9% |
| `commit_and_push` | 981 | 68 | 1 | 6.9% |
| `list` | 954 | 9 | 0 | 0.9% |
| `write` | 868 | 12 | 0 | 1.4% |
| `glob` | 845 | 1 | 2 | 0.1% |
| `get_branch` | 784 | 4 | 0 | 0.5% |
| `create_pr` | 724 | 120 | 1 | 16.6% |
| `get_pr_diff` | 654 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `request_close_issue` | 491 | 5 | 0 | 1% |
| `merge_pr` | 409 | 2 | 0 | 0.5% |
| `search_issues` | 403 | 1 | 3 | 0.2% |
| `search_code` | 318 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 225 | 20 | 0 | 8.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 193 | 8 | 1 | 4.1% |
| `list_prs` | 187 | 0 | 4 | 0% |
| `search_remote_code` | 155 | 47 | 0 | 30.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 127 | 4 | 0 | 3.1% |
| `merge_base_into_branch` | 98 | 12 | 0 | 12.2% |
| `delegate` | 92 | 2 | 0 | 2.2% |
| `delegate_readonly` | 89 | 0 | 0 | 0% |
| `create_root_issue` | 81 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 60 | 26 | 0 | 43.3% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 42 | 3 | 0 | 7.1% |
| `delegate_readonly_large` | 35 | 0 | 3 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `reload_environment` | 7 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,688 | 74.5% |
| `edit` | 3,658 | 9.8% |
| `search` | 3,085 | 8.3% |
| `open` | 1,453 | 3.9% |
| `verify` | 1,259 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 683 | 43.5% |
| `japanese` | 529 | 33.7% |
| `project/conventions` | 241 | 15.3% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 1% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `vector-design` | 4 | 0.3% |
| `docs/customer-doc` | 3 | 0.2% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `reference-repos` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## All time

1,567 sessions.

**Ran to an end without a report:** 388 of 1,400 sessions whose last run the core recorded as `completed` — 27.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 115 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,377,944,839 tokens** over 1,525 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,522 of 1,525 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,193,332 | 4,883,044 | 17,629,142 | 73,718,100 | 3,377,944,839 |
| messages per session | 105 | 259 | 445 | 731 | 199,284 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 569 | 36.3% |
| `reviewer` | 557 | 35.5% |
| `atomaton` | 415 | 26.5% |
| `architect` | 17 | 1.1% |
| `designer` | 8 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,143 | 818 | 551 | 2.2% |
| `read` | 24,055 | 183 | 17 | 0.8% |
| `grep` | 13,613 | 218 | 39 | 1.6% |
| `edit` | 7,351 | 162 | 1 | 2.2% |
| `fetch` | 2,373 | 194 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,380 | 52 | 0 | 3.8% |
| `get_issue_comments` | 1,378 | 1 | 12 | 0.1% |
| `get_pr` | 1,364 | 15 | 3 | 1.1% |
| `load_skill` | 1,361 | 10 | 1 | 0.7% |
| `get_issue` | 1,210 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,065 | 10 | 0 | 0.9% |
| `commit_and_push` | 981 | 68 | 1 | 6.9% |
| `list` | 954 | 9 | 0 | 0.9% |
| `write` | 868 | 12 | 0 | 1.4% |
| `glob` | 845 | 1 | 2 | 0.1% |
| `get_branch` | 784 | 4 | 0 | 0.5% |
| `create_pr` | 724 | 120 | 1 | 16.6% |
| `get_pr_diff` | 654 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `request_close_issue` | 491 | 5 | 0 | 1% |
| `merge_pr` | 409 | 2 | 0 | 0.5% |
| `search_issues` | 403 | 1 | 3 | 0.2% |
| `search_code` | 318 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 225 | 20 | 0 | 8.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 193 | 8 | 1 | 4.1% |
| `list_prs` | 187 | 0 | 4 | 0% |
| `search_remote_code` | 155 | 47 | 0 | 30.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 127 | 4 | 0 | 3.1% |
| `merge_base_into_branch` | 98 | 12 | 0 | 12.2% |
| `delegate` | 92 | 2 | 0 | 2.2% |
| `delegate_readonly` | 89 | 0 | 0 | 0% |
| `create_root_issue` | 81 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 60 | 26 | 0 | 43.3% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 42 | 3 | 0 | 7.1% |
| `delegate_readonly_large` | 35 | 0 | 3 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `reload_environment` | 7 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,688 | 74.5% |
| `edit` | 3,658 | 9.8% |
| `search` | 3,085 | 8.3% |
| `open` | 1,453 | 3.9% |
| `verify` | 1,259 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 683 | 43.5% |
| `japanese` | 529 | 33.7% |
| `project/conventions` | 241 | 15.3% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 1% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `vector-design` | 4 | 0.3% |
| `docs/customer-doc` | 3 | 0.2% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `reference-repos` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-16 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-16 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-16 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
