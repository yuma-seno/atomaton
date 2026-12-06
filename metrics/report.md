# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-06.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 751 | 3.7% | 248 | 4,828 | 16 | 13.7 |
| Last 30 days | 1,254 | 8.4% | 238 | 6,099 | 14 | 14.0 |
| Last year | 1,817 | 7.4% | 243 | 10,246 | 14 | 15.3 |
| All time | 1,817 | 7.4% | 243 | 10,246 | 14 | 15.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,682 |
| `failed` | 119 |
| `stopped` | 13 |
| `context_limit` | 3 |

## Last 7 days

359 sessions.

**Ran to an end without a report:** 100 of 349 sessions whose last run the core recorded as `completed` — 28.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**698,031,657 tokens** over 334 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,329,767 | 4,959,291 | 9,217,315 | 12,578,255 | 698,031,657 |
| messages per session | 111 | 246 | 458 | 598 | 48,117 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 146 | 40.7% |
| `engineer` | 107 | 29.8% |
| `atomaton` | 103 | 28.7% |
| `architect` | 2 | 0.6% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,488 | 187 | 151 | 2.2% |
| `read` | 6,566 | 61 | 9 | 0.9% |
| `grep` | 3,082 | 31 | 8 | 1% |
| `edit` | 1,870 | 44 | 0 | 2.4% |
| `fetch` | 497 | 30 | 0 | 6% |
| `load_skill` | 476 | 0 | 0 | 0% |
| `get_check_runs` | 378 | 12 | 0 | 3.2% |
| `get_issue_comments` | 357 | 1 | 1 | 0.3% |
| `get_pr` | 352 | 0 | 2 | 0% |
| `list` | 319 | 2 | 0 | 0.6% |
| `get_issue` | 303 | 1 | 2 | 0.3% |
| `check_merge_readiness` | 296 | 4 | 0 | 1.4% |
| `glob` | 260 | 0 | 0 | 0% |
| `commit_and_push` | 239 | 13 | 0 | 5.4% |
| `get_branch` | 230 | 0 | 0 | 0% |
| `write` | 202 | 3 | 0 | 1.5% |
| `create_pr` | 180 | 21 | 0 | 11.7% |
| `get_pr_reviews` | 170 | 0 | 0 | 0% |
| `get_pr_diff` | 147 | 0 | 0 | 0% |
| `request_close_issue` | 118 | 1 | 0 | 0.8% |
| `search_issues` | 118 | 0 | 0 | 0% |
| `merge_pr` | 113 | 0 | 0 | 0% |
| `list_pr_review_comments` | 92 | 0 | 0 | 0% |
| `search_remote_code` | 64 | 18 | 0 | 28.1% |
| `search_code` | 57 | 0 | 2 | 0% |
| `list_prs` | 56 | 0 | 4 | 0% |
| `update_pr` | 55 | 4 | 0 | 7.3% |
| `create_sub_issue` | 52 | 3 | 0 | 5.8% |
| `merge_base_into_branch` | 37 | 0 | 0 | 0% |
| `launch_sub_agent` | 31 | 0 | 0 | 0% |
| `create_root_issue` | 25 | 1 | 0 | 4% |
| `delegate_readonly` | 22 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 18 | 1 | 0 | 5.6% |
| `list_issues` | 15 | 2 | 0 | 13.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `sync_branch` | 13 | 1 | 0 | 7.7% |
| `delegate_large` | 11 | 1 | 0 | 9.1% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `delegate_readonly_large` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,266 | 73.8% |
| `search` | 841 | 9.9% |
| `edit` | 692 | 8.2% |
| `verify` | 367 | 4.3% |
| `open` | 322 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 257 | 54% |
| `japanese` | 204 | 42.9% |
| `web-search` | 7 | 1.5% |
| `invariant-shape` | 3 | 0.6% |
| `pipeline-setup` | 2 | 0.4% |
| `environment` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

549 sessions.

**Ran to an end without a report:** 147 of 533 sessions whose last run the core recorded as `completed` — 27.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,250,325,739 tokens** over 550 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 548 of 550 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,268,343 | 5,785,467 | 13,477,611 | 29,805,044 | 1,250,325,739 |
| messages per session | 115 | 269 | 425 | 598 | 77,611 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 222 | 40.4% |
| `engineer` | 176 | 32.1% |
| `atomaton` | 147 | 26.8% |
| `architect` | 3 | 0.5% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 14,258 | 302 | 226 | 2.1% |
| `read` | 9,856 | 79 | 9 | 0.8% |
| `grep` | 5,724 | 80 | 25 | 1.4% |
| `edit` | 2,970 | 69 | 0 | 2.3% |
| `fetch` | 1,129 | 87 | 0 | 7.7% |
| `load_skill` | 704 | 4 | 0 | 0.6% |
| `get_check_runs` | 566 | 16 | 0 | 2.8% |
| `get_pr` | 547 | 1 | 2 | 0.2% |
| `get_issue_comments` | 544 | 1 | 1 | 0.2% |
| `list` | 517 | 5 | 0 | 1% |
| `get_issue` | 473 | 2 | 2 | 0.4% |
| `glob` | 427 | 0 | 0 | 0% |
| `check_merge_readiness` | 417 | 4 | 0 | 1% |
| `commit_and_push` | 371 | 19 | 0 | 5.1% |
| `write` | 328 | 4 | 0 | 1.2% |
| `get_branch` | 316 | 0 | 0 | 0% |
| `create_pr` | 286 | 48 | 0 | 16.8% |
| `get_pr_reviews` | 250 | 0 | 0 | 0% |
| `get_pr_diff` | 216 | 0 | 0 | 0% |
| `request_close_issue` | 189 | 1 | 0 | 0.5% |
| `search_issues` | 169 | 0 | 0 | 0% |
| `merge_pr` | 165 | 0 | 0 | 0% |
| `search_code` | 152 | 0 | 2 | 0% |
| `list_pr_review_comments` | 148 | 0 | 0 | 0% |
| `list_prs` | 89 | 0 | 4 | 0% |
| `search_remote_code` | 89 | 31 | 0 | 34.8% |
| `create_sub_issue` | 64 | 3 | 0 | 4.7% |
| `update_pr` | 55 | 4 | 0 | 7.3% |
| `merge_base_into_branch` | 45 | 2 | 0 | 4.4% |
| `delegate_readonly` | 44 | 0 | 0 | 0% |
| `create_root_issue` | 40 | 1 | 0 | 2.5% |
| `launch_sub_agent` | 39 | 0 | 0 | 0% |
| `delegate` | 27 | 1 | 0 | 3.7% |
| `render` | 21 | 0 | 0 | 0% |
| `list_issues` | 20 | 2 | 0 | 10% |
| `sync_branch` | 20 | 4 | 0 | 20% |
| `delegate_large` | 17 | 1 | 0 | 5.9% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `atoma_builtin__load_skill` | 11 | 1 | 0 | 9.1% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 11,015 | 77.3% |
| `edit` | 1,234 | 8.7% |
| `search` | 1,104 | 7.7% |
| `open` | 475 | 3.3% |
| `verify` | 430 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 324 | 45.3% |
| `japanese` | 266 | 37.2% |
| `project/conventions` | 64 | 9% |
| `writing/japanese` | 33 | 4.6% |
| `web-search` | 8 | 1.1% |
| `research/web-search` | 7 | 1% |
| `invariant-shape` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `engineering/secrets-in-a-check` | 2 | 0.3% |
| `delivery/pipeline-setup` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

778 sessions.

**Ran to an end without a report:** 192 of 753 sessions whose last run the core recorded as `completed` — 25.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,974,398,659 tokens** over 838 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 836 of 838 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 5,484,738 | 16,895,165 | 73,718,100 | 1,974,398,659 |
| messages per session | 115 | 283 | 543 | 731 | 113,279 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 316 | 40.6% |
| `engineer` | 245 | 31.5% |
| `atomaton` | 213 | 27.4% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 19,237 | 402 | 306 | 2.1% |
| `read` | 14,353 | 103 | 9 | 0.7% |
| `grep` | 8,881 | 162 | 32 | 1.8% |
| `edit` | 4,615 | 96 | 0 | 2.1% |
| `fetch` | 1,679 | 132 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 815 | 1 | 11 | 0.1% |
| `get_check_runs` | 813 | 28 | 0 | 3.4% |
| `get_pr` | 798 | 10 | 2 | 1.3% |
| `list` | 791 | 8 | 0 | 1% |
| `get_issue` | 764 | 15 | 7 | 2% |
| `load_skill` | 709 | 9 | 0 | 1.3% |
| `glob` | 638 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 573 | 4 | 0 | 0.7% |
| `commit_and_push` | 508 | 27 | 0 | 5.3% |
| `get_branch` | 481 | 0 | 0 | 0% |
| `write` | 455 | 6 | 0 | 1.3% |
| `create_pr` | 412 | 88 | 0 | 21.4% |
| `get_pr_diff` | 325 | 3 | 0 | 0.9% |
| `get_pr_reviews` | 300 | 0 | 0 | 0% |
| `search_issues` | 281 | 0 | 3 | 0% |
| `request_close_issue` | 269 | 2 | 0 | 0.7% |
| `merge_pr` | 216 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 185 | 0 | 0 | 0% |
| `search_code` | 178 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 138 | 0 | 4 | 0% |
| `search_remote_code` | 117 | 38 | 0 | 32.5% |
| `create_sub_issue` | 81 | 3 | 0 | 3.7% |
| `delegate_readonly` | 69 | 0 | 0 | 0% |
| `create_root_issue` | 68 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 63 | 2 | 0 | 3.2% |
| `update_pr` | 55 | 4 | 0 | 7.3% |
| `delegate` | 49 | 1 | 0 | 2% |
| `merge_base_into_branch` | 47 | 2 | 0 | 4.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `sync_branch` | 34 | 10 | 0 | 29.4% |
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
| `other` | 14,737 | 76.6% |
| `edit` | 1,638 | 8.5% |
| `search` | 1,550 | 8.1% |
| `verify` | 662 | 3.4% |
| `open` | 650 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 324 | 35.3% |
| `japanese` | 266 | 28.9% |
| `project/conventions` | 241 | 26.2% |
| `writing/japanese` | 33 | 3.6% |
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

817 sessions.

**Ran to an end without a report:** 192 of 753 sessions whose last run the core recorded as `completed` — 25.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 39 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,974,398,659 tokens** over 838 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 836 of 838 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 5,484,738 | 16,895,165 | 73,718,100 | 1,974,398,659 |
| messages per session | 110 | 277 | 528 | 731 | 113,471 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 323 | 39.5% |
| `engineer` | 271 | 33.2% |
| `atomaton` | 219 | 26.8% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 19,237 | 402 | 306 | 2.1% |
| `read` | 14,353 | 103 | 9 | 0.7% |
| `grep` | 8,881 | 162 | 32 | 1.8% |
| `edit` | 4,615 | 96 | 0 | 2.1% |
| `fetch` | 1,679 | 132 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 815 | 1 | 11 | 0.1% |
| `get_check_runs` | 813 | 28 | 0 | 3.4% |
| `get_pr` | 798 | 10 | 2 | 1.3% |
| `list` | 791 | 8 | 0 | 1% |
| `get_issue` | 764 | 15 | 7 | 2% |
| `load_skill` | 709 | 9 | 0 | 1.3% |
| `glob` | 638 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 573 | 4 | 0 | 0.7% |
| `commit_and_push` | 508 | 27 | 0 | 5.3% |
| `get_branch` | 481 | 0 | 0 | 0% |
| `write` | 455 | 6 | 0 | 1.3% |
| `create_pr` | 412 | 88 | 0 | 21.4% |
| `get_pr_diff` | 325 | 3 | 0 | 0.9% |
| `get_pr_reviews` | 300 | 0 | 0 | 0% |
| `search_issues` | 281 | 0 | 3 | 0% |
| `request_close_issue` | 269 | 2 | 0 | 0.7% |
| `merge_pr` | 216 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 185 | 0 | 0 | 0% |
| `search_code` | 178 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 138 | 0 | 4 | 0% |
| `search_remote_code` | 117 | 38 | 0 | 32.5% |
| `create_sub_issue` | 81 | 3 | 0 | 3.7% |
| `delegate_readonly` | 69 | 0 | 0 | 0% |
| `create_root_issue` | 68 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `launch_sub_agent` | 63 | 2 | 0 | 3.2% |
| `update_pr` | 55 | 4 | 0 | 7.3% |
| `delegate` | 49 | 1 | 0 | 2% |
| `merge_base_into_branch` | 47 | 2 | 0 | 4.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `sync_branch` | 34 | 10 | 0 | 29.4% |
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
| `other` | 14,737 | 76.6% |
| `edit` | 1,638 | 8.5% |
| `search` | 1,550 | 8.1% |
| `verify` | 662 | 3.4% |
| `open` | 650 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 324 | 35.3% |
| `japanese` | 266 | 28.9% |
| `project/conventions` | 241 | 26.2% |
| `writing/japanese` | 33 | 3.6% |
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
