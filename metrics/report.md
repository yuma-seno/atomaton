# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-16.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,107 | 2% | 142 | 5,108 | 13 | 11.0 |
| Last 30 days | 2,514 | 5% | 181 | 5,108 | 13 | 12.0 |
| Last year | 3,294 | 5.6% | 208 | 10,246 | 14 | 13.4 |
| All time | 3,294 | 5.6% | 208 | 10,246 | 14 | 13.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,110 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

472 sessions.

**Ran to an end without a report:** 142 of 466 sessions whose last run the core recorded as `completed` — 30.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**958,891,590 tokens** over 490 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 489 of 490 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,089,103 | 4,097,911 | 17,628,752 | 30,306,423 | 958,891,590 |
| messages per session | 114 | 255 | 334 | 523 | 60,638 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 179 | 37.9% |
| `reviewer` | 159 | 33.7% |
| `atomaton` | 117 | 24.8% |
| `architect` | 10 | 2.1% |
| `designer` | 7 | 1.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,096 | 295 | 163 | 2.3% |
| `read` | 6,557 | 53 | 4 | 0.8% |
| `grep` | 3,261 | 38 | 2 | 1.2% |
| `edit` | 1,891 | 46 | 1 | 2.4% |
| `fetch` | 488 | 54 | 1 | 11.1% |
| `load_skill` | 443 | 1 | 1 | 0.2% |
| `get_pr` | 410 | 4 | 0 | 1% |
| `get_issue_comments` | 407 | 0 | 1 | 0% |
| `get_check_runs` | 403 | 15 | 0 | 3.7% |
| `check_merge_readiness` | 354 | 6 | 0 | 1.7% |
| `commit_and_push` | 345 | 31 | 1 | 9% |
| `write` | 318 | 4 | 0 | 1.3% |
| `get_issue` | 307 | 0 | 0 | 0% |
| `get_pr_diff` | 224 | 1 | 0 | 0.4% |
| `create_pr` | 222 | 23 | 1 | 10.4% |
| `get_branch` | 195 | 4 | 0 | 2.1% |
| `get_pr_reviews` | 170 | 0 | 0 | 0% |
| `request_close_issue` | 155 | 1 | 0 | 0.6% |
| `glob` | 154 | 0 | 1 | 0% |
| `update_pr` | 133 | 12 | 0 | 9% |
| `merge_pr` | 129 | 2 | 0 | 1.6% |
| `list` | 112 | 1 | 0 | 0.9% |
| `render` | 112 | 1 | 0 | 0.9% |
| `list_pr_review_comments` | 89 | 0 | 0 | 0% |
| `search_code` | 88 | 0 | 0 | 0% |
| `search_issues` | 87 | 0 | 0 | 0% |
| `create_sub_issue` | 75 | 2 | 0 | 2.7% |
| `launch_sub_agent` | 44 | 2 | 0 | 4.5% |
| `merge_base_into_branch` | 36 | 7 | 0 | 19.4% |
| `list_prs` | 34 | 0 | 0 | 0% |
| `delegate` | 31 | 1 | 0 | 3.2% |
| `search_remote_code` | 22 | 6 | 0 | 27.3% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `sync_branch` | 15 | 8 | 0 | 53.3% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 2 | 0 | 16.7% |
| `delegate_readonly_large` | 11 | 0 | 0 | 0% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `reload_environment` | 4 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 9,780 | 74.7% |
| `edit` | 1,555 | 11.9% |
| `search` | 926 | 7.1% |
| `open` | 471 | 3.6% |
| `verify` | 364 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 239 | 54% |
| `japanese` | 180 | 40.6% |
| `invariant-shape` | 10 | 2.3% |
| `web-search` | 5 | 1.1% |
| `vector-design` | 3 | 0.7% |
| `reference-repos` | 2 | 0.5% |
| `visual-design` | 2 | 0.5% |
| `atomaton-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |

## Last 30 days

1,120 sessions.

**Ran to an end without a report:** 329 of 1,081 sessions whose last run the core recorded as `completed` — 30.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,243,123,324 tokens** over 1,092 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 1,091 of 1,092 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,210,174 | 4,339,212 | 12,578,255 | 35,882,108 | 2,243,123,324 |
| messages per session | 111 | 248 | 355 | 598 | 145,479 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 410 | 36.6% |
| `engineer` | 381 | 34% |
| `atomaton` | 307 | 27.4% |
| `architect` | 14 | 1.3% |
| `designer` | 8 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 28,592 | 631 | 418 | 2.2% |
| `read` | 17,839 | 144 | 15 | 0.8% |
| `grep` | 8,796 | 101 | 19 | 1.1% |
| `edit` | 5,147 | 125 | 1 | 2.4% |
| `fetch` | 1,298 | 96 | 1 | 7.4% |
| `load_skill` | 1,265 | 1 | 1 | 0.1% |
| `get_check_runs` | 1,026 | 38 | 0 | 3.7% |
| `get_issue_comments` | 1,019 | 1 | 2 | 0.1% |
| `get_pr` | 999 | 5 | 2 | 0.5% |
| `get_issue` | 845 | 1 | 2 | 0.1% |
| `check_merge_readiness` | 836 | 10 | 0 | 1.2% |
| `commit_and_push` | 761 | 55 | 1 | 7.2% |
| `write` | 657 | 10 | 0 | 1.5% |
| `list` | 590 | 4 | 0 | 0.7% |
| `get_branch` | 562 | 4 | 0 | 0.7% |
| `create_pr` | 529 | 58 | 1 | 11% |
| `glob` | 522 | 0 | 1 | 0% |
| `get_pr_diff` | 505 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 459 | 0 | 0 | 0% |
| `request_close_issue` | 374 | 4 | 0 | 1.1% |
| `merge_pr` | 334 | 2 | 0 | 0.6% |
| `search_issues` | 268 | 0 | 0 | 0% |
| `search_code` | 259 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 221 | 20 | 0 | 9% |
| `create_sub_issue` | 163 | 5 | 0 | 3.1% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 116 | 0 | 4 | 0% |
| `search_remote_code` | 109 | 32 | 0 | 29.4% |
| `launch_sub_agent` | 94 | 2 | 0 | 2.1% |
| `merge_base_into_branch` | 87 | 9 | 0 | 10.3% |
| `delegate` | 62 | 2 | 0 | 3.2% |
| `delegate_readonly` | 58 | 0 | 0 | 0% |
| `create_root_issue` | 48 | 1 | 0 | 2.1% |
| `sync_branch` | 39 | 15 | 0 | 38.5% |
| `delegate_large` | 34 | 3 | 0 | 8.8% |
| `list_issues` | 31 | 2 | 0 | 6.5% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `delegate_readonly_large` | 25 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 4 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 20,944 | 73.3% |
| `edit` | 2,967 | 10.4% |
| `search` | 2,528 | 8.8% |
| `open` | 1,146 | 4% |
| `verify` | 1,007 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 673 | 53.2% |
| `japanese` | 526 | 41.6% |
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

1,420 sessions.

**Ran to an end without a report:** 384 of 1,368 sessions whose last run the core recorded as `completed` — 28.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,354,058,341 tokens** over 1,482 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,479 of 1,482 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,233,636 | 4,948,355 | 20,308,488 | 73,718,100 | 3,354,058,341 |
| messages per session | 114 | 268 | 450 | 731 | 196,953 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 534 | 37.6% |
| `engineer` | 478 | 33.7% |
| `atomaton` | 385 | 27.1% |
| `architect` | 15 | 1.1% |
| `designer` | 8 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,863 | 799 | 539 | 2.2% |
| `read` | 23,980 | 176 | 15 | 0.7% |
| `grep` | 13,570 | 213 | 39 | 1.6% |
| `edit` | 7,307 | 160 | 1 | 2.2% |
| `fetch` | 2,340 | 194 | 1 | 8.3% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,372 | 1 | 12 | 0.1% |
| `get_check_runs` | 1,365 | 51 | 0 | 3.7% |
| `get_pr` | 1,348 | 14 | 2 | 1% |
| `load_skill` | 1,346 | 10 | 1 | 0.7% |
| `get_issue` | 1,205 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,043 | 10 | 0 | 1% |
| `commit_and_push` | 957 | 64 | 1 | 6.7% |
| `list` | 952 | 9 | 0 | 0.9% |
| `write` | 856 | 12 | 0 | 1.4% |
| `glob` | 840 | 1 | 2 | 0.1% |
| `get_branch` | 767 | 4 | 0 | 0.5% |
| `create_pr` | 699 | 113 | 1 | 16.2% |
| `get_pr_diff` | 644 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 0 | 0 | 0% |
| `request_close_issue` | 476 | 5 | 0 | 1.1% |
| `merge_pr` | 399 | 2 | 0 | 0.5% |
| `search_issues` | 399 | 0 | 3 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `search_code` | 311 | 0 | 2 | 0% |
| `update_pr` | 221 | 20 | 0 | 9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 185 | 5 | 0 | 2.7% |
| `list_prs` | 183 | 0 | 4 | 0% |
| `search_remote_code` | 152 | 46 | 0 | 30.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 120 | 4 | 0 | 3.3% |
| `delegate` | 91 | 2 | 0 | 2.2% |
| `merge_base_into_branch` | 91 | 9 | 0 | 9.9% |
| `delegate_readonly` | 87 | 0 | 0 | 0% |
| `create_root_issue` | 81 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 55 | 22 | 0 | 40% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 42 | 3 | 0 | 7.1% |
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
| `reload_environment` | 5 | 0 | 0 | 0% |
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
| `other` | 27,553 | 74.7% |
| `edit` | 3,599 | 9.8% |
| `search` | 3,055 | 8.3% |
| `open` | 1,409 | 3.8% |
| `verify` | 1,247 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 673 | 43.3% |
| `japanese` | 526 | 33.8% |
| `project/conventions` | 241 | 15.5% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 15 | 1% |
| `web-search` | 14 | 0.9% |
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

1,535 sessions.

**Ran to an end without a report:** 384 of 1,368 sessions whose last run the core recorded as `completed` — 28.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 115 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,354,058,341 tokens** over 1,482 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,479 of 1,482 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,233,636 | 4,948,355 | 20,308,488 | 73,718,100 | 3,354,058,341 |
| messages per session | 107 | 260 | 445 | 731 | 197,435 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 559 | 36.4% |
| `reviewer` | 543 | 35.4% |
| `atomaton` | 409 | 26.6% |
| `architect` | 15 | 1% |
| `designer` | 8 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,863 | 799 | 539 | 2.2% |
| `read` | 23,980 | 176 | 15 | 0.7% |
| `grep` | 13,570 | 213 | 39 | 1.6% |
| `edit` | 7,307 | 160 | 1 | 2.2% |
| `fetch` | 2,340 | 194 | 1 | 8.3% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,372 | 1 | 12 | 0.1% |
| `get_check_runs` | 1,365 | 51 | 0 | 3.7% |
| `get_pr` | 1,348 | 14 | 2 | 1% |
| `load_skill` | 1,346 | 10 | 1 | 0.7% |
| `get_issue` | 1,205 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,043 | 10 | 0 | 1% |
| `commit_and_push` | 957 | 64 | 1 | 6.7% |
| `list` | 952 | 9 | 0 | 0.9% |
| `write` | 856 | 12 | 0 | 1.4% |
| `glob` | 840 | 1 | 2 | 0.1% |
| `get_branch` | 767 | 4 | 0 | 0.5% |
| `create_pr` | 699 | 113 | 1 | 16.2% |
| `get_pr_diff` | 644 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 0 | 0 | 0% |
| `request_close_issue` | 476 | 5 | 0 | 1.1% |
| `merge_pr` | 399 | 2 | 0 | 0.5% |
| `search_issues` | 399 | 0 | 3 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `search_code` | 311 | 0 | 2 | 0% |
| `update_pr` | 221 | 20 | 0 | 9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 185 | 5 | 0 | 2.7% |
| `list_prs` | 183 | 0 | 4 | 0% |
| `search_remote_code` | 152 | 46 | 0 | 30.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 120 | 4 | 0 | 3.3% |
| `delegate` | 91 | 2 | 0 | 2.2% |
| `merge_base_into_branch` | 91 | 9 | 0 | 9.9% |
| `delegate_readonly` | 87 | 0 | 0 | 0% |
| `create_root_issue` | 81 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 55 | 22 | 0 | 40% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 42 | 3 | 0 | 7.1% |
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
| `reload_environment` | 5 | 0 | 0 | 0% |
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
| `other` | 27,553 | 74.7% |
| `edit` | 3,599 | 9.8% |
| `search` | 3,055 | 8.3% |
| `open` | 1,409 | 3.8% |
| `verify` | 1,247 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 673 | 43.3% |
| `japanese` | 526 | 33.8% |
| `project/conventions` | 241 | 15.5% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 15 | 1% |
| `web-search` | 14 | 0.9% |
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
