# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-10.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 643 | 7.3% | 201 | 5,108 | 15 | 12.6 |
| Last 30 days | 1,620 | 8.1% | 222 | 5,108 | 14 | 13.3 |
| Last year | 2,290 | 7.2% | 241 | 10,246 | 14 | 14.8 |
| All time | 2,290 | 7.2% | 241 | 10,246 | 14 | 14.8 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,125 |
| `failed` | 131 |
| `stopped` | 31 |
| `context_limit` | 3 |

## Last 7 days

310 sessions.

**Ran to an end without a report:** 90 of 283 sessions whose last run the core recorded as `completed` — 31.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**726,016,323 tokens** over 273 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.3% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,563,431 | 5,667,659 | 22,942,755 | 35,882,108 | 726,016,323 |
| messages per session | 119 | 264 | 373 | 598 | 42,924 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 107 | 34.5% |
| `engineer` | 100 | 32.3% |
| `atomaton` | 98 | 31.6% |
| `architect` | 5 | 1.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,424 | 164 | 125 | 1.9% |
| `read` | 5,646 | 40 | 3 | 0.7% |
| `grep` | 2,612 | 15 | 7 | 0.6% |
| `edit` | 1,559 | 49 | 0 | 3.1% |
| `load_skill` | 358 | 0 | 0 | 0% |
| `get_issue_comments` | 293 | 0 | 0 | 0% |
| `get_pr` | 261 | 0 | 0 | 0% |
| `get_check_runs` | 260 | 12 | 0 | 4.6% |
| `fetch` | 247 | 15 | 0 | 6.1% |
| `get_issue` | 234 | 0 | 0 | 0% |
| `check_merge_readiness` | 201 | 1 | 0 | 0.5% |
| `commit_and_push` | 192 | 11 | 0 | 5.7% |
| `write` | 154 | 2 | 0 | 1.3% |
| `get_branch` | 153 | 0 | 0 | 0% |
| `get_pr_diff` | 152 | 0 | 0 | 0% |
| `create_pr` | 128 | 7 | 0 | 5.5% |
| `get_pr_reviews` | 124 | 0 | 0 | 0% |
| `glob` | 106 | 0 | 0 | 0% |
| `list` | 105 | 0 | 0 | 0% |
| `search_code` | 91 | 0 | 0 | 0% |
| `merge_pr` | 90 | 0 | 0 | 0% |
| `request_close_issue` | 90 | 2 | 0 | 2.2% |
| `list_pr_review_comments` | 75 | 0 | 0 | 0% |
| `search_issues` | 70 | 0 | 0 | 0% |
| `update_pr` | 61 | 9 | 0 | 14.8% |
| `create_sub_issue` | 51 | 0 | 0 | 0% |
| `launch_sub_agent` | 26 | 0 | 0 | 0% |
| `list_prs` | 26 | 0 | 0 | 0% |
| `merge_base_into_branch` | 19 | 1 | 0 | 5.3% |
| `search_remote_code` | 16 | 2 | 0 | 12.5% |
| `sync_branch` | 16 | 5 | 0 | 31.3% |
| `delegate` | 15 | 0 | 0 | 0% |
| `delegate_large` | 14 | 1 | 0 | 7.1% |
| `delegate_readonly` | 11 | 0 | 0 | 0% |
| `list_issues` | 8 | 1 | 0 | 12.5% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,956 | 70.7% |
| `search` | 870 | 10.3% |
| `edit` | 813 | 9.7% |
| `verify` | 393 | 4.7% |
| `open` | 392 | 4.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 194 | 54.2% |
| `japanese` | 152 | 42.5% |
| `invariant-shape` | 6 | 1.7% |
| `web-search` | 4 | 1.1% |
| `environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |

## Last 30 days

733 sessions.

**Ran to an end without a report:** 211 of 697 sessions whose last run the core recorded as `completed` — 30.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,543,581,155 tokens** over 686 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 684 of 686 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,291,903 | 5,062,615 | 12,751,838 | 35,882,108 | 1,543,581,155 |
| messages per session | 114 | 256 | 397 | 598 | 99,740 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 281 | 38.3% |
| `engineer` | 237 | 32.3% |
| `atomaton` | 208 | 28.4% |
| `architect` | 6 | 0.8% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 18,691 | 392 | 288 | 2.1% |
| `read` | 12,978 | 99 | 11 | 0.8% |
| `grep` | 6,791 | 73 | 20 | 1.1% |
| `edit` | 3,658 | 92 | 0 | 2.5% |
| `fetch` | 1,140 | 89 | 0 | 7.8% |
| `load_skill` | 930 | 0 | 0 | 0% |
| `get_issue_comments` | 683 | 1 | 1 | 0.1% |
| `get_check_runs` | 680 | 26 | 0 | 3.8% |
| `get_pr` | 670 | 1 | 2 | 0.1% |
| `get_issue` | 593 | 1 | 2 | 0.2% |
| `list` | 532 | 5 | 0 | 0.9% |
| `check_merge_readiness` | 528 | 4 | 0 | 0.8% |
| `commit_and_push` | 479 | 28 | 0 | 5.8% |
| `glob` | 438 | 0 | 0 | 0% |
| `write` | 403 | 6 | 0 | 1.5% |
| `get_branch` | 400 | 0 | 0 | 0% |
| `create_pr` | 358 | 45 | 0 | 12.6% |
| `get_pr_reviews` | 321 | 0 | 0 | 0% |
| `get_pr_diff` | 315 | 0 | 0 | 0% |
| `request_close_issue` | 244 | 3 | 0 | 1.2% |
| `merge_pr` | 221 | 0 | 0 | 0% |
| `search_issues` | 209 | 0 | 0 | 0% |
| `search_code` | 202 | 0 | 2 | 0% |
| `list_pr_review_comments` | 184 | 0 | 0 | 0% |
| `create_sub_issue` | 99 | 3 | 0 | 3% |
| `update_pr` | 97 | 10 | 0 | 10.3% |
| `list_prs` | 94 | 0 | 4 | 0% |
| `search_remote_code` | 89 | 28 | 0 | 31.5% |
| `launch_sub_agent` | 55 | 0 | 0 | 0% |
| `merge_base_into_branch` | 54 | 3 | 0 | 5.6% |
| `delegate_readonly` | 51 | 0 | 0 | 0% |
| `create_root_issue` | 39 | 1 | 0 | 2.6% |
| `delegate` | 34 | 1 | 0 | 2.9% |
| `delegate_large` | 26 | 2 | 0 | 7.7% |
| `sync_branch` | 25 | 7 | 0 | 28% |
| `list_issues` | 23 | 2 | 0 | 8.7% |
| `render` | 21 | 0 | 0 | 0% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
| `delegate_readonly_large` | 14 | 0 | 0 | 0% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 13,723 | 73.4% |
| `edit` | 1,760 | 9.4% |
| `search` | 1,723 | 9.2% |
| `open` | 761 | 4.1% |
| `verify` | 724 | 3.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 459 | 49.4% |
| `japanese` | 375 | 40.3% |
| `project/conventions` | 35 | 3.8% |
| `writing/japanese` | 27 | 2.9% |
| `web-search` | 12 | 1.3% |
| `invariant-shape` | 8 | 0.9% |
| `research/web-search` | 5 | 0.5% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

1,003 sessions.

**Ran to an end without a report:** 263 of 957 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,510,750,785 tokens** over 1,032 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,030 of 1,032 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,307,949 | 5,255,408 | 20,308,488 | 73,718,100 | 2,510,750,785 |
| messages per session | 116 | 279 | 463 | 731 | 144,642 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 390 | 38.9% |
| `engineer` | 324 | 32.3% |
| `atomaton` | 282 | 28.1% |
| `architect` | 6 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 25,835 | 537 | 396 | 2.1% |
| `read` | 18,290 | 127 | 11 | 0.7% |
| `grep` | 10,713 | 176 | 37 | 1.6% |
| `edit` | 5,697 | 126 | 0 | 2.2% |
| `fetch` | 1,900 | 145 | 0 | 7.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,006 | 1 | 11 | 0.1% |
| `get_check_runs` | 987 | 38 | 0 | 3.9% |
| `get_pr` | 979 | 10 | 2 | 1% |
| `load_skill` | 963 | 9 | 0 | 0.9% |
| `get_issue` | 929 | 15 | 7 | 1.6% |
| `list` | 856 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 714 | 4 | 0 | 0.6% |
| `glob` | 699 | 1 | 1 | 0.1% |
| `commit_and_push` | 652 | 37 | 0 | 5.7% |
| `get_branch` | 588 | 0 | 0 | 0% |
| `write` | 582 | 8 | 0 | 1.4% |
| `create_pr` | 506 | 91 | 0 | 18% |
| `get_pr_diff` | 439 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 389 | 0 | 0 | 0% |
| `request_close_issue` | 336 | 4 | 0 | 1.2% |
| `search_issues` | 334 | 0 | 3 | 0% |
| `merge_pr` | 282 | 0 | 0 | 0% |
| `search_code` | 242 | 0 | 2 | 0% |
| `list_pr_review_comments` | 236 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 153 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 130 | 40 | 0 | 30.8% |
| `create_sub_issue` | 119 | 3 | 0 | 2.5% |
| `update_pr` | 97 | 10 | 0 | 10.3% |
| `launch_sub_agent` | 80 | 2 | 0 | 2.5% |
| `delegate_readonly` | 77 | 0 | 0 | 0% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate` | 62 | 1 | 0 | 1.6% |
| `merge_base_into_branch` | 58 | 3 | 0 | 5.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 40 | 14 | 0 | 35% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `delegate_large` | 33 | 2 | 0 | 6.1% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 21 | 0 | 3 | 0% |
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
| `other` | 19,405 | 75.1% |
| `edit` | 2,294 | 8.9% |
| `search` | 2,206 | 8.5% |
| `open` | 969 | 3.8% |
| `verify` | 961 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 459 | 39.1% |
| `japanese` | 375 | 32% |
| `project/conventions` | 241 | 20.5% |
| `writing/japanese` | 33 | 2.8% |
| `web-search` | 12 | 1% |
| `delivery/pipeline-setup` | 10 | 0.9% |
| `research/web-search` | 10 | 0.9% |
| `invariant-shape` | 8 | 0.7% |
| `engineering/environment` | 7 | 0.6% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `docs/customer-doc` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

1,079 sessions.

**Ran to an end without a report:** 263 of 957 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 76 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,510,750,785 tokens** over 1,032 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,030 of 1,032 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,307,949 | 5,255,408 | 20,308,488 | 73,718,100 | 2,510,750,785 |
| messages per session | 110 | 274 | 463 | 731 | 144,959 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 399 | 37% |
| `engineer` | 373 | 34.6% |
| `atomaton` | 300 | 27.8% |
| `architect` | 6 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 25,835 | 537 | 396 | 2.1% |
| `read` | 18,290 | 127 | 11 | 0.7% |
| `grep` | 10,713 | 176 | 37 | 1.6% |
| `edit` | 5,697 | 126 | 0 | 2.2% |
| `fetch` | 1,900 | 145 | 0 | 7.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,006 | 1 | 11 | 0.1% |
| `get_check_runs` | 987 | 38 | 0 | 3.9% |
| `get_pr` | 979 | 10 | 2 | 1% |
| `load_skill` | 963 | 9 | 0 | 0.9% |
| `get_issue` | 929 | 15 | 7 | 1.6% |
| `list` | 856 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 714 | 4 | 0 | 0.6% |
| `glob` | 699 | 1 | 1 | 0.1% |
| `commit_and_push` | 652 | 37 | 0 | 5.7% |
| `get_branch` | 588 | 0 | 0 | 0% |
| `write` | 582 | 8 | 0 | 1.4% |
| `create_pr` | 506 | 91 | 0 | 18% |
| `get_pr_diff` | 439 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 389 | 0 | 0 | 0% |
| `request_close_issue` | 336 | 4 | 0 | 1.2% |
| `search_issues` | 334 | 0 | 3 | 0% |
| `merge_pr` | 282 | 0 | 0 | 0% |
| `search_code` | 242 | 0 | 2 | 0% |
| `list_pr_review_comments` | 236 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 153 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 130 | 40 | 0 | 30.8% |
| `create_sub_issue` | 119 | 3 | 0 | 2.5% |
| `update_pr` | 97 | 10 | 0 | 10.3% |
| `launch_sub_agent` | 80 | 2 | 0 | 2.5% |
| `delegate_readonly` | 77 | 0 | 0 | 0% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `delegate` | 62 | 1 | 0 | 1.6% |
| `merge_base_into_branch` | 58 | 3 | 0 | 5.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 40 | 14 | 0 | 35% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `delegate_large` | 33 | 2 | 0 | 6.1% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 21 | 0 | 3 | 0% |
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
| `other` | 19,405 | 75.1% |
| `edit` | 2,294 | 8.9% |
| `search` | 2,206 | 8.5% |
| `open` | 969 | 3.8% |
| `verify` | 961 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 459 | 39.1% |
| `japanese` | 375 | 32% |
| `project/conventions` | 241 | 20.5% |
| `writing/japanese` | 33 | 2.8% |
| `web-search` | 12 | 1% |
| `delivery/pipeline-setup` | 10 | 0.9% |
| `research/web-search` | 10 | 0.9% |
| `invariant-shape` | 8 | 0.7% |
| `engineering/environment` | 7 | 0.6% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `docs/customer-doc` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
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

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
