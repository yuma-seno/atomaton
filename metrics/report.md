# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-11.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 804 | 5.3% | 182 | 5,108 | 15 | 12.3 |
| Last 30 days | 1,818 | 7.2% | 209 | 5,108 | 14 | 13.0 |
| Last year | 2,488 | 6.6% | 232 | 10,246 | 14 | 14.4 |
| All time | 2,488 | 6.6% | 232 | 10,246 | 14 | 14.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,323 |
| `failed` | 131 |
| `stopped` | 31 |
| `context_limit` | 3 |

## Last 7 days

366 sessions.

**Ran to an end without a report:** 107 of 341 sessions whose last run the core recorded as `completed` — 31.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**816,354,417 tokens** over 353 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,314,648 | 5,020,062 | 21,326,450 | 35,882,108 | 816,354,417 |
| messages per session | 117 | 252 | 340 | 403 | 49,137 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 127 | 34.7% |
| `engineer` | 122 | 33.3% |
| `atomaton` | 112 | 30.6% |
| `architect` | 5 | 1.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,453 | 194 | 133 | 2.1% |
| `read` | 6,426 | 45 | 2 | 0.7% |
| `grep` | 3,088 | 20 | 7 | 0.6% |
| `edit` | 1,714 | 52 | 0 | 3% |
| `load_skill` | 431 | 0 | 0 | 0% |
| `get_check_runs` | 350 | 17 | 0 | 4.9% |
| `get_pr` | 332 | 0 | 0 | 0% |
| `get_issue_comments` | 326 | 0 | 0 | 0% |
| `fetch` | 287 | 20 | 0 | 7% |
| `check_merge_readiness` | 275 | 4 | 0 | 1.5% |
| `get_issue` | 257 | 0 | 0 | 0% |
| `commit_and_push` | 247 | 16 | 0 | 6.5% |
| `get_branch` | 194 | 4 | 0 | 2.1% |
| `get_pr_diff` | 194 | 0 | 0 | 0% |
| `write` | 177 | 3 | 0 | 1.7% |
| `create_pr` | 160 | 14 | 0 | 8.8% |
| `get_pr_reviews` | 156 | 0 | 0 | 0% |
| `glob` | 122 | 0 | 1 | 0% |
| `list` | 112 | 0 | 0 | 0% |
| `merge_pr` | 112 | 2 | 0 | 1.8% |
| `request_close_issue` | 111 | 2 | 0 | 1.8% |
| `list_pr_review_comments` | 92 | 0 | 0 | 0% |
| `update_pr` | 88 | 9 | 0 | 10.2% |
| `search_code` | 87 | 0 | 0 | 0% |
| `search_issues` | 80 | 0 | 0 | 0% |
| `create_sub_issue` | 57 | 0 | 0 | 0% |
| `list_prs` | 34 | 0 | 0 | 0% |
| `launch_sub_agent` | 28 | 0 | 0 | 0% |
| `merge_base_into_branch` | 25 | 2 | 0 | 8% |
| `delegate` | 19 | 0 | 0 | 0% |
| `search_remote_code` | 17 | 3 | 0 | 17.6% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 14 | 6 | 0 | 42.9% |
| `delegate_readonly` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 10 | 0 | 0 | 0% |
| `list_issues` | 6 | 1 | 0 | 16.7% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,797 | 71.9% |
| `edit` | 954 | 10.1% |
| `search` | 856 | 9.1% |
| `verify` | 426 | 4.5% |
| `open` | 420 | 4.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 238 | 55.2% |
| `japanese` | 181 | 42% |
| `invariant-shape` | 6 | 1.4% |
| `web-search` | 4 | 0.9% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |

## Last 30 days

807 sessions.

**Ran to an end without a report:** 234 of 771 sessions whose last run the core recorded as `completed` — 30.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,691,892,032 tokens** over 780 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 778 of 780 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 5,020,062 | 12,578,255 | 35,882,108 | 1,691,892,032 |
| messages per session | 115 | 253 | 394 | 598 | 109,407 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 309 | 38.3% |
| `engineer` | 263 | 32.6% |
| `atomaton` | 227 | 28.1% |
| `architect` | 7 | 0.9% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 20,370 | 431 | 311 | 2.1% |
| `read` | 14,296 | 106 | 11 | 0.7% |
| `grep` | 7,487 | 78 | 21 | 1% |
| `edit` | 3,924 | 96 | 0 | 2.4% |
| `fetch` | 1,186 | 95 | 0 | 8% |
| `load_skill` | 1,018 | 0 | 0 | 0% |
| `get_check_runs` | 788 | 31 | 0 | 3.9% |
| `get_pr` | 756 | 1 | 2 | 0.1% |
| `get_issue_comments` | 739 | 1 | 1 | 0.1% |
| `get_issue` | 633 | 1 | 2 | 0.2% |
| `check_merge_readiness` | 616 | 8 | 0 | 1.3% |
| `list` | 549 | 5 | 0 | 0.9% |
| `commit_and_push` | 546 | 33 | 0 | 6% |
| `glob` | 463 | 0 | 1 | 0% |
| `get_branch` | 452 | 4 | 0 | 0.9% |
| `write` | 430 | 7 | 0 | 1.6% |
| `create_pr` | 399 | 53 | 0 | 13.3% |
| `get_pr_diff` | 363 | 0 | 0 | 0% |
| `get_pr_reviews` | 360 | 0 | 0 | 0% |
| `request_close_issue` | 270 | 3 | 0 | 1.1% |
| `merge_pr` | 249 | 2 | 0 | 0.8% |
| `search_issues` | 227 | 0 | 0 | 0% |
| `search_code` | 210 | 0 | 2 | 0% |
| `list_pr_review_comments` | 206 | 0 | 0 | 0% |
| `update_pr` | 129 | 11 | 0 | 8.5% |
| `create_sub_issue` | 108 | 3 | 0 | 2.8% |
| `list_prs` | 102 | 0 | 4 | 0% |
| `search_remote_code` | 91 | 29 | 0 | 31.9% |
| `merge_base_into_branch` | 64 | 4 | 0 | 6.3% |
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
| `other` | 15,001 | 73.6% |
| `edit` | 1,960 | 9.6% |
| `search` | 1,813 | 8.9% |
| `open` | 802 | 3.9% |
| `verify` | 794 | 3.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 511 | 50.2% |
| `japanese` | 410 | 40.3% |
| `project/conventions` | 35 | 3.4% |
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

1,077 sessions.

**Ran to an end without a report:** 286 of 1,031 sessions whose last run the core recorded as `completed` — 27.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,659,061,662 tokens** over 1,126 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,124 of 1,126 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,746 | 5,224,807 | 17,629,142 | 73,718,100 | 2,659,061,662 |
| messages per session | 116 | 276 | 463 | 731 | 154,309 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 418 | 38.8% |
| `engineer` | 350 | 32.5% |
| `atomaton` | 301 | 27.9% |
| `architect` | 7 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 27,514 | 576 | 419 | 2.1% |
| `read` | 19,608 | 134 | 11 | 0.7% |
| `grep` | 11,409 | 181 | 38 | 1.6% |
| `edit` | 5,963 | 130 | 0 | 2.2% |
| `fetch` | 1,946 | 151 | 0 | 7.8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,095 | 43 | 0 | 3.9% |
| `get_pr` | 1,065 | 10 | 2 | 0.9% |
| `get_issue_comments` | 1,062 | 1 | 11 | 0.1% |
| `load_skill` | 1,051 | 9 | 0 | 0.9% |
| `get_issue` | 969 | 15 | 7 | 1.5% |
| `list` | 873 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 802 | 8 | 0 | 1% |
| `glob` | 724 | 1 | 2 | 0.1% |
| `commit_and_push` | 719 | 42 | 0 | 5.8% |
| `get_branch` | 640 | 4 | 0 | 0.6% |
| `write` | 609 | 9 | 0 | 1.5% |
| `create_pr` | 547 | 99 | 0 | 18.1% |
| `get_pr_diff` | 487 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 428 | 0 | 0 | 0% |
| `request_close_issue` | 362 | 4 | 0 | 1.1% |
| `search_issues` | 352 | 0 | 3 | 0% |
| `merge_pr` | 310 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 258 | 0 | 0 | 0% |
| `search_code` | 250 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 161 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 132 | 41 | 0 | 31.1% |
| `update_pr` | 129 | 11 | 0 | 8.5% |
| `create_sub_issue` | 128 | 3 | 0 | 2.3% |
| `launch_sub_agent` | 84 | 2 | 0 | 2.4% |
| `delegate_readonly` | 78 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `merge_base_into_branch` | 68 | 4 | 0 | 5.9% |
| `delegate` | 67 | 1 | 0 | 1.5% |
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
| `other` | 20,683 | 75.2% |
| `edit` | 2,494 | 9.1% |
| `search` | 2,296 | 8.3% |
| `verify` | 1,031 | 3.7% |
| `open` | 1,010 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 511 | 40.5% |
| `japanese` | 410 | 32.5% |
| `project/conventions` | 241 | 19.1% |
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

1,158 sessions.

**Ran to an end without a report:** 286 of 1,031 sessions whose last run the core recorded as `completed` — 27.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 81 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,659,061,662 tokens** over 1,126 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,124 of 1,126 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,746 | 5,224,807 | 17,629,142 | 73,718,100 | 2,659,061,662 |
| messages per session | 110 | 269 | 459 | 731 | 154,649 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 427 | 36.9% |
| `engineer` | 404 | 34.9% |
| `atomaton` | 319 | 27.5% |
| `architect` | 7 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 27,514 | 576 | 419 | 2.1% |
| `read` | 19,608 | 134 | 11 | 0.7% |
| `grep` | 11,409 | 181 | 38 | 1.6% |
| `edit` | 5,963 | 130 | 0 | 2.2% |
| `fetch` | 1,946 | 151 | 0 | 7.8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,095 | 43 | 0 | 3.9% |
| `get_pr` | 1,065 | 10 | 2 | 0.9% |
| `get_issue_comments` | 1,062 | 1 | 11 | 0.1% |
| `load_skill` | 1,051 | 9 | 0 | 0.9% |
| `get_issue` | 969 | 15 | 7 | 1.5% |
| `list` | 873 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 802 | 8 | 0 | 1% |
| `glob` | 724 | 1 | 2 | 0.1% |
| `commit_and_push` | 719 | 42 | 0 | 5.8% |
| `get_branch` | 640 | 4 | 0 | 0.6% |
| `write` | 609 | 9 | 0 | 1.5% |
| `create_pr` | 547 | 99 | 0 | 18.1% |
| `get_pr_diff` | 487 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 428 | 0 | 0 | 0% |
| `request_close_issue` | 362 | 4 | 0 | 1.1% |
| `search_issues` | 352 | 0 | 3 | 0% |
| `merge_pr` | 310 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 258 | 0 | 0 | 0% |
| `search_code` | 250 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 161 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 132 | 41 | 0 | 31.1% |
| `update_pr` | 129 | 11 | 0 | 8.5% |
| `create_sub_issue` | 128 | 3 | 0 | 2.3% |
| `launch_sub_agent` | 84 | 2 | 0 | 2.4% |
| `delegate_readonly` | 78 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `merge_base_into_branch` | 68 | 4 | 0 | 5.9% |
| `delegate` | 67 | 1 | 0 | 1.5% |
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
| `other` | 20,683 | 75.2% |
| `edit` | 2,494 | 9.1% |
| `search` | 2,296 | 8.3% |
| `verify` | 1,031 | 3.7% |
| `open` | 1,010 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 511 | 40.5% |
| `japanese` | 410 | 32.5% |
| `project/conventions` | 241 | 19.1% |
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
