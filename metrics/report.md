# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-06.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 732 | 3.4% | 248 | 4,828 | 16 | 13.6 |
| Last 30 days | 1,235 | 8.3% | 238 | 6,099 | 14 | 14.0 |
| Last year | 1,798 | 7.3% | 243 | 10,246 | 14 | 15.3 |
| All time | 1,798 | 7.3% | 243 | 10,246 | 14 | 15.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,666 |
| `failed` | 116 |
| `stopped` | 13 |
| `context_limit` | 3 |

## Last 7 days

349 sessions.

**Ran to an end without a report:** 97 of 339 sessions whose last run the core recorded as `completed` — 28.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**685,118,539 tokens** over 327 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.1% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,329,767 | 4,959,291 | 9,217,315 | 12,578,255 | 685,118,539 |
| messages per session | 111 | 249 | 458 | 598 | 46,919 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 142 | 40.7% |
| `engineer` | 104 | 29.8% |
| `atomaton` | 100 | 28.7% |
| `architect` | 2 | 0.6% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,308 | 185 | 150 | 2.2% |
| `read` | 6,381 | 57 | 9 | 0.9% |
| `grep` | 3,004 | 31 | 8 | 1% |
| `edit` | 1,814 | 43 | 0 | 2.4% |
| `fetch` | 496 | 30 | 0 | 6% |
| `load_skill` | 461 | 0 | 0 | 0% |
| `get_check_runs` | 373 | 12 | 0 | 3.2% |
| `get_issue_comments` | 351 | 1 | 1 | 0.3% |
| `get_pr` | 345 | 0 | 2 | 0% |
| `list` | 311 | 2 | 0 | 0.6% |
| `get_issue` | 296 | 1 | 2 | 0.3% |
| `check_merge_readiness` | 293 | 4 | 0 | 1.4% |
| `glob` | 253 | 0 | 0 | 0% |
| `commit_and_push` | 234 | 13 | 0 | 5.6% |
| `get_branch` | 229 | 0 | 0 | 0% |
| `write` | 193 | 3 | 0 | 1.6% |
| `create_pr` | 175 | 20 | 0 | 11.4% |
| `get_pr_reviews` | 167 | 0 | 0 | 0% |
| `get_pr_diff` | 143 | 0 | 0 | 0% |
| `search_issues` | 118 | 0 | 0 | 0% |
| `request_close_issue` | 114 | 1 | 0 | 0.9% |
| `merge_pr` | 110 | 0 | 0 | 0% |
| `list_pr_review_comments` | 90 | 0 | 0 | 0% |
| `search_remote_code` | 63 | 18 | 0 | 28.6% |
| `list_prs` | 55 | 0 | 4 | 0% |
| `search_code` | 55 | 0 | 2 | 0% |
| `update_pr` | 55 | 4 | 0 | 7.3% |
| `create_sub_issue` | 50 | 3 | 0 | 6% |
| `merge_base_into_branch` | 37 | 0 | 0 | 0% |
| `launch_sub_agent` | 29 | 0 | 0 | 0% |
| `create_root_issue` | 25 | 1 | 0 | 4% |
| `delegate_readonly` | 22 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 17 | 1 | 0 | 5.9% |
| `list_issues` | 15 | 2 | 0 | 13.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `sync_branch` | 13 | 1 | 0 | 7.7% |
| `delegate_large` | 10 | 1 | 0 | 10% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `delegate_readonly_large` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,126 | 73.7% |
| `search` | 837 | 10.1% |
| `edit` | 671 | 8.1% |
| `verify` | 352 | 4.2% |
| `open` | 322 | 3.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 248 | 53.8% |
| `japanese` | 198 | 43% |
| `web-search` | 7 | 1.5% |
| `invariant-shape` | 3 | 0.7% |
| `pipeline-setup` | 2 | 0.4% |
| `environment` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

539 sessions.

**Ran to an end without a report:** 144 of 523 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,237,412,621 tokens** over 543 runs that reported them, **98.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 541 of 543 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,268,343 | 5,785,467 | 13,477,611 | 29,805,044 | 1,237,412,621 |
| messages per session | 116 | 275 | 425 | 598 | 76,413 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 218 | 40.4% |
| `engineer` | 173 | 32.1% |
| `atomaton` | 144 | 26.7% |
| `architect` | 3 | 0.6% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 14,078 | 300 | 225 | 2.1% |
| `read` | 9,671 | 75 | 9 | 0.8% |
| `grep` | 5,646 | 80 | 25 | 1.4% |
| `edit` | 2,914 | 68 | 0 | 2.3% |
| `fetch` | 1,128 | 87 | 0 | 7.7% |
| `load_skill` | 689 | 4 | 0 | 0.6% |
| `get_check_runs` | 561 | 16 | 0 | 2.9% |
| `get_pr` | 540 | 1 | 2 | 0.2% |
| `get_issue_comments` | 538 | 1 | 1 | 0.2% |
| `list` | 509 | 5 | 0 | 1% |
| `get_issue` | 466 | 2 | 2 | 0.4% |
| `glob` | 420 | 0 | 0 | 0% |
| `check_merge_readiness` | 414 | 4 | 0 | 1% |
| `commit_and_push` | 366 | 19 | 0 | 5.2% |
| `write` | 319 | 4 | 0 | 1.3% |
| `get_branch` | 315 | 0 | 0 | 0% |
| `create_pr` | 281 | 47 | 0 | 16.7% |
| `get_pr_reviews` | 247 | 0 | 0 | 0% |
| `get_pr_diff` | 212 | 0 | 0 | 0% |
| `request_close_issue` | 185 | 1 | 0 | 0.5% |
| `search_issues` | 169 | 0 | 0 | 0% |
| `merge_pr` | 162 | 0 | 0 | 0% |
| `search_code` | 150 | 0 | 2 | 0% |
| `list_pr_review_comments` | 146 | 0 | 0 | 0% |
| `list_prs` | 88 | 0 | 4 | 0% |
| `search_remote_code` | 88 | 31 | 0 | 35.2% |
| `create_sub_issue` | 62 | 3 | 0 | 4.8% |
| `update_pr` | 55 | 4 | 0 | 7.3% |
| `merge_base_into_branch` | 45 | 2 | 0 | 4.4% |
| `delegate_readonly` | 44 | 0 | 0 | 0% |
| `create_root_issue` | 40 | 1 | 0 | 2.5% |
| `launch_sub_agent` | 37 | 0 | 0 | 0% |
| `delegate` | 26 | 1 | 0 | 3.8% |
| `render` | 21 | 0 | 0 | 0% |
| `list_issues` | 20 | 2 | 0 | 10% |
| `sync_branch` | 20 | 4 | 0 | 20% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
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
| `other` | 10,875 | 77.2% |
| `edit` | 1,213 | 8.6% |
| `search` | 1,100 | 7.8% |
| `open` | 475 | 3.4% |
| `verify` | 415 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 315 | 45% |
| `japanese` | 260 | 37.1% |
| `project/conventions` | 64 | 9.1% |
| `writing/japanese` | 33 | 4.7% |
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

768 sessions.

**Ran to an end without a report:** 189 of 743 sessions whose last run the core recorded as `completed` — 25.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,961,485,541 tokens** over 831 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 829 of 831 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 5,484,738 | 16,895,165 | 73,718,100 | 1,961,485,541 |
| messages per session | 115 | 284 | 543 | 731 | 112,081 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 312 | 40.6% |
| `engineer` | 242 | 31.5% |
| `atomaton` | 210 | 27.3% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 19,057 | 400 | 305 | 2.1% |
| `read` | 14,168 | 99 | 9 | 0.7% |
| `grep` | 8,803 | 162 | 32 | 1.8% |
| `edit` | 4,559 | 95 | 0 | 2.1% |
| `fetch` | 1,678 | 132 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 809 | 1 | 11 | 0.1% |
| `get_check_runs` | 808 | 28 | 0 | 3.5% |
| `get_pr` | 791 | 10 | 2 | 1.3% |
| `list` | 783 | 8 | 0 | 1% |
| `get_issue` | 757 | 15 | 7 | 2% |
| `load_skill` | 694 | 9 | 0 | 1.3% |
| `glob` | 631 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 570 | 4 | 0 | 0.7% |
| `commit_and_push` | 503 | 27 | 0 | 5.4% |
| `get_branch` | 480 | 0 | 0 | 0% |
| `write` | 446 | 6 | 0 | 1.3% |
| `create_pr` | 407 | 87 | 0 | 21.4% |
| `get_pr_diff` | 321 | 3 | 0 | 0.9% |
| `get_pr_reviews` | 297 | 0 | 0 | 0% |
| `search_issues` | 281 | 0 | 3 | 0% |
| `request_close_issue` | 265 | 2 | 0 | 0.8% |
| `merge_pr` | 213 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 183 | 0 | 0 | 0% |
| `search_code` | 176 | 0 | 2 | 0% |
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
| `other` | 14,597 | 76.6% |
| `edit` | 1,617 | 8.5% |
| `search` | 1,546 | 8.1% |
| `open` | 650 | 3.4% |
| `verify` | 647 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 315 | 34.8% |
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

807 sessions.

**Ran to an end without a report:** 189 of 743 sessions whose last run the core recorded as `completed` — 25.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 39 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,961,485,541 tokens** over 831 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 829 of 831 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 5,484,738 | 16,895,165 | 73,718,100 | 1,961,485,541 |
| messages per session | 110 | 279 | 528 | 731 | 112,273 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 319 | 39.5% |
| `engineer` | 268 | 33.2% |
| `atomaton` | 216 | 26.8% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 19,057 | 400 | 305 | 2.1% |
| `read` | 14,168 | 99 | 9 | 0.7% |
| `grep` | 8,803 | 162 | 32 | 1.8% |
| `edit` | 4,559 | 95 | 0 | 2.1% |
| `fetch` | 1,678 | 132 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 809 | 1 | 11 | 0.1% |
| `get_check_runs` | 808 | 28 | 0 | 3.5% |
| `get_pr` | 791 | 10 | 2 | 1.3% |
| `list` | 783 | 8 | 0 | 1% |
| `get_issue` | 757 | 15 | 7 | 2% |
| `load_skill` | 694 | 9 | 0 | 1.3% |
| `glob` | 631 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 570 | 4 | 0 | 0.7% |
| `commit_and_push` | 503 | 27 | 0 | 5.4% |
| `get_branch` | 480 | 0 | 0 | 0% |
| `write` | 446 | 6 | 0 | 1.3% |
| `create_pr` | 407 | 87 | 0 | 21.4% |
| `get_pr_diff` | 321 | 3 | 0 | 0.9% |
| `get_pr_reviews` | 297 | 0 | 0 | 0% |
| `search_issues` | 281 | 0 | 3 | 0% |
| `request_close_issue` | 265 | 2 | 0 | 0.8% |
| `merge_pr` | 213 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 183 | 0 | 0 | 0% |
| `search_code` | 176 | 0 | 2 | 0% |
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
| `other` | 14,597 | 76.6% |
| `edit` | 1,617 | 8.5% |
| `search` | 1,546 | 8.1% |
| `open` | 650 | 3.4% |
| `verify` | 647 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 315 | 34.8% |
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
