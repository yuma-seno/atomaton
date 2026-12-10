# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-10.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 642 | 7.5% | 206 | 5,108 | 15 | 13.0 |
| Last 30 days | 1,597 | 8.2% | 222 | 5,108 | 14 | 13.3 |
| Last year | 2,267 | 7.3% | 240 | 10,246 | 14 | 14.8 |
| All time | 2,267 | 7.3% | 240 | 10,246 | 14 | 14.8 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,102 |
| `failed` | 131 |
| `stopped` | 31 |
| `context_limit` | 3 |

## Last 7 days

315 sessions.

**Ran to an end without a report:** 90 of 288 sessions whose last run the core recorded as `completed` — 31.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**721,841,170 tokens** over 274 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.2% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,559,011 | 5,405,270 | 22,942,755 | 35,882,108 | 721,841,170 |
| messages per session | 117 | 268 | 403 | 598 | 44,122 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 111 | 35.2% |
| `atomaton` | 100 | 31.7% |
| `engineer` | 99 | 31.4% |
| `architect` | 5 | 1.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,576 | 179 | 133 | 2.1% |
| `read` | 5,833 | 41 | 6 | 0.7% |
| `grep` | 2,697 | 14 | 9 | 0.5% |
| `edit` | 1,614 | 48 | 0 | 3% |
| `load_skill` | 366 | 0 | 0 | 0% |
| `get_issue_comments` | 299 | 0 | 0 | 0% |
| `get_pr` | 279 | 0 | 0 | 0% |
| `get_check_runs` | 274 | 12 | 0 | 4.4% |
| `get_issue` | 251 | 0 | 2 | 0% |
| `fetch` | 234 | 15 | 0 | 6.4% |
| `check_merge_readiness` | 216 | 3 | 0 | 1.4% |
| `commit_and_push` | 196 | 10 | 0 | 5.1% |
| `get_branch` | 166 | 0 | 0 | 0% |
| `get_pr_diff` | 166 | 0 | 0 | 0% |
| `write` | 153 | 2 | 0 | 1.3% |
| `create_pr` | 128 | 7 | 0 | 5.5% |
| `get_pr_reviews` | 128 | 0 | 0 | 0% |
| `glob` | 121 | 0 | 0 | 0% |
| `list` | 119 | 0 | 0 | 0% |
| `merge_pr` | 95 | 0 | 0 | 0% |
| `search_code` | 95 | 0 | 2 | 0% |
| `request_close_issue` | 92 | 2 | 0 | 2.2% |
| `list_pr_review_comments` | 77 | 0 | 0 | 0% |
| `search_issues` | 76 | 0 | 0 | 0% |
| `update_pr` | 66 | 9 | 0 | 13.6% |
| `create_sub_issue` | 55 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `launch_sub_agent` | 28 | 0 | 0 | 0% |
| `merge_base_into_branch` | 24 | 1 | 0 | 4.2% |
| `search_remote_code` | 21 | 2 | 0 | 9.5% |
| `delegate` | 17 | 0 | 0 | 0% |
| `sync_branch` | 16 | 5 | 0 | 31.3% |
| `delegate_large` | 14 | 1 | 0 | 7.1% |
| `delegate_readonly` | 13 | 0 | 0 | 0% |
| `list_issues` | 8 | 1 | 0 | 12.5% |
| `create_root_issue` | 6 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,021 | 70.2% |
| `search` | 903 | 10.5% |
| `edit` | 833 | 9.7% |
| `verify` | 427 | 5% |
| `open` | 392 | 4.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 199 | 54.4% |
| `japanese` | 154 | 42.1% |
| `invariant-shape` | 7 | 1.9% |
| `web-search` | 4 | 1.1% |
| `environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |

## Last 30 days

724 sessions.

**Ran to an end without a report:** 206 of 688 sessions whose last run the core recorded as `completed` — 29.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,531,269,101 tokens** over 679 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 677 of 679 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,300,651 | 5,062,615 | 12,751,838 | 35,882,108 | 1,531,269,101 |
| messages per session | 114 | 257 | 397 | 598 | 98,483 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 279 | 38.5% |
| `engineer` | 231 | 31.9% |
| `atomaton` | 207 | 28.6% |
| `architect` | 6 | 0.8% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 18,355 | 390 | 286 | 2.1% |
| `read` | 12,878 | 99 | 11 | 0.8% |
| `grep` | 6,757 | 72 | 20 | 1.1% |
| `edit` | 3,619 | 91 | 0 | 2.5% |
| `fetch` | 1,121 | 87 | 0 | 7.8% |
| `load_skill` | 917 | 0 | 0 | 0% |
| `get_issue_comments` | 678 | 1 | 1 | 0.1% |
| `get_check_runs` | 676 | 25 | 0 | 3.7% |
| `get_pr` | 666 | 1 | 2 | 0.2% |
| `get_issue` | 591 | 1 | 2 | 0.2% |
| `list` | 532 | 5 | 0 | 0.9% |
| `check_merge_readiness` | 524 | 4 | 0 | 0.8% |
| `commit_and_push` | 470 | 27 | 0 | 5.7% |
| `glob` | 438 | 0 | 0 | 0% |
| `get_branch` | 398 | 0 | 0 | 0% |
| `write` | 396 | 6 | 0 | 1.5% |
| `create_pr` | 350 | 45 | 0 | 12.9% |
| `get_pr_reviews` | 317 | 0 | 0 | 0% |
| `get_pr_diff` | 312 | 0 | 0 | 0% |
| `request_close_issue` | 240 | 3 | 0 | 1.3% |
| `merge_pr` | 217 | 0 | 0 | 0% |
| `search_issues` | 203 | 0 | 0 | 0% |
| `search_code` | 202 | 0 | 2 | 0% |
| `list_pr_review_comments` | 182 | 0 | 0 | 0% |
| `create_sub_issue` | 99 | 3 | 0 | 3% |
| `update_pr` | 97 | 10 | 0 | 10.3% |
| `list_prs` | 92 | 0 | 4 | 0% |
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
| `other` | 13,426 | 73.1% |
| `edit` | 1,747 | 9.5% |
| `search` | 1,708 | 9.3% |
| `open` | 750 | 4.1% |
| `verify` | 724 | 3.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 453 | 49.4% |
| `japanese` | 369 | 40.2% |
| `project/conventions` | 35 | 3.8% |
| `writing/japanese` | 27 | 2.9% |
| `web-search` | 11 | 1.2% |
| `invariant-shape` | 8 | 0.9% |
| `research/web-search` | 5 | 0.5% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

994 sessions.

**Ran to an end without a report:** 258 of 948 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,498,438,731 tokens** over 1,025 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,023 of 1,025 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,309,906 | 5,255,408 | 20,308,488 | 73,718,100 | 2,498,438,731 |
| messages per session | 115 | 280 | 482 | 731 | 143,385 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 388 | 39% |
| `engineer` | 318 | 32% |
| `atomaton` | 281 | 28.3% |
| `architect` | 6 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 25,499 | 535 | 394 | 2.1% |
| `read` | 18,190 | 127 | 11 | 0.7% |
| `grep` | 10,679 | 175 | 37 | 1.6% |
| `edit` | 5,658 | 125 | 0 | 2.2% |
| `fetch` | 1,881 | 143 | 0 | 7.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,001 | 1 | 11 | 0.1% |
| `get_check_runs` | 983 | 37 | 0 | 3.8% |
| `get_pr` | 975 | 10 | 2 | 1% |
| `load_skill` | 950 | 9 | 0 | 0.9% |
| `get_issue` | 927 | 15 | 7 | 1.6% |
| `list` | 856 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 710 | 4 | 0 | 0.6% |
| `glob` | 699 | 1 | 1 | 0.1% |
| `commit_and_push` | 643 | 36 | 0 | 5.6% |
| `get_branch` | 586 | 0 | 0 | 0% |
| `write` | 575 | 8 | 0 | 1.4% |
| `create_pr` | 498 | 91 | 0 | 18.3% |
| `get_pr_diff` | 436 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 385 | 0 | 0 | 0% |
| `request_close_issue` | 332 | 4 | 0 | 1.2% |
| `search_issues` | 328 | 0 | 3 | 0% |
| `merge_pr` | 278 | 0 | 0 | 0% |
| `search_code` | 242 | 0 | 2 | 0% |
| `list_pr_review_comments` | 234 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 151 | 0 | 4 | 0% |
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
| `other` | 19,108 | 74.9% |
| `edit` | 2,281 | 8.9% |
| `search` | 2,191 | 8.6% |
| `verify` | 961 | 3.8% |
| `open` | 958 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 453 | 39.1% |
| `japanese` | 369 | 31.8% |
| `project/conventions` | 241 | 20.8% |
| `writing/japanese` | 33 | 2.8% |
| `web-search` | 11 | 0.9% |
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

1,069 sessions.

**Ran to an end without a report:** 258 of 948 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 75 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,498,438,731 tokens** over 1,025 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,023 of 1,025 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,309,906 | 5,255,408 | 20,308,488 | 73,718,100 | 2,498,438,731 |
| messages per session | 109 | 275 | 463 | 731 | 143,699 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 397 | 37.1% |
| `engineer` | 366 | 34.2% |
| `atomaton` | 299 | 28% |
| `architect` | 6 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 25,499 | 535 | 394 | 2.1% |
| `read` | 18,190 | 127 | 11 | 0.7% |
| `grep` | 10,679 | 175 | 37 | 1.6% |
| `edit` | 5,658 | 125 | 0 | 2.2% |
| `fetch` | 1,881 | 143 | 0 | 7.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,001 | 1 | 11 | 0.1% |
| `get_check_runs` | 983 | 37 | 0 | 3.8% |
| `get_pr` | 975 | 10 | 2 | 1% |
| `load_skill` | 950 | 9 | 0 | 0.9% |
| `get_issue` | 927 | 15 | 7 | 1.6% |
| `list` | 856 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 710 | 4 | 0 | 0.6% |
| `glob` | 699 | 1 | 1 | 0.1% |
| `commit_and_push` | 643 | 36 | 0 | 5.6% |
| `get_branch` | 586 | 0 | 0 | 0% |
| `write` | 575 | 8 | 0 | 1.4% |
| `create_pr` | 498 | 91 | 0 | 18.3% |
| `get_pr_diff` | 436 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 385 | 0 | 0 | 0% |
| `request_close_issue` | 332 | 4 | 0 | 1.2% |
| `search_issues` | 328 | 0 | 3 | 0% |
| `merge_pr` | 278 | 0 | 0 | 0% |
| `search_code` | 242 | 0 | 2 | 0% |
| `list_pr_review_comments` | 234 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 151 | 0 | 4 | 0% |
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
| `other` | 19,108 | 74.9% |
| `edit` | 2,281 | 8.9% |
| `search` | 2,191 | 8.6% |
| `verify` | 961 | 3.8% |
| `open` | 958 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 453 | 39.1% |
| `japanese` | 369 | 31.8% |
| `project/conventions` | 241 | 20.8% |
| `writing/japanese` | 33 | 2.8% |
| `web-search` | 11 | 0.9% |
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
