# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-05.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 822 | 3.8% | 241 | 4,828 | 15 | 13.3 |
| Last 30 days | 1,227 | 8.4% | 244 | 6,099 | 14 | 14.5 |
| Last year | 1,765 | 7.4% | 245 | 10,246 | 14 | 15.6 |
| All time | 1,765 | 7.4% | 245 | 10,246 | 14 | 15.6 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,635 |
| `failed` | 114 |
| `stopped` | 13 |
| `context_limit` | 3 |

## Last 7 days

393 sessions.

**Ran to an end without a report:** 111 of 382 sessions whose last run the core recorded as `completed` — 29.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**731,580,407 tokens** over 363 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.1% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 4,376,923 | 9,217,315 | 12,578,255 | 731,580,407 |
| messages per session | 109 | 246 | 458 | 598 | 52,067 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 158 | 40.2% |
| `engineer` | 117 | 29.8% |
| `atomaton` | 115 | 29.3% |
| `architect` | 2 | 0.5% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,399 | 206 | 169 | 2.2% |
| `read` | 6,851 | 58 | 9 | 0.8% |
| `grep` | 3,369 | 40 | 10 | 1.2% |
| `edit` | 2,067 | 43 | 0 | 2.1% |
| `fetch` | 562 | 33 | 0 | 5.9% |
| `load_skill` | 529 | 0 | 0 | 0% |
| `get_check_runs` | 399 | 12 | 0 | 3% |
| `get_issue_comments` | 395 | 1 | 1 | 0.3% |
| `get_pr` | 381 | 1 | 2 | 0.3% |
| `get_issue` | 354 | 1 | 2 | 0.3% |
| `list` | 348 | 2 | 0 | 0.6% |
| `check_merge_readiness` | 312 | 4 | 0 | 1.3% |
| `glob` | 279 | 0 | 0 | 0% |
| `commit_and_push` | 266 | 16 | 0 | 6% |
| `get_branch` | 245 | 0 | 0 | 0% |
| `write` | 217 | 4 | 0 | 1.8% |
| `create_pr` | 196 | 21 | 0 | 10.7% |
| `get_pr_reviews` | 180 | 0 | 0 | 0% |
| `get_pr_diff` | 154 | 0 | 0 | 0% |
| `request_close_issue` | 132 | 1 | 0 | 0.8% |
| `search_issues` | 128 | 0 | 0 | 0% |
| `merge_pr` | 125 | 0 | 0 | 0% |
| `list_pr_review_comments` | 99 | 0 | 0 | 0% |
| `search_code` | 92 | 0 | 2 | 0% |
| `search_remote_code` | 66 | 19 | 0 | 28.8% |
| `list_prs` | 61 | 0 | 4 | 0% |
| `create_sub_issue` | 57 | 3 | 0 | 5.3% |
| `update_pr` | 52 | 4 | 0 | 7.7% |
| `merge_base_into_branch` | 42 | 2 | 0 | 4.8% |
| `launch_sub_agent` | 34 | 0 | 0 | 0% |
| `create_root_issue` | 30 | 1 | 0 | 3.3% |
| `delegate_readonly` | 27 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 18 | 1 | 0 | 5.6% |
| `list_issues` | 17 | 2 | 0 | 11.8% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `sync_branch` | 15 | 2 | 0 | 13.3% |
| `delegate_large` | 10 | 1 | 0 | 10% |
| `delegate_readonly_large` | 10 | 0 | 0 | 0% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,965 | 74.1% |
| `search` | 937 | 10% |
| `edit` | 779 | 8.3% |
| `verify` | 381 | 4.1% |
| `open` | 337 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 279 | 52.7% |
| `japanese` | 234 | 44.2% |
| `web-search` | 7 | 1.3% |
| `invariant-shape` | 3 | 0.6% |
| `pipeline-setup` | 3 | 0.6% |
| `environment` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

538 sessions.

**Ran to an end without a report:** 141 of 520 sessions whose last run the core recorded as `completed` — 27.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,228,374,727 tokens** over 541 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 539 of 541 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 5,813,909 | 13,477,611 | 29,805,044 | 1,228,374,727 |
| messages per session | 115 | 275 | 425 | 598 | 76,072 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 216 | 40.1% |
| `engineer` | 173 | 32.2% |
| `atomaton` | 145 | 27% |
| `architect` | 3 | 0.6% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,959 | 300 | 222 | 2.1% |
| `read` | 9,623 | 74 | 9 | 0.8% |
| `grep` | 5,703 | 85 | 24 | 1.5% |
| `edit` | 2,882 | 65 | 0 | 2.3% |
| `fetch` | 1,162 | 88 | 0 | 7.6% |
| `load_skill` | 673 | 6 | 0 | 0.9% |
| `get_check_runs` | 547 | 15 | 0 | 2.7% |
| `get_pr` | 529 | 1 | 2 | 0.2% |
| `get_issue_comments` | 527 | 1 | 1 | 0.2% |
| `list` | 514 | 5 | 0 | 1% |
| `get_issue` | 466 | 2 | 2 | 0.4% |
| `glob` | 429 | 0 | 0 | 0% |
| `check_merge_readiness` | 411 | 4 | 0 | 1% |
| `commit_and_push` | 362 | 18 | 0 | 5% |
| `write` | 317 | 4 | 0 | 1.3% |
| `get_branch` | 308 | 0 | 0 | 0% |
| `create_pr` | 282 | 49 | 0 | 17.4% |
| `get_pr_reviews` | 241 | 0 | 0 | 0% |
| `get_pr_diff` | 205 | 0 | 0 | 0% |
| `request_close_issue` | 183 | 1 | 0 | 0.5% |
| `search_issues` | 170 | 0 | 0 | 0% |
| `merge_pr` | 165 | 0 | 0 | 0% |
| `search_code` | 149 | 0 | 2 | 0% |
| `list_pr_review_comments` | 143 | 0 | 0 | 0% |
| `search_remote_code` | 92 | 32 | 0 | 34.8% |
| `list_prs` | 87 | 0 | 4 | 0% |
| `create_sub_issue` | 63 | 3 | 0 | 4.8% |
| `update_pr` | 52 | 4 | 0 | 7.7% |
| `merge_base_into_branch` | 45 | 2 | 0 | 4.4% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `create_root_issue` | 40 | 1 | 0 | 2.5% |
| `launch_sub_agent` | 37 | 0 | 0 | 0% |
| `delegate` | 27 | 1 | 0 | 3.7% |
| `list_issues` | 21 | 2 | 0 | 9.5% |
| `render` | 21 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 20 | 1 | 0 | 5% |
| `sync_branch` | 20 | 5 | 0 | 25% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 10,787 | 77.3% |
| `edit` | 1,200 | 8.6% |
| `search` | 1,096 | 7.9% |
| `open` | 465 | 3.3% |
| `verify` | 411 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 305 | 44% |
| `japanese` | 252 | 36.4% |
| `project/conventions` | 73 | 10.5% |
| `writing/japanese` | 33 | 4.8% |
| `web-search` | 8 | 1.2% |
| `research/web-search` | 7 | 1% |
| `delivery/pipeline-setup` | 3 | 0.4% |
| `invariant-shape` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `engineering/secrets-in-a-check` | 2 | 0.3% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

755 sessions.

**Ran to an end without a report:** 185 of 730 sessions whose last run the core recorded as `completed` — 25.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,927,436,649 tokens** over 815 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 813 of 815 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,254,452 | 5,490,451 | 16,895,165 | 73,718,100 | 1,927,436,649 |
| messages per session | 114 | 286 | 543 | 731 | 110,409 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 306 | 40.5% |
| `engineer` | 238 | 31.5% |
| `atomaton` | 207 | 27.4% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 18,785 | 396 | 299 | 2.1% |
| `read` | 13,942 | 97 | 9 | 0.7% |
| `grep` | 8,698 | 162 | 31 | 1.9% |
| `edit` | 4,500 | 92 | 0 | 2% |
| `fetch` | 1,674 | 132 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 794 | 1 | 11 | 0.1% |
| `get_check_runs` | 782 | 26 | 0 | 3.3% |
| `list` | 781 | 8 | 0 | 1% |
| `get_pr` | 771 | 10 | 2 | 1.3% |
| `get_issue` | 747 | 15 | 7 | 2% |
| `load_skill` | 676 | 9 | 0 | 1.3% |
| `glob` | 629 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 557 | 4 | 0 | 0.7% |
| `commit_and_push` | 495 | 26 | 0 | 5.3% |
| `get_branch` | 466 | 0 | 0 | 0% |
| `write` | 443 | 6 | 0 | 1.4% |
| `create_pr` | 401 | 86 | 0 | 21.4% |
| `get_pr_diff` | 312 | 3 | 0 | 1% |
| `get_pr_reviews` | 288 | 0 | 0 | 0% |
| `search_issues` | 280 | 0 | 3 | 0% |
| `request_close_issue` | 260 | 2 | 0 | 0.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 209 | 0 | 0 | 0% |
| `list_pr_review_comments` | 179 | 0 | 0 | 0% |
| `search_code` | 174 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 135 | 0 | 4 | 0% |
| `search_remote_code` | 116 | 38 | 0 | 32.8% |
| `create_sub_issue` | 79 | 3 | 0 | 3.8% |
| `create_root_issue` | 68 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 67 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 60 | 2 | 0 | 3.3% |
| `update_pr` | 52 | 4 | 0 | 7.7% |
| `delegate` | 48 | 1 | 0 | 2.1% |
| `merge_base_into_branch` | 47 | 2 | 0 | 4.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `sync_branch` | 33 | 10 | 0 | 30.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
| `delegate_large` | 19 | 1 | 0 | 5.3% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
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
| `other` | 14,400 | 76.7% |
| `edit` | 1,597 | 8.5% |
| `search` | 1,515 | 8.1% |
| `verify` | 642 | 3.4% |
| `open` | 631 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 305 | 34.4% |
| `japanese` | 252 | 28.4% |
| `project/conventions` | 241 | 27.2% |
| `writing/japanese` | 33 | 3.7% |
| `delivery/pipeline-setup` | 10 | 1.1% |
| `research/web-search` | 10 | 1.1% |
| `web-search` | 8 | 0.9% |
| `engineering/environment` | 7 | 0.8% |
| `engineering/secrets-in-a-check` | 6 | 0.7% |
| `docs/customer-doc` | 3 | 0.3% |
| `invariant-shape` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

792 sessions.

**Ran to an end without a report:** 185 of 730 sessions whose last run the core recorded as `completed` — 25.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 37 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,927,436,649 tokens** over 815 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 813 of 815 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,254,452 | 5,490,451 | 16,895,165 | 73,718,100 | 1,927,436,649 |
| messages per session | 110 | 281 | 543 | 731 | 110,595 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 313 | 39.5% |
| `engineer` | 262 | 33.1% |
| `atomaton` | 213 | 26.9% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 18,785 | 396 | 299 | 2.1% |
| `read` | 13,942 | 97 | 9 | 0.7% |
| `grep` | 8,698 | 162 | 31 | 1.9% |
| `edit` | 4,500 | 92 | 0 | 2% |
| `fetch` | 1,674 | 132 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 794 | 1 | 11 | 0.1% |
| `get_check_runs` | 782 | 26 | 0 | 3.3% |
| `list` | 781 | 8 | 0 | 1% |
| `get_pr` | 771 | 10 | 2 | 1.3% |
| `get_issue` | 747 | 15 | 7 | 2% |
| `load_skill` | 676 | 9 | 0 | 1.3% |
| `glob` | 629 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 557 | 4 | 0 | 0.7% |
| `commit_and_push` | 495 | 26 | 0 | 5.3% |
| `get_branch` | 466 | 0 | 0 | 0% |
| `write` | 443 | 6 | 0 | 1.4% |
| `create_pr` | 401 | 86 | 0 | 21.4% |
| `get_pr_diff` | 312 | 3 | 0 | 1% |
| `get_pr_reviews` | 288 | 0 | 0 | 0% |
| `search_issues` | 280 | 0 | 3 | 0% |
| `request_close_issue` | 260 | 2 | 0 | 0.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 209 | 0 | 0 | 0% |
| `list_pr_review_comments` | 179 | 0 | 0 | 0% |
| `search_code` | 174 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 135 | 0 | 4 | 0% |
| `search_remote_code` | 116 | 38 | 0 | 32.8% |
| `create_sub_issue` | 79 | 3 | 0 | 3.8% |
| `create_root_issue` | 68 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 67 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 60 | 2 | 0 | 3.3% |
| `update_pr` | 52 | 4 | 0 | 7.7% |
| `delegate` | 48 | 1 | 0 | 2.1% |
| `merge_base_into_branch` | 47 | 2 | 0 | 4.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `sync_branch` | 33 | 10 | 0 | 30.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
| `delegate_large` | 19 | 1 | 0 | 5.3% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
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
| `other` | 14,400 | 76.7% |
| `edit` | 1,597 | 8.5% |
| `search` | 1,515 | 8.1% |
| `verify` | 642 | 3.4% |
| `open` | 631 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 305 | 34.4% |
| `japanese` | 252 | 28.4% |
| `project/conventions` | 241 | 27.2% |
| `writing/japanese` | 33 | 3.7% |
| `delivery/pipeline-setup` | 10 | 1.1% |
| `research/web-search` | 10 | 1.1% |
| `web-search` | 8 | 0.9% |
| `engineering/environment` | 7 | 0.8% |
| `engineering/secrets-in-a-check` | 6 | 0.7% |
| `docs/customer-doc` | 3 | 0.3% |
| `invariant-shape` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-05 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-05 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
