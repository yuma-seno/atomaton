# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-05.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 772 | 3.2% | 241 | 4,828 | 15 | 13.3 |
| Last 30 days | 1,235 | 8.3% | 238 | 6,099 | 14 | 14.0 |
| Last year | 1,794 | 7.4% | 243 | 10,246 | 14 | 15.3 |
| All time | 1,794 | 7.4% | 243 | 10,246 | 14 | 15.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,662 |
| `failed` | 116 |
| `stopped` | 13 |
| `context_limit` | 3 |

## Last 7 days

369 sessions.

**Ran to an end without a report:** 105 of 359 sessions whose last run the core recorded as `completed` — 29.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**696,394,312 tokens** over 342 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.1% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,268,343 | 4,879,775 | 9,217,315 | 12,578,255 | 696,394,312 |
| messages per session | 111 | 246 | 458 | 598 | 49,015 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 152 | 41.2% |
| `engineer` | 109 | 29.5% |
| `atomaton` | 105 | 28.5% |
| `architect` | 2 | 0.5% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,646 | 196 | 161 | 2.3% |
| `read` | 6,641 | 59 | 9 | 0.9% |
| `grep` | 3,157 | 34 | 8 | 1.1% |
| `edit` | 1,972 | 44 | 0 | 2.2% |
| `fetch` | 517 | 31 | 0 | 6% |
| `load_skill` | 503 | 0 | 0 | 0% |
| `get_check_runs` | 394 | 13 | 0 | 3.3% |
| `get_pr` | 366 | 0 | 2 | 0% |
| `get_issue_comments` | 359 | 1 | 1 | 0.3% |
| `list` | 330 | 2 | 0 | 0.6% |
| `get_issue` | 312 | 1 | 2 | 0.3% |
| `check_merge_readiness` | 306 | 4 | 0 | 1.3% |
| `glob` | 257 | 0 | 0 | 0% |
| `commit_and_push` | 249 | 14 | 0 | 5.6% |
| `get_branch` | 248 | 0 | 0 | 0% |
| `write` | 200 | 3 | 0 | 1.5% |
| `create_pr` | 187 | 21 | 0 | 11.2% |
| `get_pr_reviews` | 178 | 0 | 0 | 0% |
| `get_pr_diff` | 150 | 0 | 0 | 0% |
| `request_close_issue` | 124 | 1 | 0 | 0.8% |
| `merge_pr` | 119 | 0 | 0 | 0% |
| `search_issues` | 117 | 0 | 0 | 0% |
| `list_pr_review_comments` | 99 | 0 | 0 | 0% |
| `search_remote_code` | 63 | 18 | 0 | 28.6% |
| `list_prs` | 59 | 0 | 4 | 0% |
| `create_sub_issue` | 56 | 3 | 0 | 5.4% |
| `search_code` | 56 | 0 | 2 | 0% |
| `update_pr` | 55 | 4 | 0 | 7.3% |
| `merge_base_into_branch` | 40 | 2 | 0 | 5% |
| `launch_sub_agent` | 34 | 0 | 0 | 0% |
| `create_root_issue` | 26 | 1 | 0 | 3.8% |
| `delegate_readonly` | 24 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 17 | 1 | 0 | 5.9% |
| `list_issues` | 15 | 2 | 0 | 13.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `sync_branch` | 14 | 1 | 0 | 7.1% |
| `delegate_large` | 10 | 1 | 0 | 10% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `delegate_readonly_large` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,412 | 74.2% |
| `search` | 855 | 9.9% |
| `edit` | 686 | 7.9% |
| `verify` | 358 | 4.1% |
| `open` | 335 | 3.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 268 | 53.3% |
| `japanese` | 219 | 43.5% |
| `web-search` | 7 | 1.4% |
| `invariant-shape` | 3 | 0.6% |
| `pipeline-setup` | 3 | 0.6% |
| `environment` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

538 sessions.

**Ran to an end without a report:** 143 of 522 sessions whose last run the core recorded as `completed` — 27.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,242,646,480 tokens** over 543 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 541 of 543 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,073 | 5,813,909 | 13,477,611 | 29,805,044 | 1,242,646,480 |
| messages per session | 116 | 275 | 425 | 598 | 76,475 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 219 | 40.7% |
| `engineer` | 174 | 32.3% |
| `atomaton` | 141 | 26.2% |
| `architect` | 3 | 0.6% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 14,085 | 301 | 225 | 2.1% |
| `read` | 9,676 | 76 | 9 | 0.8% |
| `grep` | 5,653 | 81 | 25 | 1.4% |
| `edit` | 2,921 | 68 | 0 | 2.3% |
| `fetch` | 1,136 | 87 | 0 | 7.7% |
| `load_skill` | 690 | 6 | 0 | 0.9% |
| `get_check_runs` | 562 | 16 | 0 | 2.8% |
| `get_pr` | 541 | 1 | 2 | 0.2% |
| `get_issue_comments` | 536 | 1 | 1 | 0.2% |
| `list` | 507 | 5 | 0 | 1% |
| `get_issue` | 464 | 2 | 2 | 0.4% |
| `glob` | 419 | 0 | 0 | 0% |
| `check_merge_readiness` | 415 | 4 | 0 | 1% |
| `commit_and_push` | 366 | 19 | 0 | 5.2% |
| `write` | 319 | 4 | 0 | 1.3% |
| `get_branch` | 314 | 0 | 0 | 0% |
| `create_pr` | 281 | 47 | 0 | 16.7% |
| `get_pr_reviews` | 247 | 0 | 0 | 0% |
| `get_pr_diff` | 212 | 0 | 0 | 0% |
| `request_close_issue` | 185 | 1 | 0 | 0.5% |
| `search_issues` | 168 | 0 | 0 | 0% |
| `merge_pr` | 163 | 0 | 0 | 0% |
| `search_code` | 148 | 0 | 2 | 0% |
| `list_pr_review_comments` | 146 | 0 | 0 | 0% |
| `list_prs` | 88 | 0 | 4 | 0% |
| `search_remote_code` | 88 | 31 | 0 | 35.2% |
| `create_sub_issue` | 62 | 3 | 0 | 4.8% |
| `update_pr` | 55 | 4 | 0 | 7.3% |
| `delegate_readonly` | 45 | 0 | 0 | 0% |
| `merge_base_into_branch` | 45 | 2 | 0 | 4.4% |
| `create_root_issue` | 40 | 1 | 0 | 2.5% |
| `launch_sub_agent` | 37 | 0 | 0 | 0% |
| `delegate` | 26 | 1 | 0 | 3.8% |
| `render` | 21 | 0 | 0 | 0% |
| `list_issues` | 20 | 2 | 0 | 10% |
| `sync_branch` | 20 | 4 | 0 | 20% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `atoma_builtin__load_skill` | 13 | 1 | 0 | 7.7% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 10,899 | 77.4% |
| `edit` | 1,213 | 8.6% |
| `search` | 1,090 | 7.7% |
| `open` | 471 | 3.3% |
| `verify` | 412 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 314 | 44.7% |
| `japanese` | 260 | 37% |
| `project/conventions` | 66 | 9.4% |
| `writing/japanese` | 33 | 4.7% |
| `web-search` | 8 | 1.1% |
| `research/web-search` | 7 | 1% |
| `delivery/pipeline-setup` | 3 | 0.4% |
| `invariant-shape` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `engineering/secrets-in-a-check` | 2 | 0.3% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

765 sessions.

**Ran to an end without a report:** 188 of 740 sessions whose last run the core recorded as `completed` — 25.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,960,158,428 tokens** over 829 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 827 of 829 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,260,399 | 5,490,451 | 16,895,165 | 73,718,100 | 1,960,158,428 |
| messages per session | 115 | 284 | 543 | 731 | 111,931 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 312 | 40.8% |
| `engineer` | 242 | 31.6% |
| `atomaton` | 207 | 27.1% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 19,035 | 400 | 304 | 2.1% |
| `read` | 14,147 | 99 | 9 | 0.7% |
| `grep` | 8,788 | 162 | 32 | 1.8% |
| `edit` | 4,558 | 95 | 0 | 2.1% |
| `fetch` | 1,678 | 132 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 808 | 28 | 0 | 3.5% |
| `get_issue_comments` | 807 | 1 | 11 | 0.1% |
| `get_pr` | 791 | 10 | 2 | 1.3% |
| `list` | 781 | 8 | 0 | 1% |
| `get_issue` | 755 | 15 | 7 | 2% |
| `load_skill` | 693 | 9 | 0 | 1.3% |
| `glob` | 630 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 570 | 4 | 0 | 0.7% |
| `commit_and_push` | 502 | 27 | 0 | 5.4% |
| `get_branch` | 479 | 0 | 0 | 0% |
| `write` | 446 | 6 | 0 | 1.3% |
| `create_pr` | 405 | 86 | 0 | 21.2% |
| `get_pr_diff` | 321 | 3 | 0 | 0.9% |
| `get_pr_reviews` | 297 | 0 | 0 | 0% |
| `search_issues` | 280 | 0 | 3 | 0% |
| `request_close_issue` | 264 | 2 | 0 | 0.8% |
| `merge_pr` | 213 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 183 | 0 | 0 | 0% |
| `search_code` | 174 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 137 | 0 | 4 | 0% |
| `search_remote_code` | 116 | 38 | 0 | 32.8% |
| `create_sub_issue` | 79 | 3 | 0 | 3.8% |
| `delegate_readonly` | 69 | 0 | 0 | 0% |
| `create_root_issue` | 68 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 61 | 2 | 0 | 3.3% |
| `update_pr` | 55 | 4 | 0 | 7.3% |
| `delegate` | 48 | 1 | 0 | 2.1% |
| `merge_base_into_branch` | 47 | 2 | 0 | 4.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `sync_branch` | 34 | 10 | 0 | 29.4% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
| `delegate_large` | 19 | 1 | 0 | 5.3% |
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
| `other` | 14,592 | 76.7% |
| `edit` | 1,617 | 8.5% |
| `search` | 1,536 | 8.1% |
| `open` | 646 | 3.4% |
| `verify` | 644 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 314 | 34.8% |
| `japanese` | 260 | 28.8% |
| `project/conventions` | 241 | 26.7% |
| `writing/japanese` | 33 | 3.7% |
| `delivery/pipeline-setup` | 10 | 1.1% |
| `research/web-search` | 10 | 1.1% |
| `web-search` | 8 | 0.9% |
| `engineering/environment` | 7 | 0.8% |
| `engineering/secrets-in-a-check` | 6 | 0.7% |
| `docs/customer-doc` | 3 | 0.3% |
| `invariant-shape` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

804 sessions.

**Ran to an end without a report:** 188 of 740 sessions whose last run the core recorded as `completed` — 25.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 39 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,960,158,428 tokens** over 829 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 827 of 829 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,260,399 | 5,490,451 | 16,895,165 | 73,718,100 | 1,960,158,428 |
| messages per session | 111 | 279 | 528 | 731 | 112,123 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 319 | 39.7% |
| `engineer` | 268 | 33.3% |
| `atomaton` | 213 | 26.5% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 19,035 | 400 | 304 | 2.1% |
| `read` | 14,147 | 99 | 9 | 0.7% |
| `grep` | 8,788 | 162 | 32 | 1.8% |
| `edit` | 4,558 | 95 | 0 | 2.1% |
| `fetch` | 1,678 | 132 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 808 | 28 | 0 | 3.5% |
| `get_issue_comments` | 807 | 1 | 11 | 0.1% |
| `get_pr` | 791 | 10 | 2 | 1.3% |
| `list` | 781 | 8 | 0 | 1% |
| `get_issue` | 755 | 15 | 7 | 2% |
| `load_skill` | 693 | 9 | 0 | 1.3% |
| `glob` | 630 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 570 | 4 | 0 | 0.7% |
| `commit_and_push` | 502 | 27 | 0 | 5.4% |
| `get_branch` | 479 | 0 | 0 | 0% |
| `write` | 446 | 6 | 0 | 1.3% |
| `create_pr` | 405 | 86 | 0 | 21.2% |
| `get_pr_diff` | 321 | 3 | 0 | 0.9% |
| `get_pr_reviews` | 297 | 0 | 0 | 0% |
| `search_issues` | 280 | 0 | 3 | 0% |
| `request_close_issue` | 264 | 2 | 0 | 0.8% |
| `merge_pr` | 213 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 183 | 0 | 0 | 0% |
| `search_code` | 174 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 137 | 0 | 4 | 0% |
| `search_remote_code` | 116 | 38 | 0 | 32.8% |
| `create_sub_issue` | 79 | 3 | 0 | 3.8% |
| `delegate_readonly` | 69 | 0 | 0 | 0% |
| `create_root_issue` | 68 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 61 | 2 | 0 | 3.3% |
| `update_pr` | 55 | 4 | 0 | 7.3% |
| `delegate` | 48 | 1 | 0 | 2.1% |
| `merge_base_into_branch` | 47 | 2 | 0 | 4.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `sync_branch` | 34 | 10 | 0 | 29.4% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
| `delegate_large` | 19 | 1 | 0 | 5.3% |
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
| `other` | 14,592 | 76.7% |
| `edit` | 1,617 | 8.5% |
| `search` | 1,536 | 8.1% |
| `open` | 646 | 3.4% |
| `verify` | 644 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 314 | 34.8% |
| `japanese` | 260 | 28.8% |
| `project/conventions` | 241 | 26.7% |
| `writing/japanese` | 33 | 3.7% |
| `delivery/pipeline-setup` | 10 | 1.1% |
| `research/web-search` | 10 | 1.1% |
| `web-search` | 8 | 0.9% |
| `engineering/environment` | 7 | 0.8% |
| `engineering/secrets-in-a-check` | 6 | 0.7% |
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
| 2026-12-05 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-05 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
