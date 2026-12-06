# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-06.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 811 | 3.9% | 245 | 4,828 | 15 | 13.7 |
| Last 30 days | 1,292 | 8.4% | 233 | 5,064 | 14 | 14.0 |
| Last year | 1,877 | 7.4% | 242 | 10,246 | 14 | 15.3 |
| All time | 1,877 | 7.4% | 242 | 10,246 | 14 | 15.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,738 |
| `failed` | 122 |
| `stopped` | 14 |
| `context_limit` | 3 |

## Last 7 days

382 sessions.

**Ran to an end without a report:** 109 of 371 sessions whose last run the core recorded as `completed` — 29.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**755,056,696 tokens** over 360 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.1% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,342,781 | 4,883,044 | 11,128,319 | 12,578,255 | 755,056,696 |
| messages per session | 112 | 245 | 458 | 598 | 51,425 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 156 | 40.8% |
| `atomaton` | 112 | 29.3% |
| `engineer` | 111 | 29.1% |
| `architect` | 2 | 0.5% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,013 | 205 | 163 | 2.3% |
| `read` | 7,060 | 68 | 9 | 1% |
| `grep` | 3,348 | 31 | 10 | 0.9% |
| `edit` | 1,999 | 47 | 0 | 2.4% |
| `load_skill` | 507 | 0 | 0 | 0% |
| `fetch` | 504 | 30 | 0 | 6% |
| `get_check_runs` | 403 | 12 | 0 | 3% |
| `get_pr` | 374 | 0 | 2 | 0% |
| `get_issue_comments` | 373 | 1 | 1 | 0.3% |
| `list` | 331 | 2 | 0 | 0.6% |
| `get_issue` | 321 | 1 | 2 | 0.3% |
| `check_merge_readiness` | 318 | 4 | 0 | 1.3% |
| `glob` | 269 | 0 | 0 | 0% |
| `commit_and_push` | 258 | 16 | 0 | 6.2% |
| `get_branch` | 247 | 0 | 0 | 0% |
| `write` | 209 | 3 | 0 | 1.4% |
| `create_pr` | 192 | 22 | 0 | 11.5% |
| `get_pr_reviews` | 182 | 0 | 0 | 0% |
| `get_pr_diff` | 163 | 0 | 0 | 0% |
| `request_close_issue` | 128 | 2 | 0 | 1.6% |
| `merge_pr` | 124 | 0 | 0 | 0% |
| `search_issues` | 124 | 0 | 0 | 0% |
| `list_pr_review_comments` | 98 | 0 | 0 | 0% |
| `search_code` | 68 | 0 | 2 | 0% |
| `search_remote_code` | 67 | 19 | 0 | 28.4% |
| `list_prs` | 59 | 0 | 4 | 0% |
| `update_pr` | 57 | 4 | 0 | 7% |
| `create_sub_issue` | 55 | 3 | 0 | 5.5% |
| `merge_base_into_branch` | 38 | 0 | 0 | 0% |
| `launch_sub_agent` | 34 | 0 | 0 | 0% |
| `create_root_issue` | 26 | 1 | 0 | 3.8% |
| `delegate_readonly` | 22 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 19 | 1 | 0 | 5.3% |
| `list_issues` | 15 | 2 | 0 | 13.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `sync_branch` | 15 | 2 | 0 | 13.3% |
| `delegate_large` | 11 | 1 | 0 | 9.1% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `delegate_readonly_large` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,500 | 72.1% |
| `search` | 939 | 10.4% |
| `edit` | 753 | 8.4% |
| `verify` | 454 | 5% |
| `open` | 367 | 4.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 277 | 54.6% |
| `japanese` | 215 | 42.4% |
| `web-search` | 7 | 1.4% |
| `invariant-shape` | 3 | 0.6% |
| `pipeline-setup` | 2 | 0.4% |
| `environment` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

565 sessions.

**Ran to an end without a report:** 154 of 549 sessions whose last run the core recorded as `completed` — 28.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,213,191,439 tokens** over 567 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the 565 of 567 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,268,343 | 5,062,615 | 12,553,063 | 20,308,488 | 1,213,191,439 |
| messages per session | 115 | 266 | 408 | 598 | 79,199 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 230 | 40.7% |
| `engineer` | 176 | 31.2% |
| `atomaton` | 155 | 27.4% |
| `architect` | 3 | 0.5% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 14,337 | 314 | 233 | 2.2% |
| `read` | 10,204 | 86 | 9 | 0.8% |
| `grep` | 5,888 | 78 | 26 | 1.3% |
| `edit` | 3,001 | 72 | 0 | 2.4% |
| `fetch` | 1,105 | 87 | 0 | 7.9% |
| `load_skill` | 732 | 1 | 0 | 0.1% |
| `get_check_runs` | 576 | 16 | 0 | 2.8% |
| `get_pr` | 562 | 1 | 2 | 0.2% |
| `get_issue_comments` | 553 | 1 | 1 | 0.2% |
| `list` | 528 | 5 | 0 | 0.9% |
| `get_issue` | 482 | 2 | 2 | 0.4% |
| `check_merge_readiness` | 436 | 4 | 0 | 0.9% |
| `glob` | 429 | 0 | 0 | 0% |
| `commit_and_push` | 385 | 22 | 0 | 5.7% |
| `write` | 335 | 4 | 0 | 1.2% |
| `get_branch` | 330 | 0 | 0 | 0% |
| `create_pr` | 294 | 48 | 0 | 16.3% |
| `get_pr_reviews` | 259 | 0 | 0 | 0% |
| `get_pr_diff` | 229 | 0 | 0 | 0% |
| `request_close_issue` | 197 | 2 | 0 | 1% |
| `merge_pr` | 175 | 0 | 0 | 0% |
| `search_issues` | 174 | 0 | 0 | 0% |
| `search_code` | 163 | 0 | 2 | 0% |
| `list_pr_review_comments` | 151 | 0 | 0 | 0% |
| `list_prs` | 90 | 0 | 4 | 0% |
| `search_remote_code` | 90 | 30 | 0 | 33.3% |
| `create_sub_issue` | 67 | 3 | 0 | 4.5% |
| `update_pr` | 57 | 4 | 0 | 7% |
| `merge_base_into_branch` | 46 | 2 | 0 | 4.3% |
| `delegate_readonly` | 44 | 0 | 0 | 0% |
| `launch_sub_agent` | 42 | 0 | 0 | 0% |
| `create_root_issue` | 41 | 1 | 0 | 2.4% |
| `delegate` | 27 | 1 | 0 | 3.7% |
| `sync_branch` | 22 | 5 | 0 | 22.7% |
| `render` | 21 | 0 | 0 | 0% |
| `list_issues` | 20 | 2 | 0 | 10% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `atoma_builtin__load_skill` | 4 | 1 | 0 | 25% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 10,811 | 75.4% |
| `edit` | 1,287 | 9% |
| `search` | 1,202 | 8.4% |
| `open` | 520 | 3.6% |
| `verify` | 517 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 344 | 46.7% |
| `japanese` | 277 | 37.6% |
| `project/conventions` | 55 | 7.5% |
| `writing/japanese` | 33 | 4.5% |
| `web-search` | 8 | 1.1% |
| `research/web-search` | 7 | 1% |
| `invariant-shape` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `engineering/secrets-in-a-check` | 2 | 0.3% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

801 sessions.

**Ran to an end without a report:** 201 of 775 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,031,423,698 tokens** over 864 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 862 of 864 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,268,343 | 5,255,408 | 16,895,165 | 73,718,100 | 2,031,423,698 |
| messages per session | 115 | 281 | 528 | 731 | 116,587 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 326 | 40.7% |
| `engineer` | 249 | 31.1% |
| `atomaton` | 222 | 27.7% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 19,762 | 420 | 318 | 2.1% |
| `read` | 14,847 | 110 | 9 | 0.7% |
| `grep` | 9,147 | 162 | 34 | 1.8% |
| `edit` | 4,744 | 99 | 0 | 2.1% |
| `fetch` | 1,686 | 132 | 0 | 7.8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 838 | 28 | 0 | 3.3% |
| `get_issue_comments` | 831 | 1 | 11 | 0.1% |
| `get_pr` | 820 | 10 | 2 | 1.2% |
| `list` | 803 | 8 | 0 | 1% |
| `get_issue` | 782 | 15 | 7 | 1.9% |
| `load_skill` | 740 | 9 | 0 | 1.2% |
| `glob` | 647 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 595 | 4 | 0 | 0.7% |
| `commit_and_push` | 527 | 30 | 0 | 5.7% |
| `get_branch` | 498 | 0 | 0 | 0% |
| `write` | 462 | 6 | 0 | 1.3% |
| `create_pr` | 424 | 89 | 0 | 21% |
| `get_pr_diff` | 341 | 3 | 0 | 0.9% |
| `get_pr_reviews` | 312 | 0 | 0 | 0% |
| `search_issues` | 287 | 0 | 3 | 0% |
| `request_close_issue` | 279 | 3 | 0 | 1.1% |
| `merge_pr` | 227 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 191 | 0 | 0 | 0% |
| `search_code` | 189 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 141 | 0 | 4 | 0% |
| `search_remote_code` | 120 | 39 | 0 | 32.5% |
| `create_sub_issue` | 84 | 3 | 0 | 3.6% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `delegate_readonly` | 69 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `launch_sub_agent` | 66 | 2 | 0 | 3% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `update_pr` | 57 | 4 | 0 | 7% |
| `delegate` | 50 | 1 | 0 | 2% |
| `merge_base_into_branch` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 36 | 11 | 0 | 30.6% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_large` | 20 | 1 | 0 | 5% |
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
| `other` | 14,971 | 75.8% |
| `edit` | 1,699 | 8.6% |
| `search` | 1,648 | 8.3% |
| `verify` | 749 | 3.8% |
| `open` | 695 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 344 | 36.2% |
| `japanese` | 277 | 29.2% |
| `project/conventions` | 241 | 25.4% |
| `writing/japanese` | 33 | 3.5% |
| `delivery/pipeline-setup` | 10 | 1.1% |
| `research/web-search` | 10 | 1.1% |
| `web-search` | 8 | 0.8% |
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

844 sessions.

**Ran to an end without a report:** 201 of 775 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 43 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,031,423,698 tokens** over 864 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 862 of 864 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,268,343 | 5,255,408 | 16,895,165 | 73,718,100 | 2,031,423,698 |
| messages per session | 110 | 277 | 528 | 731 | 116,791 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 333 | 39.5% |
| `engineer` | 275 | 32.6% |
| `atomaton` | 232 | 27.5% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 19,762 | 420 | 318 | 2.1% |
| `read` | 14,847 | 110 | 9 | 0.7% |
| `grep` | 9,147 | 162 | 34 | 1.8% |
| `edit` | 4,744 | 99 | 0 | 2.1% |
| `fetch` | 1,686 | 132 | 0 | 7.8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 838 | 28 | 0 | 3.3% |
| `get_issue_comments` | 831 | 1 | 11 | 0.1% |
| `get_pr` | 820 | 10 | 2 | 1.2% |
| `list` | 803 | 8 | 0 | 1% |
| `get_issue` | 782 | 15 | 7 | 1.9% |
| `load_skill` | 740 | 9 | 0 | 1.2% |
| `glob` | 647 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 595 | 4 | 0 | 0.7% |
| `commit_and_push` | 527 | 30 | 0 | 5.7% |
| `get_branch` | 498 | 0 | 0 | 0% |
| `write` | 462 | 6 | 0 | 1.3% |
| `create_pr` | 424 | 89 | 0 | 21% |
| `get_pr_diff` | 341 | 3 | 0 | 0.9% |
| `get_pr_reviews` | 312 | 0 | 0 | 0% |
| `search_issues` | 287 | 0 | 3 | 0% |
| `request_close_issue` | 279 | 3 | 0 | 1.1% |
| `merge_pr` | 227 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 191 | 0 | 0 | 0% |
| `search_code` | 189 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 141 | 0 | 4 | 0% |
| `search_remote_code` | 120 | 39 | 0 | 32.5% |
| `create_sub_issue` | 84 | 3 | 0 | 3.6% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `delegate_readonly` | 69 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `launch_sub_agent` | 66 | 2 | 0 | 3% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `update_pr` | 57 | 4 | 0 | 7% |
| `delegate` | 50 | 1 | 0 | 2% |
| `merge_base_into_branch` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 36 | 11 | 0 | 30.6% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_large` | 20 | 1 | 0 | 5% |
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
| `other` | 14,971 | 75.8% |
| `edit` | 1,699 | 8.6% |
| `search` | 1,648 | 8.3% |
| `verify` | 749 | 3.8% |
| `open` | 695 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 344 | 36.2% |
| `japanese` | 277 | 29.2% |
| `project/conventions` | 241 | 25.4% |
| `writing/japanese` | 33 | 3.5% |
| `delivery/pipeline-setup` | 10 | 1.1% |
| `research/web-search` | 10 | 1.1% |
| `web-search` | 8 | 0.8% |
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
| 2026-12-06 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-06 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
