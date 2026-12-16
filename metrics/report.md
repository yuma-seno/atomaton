# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-16.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,140 | 1.9% | 135 | 5,108 | 13 | 10.9 |
| Last 30 days | 2,547 | 4.9% | 177 | 5,108 | 13 | 12.0 |
| Last year | 3,327 | 5.5% | 207 | 10,246 | 14 | 13.4 |
| All time | 3,327 | 5.5% | 207 | 10,246 | 14 | 13.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,143 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

489 sessions.

**Ran to an end without a report:** 147 of 483 sessions whose last run the core recorded as `completed` — 30.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**965,304,940 tokens** over 505 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 504 of 505 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,049,082 | 4,047,714 | 11,979,849 | 30,306,423 | 965,304,940 |
| messages per session | 110 | 250 | 334 | 523 | 61,470 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 184 | 37.6% |
| `reviewer` | 165 | 33.7% |
| `atomaton` | 121 | 24.7% |
| `architect` | 12 | 2.5% |
| `designer` | 7 | 1.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,217 | 308 | 168 | 2.3% |
| `read` | 6,590 | 55 | 4 | 0.8% |
| `grep` | 3,283 | 39 | 2 | 1.2% |
| `edit` | 1,906 | 46 | 1 | 2.4% |
| `fetch` | 512 | 54 | 1 | 10.5% |
| `load_skill` | 453 | 1 | 1 | 0.2% |
| `get_pr` | 419 | 5 | 1 | 1.2% |
| `get_check_runs` | 411 | 16 | 0 | 3.9% |
| `get_issue_comments` | 410 | 0 | 1 | 0% |
| `check_merge_readiness` | 359 | 6 | 0 | 1.7% |
| `commit_and_push` | 357 | 32 | 1 | 9% |
| `write` | 328 | 4 | 0 | 1.2% |
| `get_issue` | 309 | 0 | 0 | 0% |
| `create_pr` | 232 | 27 | 1 | 11.6% |
| `get_pr_diff` | 227 | 1 | 0 | 0.4% |
| `get_branch` | 204 | 4 | 0 | 2% |
| `get_pr_reviews` | 170 | 1 | 0 | 0.6% |
| `request_close_issue` | 160 | 1 | 0 | 0.6% |
| `glob` | 159 | 0 | 1 | 0% |
| `update_pr` | 135 | 12 | 0 | 8.9% |
| `merge_pr` | 132 | 2 | 0 | 1.5% |
| `list` | 114 | 1 | 0 | 0.9% |
| `render` | 112 | 1 | 0 | 0.9% |
| `search_code` | 92 | 1 | 0 | 1.1% |
| `list_pr_review_comments` | 89 | 0 | 0 | 0% |
| `search_issues` | 89 | 0 | 0 | 0% |
| `create_sub_issue` | 80 | 2 | 0 | 2.5% |
| `launch_sub_agent` | 47 | 2 | 0 | 4.3% |
| `merge_base_into_branch` | 39 | 9 | 0 | 23.1% |
| `list_prs` | 37 | 0 | 0 | 0% |
| `delegate` | 32 | 1 | 0 | 3.1% |
| `search_remote_code` | 23 | 6 | 0 | 26.1% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `sync_branch` | 17 | 10 | 0 | 58.8% |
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
| `other` | 9,857 | 74.6% |
| `edit` | 1,575 | 11.9% |
| `search` | 932 | 7.1% |
| `open` | 487 | 3.7% |
| `verify` | 366 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 245 | 54.1% |
| `japanese` | 182 | 40.2% |
| `invariant-shape` | 11 | 2.4% |
| `web-search` | 6 | 1.3% |
| `vector-design` | 3 | 0.7% |
| `reference-repos` | 2 | 0.4% |
| `visual-design` | 2 | 0.4% |
| `atomaton-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |

## Last 30 days

1,137 sessions.

**Ran to an end without a report:** 334 of 1,098 sessions whose last run the core recorded as `completed` — 30.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,249,536,674 tokens** over 1,107 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 1,106 of 1,107 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,187,257 | 4,338,372 | 11,979,849 | 35,882,108 | 2,249,536,674 |
| messages per session | 110 | 246 | 355 | 598 | 146,311 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 416 | 36.6% |
| `engineer` | 386 | 33.9% |
| `atomaton` | 311 | 27.4% |
| `architect` | 16 | 1.4% |
| `designer` | 8 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 28,713 | 644 | 423 | 2.2% |
| `read` | 17,872 | 146 | 15 | 0.8% |
| `grep` | 8,818 | 102 | 19 | 1.2% |
| `edit` | 5,162 | 125 | 1 | 2.4% |
| `fetch` | 1,322 | 96 | 1 | 7.3% |
| `load_skill` | 1,275 | 1 | 1 | 0.1% |
| `get_check_runs` | 1,034 | 39 | 0 | 3.8% |
| `get_issue_comments` | 1,022 | 1 | 2 | 0.1% |
| `get_pr` | 1,008 | 6 | 3 | 0.6% |
| `get_issue` | 847 | 1 | 2 | 0.1% |
| `check_merge_readiness` | 841 | 10 | 0 | 1.2% |
| `commit_and_push` | 773 | 56 | 1 | 7.2% |
| `write` | 667 | 10 | 0 | 1.5% |
| `list` | 592 | 4 | 0 | 0.7% |
| `get_branch` | 571 | 4 | 0 | 0.7% |
| `create_pr` | 539 | 62 | 1 | 11.5% |
| `glob` | 527 | 0 | 1 | 0% |
| `get_pr_diff` | 508 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 459 | 1 | 0 | 0.2% |
| `request_close_issue` | 379 | 4 | 0 | 1.1% |
| `merge_pr` | 337 | 2 | 0 | 0.6% |
| `search_issues` | 270 | 0 | 0 | 0% |
| `search_code` | 263 | 1 | 2 | 0.4% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 223 | 20 | 0 | 9% |
| `create_sub_issue` | 168 | 5 | 0 | 3% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 119 | 0 | 4 | 0% |
| `search_remote_code` | 110 | 32 | 0 | 29.1% |
| `launch_sub_agent` | 97 | 2 | 0 | 2.1% |
| `merge_base_into_branch` | 90 | 11 | 0 | 12.2% |
| `delegate` | 63 | 2 | 0 | 3.2% |
| `delegate_readonly` | 60 | 0 | 0 | 0% |
| `create_root_issue` | 48 | 1 | 0 | 2.1% |
| `sync_branch` | 41 | 17 | 0 | 41.5% |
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
| `other` | 21,021 | 73.2% |
| `edit` | 2,987 | 10.4% |
| `search` | 2,534 | 8.8% |
| `open` | 1,162 | 4% |
| `verify` | 1,009 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 679 | 53.3% |
| `japanese` | 528 | 41.4% |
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

1,437 sessions.

**Ran to an end without a report:** 389 of 1,385 sessions whose last run the core recorded as `completed` — 28.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,360,471,691 tokens** over 1,497 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,494 of 1,497 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,221,711 | 4,919,495 | 20,308,488 | 73,718,100 | 3,360,471,691 |
| messages per session | 113 | 268 | 450 | 731 | 197,785 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 540 | 37.6% |
| `engineer` | 483 | 33.6% |
| `atomaton` | 389 | 27.1% |
| `architect` | 17 | 1.2% |
| `designer` | 8 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,984 | 812 | 544 | 2.2% |
| `read` | 24,013 | 178 | 15 | 0.7% |
| `grep` | 13,592 | 214 | 39 | 1.6% |
| `edit` | 7,322 | 160 | 1 | 2.2% |
| `fetch` | 2,364 | 194 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,375 | 1 | 12 | 0.1% |
| `get_check_runs` | 1,373 | 52 | 0 | 3.8% |
| `get_pr` | 1,357 | 15 | 3 | 1.1% |
| `load_skill` | 1,356 | 10 | 1 | 0.7% |
| `get_issue` | 1,207 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,048 | 10 | 0 | 1% |
| `commit_and_push` | 969 | 65 | 1 | 6.7% |
| `list` | 954 | 9 | 0 | 0.9% |
| `write` | 866 | 12 | 0 | 1.4% |
| `glob` | 845 | 1 | 2 | 0.1% |
| `get_branch` | 776 | 4 | 0 | 0.5% |
| `create_pr` | 709 | 117 | 1 | 16.5% |
| `get_pr_diff` | 647 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `request_close_issue` | 481 | 5 | 0 | 1% |
| `merge_pr` | 402 | 2 | 0 | 0.5% |
| `search_issues` | 401 | 0 | 3 | 0% |
| `search_code` | 315 | 1 | 2 | 0.3% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 223 | 20 | 0 | 9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 190 | 5 | 0 | 2.6% |
| `list_prs` | 186 | 0 | 4 | 0% |
| `search_remote_code` | 153 | 46 | 0 | 30.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 123 | 4 | 0 | 3.3% |
| `merge_base_into_branch` | 94 | 11 | 0 | 11.7% |
| `delegate` | 92 | 2 | 0 | 2.2% |
| `delegate_readonly` | 89 | 0 | 0 | 0% |
| `create_root_issue` | 81 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 57 | 24 | 0 | 42.1% |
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
| `other` | 27,630 | 74.7% |
| `edit` | 3,619 | 9.8% |
| `search` | 3,061 | 8.3% |
| `open` | 1,425 | 3.9% |
| `verify` | 1,249 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 679 | 43.4% |
| `japanese` | 528 | 33.7% |
| `project/conventions` | 241 | 15.4% |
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

1,552 sessions.

**Ran to an end without a report:** 389 of 1,385 sessions whose last run the core recorded as `completed` — 28.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 115 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,360,471,691 tokens** over 1,497 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,494 of 1,497 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,221,711 | 4,919,495 | 20,308,488 | 73,718,100 | 3,360,471,691 |
| messages per session | 106 | 259 | 445 | 731 | 198,267 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 564 | 36.3% |
| `reviewer` | 549 | 35.4% |
| `atomaton` | 413 | 26.6% |
| `architect` | 17 | 1.1% |
| `designer` | 8 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,984 | 812 | 544 | 2.2% |
| `read` | 24,013 | 178 | 15 | 0.7% |
| `grep` | 13,592 | 214 | 39 | 1.6% |
| `edit` | 7,322 | 160 | 1 | 2.2% |
| `fetch` | 2,364 | 194 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,375 | 1 | 12 | 0.1% |
| `get_check_runs` | 1,373 | 52 | 0 | 3.8% |
| `get_pr` | 1,357 | 15 | 3 | 1.1% |
| `load_skill` | 1,356 | 10 | 1 | 0.7% |
| `get_issue` | 1,207 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,048 | 10 | 0 | 1% |
| `commit_and_push` | 969 | 65 | 1 | 6.7% |
| `list` | 954 | 9 | 0 | 0.9% |
| `write` | 866 | 12 | 0 | 1.4% |
| `glob` | 845 | 1 | 2 | 0.1% |
| `get_branch` | 776 | 4 | 0 | 0.5% |
| `create_pr` | 709 | 117 | 1 | 16.5% |
| `get_pr_diff` | 647 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `request_close_issue` | 481 | 5 | 0 | 1% |
| `merge_pr` | 402 | 2 | 0 | 0.5% |
| `search_issues` | 401 | 0 | 3 | 0% |
| `search_code` | 315 | 1 | 2 | 0.3% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 223 | 20 | 0 | 9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 190 | 5 | 0 | 2.6% |
| `list_prs` | 186 | 0 | 4 | 0% |
| `search_remote_code` | 153 | 46 | 0 | 30.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 123 | 4 | 0 | 3.3% |
| `merge_base_into_branch` | 94 | 11 | 0 | 11.7% |
| `delegate` | 92 | 2 | 0 | 2.2% |
| `delegate_readonly` | 89 | 0 | 0 | 0% |
| `create_root_issue` | 81 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 57 | 24 | 0 | 42.1% |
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
| `other` | 27,630 | 74.7% |
| `edit` | 3,619 | 9.8% |
| `search` | 3,061 | 8.3% |
| `open` | 1,425 | 3.9% |
| `verify` | 1,249 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 679 | 43.4% |
| `japanese` | 528 | 33.7% |
| `project/conventions` | 241 | 15.4% |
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
