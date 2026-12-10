# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-10.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 684 | 6.4% | 201 | 5,108 | 15 | 12.5 |
| Last 30 days | 1,669 | 7.8% | 220 | 5,108 | 14 | 13.3 |
| Last year | 2,339 | 7.1% | 240 | 10,246 | 14 | 14.7 |
| All time | 2,339 | 7.1% | 240 | 10,246 | 14 | 14.7 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,174 |
| `failed` | 131 |
| `stopped` | 31 |
| `context_limit` | 3 |

## Last 7 days

326 sessions.

**Ran to an end without a report:** 97 of 301 sessions whose last run the core recorded as `completed` — 32.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**744,811,346 tokens** over 294 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.1% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,496,867 | 5,230,846 | 22,942,755 | 35,882,108 | 744,811,346 |
| messages per session | 115 | 263 | 355 | 403 | 44,136 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 110 | 33.7% |
| `engineer` | 108 | 33.1% |
| `atomaton` | 104 | 31.9% |
| `architect` | 4 | 1.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,558 | 165 | 121 | 1.9% |
| `read` | 5,858 | 41 | 2 | 0.7% |
| `grep` | 2,716 | 17 | 6 | 0.6% |
| `edit` | 1,568 | 50 | 0 | 3.2% |
| `load_skill` | 380 | 0 | 0 | 0% |
| `get_issue_comments` | 303 | 0 | 0 | 0% |
| `get_check_runs` | 271 | 13 | 0 | 4.8% |
| `get_pr` | 271 | 0 | 0 | 0% |
| `fetch` | 254 | 16 | 0 | 6.3% |
| `get_issue` | 244 | 0 | 0 | 0% |
| `check_merge_readiness` | 217 | 0 | 0 | 0% |
| `commit_and_push` | 203 | 11 | 0 | 5.4% |
| `write` | 165 | 2 | 0 | 1.2% |
| `get_branch` | 160 | 0 | 0 | 0% |
| `get_pr_diff` | 159 | 0 | 0 | 0% |
| `create_pr` | 134 | 6 | 0 | 4.5% |
| `get_pr_reviews` | 129 | 0 | 0 | 0% |
| `glob` | 113 | 0 | 0 | 0% |
| `list` | 106 | 0 | 0 | 0% |
| `request_close_issue` | 94 | 2 | 0 | 2.1% |
| `merge_pr` | 92 | 0 | 0 | 0% |
| `search_code` | 91 | 0 | 0 | 0% |
| `list_pr_review_comments` | 76 | 0 | 0 | 0% |
| `search_issues` | 68 | 0 | 0 | 0% |
| `update_pr` | 65 | 9 | 0 | 13.8% |
| `create_sub_issue` | 57 | 0 | 0 | 0% |
| `launch_sub_agent` | 28 | 0 | 0 | 0% |
| `list_prs` | 27 | 0 | 0 | 0% |
| `merge_base_into_branch` | 21 | 2 | 0 | 9.5% |
| `delegate` | 19 | 0 | 0 | 0% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `search_remote_code` | 16 | 3 | 0 | 18.8% |
| `sync_branch` | 14 | 5 | 0 | 35.7% |
| `delegate_readonly` | 11 | 0 | 0 | 0% |
| `list_issues` | 8 | 1 | 0 | 12.5% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,104 | 71.3% |
| `edit` | 849 | 9.9% |
| `search` | 832 | 9.7% |
| `open` | 399 | 4.7% |
| `verify` | 374 | 4.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 207 | 54.5% |
| `japanese` | 161 | 42.4% |
| `invariant-shape` | 6 | 1.6% |
| `web-search` | 4 | 1.1% |
| `environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |

## Last 30 days

753 sessions.

**Ran to an end without a report:** 219 of 717 sessions whose last run the core recorded as `completed` — 30.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,573,390,693 tokens** over 710 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 708 of 710 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,566 | 5,040,204 | 12,578,255 | 35,882,108 | 1,573,390,693 |
| messages per session | 113 | 257 | 397 | 598 | 101,999 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 285 | 37.8% |
| `engineer` | 246 | 32.7% |
| `atomaton` | 215 | 28.6% |
| `architect` | 6 | 0.8% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 19,086 | 398 | 293 | 2.1% |
| `read` | 13,308 | 100 | 11 | 0.8% |
| `grep` | 6,919 | 75 | 20 | 1.1% |
| `edit` | 3,734 | 93 | 0 | 2.5% |
| `fetch` | 1,151 | 91 | 0 | 7.9% |
| `load_skill` | 955 | 0 | 0 | 0% |
| `get_check_runs` | 697 | 27 | 0 | 3.9% |
| `get_issue_comments` | 697 | 1 | 1 | 0.1% |
| `get_pr` | 687 | 1 | 2 | 0.1% |
| `get_issue` | 606 | 1 | 2 | 0.2% |
| `check_merge_readiness` | 550 | 4 | 0 | 0.7% |
| `list` | 534 | 5 | 0 | 0.9% |
| `commit_and_push` | 494 | 28 | 0 | 5.7% |
| `glob` | 445 | 0 | 0 | 0% |
| `write` | 414 | 6 | 0 | 1.4% |
| `get_branch` | 408 | 0 | 0 | 0% |
| `create_pr` | 367 | 45 | 0 | 12.3% |
| `get_pr_reviews` | 328 | 0 | 0 | 0% |
| `get_pr_diff` | 325 | 0 | 0 | 0% |
| `request_close_issue` | 249 | 3 | 0 | 1.2% |
| `merge_pr` | 225 | 0 | 0 | 0% |
| `search_issues` | 210 | 0 | 0 | 0% |
| `search_code` | 202 | 0 | 2 | 0% |
| `list_pr_review_comments` | 186 | 0 | 0 | 0% |
| `create_sub_issue` | 105 | 3 | 0 | 2.9% |
| `update_pr` | 102 | 10 | 0 | 9.8% |
| `list_prs` | 95 | 0 | 4 | 0% |
| `search_remote_code` | 90 | 29 | 0 | 32.2% |
| `merge_base_into_branch` | 58 | 4 | 0 | 6.9% |
| `launch_sub_agent` | 57 | 0 | 0 | 0% |
| `delegate_readonly` | 51 | 0 | 0 | 0% |
| `create_root_issue` | 39 | 1 | 0 | 2.6% |
| `delegate` | 39 | 1 | 0 | 2.6% |
| `delegate_large` | 28 | 2 | 0 | 7.1% |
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
| `other` | 14,019 | 73.5% |
| `edit` | 1,803 | 9.4% |
| `search` | 1,750 | 9.2% |
| `open` | 778 | 4.1% |
| `verify` | 736 | 3.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 474 | 49.6% |
| `japanese` | 385 | 40.3% |
| `project/conventions` | 35 | 3.7% |
| `writing/japanese` | 27 | 2.8% |
| `web-search` | 12 | 1.3% |
| `invariant-shape` | 8 | 0.8% |
| `research/web-search` | 5 | 0.5% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

1,023 sessions.

**Ran to an end without a report:** 271 of 977 sessions whose last run the core recorded as `completed` — 27.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,540,560,323 tokens** over 1,056 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,054 of 1,056 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,291,903 | 5,246,133 | 20,308,488 | 73,718,100 | 2,540,560,323 |
| messages per session | 115 | 277 | 463 | 731 | 146,901 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 394 | 38.5% |
| `engineer` | 333 | 32.6% |
| `atomaton` | 289 | 28.3% |
| `architect` | 6 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 26,230 | 543 | 401 | 2.1% |
| `read` | 18,620 | 128 | 11 | 0.7% |
| `grep` | 10,841 | 178 | 37 | 1.6% |
| `edit` | 5,773 | 127 | 0 | 2.2% |
| `fetch` | 1,911 | 147 | 0 | 7.7% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,020 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,004 | 39 | 0 | 3.9% |
| `get_pr` | 996 | 10 | 2 | 1% |
| `load_skill` | 988 | 9 | 0 | 0.9% |
| `get_issue` | 942 | 15 | 7 | 1.6% |
| `list` | 858 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 736 | 4 | 0 | 0.5% |
| `glob` | 706 | 1 | 1 | 0.1% |
| `commit_and_push` | 667 | 37 | 0 | 5.5% |
| `get_branch` | 596 | 0 | 0 | 0% |
| `write` | 593 | 8 | 0 | 1.3% |
| `create_pr` | 515 | 91 | 0 | 17.7% |
| `get_pr_diff` | 449 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 396 | 0 | 0 | 0% |
| `request_close_issue` | 341 | 4 | 0 | 1.2% |
| `search_issues` | 335 | 0 | 3 | 0% |
| `merge_pr` | 286 | 0 | 0 | 0% |
| `search_code` | 242 | 0 | 2 | 0% |
| `list_pr_review_comments` | 238 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 154 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 131 | 41 | 0 | 31.3% |
| `create_sub_issue` | 125 | 3 | 0 | 2.4% |
| `update_pr` | 102 | 10 | 0 | 9.8% |
| `launch_sub_agent` | 82 | 2 | 0 | 2.4% |
| `delegate_readonly` | 77 | 0 | 0 | 0% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate` | 67 | 1 | 0 | 1.5% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `merge_base_into_branch` | 62 | 4 | 0 | 6.5% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 40 | 14 | 0 | 35% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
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
| `other` | 19,701 | 75.1% |
| `edit` | 2,337 | 8.9% |
| `search` | 2,233 | 8.5% |
| `open` | 986 | 3.8% |
| `verify` | 973 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 474 | 39.6% |
| `japanese` | 385 | 32.1% |
| `project/conventions` | 241 | 20.1% |
| `writing/japanese` | 33 | 2.8% |
| `web-search` | 12 | 1% |
| `delivery/pipeline-setup` | 10 | 0.8% |
| `research/web-search` | 10 | 0.8% |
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

1,101 sessions.

**Ran to an end without a report:** 271 of 977 sessions whose last run the core recorded as `completed` — 27.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 78 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,540,560,323 tokens** over 1,056 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,054 of 1,056 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,291,903 | 5,246,133 | 20,308,488 | 73,718,100 | 2,540,560,323 |
| messages per session | 108 | 273 | 459 | 731 | 147,225 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 403 | 36.6% |
| `engineer` | 384 | 34.9% |
| `atomaton` | 307 | 27.9% |
| `architect` | 6 | 0.5% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 26,230 | 543 | 401 | 2.1% |
| `read` | 18,620 | 128 | 11 | 0.7% |
| `grep` | 10,841 | 178 | 37 | 1.6% |
| `edit` | 5,773 | 127 | 0 | 2.2% |
| `fetch` | 1,911 | 147 | 0 | 7.7% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,020 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,004 | 39 | 0 | 3.9% |
| `get_pr` | 996 | 10 | 2 | 1% |
| `load_skill` | 988 | 9 | 0 | 0.9% |
| `get_issue` | 942 | 15 | 7 | 1.6% |
| `list` | 858 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 736 | 4 | 0 | 0.5% |
| `glob` | 706 | 1 | 1 | 0.1% |
| `commit_and_push` | 667 | 37 | 0 | 5.5% |
| `get_branch` | 596 | 0 | 0 | 0% |
| `write` | 593 | 8 | 0 | 1.3% |
| `create_pr` | 515 | 91 | 0 | 17.7% |
| `get_pr_diff` | 449 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 396 | 0 | 0 | 0% |
| `request_close_issue` | 341 | 4 | 0 | 1.2% |
| `search_issues` | 335 | 0 | 3 | 0% |
| `merge_pr` | 286 | 0 | 0 | 0% |
| `search_code` | 242 | 0 | 2 | 0% |
| `list_pr_review_comments` | 238 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 154 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 131 | 41 | 0 | 31.3% |
| `create_sub_issue` | 125 | 3 | 0 | 2.4% |
| `update_pr` | 102 | 10 | 0 | 9.8% |
| `launch_sub_agent` | 82 | 2 | 0 | 2.4% |
| `delegate_readonly` | 77 | 0 | 0 | 0% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate` | 67 | 1 | 0 | 1.5% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `merge_base_into_branch` | 62 | 4 | 0 | 6.5% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 40 | 14 | 0 | 35% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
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
| `other` | 19,701 | 75.1% |
| `edit` | 2,337 | 8.9% |
| `search` | 2,233 | 8.5% |
| `open` | 986 | 3.8% |
| `verify` | 973 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 474 | 39.6% |
| `japanese` | 385 | 32.1% |
| `project/conventions` | 241 | 20.1% |
| `writing/japanese` | 33 | 2.8% |
| `web-search` | 12 | 1% |
| `delivery/pipeline-setup` | 10 | 0.8% |
| `research/web-search` | 10 | 0.8% |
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
