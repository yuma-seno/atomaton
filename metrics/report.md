# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-10.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 740 | 5.9% | 186 | 5,108 | 15 | 12.5 |
| Last 30 days | 1,746 | 7.5% | 212 | 5,108 | 14 | 13.2 |
| Last year | 2,416 | 6.8% | 235 | 10,246 | 14 | 14.6 |
| All time | 2,416 | 6.8% | 235 | 10,246 | 14 | 14.6 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,251 |
| `failed` | 131 |
| `stopped` | 31 |
| `context_limit` | 3 |

## Last 7 days

352 sessions.

**Ran to an end without a report:** 101 of 327 sessions whose last run the core recorded as `completed` — 30.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**764,045,886 tokens** over 326 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,309,718 | 5,023,523 | 21,326,450 | 35,882,108 | 764,045,886 |
| messages per session | 114 | 252 | 343 | 403 | 46,544 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 122 | 34.7% |
| `engineer` | 114 | 32.4% |
| `atomaton` | 111 | 31.5% |
| `architect` | 5 | 1.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,870 | 183 | 129 | 2.1% |
| `read` | 6,202 | 42 | 2 | 0.7% |
| `grep` | 2,919 | 20 | 7 | 0.7% |
| `edit` | 1,669 | 53 | 0 | 3.2% |
| `load_skill` | 422 | 0 | 0 | 0% |
| `get_issue_comments` | 321 | 0 | 0 | 0% |
| `get_check_runs` | 315 | 17 | 0 | 5.4% |
| `get_pr` | 308 | 0 | 0 | 0% |
| `fetch` | 273 | 18 | 0 | 6.6% |
| `get_issue` | 258 | 0 | 0 | 0% |
| `check_merge_readiness` | 249 | 4 | 0 | 1.6% |
| `commit_and_push` | 220 | 12 | 0 | 5.5% |
| `get_pr_diff` | 178 | 0 | 0 | 0% |
| `get_branch` | 177 | 0 | 0 | 0% |
| `write` | 171 | 3 | 0 | 1.8% |
| `create_pr` | 148 | 11 | 0 | 7.4% |
| `get_pr_reviews` | 145 | 0 | 0 | 0% |
| `glob` | 119 | 0 | 1 | 0% |
| `list` | 111 | 0 | 0 | 0% |
| `merge_pr` | 107 | 2 | 0 | 1.9% |
| `request_close_issue` | 104 | 2 | 0 | 1.9% |
| `search_code` | 90 | 0 | 0 | 0% |
| `list_pr_review_comments` | 88 | 0 | 0 | 0% |
| `search_issues` | 78 | 0 | 0 | 0% |
| `update_pr` | 73 | 10 | 0 | 13.7% |
| `create_sub_issue` | 57 | 0 | 0 | 0% |
| `list_prs` | 32 | 0 | 0 | 0% |
| `launch_sub_agent` | 28 | 0 | 0 | 0% |
| `merge_base_into_branch` | 22 | 2 | 0 | 9.1% |
| `delegate` | 19 | 0 | 0 | 0% |
| `search_remote_code` | 17 | 3 | 0 | 17.6% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 14 | 5 | 0 | 35.7% |
| `delegate_readonly` | 12 | 0 | 0 | 0% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `list_issues` | 7 | 1 | 0 | 14.3% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,343 | 71.5% |
| `edit` | 861 | 9.7% |
| `search` | 857 | 9.7% |
| `open` | 410 | 4.6% |
| `verify` | 399 | 4.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 231 | 54.7% |
| `japanese` | 178 | 42.2% |
| `invariant-shape` | 7 | 1.7% |
| `web-search` | 4 | 0.9% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |

## Last 30 days

788 sessions.

**Ran to an end without a report:** 227 of 752 sessions whose last run the core recorded as `completed` — 30.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,630,752,246 tokens** over 750 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 748 of 750 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,253,691 | 5,020,062 | 12,578,255 | 35,882,108 | 1,630,752,246 |
| messages per session | 113 | 253 | 397 | 598 | 105,915 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 302 | 38.3% |
| `engineer` | 254 | 32.2% |
| `atomaton` | 224 | 28.4% |
| `architect` | 7 | 0.9% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 19,656 | 419 | 304 | 2.1% |
| `read` | 13,898 | 103 | 11 | 0.7% |
| `grep` | 7,255 | 78 | 21 | 1.1% |
| `edit` | 3,852 | 96 | 0 | 2.5% |
| `fetch` | 1,171 | 93 | 0 | 7.9% |
| `load_skill` | 1,002 | 0 | 0 | 0% |
| `get_check_runs` | 750 | 31 | 0 | 4.1% |
| `get_pr` | 728 | 1 | 2 | 0.1% |
| `get_issue_comments` | 727 | 1 | 1 | 0.1% |
| `get_issue` | 628 | 1 | 2 | 0.2% |
| `check_merge_readiness` | 587 | 8 | 0 | 1.4% |
| `list` | 545 | 5 | 0 | 0.9% |
| `commit_and_push` | 517 | 29 | 0 | 5.6% |
| `glob` | 456 | 0 | 1 | 0% |
| `get_branch` | 433 | 0 | 0 | 0% |
| `write` | 424 | 7 | 0 | 1.7% |
| `create_pr` | 385 | 50 | 0 | 13% |
| `get_pr_reviews` | 348 | 0 | 0 | 0% |
| `get_pr_diff` | 346 | 0 | 0 | 0% |
| `request_close_issue` | 261 | 3 | 0 | 1.1% |
| `merge_pr` | 242 | 2 | 0 | 0.8% |
| `search_issues` | 224 | 0 | 0 | 0% |
| `search_code` | 205 | 0 | 2 | 0% |
| `list_pr_review_comments` | 201 | 0 | 0 | 0% |
| `update_pr` | 112 | 11 | 0 | 9.8% |
| `create_sub_issue` | 108 | 3 | 0 | 2.8% |
| `list_prs` | 100 | 0 | 4 | 0% |
| `search_remote_code` | 91 | 29 | 0 | 31.9% |
| `merge_base_into_branch` | 60 | 4 | 0 | 6.7% |
| `launch_sub_agent` | 59 | 0 | 0 | 0% |
| `delegate_readonly` | 52 | 0 | 0 | 0% |
| `create_root_issue` | 44 | 1 | 0 | 2.3% |
| `delegate` | 39 | 1 | 0 | 2.6% |
| `delegate_large` | 28 | 2 | 0 | 7.1% |
| `sync_branch` | 27 | 8 | 0 | 29.6% |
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
| `other` | 14,459 | 73.6% |
| `edit` | 1,850 | 9.4% |
| `search` | 1,792 | 9.1% |
| `open` | 791 | 4% |
| `verify` | 764 | 3.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 501 | 50% |
| `japanese` | 404 | 40.3% |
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

1,058 sessions.

**Ran to an end without a report:** 279 of 1,012 sessions whose last run the core recorded as `completed` — 27.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,597,921,876 tokens** over 1,096 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,094 of 1,096 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,401 | 5,224,807 | 20,308,488 | 73,718,100 | 2,597,921,876 |
| messages per session | 115 | 276 | 463 | 731 | 150,817 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 411 | 38.8% |
| `engineer` | 341 | 32.2% |
| `atomaton` | 298 | 28.2% |
| `architect` | 7 | 0.7% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 26,800 | 564 | 412 | 2.1% |
| `read` | 19,210 | 131 | 11 | 0.7% |
| `grep` | 11,177 | 181 | 38 | 1.6% |
| `edit` | 5,891 | 130 | 0 | 2.2% |
| `fetch` | 1,931 | 149 | 0 | 7.7% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,057 | 43 | 0 | 4.1% |
| `get_issue_comments` | 1,050 | 1 | 11 | 0.1% |
| `get_pr` | 1,037 | 10 | 2 | 1% |
| `load_skill` | 1,035 | 9 | 0 | 0.9% |
| `get_issue` | 964 | 15 | 7 | 1.6% |
| `list` | 869 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 773 | 8 | 0 | 1% |
| `glob` | 717 | 1 | 2 | 0.1% |
| `commit_and_push` | 690 | 38 | 0 | 5.5% |
| `get_branch` | 621 | 0 | 0 | 0% |
| `write` | 603 | 9 | 0 | 1.5% |
| `create_pr` | 533 | 96 | 0 | 18% |
| `get_pr_diff` | 470 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 416 | 0 | 0 | 0% |
| `request_close_issue` | 353 | 4 | 0 | 1.1% |
| `search_issues` | 349 | 0 | 3 | 0% |
| `merge_pr` | 303 | 2 | 0 | 0.7% |
| `list_pr_review_comments` | 253 | 0 | 0 | 0% |
| `search_code` | 245 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 159 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 132 | 41 | 0 | 31.1% |
| `create_sub_issue` | 128 | 3 | 0 | 2.3% |
| `update_pr` | 112 | 11 | 0 | 9.8% |
| `launch_sub_agent` | 84 | 2 | 0 | 2.4% |
| `delegate_readonly` | 78 | 0 | 0 | 0% |
| `create_root_issue` | 74 | 2 | 0 | 2.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate` | 67 | 1 | 0 | 1.5% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `merge_base_into_branch` | 64 | 4 | 0 | 6.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 42 | 15 | 0 | 35.7% |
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
| `other` | 20,141 | 75.2% |
| `edit` | 2,384 | 8.9% |
| `search` | 2,275 | 8.5% |
| `verify` | 1,001 | 3.7% |
| `open` | 999 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 501 | 40.2% |
| `japanese` | 404 | 32.4% |
| `project/conventions` | 241 | 19.4% |
| `writing/japanese` | 33 | 2.7% |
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

1,137 sessions.

**Ran to an end without a report:** 279 of 1,012 sessions whose last run the core recorded as `completed` — 27.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 79 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,597,921,876 tokens** over 1,096 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,094 of 1,096 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,401 | 5,224,807 | 20,308,488 | 73,718,100 | 2,597,921,876 |
| messages per session | 108 | 272 | 459 | 731 | 151,147 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 420 | 36.9% |
| `engineer` | 393 | 34.6% |
| `atomaton` | 316 | 27.8% |
| `architect` | 7 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 26,800 | 564 | 412 | 2.1% |
| `read` | 19,210 | 131 | 11 | 0.7% |
| `grep` | 11,177 | 181 | 38 | 1.6% |
| `edit` | 5,891 | 130 | 0 | 2.2% |
| `fetch` | 1,931 | 149 | 0 | 7.7% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,057 | 43 | 0 | 4.1% |
| `get_issue_comments` | 1,050 | 1 | 11 | 0.1% |
| `get_pr` | 1,037 | 10 | 2 | 1% |
| `load_skill` | 1,035 | 9 | 0 | 0.9% |
| `get_issue` | 964 | 15 | 7 | 1.6% |
| `list` | 869 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 773 | 8 | 0 | 1% |
| `glob` | 717 | 1 | 2 | 0.1% |
| `commit_and_push` | 690 | 38 | 0 | 5.5% |
| `get_branch` | 621 | 0 | 0 | 0% |
| `write` | 603 | 9 | 0 | 1.5% |
| `create_pr` | 533 | 96 | 0 | 18% |
| `get_pr_diff` | 470 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 416 | 0 | 0 | 0% |
| `request_close_issue` | 353 | 4 | 0 | 1.1% |
| `search_issues` | 349 | 0 | 3 | 0% |
| `merge_pr` | 303 | 2 | 0 | 0.7% |
| `list_pr_review_comments` | 253 | 0 | 0 | 0% |
| `search_code` | 245 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 159 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 132 | 41 | 0 | 31.1% |
| `create_sub_issue` | 128 | 3 | 0 | 2.3% |
| `update_pr` | 112 | 11 | 0 | 9.8% |
| `launch_sub_agent` | 84 | 2 | 0 | 2.4% |
| `delegate_readonly` | 78 | 0 | 0 | 0% |
| `create_root_issue` | 74 | 2 | 0 | 2.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate` | 67 | 1 | 0 | 1.5% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `merge_base_into_branch` | 64 | 4 | 0 | 6.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 42 | 15 | 0 | 35.7% |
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
| `other` | 20,141 | 75.2% |
| `edit` | 2,384 | 8.9% |
| `search` | 2,275 | 8.5% |
| `verify` | 1,001 | 3.7% |
| `open` | 999 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 501 | 40.2% |
| `japanese` | 404 | 32.4% |
| `project/conventions` | 241 | 19.4% |
| `writing/japanese` | 33 | 2.7% |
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
| 2026-12-10 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-10 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-10 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
