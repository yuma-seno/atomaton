# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-16.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,082 | 2.2% | 146 | 5,108 | 13 | 11.1 |
| Last 30 days | 2,477 | 5.1% | 183 | 5,108 | 14 | 12.1 |
| Last year | 3,257 | 5.6% | 210 | 10,246 | 14 | 13.6 |
| All time | 3,257 | 5.6% | 210 | 10,246 | 14 | 13.6 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,073 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

466 sessions.

**Ran to an end without a report:** 144 of 458 sessions whose last run the core recorded as `completed` — 31.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**968,436,066 tokens** over 474 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 473 of 474 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,188,909 | 4,360,042 | 17,628,752 | 30,306,423 | 968,436,066 |
| messages per session | 114 | 255 | 334 | 523 | 60,111 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 173 | 37.1% |
| `reviewer` | 155 | 33.3% |
| `atomaton` | 119 | 25.5% |
| `architect` | 12 | 2.6% |
| `designer` | 7 | 1.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,862 | 279 | 157 | 2.2% |
| `read` | 6,665 | 48 | 3 | 0.7% |
| `grep` | 3,308 | 37 | 2 | 1.1% |
| `edit` | 1,901 | 46 | 0 | 2.4% |
| `fetch` | 484 | 54 | 1 | 11.2% |
| `load_skill` | 453 | 1 | 0 | 0.2% |
| `get_issue_comments` | 409 | 0 | 0 | 0% |
| `get_pr` | 404 | 4 | 0 | 1% |
| `get_check_runs` | 398 | 14 | 0 | 3.5% |
| `check_merge_readiness` | 355 | 6 | 0 | 1.7% |
| `commit_and_push` | 337 | 30 | 0 | 8.9% |
| `get_issue` | 308 | 0 | 0 | 0% |
| `write` | 272 | 4 | 0 | 1.5% |
| `get_pr_diff` | 222 | 1 | 0 | 0.5% |
| `create_pr` | 218 | 23 | 0 | 10.6% |
| `get_branch` | 184 | 4 | 0 | 2.2% |
| `get_pr_reviews` | 172 | 0 | 0 | 0% |
| `request_close_issue` | 152 | 1 | 0 | 0.7% |
| `glob` | 150 | 0 | 1 | 0% |
| `merge_pr` | 127 | 2 | 0 | 1.6% |
| `update_pr` | 127 | 11 | 0 | 8.7% |
| `list` | 114 | 1 | 0 | 0.9% |
| `render` | 112 | 1 | 0 | 0.9% |
| `search_issues` | 92 | 0 | 0 | 0% |
| `list_pr_review_comments` | 91 | 0 | 0 | 0% |
| `search_code` | 89 | 0 | 0 | 0% |
| `create_sub_issue` | 77 | 2 | 0 | 2.6% |
| `launch_sub_agent` | 42 | 2 | 0 | 4.8% |
| `list_prs` | 32 | 0 | 0 | 0% |
| `merge_base_into_branch` | 32 | 3 | 0 | 9.4% |
| `delegate` | 24 | 1 | 0 | 4.2% |
| `search_remote_code` | 21 | 5 | 0 | 23.8% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `sync_branch` | 13 | 7 | 0 | 53.8% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_readonly_large` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `list_issues` | 10 | 0 | 0 | 0% |
| `delegate_large` | 7 | 2 | 0 | 28.6% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `reload_environment` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 9,614 | 74.7% |
| `edit` | 1,533 | 11.9% |
| `search` | 898 | 7% |
| `open` | 436 | 3.4% |
| `verify` | 381 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 242 | 53.4% |
| `japanese` | 187 | 41.3% |
| `invariant-shape` | 10 | 2.2% |
| `web-search` | 5 | 1.1% |
| `vector-design` | 3 | 0.7% |
| `reference-repos` | 2 | 0.4% |
| `visual-design` | 2 | 0.4% |
| `atomaton-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |

## Last 30 days

1,104 sessions.

**Ran to an end without a report:** 328 of 1,065 sessions whose last run the core recorded as `completed` — 30.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,231,023,415 tokens** over 1,071 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 1,070 of 1,071 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,233,636 | 4,376,923 | 12,578,255 | 35,882,108 | 2,231,023,415 |
| messages per session | 111 | 247 | 355 | 598 | 143,891 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 403 | 36.5% |
| `engineer` | 373 | 33.8% |
| `atomaton` | 306 | 27.7% |
| `architect` | 14 | 1.3% |
| `designer` | 8 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 28,242 | 613 | 411 | 2.2% |
| `read` | 17,755 | 139 | 14 | 0.8% |
| `grep` | 8,756 | 99 | 19 | 1.1% |
| `edit` | 5,110 | 122 | 0 | 2.4% |
| `fetch` | 1,291 | 96 | 1 | 7.4% |
| `load_skill` | 1,262 | 1 | 0 | 0.1% |
| `get_check_runs` | 1,015 | 37 | 0 | 3.6% |
| `get_issue_comments` | 1,006 | 1 | 1 | 0.1% |
| `get_pr` | 988 | 5 | 2 | 0.5% |
| `get_issue` | 840 | 1 | 2 | 0.1% |
| `check_merge_readiness` | 827 | 10 | 0 | 1.2% |
| `commit_and_push` | 749 | 54 | 0 | 7.2% |
| `write` | 611 | 10 | 0 | 1.6% |
| `list` | 588 | 4 | 0 | 0.7% |
| `get_branch` | 551 | 4 | 0 | 0.7% |
| `create_pr` | 522 | 58 | 0 | 11.1% |
| `glob` | 515 | 0 | 1 | 0% |
| `get_pr_diff` | 499 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 458 | 0 | 0 | 0% |
| `request_close_issue` | 368 | 4 | 0 | 1.1% |
| `merge_pr` | 329 | 2 | 0 | 0.6% |
| `search_issues` | 268 | 0 | 0 | 0% |
| `search_code` | 259 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 215 | 19 | 0 | 8.8% |
| `create_sub_issue` | 160 | 5 | 0 | 3.1% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 114 | 0 | 4 | 0% |
| `search_remote_code` | 108 | 31 | 0 | 28.7% |
| `launch_sub_agent` | 91 | 2 | 0 | 2.2% |
| `merge_base_into_branch` | 82 | 5 | 0 | 6.1% |
| `delegate_readonly` | 58 | 0 | 0 | 0% |
| `delegate` | 55 | 2 | 0 | 3.6% |
| `create_root_issue` | 48 | 1 | 0 | 2.1% |
| `sync_branch` | 37 | 14 | 0 | 37.8% |
| `list_issues` | 31 | 2 | 0 | 6.5% |
| `delegate_large` | 29 | 3 | 0 | 10.3% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `delegate_readonly_large` | 25 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `reload_environment` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 20,717 | 73.4% |
| `edit` | 2,940 | 10.4% |
| `search` | 2,472 | 8.8% |
| `open` | 1,108 | 3.9% |
| `verify` | 1,005 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 670 | 53.1% |
| `japanese` | 526 | 41.7% |
| `project/conventions` | 16 | 1.3% |
| `invariant-shape` | 15 | 1.2% |
| `web-search` | 14 | 1.1% |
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

1,404 sessions.

**Ran to an end without a report:** 383 of 1,352 sessions whose last run the core recorded as `completed` — 28.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,341,958,432 tokens** over 1,461 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,458 of 1,461 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,249,680 | 4,970,453 | 20,308,488 | 73,718,100 | 3,341,958,432 |
| messages per session | 114 | 268 | 450 | 731 | 195,365 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 527 | 37.5% |
| `engineer` | 470 | 33.5% |
| `atomaton` | 384 | 27.4% |
| `architect` | 15 | 1.1% |
| `designer` | 8 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,513 | 781 | 532 | 2.1% |
| `read` | 23,896 | 171 | 14 | 0.7% |
| `grep` | 13,530 | 211 | 39 | 1.6% |
| `edit` | 7,270 | 157 | 0 | 2.2% |
| `fetch` | 2,333 | 194 | 1 | 8.3% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,359 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,354 | 50 | 0 | 3.7% |
| `load_skill` | 1,343 | 10 | 0 | 0.7% |
| `get_pr` | 1,337 | 14 | 2 | 1% |
| `get_issue` | 1,200 | 15 | 7 | 1.3% |
| `check_merge_readiness` | 1,034 | 10 | 0 | 1% |
| `list` | 950 | 9 | 0 | 0.9% |
| `commit_and_push` | 945 | 63 | 0 | 6.7% |
| `glob` | 833 | 1 | 2 | 0.1% |
| `write` | 810 | 12 | 0 | 1.5% |
| `get_branch` | 756 | 4 | 0 | 0.5% |
| `create_pr` | 692 | 113 | 0 | 16.3% |
| `get_pr_diff` | 638 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 540 | 0 | 0 | 0% |
| `request_close_issue` | 470 | 5 | 0 | 1.1% |
| `search_issues` | 399 | 0 | 3 | 0% |
| `merge_pr` | 394 | 2 | 0 | 0.5% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `search_code` | 311 | 0 | 2 | 0% |
| `update_pr` | 215 | 19 | 0 | 8.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 182 | 5 | 0 | 2.7% |
| `list_prs` | 181 | 0 | 4 | 0% |
| `search_remote_code` | 151 | 45 | 0 | 29.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 117 | 4 | 0 | 3.4% |
| `delegate_readonly` | 87 | 0 | 0 | 0% |
| `merge_base_into_branch` | 86 | 5 | 0 | 5.8% |
| `delegate` | 84 | 2 | 0 | 2.4% |
| `create_root_issue` | 81 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 53 | 21 | 0 | 39.6% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 37 | 3 | 0 | 8.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `delegate_readonly_large` | 32 | 0 | 3 | 0% |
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
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `reload_environment` | 4 | 0 | 0 | 0% |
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
| `other` | 27,326 | 74.8% |
| `edit` | 3,572 | 9.8% |
| `search` | 2,999 | 8.2% |
| `open` | 1,371 | 3.8% |
| `verify` | 1,245 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 670 | 43.1% |
| `japanese` | 526 | 33.9% |
| `project/conventions` | 241 | 15.5% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 15 | 1% |
| `web-search` | 14 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.5% |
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

1,519 sessions.

**Ran to an end without a report:** 383 of 1,352 sessions whose last run the core recorded as `completed` — 28.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 115 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,341,958,432 tokens** over 1,461 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,458 of 1,461 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,249,680 | 4,970,453 | 20,308,488 | 73,718,100 | 3,341,958,432 |
| messages per session | 107 | 261 | 445 | 731 | 195,847 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 551 | 36.3% |
| `reviewer` | 536 | 35.3% |
| `atomaton` | 408 | 26.9% |
| `architect` | 15 | 1% |
| `designer` | 8 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,513 | 781 | 532 | 2.1% |
| `read` | 23,896 | 171 | 14 | 0.7% |
| `grep` | 13,530 | 211 | 39 | 1.6% |
| `edit` | 7,270 | 157 | 0 | 2.2% |
| `fetch` | 2,333 | 194 | 1 | 8.3% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,359 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,354 | 50 | 0 | 3.7% |
| `load_skill` | 1,343 | 10 | 0 | 0.7% |
| `get_pr` | 1,337 | 14 | 2 | 1% |
| `get_issue` | 1,200 | 15 | 7 | 1.3% |
| `check_merge_readiness` | 1,034 | 10 | 0 | 1% |
| `list` | 950 | 9 | 0 | 0.9% |
| `commit_and_push` | 945 | 63 | 0 | 6.7% |
| `glob` | 833 | 1 | 2 | 0.1% |
| `write` | 810 | 12 | 0 | 1.5% |
| `get_branch` | 756 | 4 | 0 | 0.5% |
| `create_pr` | 692 | 113 | 0 | 16.3% |
| `get_pr_diff` | 638 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 540 | 0 | 0 | 0% |
| `request_close_issue` | 470 | 5 | 0 | 1.1% |
| `search_issues` | 399 | 0 | 3 | 0% |
| `merge_pr` | 394 | 2 | 0 | 0.5% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `search_code` | 311 | 0 | 2 | 0% |
| `update_pr` | 215 | 19 | 0 | 8.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 182 | 5 | 0 | 2.7% |
| `list_prs` | 181 | 0 | 4 | 0% |
| `search_remote_code` | 151 | 45 | 0 | 29.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 117 | 4 | 0 | 3.4% |
| `delegate_readonly` | 87 | 0 | 0 | 0% |
| `merge_base_into_branch` | 86 | 5 | 0 | 5.8% |
| `delegate` | 84 | 2 | 0 | 2.4% |
| `create_root_issue` | 81 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 53 | 21 | 0 | 39.6% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 37 | 3 | 0 | 8.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `delegate_readonly_large` | 32 | 0 | 3 | 0% |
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
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `reload_environment` | 4 | 0 | 0 | 0% |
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
| `other` | 27,326 | 74.8% |
| `edit` | 3,572 | 9.8% |
| `search` | 2,999 | 8.2% |
| `open` | 1,371 | 3.8% |
| `verify` | 1,245 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 670 | 43.1% |
| `japanese` | 526 | 33.9% |
| `project/conventions` | 241 | 15.5% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 15 | 1% |
| `web-search` | 14 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.5% |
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
