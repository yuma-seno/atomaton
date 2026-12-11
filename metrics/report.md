# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-11.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 795 | 5.5% | 182 | 5,108 | 15 | 12.3 |
| Last 30 days | 1,805 | 7.3% | 209 | 5,108 | 14 | 13.0 |
| Last year | 2,475 | 6.7% | 233 | 10,246 | 14 | 14.4 |
| All time | 2,475 | 6.7% | 233 | 10,246 | 14 | 14.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,310 |
| `failed` | 131 |
| `stopped` | 31 |
| `context_limit` | 3 |

## Last 7 days

364 sessions.

**Ran to an end without a report:** 105 of 339 sessions whose last run the core recorded as `completed` — 31%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**811,569,305 tokens** over 350 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,375,215 | 5,023,523 | 21,326,450 | 35,882,108 | 811,569,305 |
| messages per session | 116 | 252 | 340 | 403 | 48,741 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 127 | 34.9% |
| `engineer` | 122 | 33.5% |
| `atomaton` | 110 | 30.2% |
| `architect` | 5 | 1.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,367 | 194 | 131 | 2.1% |
| `read` | 6,411 | 44 | 2 | 0.7% |
| `grep` | 3,054 | 20 | 7 | 0.7% |
| `edit` | 1,722 | 53 | 0 | 3.1% |
| `load_skill` | 428 | 0 | 0 | 0% |
| `get_check_runs` | 345 | 17 | 0 | 4.9% |
| `get_issue_comments` | 328 | 0 | 0 | 0% |
| `get_pr` | 326 | 0 | 0 | 0% |
| `fetch` | 284 | 20 | 0 | 7% |
| `check_merge_readiness` | 270 | 4 | 0 | 1.5% |
| `get_issue` | 256 | 0 | 0 | 0% |
| `commit_and_push` | 240 | 13 | 0 | 5.4% |
| `get_pr_diff` | 194 | 0 | 0 | 0% |
| `get_branch` | 185 | 0 | 0 | 0% |
| `write` | 176 | 3 | 0 | 1.7% |
| `create_pr` | 159 | 14 | 0 | 8.8% |
| `get_pr_reviews` | 155 | 0 | 0 | 0% |
| `glob` | 123 | 0 | 1 | 0% |
| `list` | 112 | 0 | 0 | 0% |
| `merge_pr` | 110 | 2 | 0 | 1.8% |
| `request_close_issue` | 108 | 2 | 0 | 1.9% |
| `list_pr_review_comments` | 92 | 0 | 0 | 0% |
| `update_pr` | 83 | 9 | 0 | 10.8% |
| `search_code` | 82 | 0 | 0 | 0% |
| `search_issues` | 78 | 0 | 0 | 0% |
| `create_sub_issue` | 57 | 0 | 0 | 0% |
| `list_prs` | 34 | 0 | 0 | 0% |
| `launch_sub_agent` | 28 | 0 | 0 | 0% |
| `merge_base_into_branch` | 24 | 2 | 0 | 8.3% |
| `delegate` | 19 | 0 | 0 | 0% |
| `search_remote_code` | 17 | 3 | 0 | 17.6% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 14 | 6 | 0 | 42.9% |
| `delegate_readonly` | 12 | 0 | 0 | 0% |
| `create_root_issue` | 10 | 0 | 0 | 0% |
| `list_issues` | 6 | 1 | 0 | 16.7% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,735 | 71.9% |
| `edit` | 938 | 10% |
| `search` | 856 | 9.1% |
| `open` | 420 | 4.5% |
| `verify` | 418 | 4.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 237 | 55.4% |
| `japanese` | 178 | 41.6% |
| `invariant-shape` | 7 | 1.6% |
| `web-search` | 4 | 0.9% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |

## Last 30 days

803 sessions.

**Ran to an end without a report:** 231 of 767 sessions whose last run the core recorded as `completed` — 30.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,684,510,239 tokens** over 776 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 774 of 776 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 5,020,062 | 12,578,255 | 35,882,108 | 1,684,510,239 |
| messages per session | 115 | 253 | 394 | 598 | 108,705 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 308 | 38.4% |
| `engineer` | 262 | 32.6% |
| `atomaton` | 225 | 28% |
| `architect` | 7 | 0.9% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 20,238 | 431 | 309 | 2.1% |
| `read` | 14,219 | 105 | 11 | 0.7% |
| `grep` | 7,442 | 78 | 21 | 1% |
| `edit` | 3,915 | 96 | 0 | 2.5% |
| `fetch` | 1,183 | 95 | 0 | 8% |
| `load_skill` | 1,011 | 0 | 0 | 0% |
| `get_check_runs` | 782 | 31 | 0 | 4% |
| `get_pr` | 748 | 1 | 2 | 0.1% |
| `get_issue_comments` | 737 | 1 | 1 | 0.1% |
| `get_issue` | 631 | 1 | 2 | 0.2% |
| `check_merge_readiness` | 610 | 8 | 0 | 1.3% |
| `list` | 547 | 5 | 0 | 0.9% |
| `commit_and_push` | 538 | 30 | 0 | 5.6% |
| `glob` | 460 | 0 | 1 | 0% |
| `get_branch` | 443 | 0 | 0 | 0% |
| `write` | 429 | 7 | 0 | 1.6% |
| `create_pr` | 397 | 53 | 0 | 13.4% |
| `get_pr_diff` | 362 | 0 | 0 | 0% |
| `get_pr_reviews` | 358 | 0 | 0 | 0% |
| `request_close_issue` | 266 | 3 | 0 | 1.1% |
| `merge_pr` | 246 | 2 | 0 | 0.8% |
| `search_issues` | 225 | 0 | 0 | 0% |
| `list_pr_review_comments` | 205 | 0 | 0 | 0% |
| `search_code` | 205 | 0 | 2 | 0% |
| `update_pr` | 124 | 11 | 0 | 8.9% |
| `create_sub_issue` | 108 | 3 | 0 | 2.8% |
| `list_prs` | 102 | 0 | 4 | 0% |
| `search_remote_code` | 91 | 29 | 0 | 31.9% |
| `merge_base_into_branch` | 63 | 4 | 0 | 6.3% |
| `launch_sub_agent` | 59 | 0 | 0 | 0% |
| `delegate_readonly` | 52 | 0 | 0 | 0% |
| `create_root_issue` | 46 | 1 | 0 | 2.2% |
| `delegate` | 39 | 1 | 0 | 2.6% |
| `delegate_large` | 28 | 2 | 0 | 7.1% |
| `sync_branch` | 28 | 9 | 0 | 32.1% |
| `list_issues` | 23 | 2 | 0 | 8.7% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 17 | 0 | 0 | 0% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 14,897 | 73.6% |
| `edit` | 1,940 | 9.6% |
| `search` | 1,813 | 9% |
| `open` | 802 | 4% |
| `verify` | 786 | 3.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 508 | 50.2% |
| `japanese` | 406 | 40.2% |
| `project/conventions` | 35 | 3.5% |
| `writing/japanese` | 27 | 2.7% |
| `web-search` | 12 | 1.2% |
| `invariant-shape` | 9 | 0.9% |
| `research/web-search` | 5 | 0.5% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

1,073 sessions.

**Ran to an end without a report:** 283 of 1,027 sessions whose last run the core recorded as `completed` — 27.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,651,679,869 tokens** over 1,122 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,120 of 1,122 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,746 | 5,224,807 | 17,629,142 | 73,718,100 | 2,651,679,869 |
| messages per session | 116 | 276 | 463 | 731 | 153,607 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 417 | 38.9% |
| `engineer` | 349 | 32.5% |
| `atomaton` | 299 | 27.9% |
| `architect` | 7 | 0.7% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 27,382 | 576 | 417 | 2.1% |
| `read` | 19,531 | 133 | 11 | 0.7% |
| `grep` | 11,364 | 181 | 38 | 1.6% |
| `edit` | 5,954 | 130 | 0 | 2.2% |
| `fetch` | 1,943 | 151 | 0 | 7.8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,089 | 43 | 0 | 3.9% |
| `get_issue_comments` | 1,060 | 1 | 11 | 0.1% |
| `get_pr` | 1,057 | 10 | 2 | 0.9% |
| `load_skill` | 1,044 | 9 | 0 | 0.9% |
| `get_issue` | 967 | 15 | 7 | 1.6% |
| `list` | 871 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 796 | 8 | 0 | 1% |
| `glob` | 721 | 1 | 2 | 0.1% |
| `commit_and_push` | 711 | 39 | 0 | 5.5% |
| `get_branch` | 631 | 0 | 0 | 0% |
| `write` | 608 | 9 | 0 | 1.5% |
| `create_pr` | 545 | 99 | 0 | 18.2% |
| `get_pr_diff` | 486 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 426 | 0 | 0 | 0% |
| `request_close_issue` | 358 | 4 | 0 | 1.1% |
| `search_issues` | 350 | 0 | 3 | 0% |
| `merge_pr` | 307 | 2 | 0 | 0.7% |
| `list_pr_review_comments` | 257 | 0 | 0 | 0% |
| `search_code` | 245 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 161 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 132 | 41 | 0 | 31.1% |
| `create_sub_issue` | 128 | 3 | 0 | 2.3% |
| `update_pr` | 124 | 11 | 0 | 8.9% |
| `launch_sub_agent` | 84 | 2 | 0 | 2.4% |
| `delegate_readonly` | 78 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate` | 67 | 1 | 0 | 1.5% |
| `merge_base_into_branch` | 67 | 4 | 0 | 6% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 43 | 16 | 0 | 37.2% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `publish_draft` | 17 | 5 | 0 | 29.4% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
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
| `other` | 20,579 | 75.2% |
| `edit` | 2,474 | 9% |
| `search` | 2,296 | 8.4% |
| `verify` | 1,023 | 3.7% |
| `open` | 1,010 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 508 | 40.5% |
| `japanese` | 406 | 32.4% |
| `project/conventions` | 241 | 19.2% |
| `writing/japanese` | 33 | 2.6% |
| `web-search` | 12 | 1% |
| `delivery/pipeline-setup` | 10 | 0.8% |
| `research/web-search` | 10 | 0.8% |
| `invariant-shape` | 9 | 0.7% |
| `engineering/environment` | 7 | 0.6% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

1,154 sessions.

**Ran to an end without a report:** 283 of 1,027 sessions whose last run the core recorded as `completed` — 27.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 81 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,651,679,869 tokens** over 1,122 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,120 of 1,122 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,746 | 5,224,807 | 17,629,142 | 73,718,100 | 2,651,679,869 |
| messages per session | 110 | 269 | 459 | 731 | 153,947 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 426 | 36.9% |
| `engineer` | 403 | 34.9% |
| `atomaton` | 317 | 27.5% |
| `architect` | 7 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 27,382 | 576 | 417 | 2.1% |
| `read` | 19,531 | 133 | 11 | 0.7% |
| `grep` | 11,364 | 181 | 38 | 1.6% |
| `edit` | 5,954 | 130 | 0 | 2.2% |
| `fetch` | 1,943 | 151 | 0 | 7.8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,089 | 43 | 0 | 3.9% |
| `get_issue_comments` | 1,060 | 1 | 11 | 0.1% |
| `get_pr` | 1,057 | 10 | 2 | 0.9% |
| `load_skill` | 1,044 | 9 | 0 | 0.9% |
| `get_issue` | 967 | 15 | 7 | 1.6% |
| `list` | 871 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 796 | 8 | 0 | 1% |
| `glob` | 721 | 1 | 2 | 0.1% |
| `commit_and_push` | 711 | 39 | 0 | 5.5% |
| `get_branch` | 631 | 0 | 0 | 0% |
| `write` | 608 | 9 | 0 | 1.5% |
| `create_pr` | 545 | 99 | 0 | 18.2% |
| `get_pr_diff` | 486 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 426 | 0 | 0 | 0% |
| `request_close_issue` | 358 | 4 | 0 | 1.1% |
| `search_issues` | 350 | 0 | 3 | 0% |
| `merge_pr` | 307 | 2 | 0 | 0.7% |
| `list_pr_review_comments` | 257 | 0 | 0 | 0% |
| `search_code` | 245 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 161 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 132 | 41 | 0 | 31.1% |
| `create_sub_issue` | 128 | 3 | 0 | 2.3% |
| `update_pr` | 124 | 11 | 0 | 8.9% |
| `launch_sub_agent` | 84 | 2 | 0 | 2.4% |
| `delegate_readonly` | 78 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate` | 67 | 1 | 0 | 1.5% |
| `merge_base_into_branch` | 67 | 4 | 0 | 6% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 43 | 16 | 0 | 37.2% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `publish_draft` | 17 | 5 | 0 | 29.4% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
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
| `other` | 20,579 | 75.2% |
| `edit` | 2,474 | 9% |
| `search` | 2,296 | 8.4% |
| `verify` | 1,023 | 3.7% |
| `open` | 1,010 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 508 | 40.5% |
| `japanese` | 406 | 32.4% |
| `project/conventions` | 241 | 19.2% |
| `writing/japanese` | 33 | 2.6% |
| `web-search` | 12 | 1% |
| `delivery/pipeline-setup` | 10 | 0.8% |
| `research/web-search` | 10 | 0.8% |
| `invariant-shape` | 9 | 0.7% |
| `engineering/environment` | 7 | 0.6% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-11 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-11 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-11 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
