# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-12.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 818 | 4.3% | 181 | 5,108 | 14 | 12.2 |
| Last 30 days | 1,941 | 6.9% | 208 | 5,108 | 14 | 12.8 |
| Last year | 2,611 | 6.4% | 230 | 10,246 | 14 | 14.1 |
| All time | 2,611 | 6.4% | 230 | 10,246 | 14 | 14.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,444 |
| `failed` | 132 |
| `stopped` | 32 |
| `context_limit` | 3 |

## Last 7 days

364 sessions.

**Ran to an end without a report:** 115 of 342 sessions whose last run the core recorded as `completed` — 33.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**819,452,844 tokens** over 355 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,234,702 | 4,739,375 | 22,942,755 | 35,882,108 | 819,452,844 |
| messages per session | 117 | 253 | 337 | 403 | 49,149 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 126 | 34.6% |
| `reviewer` | 125 | 34.3% |
| `atomaton` | 109 | 29.9% |
| `architect` | 4 | 1.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,732 | 203 | 123 | 2.1% |
| `read` | 6,359 | 43 | 2 | 0.7% |
| `grep` | 3,073 | 24 | 6 | 0.8% |
| `edit` | 1,653 | 36 | 0 | 2.2% |
| `load_skill` | 415 | 0 | 0 | 0% |
| `get_check_runs` | 345 | 16 | 0 | 4.6% |
| `get_pr` | 323 | 0 | 0 | 0% |
| `fetch` | 310 | 27 | 0 | 8.7% |
| `get_issue_comments` | 292 | 0 | 0 | 0% |
| `check_merge_readiness` | 288 | 5 | 0 | 1.7% |
| `commit_and_push` | 254 | 16 | 0 | 6.3% |
| `get_issue` | 247 | 0 | 0 | 0% |
| `get_pr_diff` | 193 | 0 | 0 | 0% |
| `get_branch` | 184 | 4 | 0 | 2.2% |
| `write` | 173 | 3 | 0 | 1.7% |
| `create_pr` | 164 | 13 | 0 | 7.9% |
| `get_pr_reviews` | 155 | 0 | 0 | 0% |
| `glob` | 121 | 0 | 1 | 0% |
| `merge_pr` | 117 | 2 | 0 | 1.7% |
| `request_close_issue` | 116 | 2 | 0 | 1.7% |
| `list` | 115 | 0 | 0 | 0% |
| `list_pr_review_comments` | 88 | 0 | 0 | 0% |
| `update_pr` | 88 | 8 | 0 | 9.1% |
| `search_issues` | 87 | 0 | 0 | 0% |
| `search_code` | 85 | 0 | 0 | 0% |
| `create_sub_issue` | 49 | 0 | 0 | 0% |
| `list_prs` | 28 | 0 | 0 | 0% |
| `merge_base_into_branch` | 27 | 2 | 0 | 7.4% |
| `launch_sub_agent` | 23 | 0 | 0 | 0% |
| `delegate` | 21 | 0 | 0 | 0% |
| `search_remote_code` | 17 | 4 | 0 | 23.5% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `list_issues` | 5 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,028 | 72.2% |
| `edit` | 998 | 10.3% |
| `search` | 869 | 8.9% |
| `open` | 419 | 4.3% |
| `verify` | 418 | 4.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 225 | 54.2% |
| `japanese` | 177 | 42.7% |
| `invariant-shape` | 7 | 1.7% |
| `web-search` | 4 | 1% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |

## Last 30 days

855 sessions.

**Ran to an end without a report:** 251 of 818 sessions whose last run the core recorded as `completed` — 30.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,811,623,198 tokens** over 836 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 834 of 836 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,234,702 | 4,959,291 | 12,751,838 | 35,882,108 | 1,811,623,198 |
| messages per session | 114 | 252 | 394 | 598 | 115,562 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 326 | 38.1% |
| `engineer` | 281 | 32.9% |
| `atomaton` | 240 | 28.1% |
| `architect` | 7 | 0.8% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 21,574 | 457 | 319 | 2.1% |
| `read` | 15,087 | 112 | 11 | 0.7% |
| `grep` | 7,891 | 83 | 21 | 1.1% |
| `edit` | 4,140 | 97 | 0 | 2.3% |
| `fetch` | 1,227 | 103 | 0 | 8.4% |
| `load_skill` | 1,068 | 0 | 0 | 0% |
| `get_check_runs` | 842 | 32 | 0 | 3.8% |
| `get_pr` | 799 | 1 | 2 | 0.1% |
| `get_issue_comments` | 763 | 1 | 1 | 0.1% |
| `check_merge_readiness` | 667 | 9 | 0 | 1.3% |
| `get_issue` | 658 | 1 | 2 | 0.2% |
| `commit_and_push` | 579 | 34 | 0 | 5.9% |
| `list` | 566 | 5 | 0 | 0.9% |
| `glob` | 486 | 0 | 1 | 0% |
| `get_branch` | 471 | 4 | 0 | 0.8% |
| `write` | 439 | 7 | 0 | 1.6% |
| `create_pr` | 420 | 53 | 0 | 12.6% |
| `get_pr_diff` | 386 | 0 | 0 | 0% |
| `get_pr_reviews` | 381 | 0 | 0 | 0% |
| `request_close_issue` | 288 | 3 | 0 | 1% |
| `merge_pr` | 268 | 2 | 0 | 0.7% |
| `search_issues` | 237 | 0 | 0 | 0% |
| `search_code` | 218 | 0 | 2 | 0% |
| `list_pr_review_comments` | 217 | 0 | 0 | 0% |
| `update_pr` | 139 | 11 | 0 | 7.9% |
| `create_sub_issue` | 108 | 3 | 0 | 2.8% |
| `list_prs` | 106 | 0 | 4 | 0% |
| `search_remote_code` | 92 | 30 | 0 | 32.6% |
| `merge_base_into_branch` | 69 | 4 | 0 | 5.8% |
| `launch_sub_agent` | 59 | 0 | 0 | 0% |
| `delegate_readonly` | 53 | 0 | 0 | 0% |
| `create_root_issue` | 46 | 1 | 0 | 2.2% |
| `delegate` | 41 | 1 | 0 | 2.4% |
| `sync_branch` | 31 | 10 | 0 | 32.3% |
| `delegate_large` | 28 | 2 | 0 | 7.1% |
| `list_issues` | 24 | 2 | 0 | 8.3% |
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
| `other` | 15,930 | 73.8% |
| `edit` | 2,075 | 9.6% |
| `search` | 1,908 | 8.8% |
| `open` | 847 | 3.9% |
| `verify` | 814 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 536 | 50.2% |
| `japanese` | 434 | 40.6% |
| `project/conventions` | 35 | 3.3% |
| `writing/japanese` | 27 | 2.5% |
| `web-search` | 12 | 1.1% |
| `invariant-shape` | 10 | 0.9% |
| `research/web-search` | 5 | 0.5% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

1,125 sessions.

**Ran to an end without a report:** 303 of 1,078 sessions whose last run the core recorded as `completed` — 28.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,778,792,828 tokens** over 1,182 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,180 of 1,182 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,254,452 | 5,156,029 | 20,308,488 | 73,718,100 | 2,778,792,828 |
| messages per session | 115 | 275 | 459 | 731 | 160,464 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 435 | 38.7% |
| `engineer` | 368 | 32.7% |
| `atomaton` | 314 | 27.9% |
| `architect` | 7 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 28,718 | 602 | 427 | 2.1% |
| `read` | 20,399 | 140 | 11 | 0.7% |
| `grep` | 11,813 | 186 | 38 | 1.6% |
| `edit` | 6,179 | 131 | 0 | 2.1% |
| `fetch` | 1,987 | 159 | 0 | 8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,149 | 44 | 0 | 3.8% |
| `get_pr` | 1,108 | 10 | 2 | 0.9% |
| `load_skill` | 1,101 | 9 | 0 | 0.8% |
| `get_issue_comments` | 1,086 | 1 | 11 | 0.1% |
| `get_issue` | 994 | 15 | 7 | 1.5% |
| `list` | 890 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 853 | 9 | 0 | 1.1% |
| `commit_and_push` | 752 | 43 | 0 | 5.7% |
| `glob` | 747 | 1 | 2 | 0.1% |
| `get_branch` | 659 | 4 | 0 | 0.6% |
| `write` | 618 | 9 | 0 | 1.5% |
| `create_pr` | 568 | 99 | 0 | 17.4% |
| `get_pr_diff` | 510 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 449 | 0 | 0 | 0% |
| `request_close_issue` | 380 | 4 | 0 | 1.1% |
| `search_issues` | 362 | 0 | 3 | 0% |
| `merge_pr` | 329 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 269 | 0 | 0 | 0% |
| `search_code` | 258 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 165 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `update_pr` | 139 | 11 | 0 | 7.9% |
| `search_remote_code` | 133 | 42 | 0 | 31.6% |
| `create_sub_issue` | 128 | 3 | 0 | 2.3% |
| `launch_sub_agent` | 84 | 2 | 0 | 2.4% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 73 | 4 | 0 | 5.5% |
| `delegate` | 69 | 1 | 0 | 1.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 46 | 17 | 0 | 37% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 40 | 2 | 0 | 5% |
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
| `other` | 21,612 | 75.3% |
| `edit` | 2,609 | 9.1% |
| `search` | 2,391 | 8.3% |
| `open` | 1,055 | 3.7% |
| `verify` | 1,051 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 536 | 40.9% |
| `japanese` | 434 | 33.1% |
| `project/conventions` | 241 | 18.4% |
| `writing/japanese` | 33 | 2.5% |
| `web-search` | 12 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.8% |
| `invariant-shape` | 10 | 0.8% |
| `research/web-search` | 10 | 0.8% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

1,213 sessions.

**Ran to an end without a report:** 303 of 1,078 sessions whose last run the core recorded as `completed` — 28.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 88 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,778,792,828 tokens** over 1,182 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,180 of 1,182 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,254,452 | 5,156,029 | 20,308,488 | 73,718,100 | 2,778,792,828 |
| messages per session | 109 | 268 | 458 | 731 | 160,853 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 444 | 36.6% |
| `engineer` | 427 | 35.2% |
| `atomaton` | 334 | 27.5% |
| `architect` | 7 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 28,718 | 602 | 427 | 2.1% |
| `read` | 20,399 | 140 | 11 | 0.7% |
| `grep` | 11,813 | 186 | 38 | 1.6% |
| `edit` | 6,179 | 131 | 0 | 2.1% |
| `fetch` | 1,987 | 159 | 0 | 8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,149 | 44 | 0 | 3.8% |
| `get_pr` | 1,108 | 10 | 2 | 0.9% |
| `load_skill` | 1,101 | 9 | 0 | 0.8% |
| `get_issue_comments` | 1,086 | 1 | 11 | 0.1% |
| `get_issue` | 994 | 15 | 7 | 1.5% |
| `list` | 890 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 853 | 9 | 0 | 1.1% |
| `commit_and_push` | 752 | 43 | 0 | 5.7% |
| `glob` | 747 | 1 | 2 | 0.1% |
| `get_branch` | 659 | 4 | 0 | 0.6% |
| `write` | 618 | 9 | 0 | 1.5% |
| `create_pr` | 568 | 99 | 0 | 17.4% |
| `get_pr_diff` | 510 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 449 | 0 | 0 | 0% |
| `request_close_issue` | 380 | 4 | 0 | 1.1% |
| `search_issues` | 362 | 0 | 3 | 0% |
| `merge_pr` | 329 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 269 | 0 | 0 | 0% |
| `search_code` | 258 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 165 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `update_pr` | 139 | 11 | 0 | 7.9% |
| `search_remote_code` | 133 | 42 | 0 | 31.6% |
| `create_sub_issue` | 128 | 3 | 0 | 2.3% |
| `launch_sub_agent` | 84 | 2 | 0 | 2.4% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 73 | 4 | 0 | 5.5% |
| `delegate` | 69 | 1 | 0 | 1.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 46 | 17 | 0 | 37% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 40 | 2 | 0 | 5% |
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
| `other` | 21,612 | 75.3% |
| `edit` | 2,609 | 9.1% |
| `search` | 2,391 | 8.3% |
| `open` | 1,055 | 3.7% |
| `verify` | 1,051 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 536 | 40.9% |
| `japanese` | 434 | 33.1% |
| `project/conventions` | 241 | 18.4% |
| `writing/japanese` | 33 | 2.5% |
| `web-search` | 12 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.8% |
| `invariant-shape` | 10 | 0.8% |
| `research/web-search` | 10 | 0.8% |
| `engineering/environment` | 7 | 0.5% |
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
| 2026-12-12 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-12 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-12 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
