# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-07.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 742 | 6.9% | 260 | 4,828 | 16 | 13.8 |
| Last 30 days | 1,318 | 9.6% | 233 | 5,064 | 14 | 14.0 |
| Last year | 1,944 | 8.1% | 244 | 10,246 | 14 | 15.4 |
| All time | 1,944 | 8.1% | 244 | 10,246 | 14 | 15.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,786 |
| `failed` | 125 |
| `stopped` | 30 |
| `context_limit` | 3 |

## Last 7 days

366 sessions.

**Ran to an end without a report:** 98 of 338 sessions whose last run the core recorded as `completed` — 29%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**720,827,746 tokens** over 324 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.3% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,389,045 | 5,062,615 | 11,546,188 | 22,942,755 | 720,827,746 |
| messages per session | 111 | 245 | 458 | 598 | 48,973 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 134 | 36.6% |
| `atomaton` | 124 | 33.9% |
| `engineer` | 105 | 28.7% |
| `architect` | 2 | 0.5% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,799 | 190 | 150 | 2.2% |
| `read` | 6,739 | 65 | 9 | 1% |
| `grep` | 3,128 | 33 | 11 | 1.1% |
| `edit` | 1,819 | 43 | 0 | 2.4% |
| `load_skill` | 465 | 0 | 0 | 0% |
| `fetch` | 443 | 32 | 0 | 7.2% |
| `get_issue_comments` | 351 | 1 | 1 | 0.3% |
| `get_check_runs` | 340 | 9 | 0 | 2.6% |
| `get_pr` | 318 | 0 | 2 | 0% |
| `get_issue` | 298 | 1 | 2 | 0.3% |
| `check_merge_readiness` | 280 | 4 | 0 | 1.4% |
| `list` | 270 | 0 | 0 | 0% |
| `commit_and_push` | 229 | 16 | 0 | 7% |
| `glob` | 223 | 0 | 0 | 0% |
| `get_branch` | 218 | 0 | 0 | 0% |
| `write` | 195 | 3 | 0 | 1.5% |
| `create_pr` | 162 | 14 | 0 | 8.6% |
| `get_pr_reviews` | 155 | 0 | 0 | 0% |
| `get_pr_diff` | 147 | 0 | 0 | 0% |
| `search_issues` | 123 | 0 | 0 | 0% |
| `request_close_issue` | 107 | 2 | 0 | 1.9% |
| `merge_pr` | 105 | 0 | 0 | 0% |
| `search_code` | 90 | 0 | 2 | 0% |
| `list_pr_review_comments` | 84 | 0 | 0 | 0% |
| `search_remote_code` | 60 | 15 | 0 | 25% |
| `update_pr` | 58 | 4 | 0 | 6.9% |
| `create_sub_issue` | 56 | 3 | 0 | 5.4% |
| `list_prs` | 51 | 0 | 4 | 0% |
| `merge_base_into_branch` | 36 | 0 | 0 | 0% |
| `launch_sub_agent` | 32 | 0 | 0 | 0% |
| `create_root_issue` | 21 | 1 | 0 | 4.8% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly` | 16 | 0 | 0 | 0% |
| `list_issues` | 16 | 2 | 0 | 12.5% |
| `delegate` | 15 | 1 | 0 | 6.7% |
| `sync_branch` | 15 | 2 | 0 | 13.3% |
| `open_base_edit_pr` | 12 | 12 | 0 | 100% |
| `delegate_large` | 10 | 1 | 0 | 10% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,201 | 70.5% |
| `search` | 1,026 | 11.7% |
| `edit` | 678 | 7.7% |
| `open` | 462 | 5.3% |
| `verify` | 432 | 4.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 256 | 55.1% |
| `japanese` | 193 | 41.5% |
| `web-search` | 8 | 1.7% |
| `invariant-shape` | 3 | 0.6% |
| `pipeline-setup` | 2 | 0.4% |
| `environment` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

595 sessions.

**Ran to an end without a report:** 161 of 562 sessions whose last run the core recorded as `completed` — 28.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,156,931,880 tokens** over 567 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.5% of that prompt was served from cache**, over the 565 of 567 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,239,058 | 4,879,775 | 11,772,980 | 22,942,755 | 1,156,931,880 |
| messages per session | 110 | 252 | 403 | 598 | 79,467 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 230 | 38.7% |
| `engineer` | 182 | 30.6% |
| `atomaton` | 179 | 30.1% |
| `architect` | 3 | 0.5% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 14,350 | 307 | 233 | 2.1% |
| `read` | 10,402 | 88 | 9 | 0.8% |
| `grep` | 5,803 | 70 | 27 | 1.2% |
| `edit` | 3,001 | 71 | 0 | 2.4% |
| `fetch` | 1,029 | 85 | 0 | 8.3% |
| `load_skill` | 767 | 0 | 0 | 0% |
| `get_check_runs` | 575 | 17 | 0 | 3% |
| `get_issue_comments` | 559 | 1 | 1 | 0.2% |
| `get_pr` | 552 | 1 | 2 | 0.2% |
| `list` | 524 | 5 | 0 | 1% |
| `get_issue` | 492 | 2 | 2 | 0.4% |
| `check_merge_readiness` | 437 | 4 | 0 | 0.9% |
| `glob` | 427 | 0 | 0 | 0% |
| `commit_and_push` | 379 | 22 | 0 | 5.8% |
| `get_branch` | 327 | 0 | 0 | 0% |
| `write` | 318 | 4 | 0 | 1.3% |
| `create_pr` | 296 | 45 | 0 | 15.2% |
| `get_pr_reviews` | 258 | 0 | 0 | 0% |
| `get_pr_diff` | 231 | 0 | 0 | 0% |
| `request_close_issue` | 198 | 2 | 0 | 1% |
| `search_code` | 188 | 0 | 2 | 0% |
| `search_issues` | 178 | 0 | 0 | 0% |
| `merge_pr` | 175 | 0 | 0 | 0% |
| `list_pr_review_comments` | 151 | 0 | 0 | 0% |
| `list_prs` | 84 | 0 | 4 | 0% |
| `search_remote_code` | 79 | 27 | 0 | 34.2% |
| `create_sub_issue` | 77 | 3 | 0 | 3.9% |
| `update_pr` | 58 | 4 | 0 | 6.9% |
| `merge_base_into_branch` | 46 | 2 | 0 | 4.3% |
| `delegate_readonly` | 45 | 0 | 0 | 0% |
| `launch_sub_agent` | 44 | 0 | 0 | 0% |
| `create_root_issue` | 39 | 1 | 0 | 2.6% |
| `delegate` | 26 | 1 | 0 | 3.8% |
| `list_issues` | 21 | 2 | 0 | 9.5% |
| `render` | 21 | 0 | 0 | 0% |
| `sync_branch` | 21 | 4 | 0 | 19% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `atoma_builtin__load_skill` | 1 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 10,540 | 73.4% |
| `search` | 1,371 | 9.6% |
| `edit` | 1,267 | 8.8% |
| `open` | 622 | 4.3% |
| `verify` | 550 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 373 | 48.6% |
| `japanese` | 290 | 37.8% |
| `project/conventions` | 45 | 5.9% |
| `writing/japanese` | 33 | 4.3% |
| `web-search` | 9 | 1.2% |
| `research/web-search` | 7 | 0.9% |
| `invariant-shape` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

847 sessions.

**Ran to an end without a report:** 210 of 804 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,080,271,041 tokens** over 888 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 886 of 888 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,268,343 | 5,246,133 | 17,629,142 | 73,718,100 | 2,080,271,041 |
| messages per session | 113 | 277 | 528 | 731 | 120,865 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 333 | 39.3% |
| `engineer` | 263 | 31.1% |
| `atomaton` | 247 | 29.2% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 20,652 | 437 | 327 | 2.1% |
| `read` | 15,421 | 113 | 9 | 0.7% |
| `grep` | 9,422 | 166 | 35 | 1.8% |
| `edit` | 4,893 | 101 | 0 | 2.1% |
| `fetch` | 1,722 | 138 | 0 | 8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 863 | 1 | 11 | 0.1% |
| `get_check_runs` | 855 | 29 | 0 | 3.4% |
| `get_pr` | 835 | 10 | 2 | 1.2% |
| `get_issue` | 809 | 15 | 7 | 1.9% |
| `list` | 806 | 8 | 0 | 1% |
| `load_skill` | 783 | 9 | 0 | 1.1% |
| `glob` | 658 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 607 | 4 | 0 | 0.7% |
| `commit_and_push` | 538 | 30 | 0 | 5.6% |
| `get_branch` | 507 | 0 | 0 | 0% |
| `write` | 474 | 6 | 0 | 1.3% |
| `create_pr` | 433 | 89 | 0 | 20.6% |
| `get_pr_diff` | 349 | 3 | 0 | 0.9% |
| `get_pr_reviews` | 320 | 0 | 0 | 0% |
| `search_issues` | 295 | 0 | 3 | 0% |
| `request_close_issue` | 283 | 3 | 0 | 1.1% |
| `merge_pr` | 232 | 0 | 0 | 0% |
| `search_code` | 218 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 197 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 141 | 0 | 4 | 0% |
| `search_remote_code` | 120 | 39 | 0 | 32.5% |
| `create_sub_issue` | 97 | 3 | 0 | 3.1% |
| `delegate_readonly` | 71 | 0 | 0 | 0% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `launch_sub_agent` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `update_pr` | 58 | 4 | 0 | 6.9% |
| `delegate` | 52 | 1 | 0 | 1.9% |
| `merge_base_into_branch` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 37 | 2 | 0 | 5.4% |
| `sync_branch` | 36 | 11 | 0 | 30.6% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_large` | 23 | 1 | 0 | 4.3% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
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
| `other` | 15,491 | 75% |
| `search` | 1,825 | 8.8% |
| `edit` | 1,740 | 8.4% |
| `open` | 814 | 3.9% |
| `verify` | 782 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 373 | 37.6% |
| `japanese` | 290 | 29.2% |
| `project/conventions` | 241 | 24.3% |
| `writing/japanese` | 33 | 3.3% |
| `delivery/pipeline-setup` | 10 | 1% |
| `research/web-search` | 10 | 1% |
| `web-search` | 9 | 0.9% |
| `engineering/environment` | 7 | 0.7% |
| `engineering/secrets-in-a-check` | 6 | 0.6% |
| `docs/customer-doc` | 3 | 0.3% |
| `invariant-shape` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

892 sessions.

**Ran to an end without a report:** 210 of 804 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 45 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,080,271,041 tokens** over 888 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 886 of 888 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,268,343 | 5,246,133 | 17,629,142 | 73,718,100 | 2,080,271,041 |
| messages per session | 108 | 273 | 528 | 731 | 121,075 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 340 | 38.1% |
| `engineer` | 290 | 32.5% |
| `atomaton` | 258 | 28.9% |
| `architect` | 3 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 20,652 | 437 | 327 | 2.1% |
| `read` | 15,421 | 113 | 9 | 0.7% |
| `grep` | 9,422 | 166 | 35 | 1.8% |
| `edit` | 4,893 | 101 | 0 | 2.1% |
| `fetch` | 1,722 | 138 | 0 | 8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 863 | 1 | 11 | 0.1% |
| `get_check_runs` | 855 | 29 | 0 | 3.4% |
| `get_pr` | 835 | 10 | 2 | 1.2% |
| `get_issue` | 809 | 15 | 7 | 1.9% |
| `list` | 806 | 8 | 0 | 1% |
| `load_skill` | 783 | 9 | 0 | 1.1% |
| `glob` | 658 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 607 | 4 | 0 | 0.7% |
| `commit_and_push` | 538 | 30 | 0 | 5.6% |
| `get_branch` | 507 | 0 | 0 | 0% |
| `write` | 474 | 6 | 0 | 1.3% |
| `create_pr` | 433 | 89 | 0 | 20.6% |
| `get_pr_diff` | 349 | 3 | 0 | 0.9% |
| `get_pr_reviews` | 320 | 0 | 0 | 0% |
| `search_issues` | 295 | 0 | 3 | 0% |
| `request_close_issue` | 283 | 3 | 0 | 1.1% |
| `merge_pr` | 232 | 0 | 0 | 0% |
| `search_code` | 218 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 197 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 141 | 0 | 4 | 0% |
| `search_remote_code` | 120 | 39 | 0 | 32.5% |
| `create_sub_issue` | 97 | 3 | 0 | 3.1% |
| `delegate_readonly` | 71 | 0 | 0 | 0% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `launch_sub_agent` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `update_pr` | 58 | 4 | 0 | 6.9% |
| `delegate` | 52 | 1 | 0 | 1.9% |
| `merge_base_into_branch` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 37 | 2 | 0 | 5.4% |
| `sync_branch` | 36 | 11 | 0 | 30.6% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_large` | 23 | 1 | 0 | 4.3% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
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
| `other` | 15,491 | 75% |
| `search` | 1,825 | 8.8% |
| `edit` | 1,740 | 8.4% |
| `open` | 814 | 3.9% |
| `verify` | 782 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 373 | 37.6% |
| `japanese` | 290 | 29.2% |
| `project/conventions` | 241 | 24.3% |
| `writing/japanese` | 33 | 3.3% |
| `delivery/pipeline-setup` | 10 | 1% |
| `research/web-search` | 10 | 1% |
| `web-search` | 9 | 0.9% |
| `engineering/environment` | 7 | 0.7% |
| `engineering/secrets-in-a-check` | 6 | 0.6% |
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
| 2026-12-07 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-07 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
