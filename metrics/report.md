# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-07.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 738 | 6.9% | 258 | 4,828 | 16 | 13.8 |
| Last 30 days | 1,314 | 9.6% | 233 | 5,064 | 14 | 14.0 |
| Last year | 1,940 | 8.1% | 244 | 10,246 | 14 | 15.4 |
| All time | 1,940 | 8.1% | 244 | 10,246 | 14 | 15.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,782 |
| `failed` | 125 |
| `stopped` | 30 |
| `context_limit` | 3 |

## Last 7 days

362 sessions.

**Ran to an end without a report:** 95 of 334 sessions whose last run the core recorded as `completed` — 28.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**719,270,987 tokens** over 323 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.3% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,379,249 | 5,062,615 | 11,546,188 | 22,942,755 | 719,270,987 |
| messages per session | 111 | 245 | 458 | 598 | 48,302 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 133 | 36.7% |
| `atomaton` | 124 | 34.3% |
| `engineer` | 102 | 28.2% |
| `architect` | 2 | 0.6% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,588 | 187 | 148 | 2.2% |
| `read` | 6,689 | 65 | 9 | 1% |
| `grep` | 3,112 | 33 | 11 | 1.1% |
| `edit` | 1,780 | 43 | 0 | 2.4% |
| `load_skill` | 461 | 0 | 0 | 0% |
| `fetch` | 438 | 30 | 0 | 6.8% |
| `get_issue_comments` | 350 | 1 | 1 | 0.3% |
| `get_check_runs` | 340 | 9 | 0 | 2.6% |
| `get_pr` | 317 | 0 | 2 | 0% |
| `get_issue` | 294 | 1 | 2 | 0.3% |
| `check_merge_readiness` | 279 | 4 | 0 | 1.4% |
| `list` | 270 | 0 | 0 | 0% |
| `commit_and_push` | 226 | 16 | 0 | 7.1% |
| `glob` | 223 | 0 | 0 | 0% |
| `get_branch` | 218 | 0 | 0 | 0% |
| `write` | 188 | 3 | 0 | 1.6% |
| `create_pr` | 159 | 14 | 0 | 8.8% |
| `get_pr_reviews` | 154 | 0 | 0 | 0% |
| `get_pr_diff` | 146 | 0 | 0 | 0% |
| `search_issues` | 123 | 0 | 0 | 0% |
| `request_close_issue` | 107 | 2 | 0 | 1.9% |
| `merge_pr` | 104 | 0 | 0 | 0% |
| `search_code` | 90 | 0 | 2 | 0% |
| `list_pr_review_comments` | 83 | 0 | 0 | 0% |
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
| `other` | 6,006 | 69.9% |
| `search` | 1,026 | 11.9% |
| `edit` | 663 | 7.7% |
| `open` | 461 | 5.4% |
| `verify` | 432 | 5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 253 | 54.9% |
| `japanese` | 192 | 41.6% |
| `web-search` | 8 | 1.7% |
| `invariant-shape` | 3 | 0.7% |
| `pipeline-setup` | 2 | 0.4% |
| `environment` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

591 sessions.

**Ran to an end without a report:** 158 of 558 sessions whose last run the core recorded as `completed` — 28.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,155,375,121 tokens** over 566 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.5% of that prompt was served from cache**, over the 564 of 566 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,239,058 | 4,879,775 | 11,772,980 | 22,942,755 | 1,155,375,121 |
| messages per session | 110 | 252 | 403 | 598 | 78,796 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 229 | 38.7% |
| `atomaton` | 179 | 30.3% |
| `engineer` | 179 | 30.3% |
| `architect` | 3 | 0.5% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 14,139 | 304 | 231 | 2.2% |
| `read` | 10,352 | 88 | 9 | 0.9% |
| `grep` | 5,787 | 70 | 27 | 1.2% |
| `edit` | 2,962 | 71 | 0 | 2.4% |
| `fetch` | 1,024 | 83 | 0 | 8.1% |
| `load_skill` | 763 | 0 | 0 | 0% |
| `get_check_runs` | 575 | 17 | 0 | 3% |
| `get_issue_comments` | 558 | 1 | 1 | 0.2% |
| `get_pr` | 551 | 1 | 2 | 0.2% |
| `list` | 524 | 5 | 0 | 1% |
| `get_issue` | 488 | 2 | 2 | 0.4% |
| `check_merge_readiness` | 436 | 4 | 0 | 0.9% |
| `glob` | 427 | 0 | 0 | 0% |
| `commit_and_push` | 376 | 22 | 0 | 5.9% |
| `get_branch` | 327 | 0 | 0 | 0% |
| `write` | 311 | 4 | 0 | 1.3% |
| `create_pr` | 293 | 45 | 0 | 15.4% |
| `get_pr_reviews` | 257 | 0 | 0 | 0% |
| `get_pr_diff` | 230 | 0 | 0 | 0% |
| `request_close_issue` | 198 | 2 | 0 | 1% |
| `search_code` | 188 | 0 | 2 | 0% |
| `search_issues` | 178 | 0 | 0 | 0% |
| `merge_pr` | 174 | 0 | 0 | 0% |
| `list_pr_review_comments` | 150 | 0 | 0 | 0% |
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
| `other` | 10,345 | 73.2% |
| `search` | 1,371 | 9.7% |
| `edit` | 1,252 | 8.9% |
| `open` | 621 | 4.4% |
| `verify` | 550 | 3.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 370 | 48.4% |
| `japanese` | 289 | 37.8% |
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

843 sessions.

**Ran to an end without a report:** 207 of 800 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,078,714,282 tokens** over 887 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 885 of 887 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,266,684 | 5,246,133 | 17,629,142 | 73,718,100 | 2,078,714,282 |
| messages per session | 112 | 277 | 528 | 731 | 120,194 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 332 | 39.4% |
| `engineer` | 260 | 30.8% |
| `atomaton` | 247 | 29.3% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 20,441 | 434 | 325 | 2.1% |
| `read` | 15,371 | 113 | 9 | 0.7% |
| `grep` | 9,406 | 166 | 35 | 1.8% |
| `edit` | 4,854 | 101 | 0 | 2.1% |
| `fetch` | 1,717 | 136 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 862 | 1 | 11 | 0.1% |
| `get_check_runs` | 855 | 29 | 0 | 3.4% |
| `get_pr` | 834 | 10 | 2 | 1.2% |
| `list` | 806 | 8 | 0 | 1% |
| `get_issue` | 805 | 15 | 7 | 1.9% |
| `load_skill` | 779 | 9 | 0 | 1.2% |
| `glob` | 658 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 606 | 4 | 0 | 0.7% |
| `commit_and_push` | 535 | 30 | 0 | 5.6% |
| `get_branch` | 507 | 0 | 0 | 0% |
| `write` | 467 | 6 | 0 | 1.3% |
| `create_pr` | 430 | 89 | 0 | 20.7% |
| `get_pr_diff` | 348 | 3 | 0 | 0.9% |
| `get_pr_reviews` | 319 | 0 | 0 | 0% |
| `search_issues` | 295 | 0 | 3 | 0% |
| `request_close_issue` | 283 | 3 | 0 | 1.1% |
| `merge_pr` | 231 | 0 | 0 | 0% |
| `search_code` | 218 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 196 | 0 | 0 | 0% |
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
| `other` | 15,296 | 74.8% |
| `search` | 1,825 | 8.9% |
| `edit` | 1,725 | 8.4% |
| `open` | 813 | 4% |
| `verify` | 782 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 370 | 37.4% |
| `japanese` | 289 | 29.2% |
| `project/conventions` | 241 | 24.4% |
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

887 sessions.

**Ran to an end without a report:** 207 of 800 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 44 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,078,714,282 tokens** over 887 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 885 of 887 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,266,684 | 5,246,133 | 17,629,142 | 73,718,100 | 2,078,714,282 |
| messages per session | 108 | 274 | 528 | 731 | 120,401 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 339 | 38.2% |
| `engineer` | 286 | 32.2% |
| `atomaton` | 258 | 29.1% |
| `architect` | 3 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 20,441 | 434 | 325 | 2.1% |
| `read` | 15,371 | 113 | 9 | 0.7% |
| `grep` | 9,406 | 166 | 35 | 1.8% |
| `edit` | 4,854 | 101 | 0 | 2.1% |
| `fetch` | 1,717 | 136 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 862 | 1 | 11 | 0.1% |
| `get_check_runs` | 855 | 29 | 0 | 3.4% |
| `get_pr` | 834 | 10 | 2 | 1.2% |
| `list` | 806 | 8 | 0 | 1% |
| `get_issue` | 805 | 15 | 7 | 1.9% |
| `load_skill` | 779 | 9 | 0 | 1.2% |
| `glob` | 658 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 606 | 4 | 0 | 0.7% |
| `commit_and_push` | 535 | 30 | 0 | 5.6% |
| `get_branch` | 507 | 0 | 0 | 0% |
| `write` | 467 | 6 | 0 | 1.3% |
| `create_pr` | 430 | 89 | 0 | 20.7% |
| `get_pr_diff` | 348 | 3 | 0 | 0.9% |
| `get_pr_reviews` | 319 | 0 | 0 | 0% |
| `search_issues` | 295 | 0 | 3 | 0% |
| `request_close_issue` | 283 | 3 | 0 | 1.1% |
| `merge_pr` | 231 | 0 | 0 | 0% |
| `search_code` | 218 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 196 | 0 | 0 | 0% |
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
| `other` | 15,296 | 74.8% |
| `search` | 1,825 | 8.9% |
| `edit` | 1,725 | 8.4% |
| `open` | 813 | 4% |
| `verify` | 782 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 370 | 37.4% |
| `japanese` | 289 | 29.2% |
| `project/conventions` | 241 | 24.4% |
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
| 2026-12-03 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-03 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
