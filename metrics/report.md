# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-10.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 720 | 6.1% | 195 | 5,108 | 15 | 12.6 |
| Last 30 days | 1,716 | 7.6% | 219 | 5,108 | 14 | 13.2 |
| Last year | 2,386 | 6.9% | 238 | 10,246 | 14 | 14.7 |
| All time | 2,386 | 6.9% | 238 | 10,246 | 14 | 14.7 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,221 |
| `failed` | 131 |
| `stopped` | 31 |
| `context_limit` | 3 |

## Last 7 days

347 sessions.

**Ran to an end without a report:** 101 of 322 sessions whose last run the core recorded as `completed` — 31.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**752,210,925 tokens** over 310 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,424,718 | 5,156,029 | 21,326,450 | 35,882,108 | 752,210,925 |
| messages per session | 112 | 259 | 355 | 403 | 46,222 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 122 | 35.2% |
| `engineer` | 112 | 32.3% |
| `atomaton` | 109 | 31.4% |
| `architect` | 4 | 1.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,846 | 181 | 129 | 2% |
| `read` | 6,180 | 40 | 2 | 0.6% |
| `grep` | 2,899 | 18 | 6 | 0.6% |
| `edit` | 1,614 | 52 | 0 | 3.2% |
| `load_skill` | 414 | 0 | 0 | 0% |
| `get_issue_comments` | 325 | 0 | 0 | 0% |
| `get_check_runs` | 308 | 16 | 0 | 5.2% |
| `get_pr` | 302 | 0 | 0 | 0% |
| `fetch` | 269 | 18 | 0 | 6.7% |
| `get_issue` | 257 | 0 | 0 | 0% |
| `check_merge_readiness` | 235 | 3 | 0 | 1.3% |
| `commit_and_push` | 217 | 11 | 0 | 5.1% |
| `get_branch` | 175 | 0 | 0 | 0% |
| `get_pr_diff` | 171 | 0 | 0 | 0% |
| `write` | 168 | 2 | 0 | 1.2% |
| `create_pr` | 145 | 8 | 0 | 5.5% |
| `get_pr_reviews` | 142 | 0 | 0 | 0% |
| `glob` | 120 | 0 | 0 | 0% |
| `list` | 111 | 0 | 0 | 0% |
| `request_close_issue` | 103 | 2 | 0 | 1.9% |
| `merge_pr` | 102 | 0 | 0 | 0% |
| `search_code` | 94 | 0 | 0 | 0% |
| `list_pr_review_comments` | 85 | 0 | 0 | 0% |
| `search_issues` | 75 | 0 | 0 | 0% |
| `update_pr` | 71 | 9 | 0 | 12.7% |
| `create_sub_issue` | 58 | 0 | 0 | 0% |
| `list_prs` | 30 | 0 | 0 | 0% |
| `launch_sub_agent` | 29 | 0 | 0 | 0% |
| `merge_base_into_branch` | 22 | 2 | 0 | 9.1% |
| `delegate` | 19 | 0 | 0 | 0% |
| `search_remote_code` | 17 | 3 | 0 | 17.6% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 15 | 6 | 0 | 40% |
| `delegate_readonly` | 12 | 0 | 0 | 0% |
| `list_issues` | 8 | 1 | 0 | 12.5% |
| `create_root_issue` | 7 | 0 | 0 | 0% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,300 | 71.2% |
| `edit` | 877 | 9.9% |
| `search` | 863 | 9.8% |
| `open` | 406 | 4.6% |
| `verify` | 400 | 4.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 227 | 54.8% |
| `japanese` | 175 | 42.3% |
| `invariant-shape` | 6 | 1.4% |
| `web-search` | 4 | 1% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |

## Last 30 days

777 sessions.

**Ran to an end without a report:** 224 of 741 sessions whose last run the core recorded as `completed` — 30.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,601,657,919 tokens** over 730 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 728 of 730 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,266,684 | 5,023,523 | 12,578,255 | 35,882,108 | 1,601,657,919 |
| messages per session | 112 | 256 | 397 | 598 | 104,636 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 299 | 38.5% |
| `engineer` | 251 | 32.3% |
| `atomaton` | 220 | 28.3% |
| `architect` | 6 | 0.8% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 19,468 | 415 | 301 | 2.1% |
| `read` | 13,731 | 101 | 11 | 0.7% |
| `grep` | 7,150 | 76 | 20 | 1.1% |
| `edit` | 3,795 | 95 | 0 | 2.5% |
| `fetch` | 1,166 | 93 | 0 | 8% |
| `load_skill` | 989 | 0 | 0 | 0% |
| `get_check_runs` | 736 | 30 | 0 | 4.1% |
| `get_issue_comments` | 720 | 1 | 1 | 0.1% |
| `get_pr` | 719 | 1 | 2 | 0.1% |
| `get_issue` | 619 | 1 | 2 | 0.2% |
| `check_merge_readiness` | 570 | 7 | 0 | 1.2% |
| `list` | 542 | 5 | 0 | 0.9% |
| `commit_and_push` | 510 | 28 | 0 | 5.5% |
| `glob` | 455 | 0 | 0 | 0% |
| `get_branch` | 425 | 0 | 0 | 0% |
| `write` | 418 | 6 | 0 | 1.4% |
| `create_pr` | 379 | 47 | 0 | 12.4% |
| `get_pr_reviews` | 343 | 0 | 0 | 0% |
| `get_pr_diff` | 338 | 0 | 0 | 0% |
| `request_close_issue` | 258 | 3 | 0 | 1.2% |
| `merge_pr` | 235 | 0 | 0 | 0% |
| `search_issues` | 217 | 0 | 0 | 0% |
| `search_code` | 205 | 0 | 2 | 0% |
| `list_pr_review_comments` | 197 | 0 | 0 | 0% |
| `update_pr` | 108 | 10 | 0 | 9.3% |
| `create_sub_issue` | 106 | 3 | 0 | 2.8% |
| `list_prs` | 98 | 0 | 4 | 0% |
| `search_remote_code` | 91 | 29 | 0 | 31.9% |
| `merge_base_into_branch` | 59 | 4 | 0 | 6.8% |
| `launch_sub_agent` | 58 | 0 | 0 | 0% |
| `delegate_readonly` | 52 | 0 | 0 | 0% |
| `create_root_issue` | 42 | 1 | 0 | 2.4% |
| `delegate` | 39 | 1 | 0 | 2.6% |
| `delegate_large` | 28 | 2 | 0 | 7.1% |
| `sync_branch` | 26 | 8 | 0 | 30.8% |
| `list_issues` | 23 | 2 | 0 | 8.7% |
| `render` | 21 | 0 | 0 | 0% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
| `delegate_readonly_large` | 15 | 0 | 0 | 0% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 14,299 | 73.4% |
| `edit` | 1,841 | 9.5% |
| `search` | 1,781 | 9.1% |
| `open` | 785 | 4% |
| `verify` | 762 | 3.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 494 | 49.9% |
| `japanese` | 399 | 40.3% |
| `project/conventions` | 35 | 3.5% |
| `writing/japanese` | 27 | 2.7% |
| `web-search` | 12 | 1.2% |
| `invariant-shape` | 8 | 0.8% |
| `research/web-search` | 5 | 0.5% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

1,047 sessions.

**Ran to an end without a report:** 276 of 1,001 sessions whose last run the core recorded as `completed` — 27.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,568,827,549 tokens** over 1,076 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,074 of 1,076 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,286,863 | 5,230,846 | 20,308,488 | 73,718,100 | 2,568,827,549 |
| messages per session | 114 | 277 | 463 | 731 | 149,538 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 408 | 39% |
| `engineer` | 338 | 32.3% |
| `atomaton` | 294 | 28.1% |
| `architect` | 6 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 26,612 | 560 | 409 | 2.1% |
| `read` | 19,043 | 129 | 11 | 0.7% |
| `grep` | 11,072 | 179 | 37 | 1.6% |
| `edit` | 5,834 | 129 | 0 | 2.2% |
| `fetch` | 1,926 | 149 | 0 | 7.7% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,043 | 42 | 0 | 4% |
| `get_issue_comments` | 1,043 | 1 | 11 | 0.1% |
| `get_pr` | 1,028 | 10 | 2 | 1% |
| `load_skill` | 1,022 | 9 | 0 | 0.9% |
| `get_issue` | 955 | 15 | 7 | 1.6% |
| `list` | 866 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 756 | 7 | 0 | 0.9% |
| `glob` | 716 | 1 | 1 | 0.1% |
| `commit_and_push` | 683 | 37 | 0 | 5.4% |
| `get_branch` | 613 | 0 | 0 | 0% |
| `write` | 597 | 8 | 0 | 1.3% |
| `create_pr` | 527 | 93 | 0 | 17.6% |
| `get_pr_diff` | 462 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 411 | 0 | 0 | 0% |
| `request_close_issue` | 350 | 4 | 0 | 1.1% |
| `search_issues` | 342 | 0 | 3 | 0% |
| `merge_pr` | 296 | 0 | 0 | 0% |
| `list_pr_review_comments` | 249 | 0 | 0 | 0% |
| `search_code` | 245 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 157 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 132 | 41 | 0 | 31.1% |
| `create_sub_issue` | 126 | 3 | 0 | 2.4% |
| `update_pr` | 108 | 10 | 0 | 9.3% |
| `launch_sub_agent` | 83 | 2 | 0 | 2.4% |
| `delegate_readonly` | 78 | 0 | 0 | 0% |
| `create_root_issue` | 72 | 2 | 0 | 2.8% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate` | 67 | 1 | 0 | 1.5% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `merge_base_into_branch` | 63 | 4 | 0 | 6.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 41 | 15 | 0 | 36.6% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 22 | 0 | 3 | 0% |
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
| `other` | 19,981 | 75.1% |
| `edit` | 2,375 | 8.9% |
| `search` | 2,264 | 8.5% |
| `verify` | 999 | 3.8% |
| `open` | 993 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 494 | 40.1% |
| `japanese` | 399 | 32.4% |
| `project/conventions` | 241 | 19.6% |
| `writing/japanese` | 33 | 2.7% |
| `web-search` | 12 | 1% |
| `delivery/pipeline-setup` | 10 | 0.8% |
| `research/web-search` | 10 | 0.8% |
| `invariant-shape` | 8 | 0.6% |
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

1,125 sessions.

**Ran to an end without a report:** 276 of 1,001 sessions whose last run the core recorded as `completed` — 27.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 78 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,568,827,549 tokens** over 1,076 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,074 of 1,076 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,286,863 | 5,230,846 | 20,308,488 | 73,718,100 | 2,568,827,549 |
| messages per session | 108 | 273 | 459 | 731 | 149,862 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 417 | 37.1% |
| `engineer` | 389 | 34.6% |
| `atomaton` | 312 | 27.7% |
| `architect` | 6 | 0.5% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 26,612 | 560 | 409 | 2.1% |
| `read` | 19,043 | 129 | 11 | 0.7% |
| `grep` | 11,072 | 179 | 37 | 1.6% |
| `edit` | 5,834 | 129 | 0 | 2.2% |
| `fetch` | 1,926 | 149 | 0 | 7.7% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,043 | 42 | 0 | 4% |
| `get_issue_comments` | 1,043 | 1 | 11 | 0.1% |
| `get_pr` | 1,028 | 10 | 2 | 1% |
| `load_skill` | 1,022 | 9 | 0 | 0.9% |
| `get_issue` | 955 | 15 | 7 | 1.6% |
| `list` | 866 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 756 | 7 | 0 | 0.9% |
| `glob` | 716 | 1 | 1 | 0.1% |
| `commit_and_push` | 683 | 37 | 0 | 5.4% |
| `get_branch` | 613 | 0 | 0 | 0% |
| `write` | 597 | 8 | 0 | 1.3% |
| `create_pr` | 527 | 93 | 0 | 17.6% |
| `get_pr_diff` | 462 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 411 | 0 | 0 | 0% |
| `request_close_issue` | 350 | 4 | 0 | 1.1% |
| `search_issues` | 342 | 0 | 3 | 0% |
| `merge_pr` | 296 | 0 | 0 | 0% |
| `list_pr_review_comments` | 249 | 0 | 0 | 0% |
| `search_code` | 245 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 157 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 132 | 41 | 0 | 31.1% |
| `create_sub_issue` | 126 | 3 | 0 | 2.4% |
| `update_pr` | 108 | 10 | 0 | 9.3% |
| `launch_sub_agent` | 83 | 2 | 0 | 2.4% |
| `delegate_readonly` | 78 | 0 | 0 | 0% |
| `create_root_issue` | 72 | 2 | 0 | 2.8% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate` | 67 | 1 | 0 | 1.5% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `merge_base_into_branch` | 63 | 4 | 0 | 6.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 41 | 15 | 0 | 36.6% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 22 | 0 | 3 | 0% |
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
| `other` | 19,981 | 75.1% |
| `edit` | 2,375 | 8.9% |
| `search` | 2,264 | 8.5% |
| `verify` | 999 | 3.8% |
| `open` | 993 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 494 | 40.1% |
| `japanese` | 399 | 32.4% |
| `project/conventions` | 241 | 19.6% |
| `writing/japanese` | 33 | 2.7% |
| `web-search` | 12 | 1% |
| `delivery/pipeline-setup` | 10 | 0.8% |
| `research/web-search` | 10 | 0.8% |
| `invariant-shape` | 8 | 0.6% |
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
| 2026-12-10 | `github` | 1 | 1 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
