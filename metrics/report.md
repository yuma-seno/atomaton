# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-17.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,287 | 1.5% | 83 | 4,391 | 10 | 9.4 |
| Last 30 days | 2,823 | 4.5% | 149 | 5,108 | 12 | 11.1 |
| Last year | 3,604 | 5.1% | 185 | 10,246 | 13 | 12.6 |
| All time | 3,604 | 5.1% | 185 | 10,246 | 13 | 12.6 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,420 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

550 sessions.

**Ran to an end without a report:** 133 of 544 sessions whose last run the core recorded as `completed` — 24.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**896,326,869 tokens** over 620 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 615 of 620 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 572,208 | 3,319,479 | 11,424,370 | 30,306,423 | 896,326,869 |
| messages per session | 87 | 234 | 331 | 523 | 58,628 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 194 | 35.3% |
| `reviewer` | 190 | 34.5% |
| `atomaton` | 136 | 24.7% |
| `architect` | 23 | 4.2% |
| `designer` | 7 | 1.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,885 | 306 | 167 | 2.6% |
| `read` | 6,045 | 65 | 6 | 1.1% |
| `grep` | 3,063 | 60 | 2 | 2% |
| `edit` | 1,794 | 39 | 1 | 2.2% |
| `fetch` | 492 | 50 | 1 | 10.2% |
| `load_skill` | 425 | 1 | 2 | 0.2% |
| `check_merge_readiness` | 402 | 6 | 0 | 1.5% |
| `get_check_runs` | 396 | 13 | 0 | 3.3% |
| `get_pr` | 392 | 5 | 1 | 1.3% |
| `get_issue_comments` | 382 | 0 | 1 | 0% |
| `commit_and_push` | 374 | 32 | 1 | 8.6% |
| `write` | 308 | 4 | 0 | 1.3% |
| `get_issue` | 302 | 0 | 0 | 0% |
| `create_pr` | 275 | 47 | 1 | 17.1% |
| `get_pr_diff` | 226 | 1 | 0 | 0.4% |
| `get_branch` | 207 | 4 | 0 | 1.9% |
| `request_close_issue` | 181 | 1 | 0 | 0.6% |
| `glob` | 158 | 0 | 1 | 0% |
| `get_pr_reviews` | 152 | 1 | 0 | 0.7% |
| `merge_pr` | 149 | 2 | 0 | 1.3% |
| `update_pr` | 129 | 10 | 0 | 7.8% |
| `list` | 112 | 1 | 0 | 0.9% |
| `render` | 112 | 1 | 0 | 0.9% |
| `search_code` | 108 | 0 | 0 | 0% |
| `create_sub_issue` | 100 | 3 | 1 | 3% |
| `search_issues` | 95 | 1 | 0 | 1.1% |
| `list_pr_review_comments` | 79 | 0 | 0 | 0% |
| `launch_sub_agent` | 65 | 2 | 0 | 3.1% |
| `merge_base_into_branch` | 42 | 9 | 0 | 21.4% |
| `list_prs` | 37 | 0 | 0 | 0% |
| `delegate` | 35 | 1 | 0 | 2.9% |
| `search_remote_code` | 25 | 7 | 0 | 28% |
| `delegate_readonly` | 22 | 0 | 0 | 0% |
| `delegate_readonly_large` | 22 | 0 | 0 | 0% |
| `sync_branch` | 20 | 12 | 0 | 60% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `delegate_large` | 16 | 2 | 0 | 12.5% |
| `create_root_issue` | 14 | 0 | 0 | 0% |
| `get_job_log` | 14 | 2 | 0 | 14.3% |
| `get_workflow_run` | 14 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `reload_environment` | 9 | 0 | 0 | 0% |
| `list_workflow_runs` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 8,605 | 72.4% |
| `edit` | 1,449 | 12.2% |
| `search` | 937 | 7.9% |
| `open` | 534 | 4.5% |
| `verify` | 360 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 236 | 55.5% |
| `japanese` | 167 | 39.3% |
| `invariant-shape` | 9 | 2.1% |
| `vector-design` | 3 | 0.7% |
| `web-search` | 3 | 0.7% |
| `environment` | 2 | 0.5% |
| `reference-repos` | 2 | 0.5% |
| `visual-design` | 2 | 0.5% |
| `atomaton-surface` | 1 | 0.2% |

## Last 30 days

1,251 sessions.

**Ran to an end without a report:** 342 of 1,212 sessions whose last run the core recorded as `completed` — 28.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,319,429,919 tokens** over 1,276 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 1,271 of 1,276 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 962,946 | 4,006,545 | 11,772,980 | 35,882,108 | 2,319,429,919 |
| messages per session | 103 | 241 | 346 | 598 | 151,991 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 457 | 36.5% |
| `engineer` | 422 | 33.7% |
| `atomaton` | 336 | 26.9% |
| `architect` | 28 | 2.2% |
| `designer` | 8 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 29,476 | 679 | 443 | 2.3% |
| `read` | 18,251 | 160 | 17 | 0.9% |
| `grep` | 9,060 | 126 | 19 | 1.4% |
| `edit` | 5,286 | 129 | 1 | 2.4% |
| `fetch` | 1,354 | 98 | 1 | 7.2% |
| `load_skill` | 1,304 | 1 | 2 | 0.1% |
| `get_check_runs` | 1,051 | 39 | 0 | 3.7% |
| `get_issue_comments` | 1,032 | 1 | 2 | 0.1% |
| `get_pr` | 1,027 | 6 | 3 | 0.6% |
| `check_merge_readiness` | 915 | 10 | 0 | 1.1% |
| `get_issue` | 864 | 1 | 2 | 0.1% |
| `commit_and_push` | 833 | 60 | 1 | 7.2% |
| `write` | 692 | 10 | 0 | 1.4% |
| `create_pr` | 611 | 83 | 1 | 13.6% |
| `list` | 603 | 4 | 0 | 0.7% |
| `get_branch` | 590 | 4 | 0 | 0.7% |
| `glob` | 540 | 0 | 1 | 0% |
| `get_pr_diff` | 528 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 459 | 1 | 0 | 0.2% |
| `request_close_issue` | 417 | 4 | 0 | 1% |
| `merge_pr` | 368 | 2 | 0 | 0.5% |
| `search_issues` | 298 | 1 | 0 | 0.3% |
| `search_code` | 296 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 229 | 20 | 0 | 8.7% |
| `create_sub_issue` | 188 | 6 | 1 | 3.2% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 122 | 0 | 4 | 0% |
| `launch_sub_agent` | 115 | 2 | 0 | 1.7% |
| `search_remote_code` | 113 | 34 | 0 | 30.1% |
| `merge_base_into_branch` | 98 | 13 | 0 | 13.3% |
| `delegate_readonly` | 70 | 0 | 0 | 0% |
| `delegate` | 67 | 2 | 0 | 3% |
| `create_root_issue` | 50 | 1 | 0 | 2% |
| `sync_branch` | 44 | 19 | 0 | 43.2% |
| `delegate_large` | 39 | 3 | 0 | 7.7% |
| `delegate_readonly_large` | 36 | 0 | 0 | 0% |
| `list_issues` | 31 | 2 | 0 | 6.5% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `get_job_log` | 14 | 2 | 0 | 14.3% |
| `get_workflow_run` | 14 | 0 | 0 | 0% |
| `reload_environment` | 9 | 0 | 0 | 0% |
| `list_workflow_runs` | 8 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 21,465 | 72.8% |
| `edit` | 3,130 | 10.6% |
| `search` | 2,607 | 8.8% |
| `open` | 1,235 | 4.2% |
| `verify` | 1,039 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 695 | 53.3% |
| `japanese` | 542 | 41.6% |
| `invariant-shape` | 16 | 1.2% |
| `project/conventions` | 15 | 1.2% |
| `web-search` | 15 | 1.2% |
| `environment` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `reference-repos` | 2 | 0.2% |
| `research/web-search` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `writing/japanese` | 1 | 0.1% |

## Last year

1,552 sessions.

**Ran to an end without a report:** 397 of 1,500 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,430,364,936 tokens** over 1,666 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,659 of 1,666 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,036,761 | 4,610,700 | 17,628,752 | 73,718,100 | 3,430,364,936 |
| messages per session | 108 | 259 | 445 | 731 | 203,492 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 581 | 37.4% |
| `engineer` | 519 | 33.4% |
| `atomaton` | 415 | 26.7% |
| `architect` | 29 | 1.9% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,750 | 847 | 564 | 2.2% |
| `read` | 24,396 | 192 | 17 | 0.8% |
| `grep` | 13,836 | 238 | 39 | 1.7% |
| `edit` | 7,446 | 164 | 1 | 2.2% |
| `fetch` | 2,396 | 196 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,390 | 52 | 0 | 3.7% |
| `load_skill` | 1,387 | 10 | 2 | 0.7% |
| `get_issue_comments` | 1,386 | 1 | 12 | 0.1% |
| `get_pr` | 1,377 | 15 | 3 | 1.1% |
| `get_issue` | 1,226 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,122 | 10 | 0 | 0.9% |
| `commit_and_push` | 1,029 | 69 | 1 | 6.7% |
| `list` | 965 | 9 | 0 | 0.9% |
| `write` | 891 | 12 | 0 | 1.3% |
| `glob` | 859 | 1 | 2 | 0.1% |
| `get_branch` | 795 | 4 | 0 | 0.5% |
| `create_pr` | 781 | 138 | 1 | 17.7% |
| `get_pr_diff` | 667 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `request_close_issue` | 520 | 5 | 0 | 1% |
| `merge_pr` | 433 | 2 | 0 | 0.5% |
| `search_issues` | 429 | 1 | 3 | 0.2% |
| `search_code` | 348 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 229 | 20 | 0 | 8.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 210 | 6 | 1 | 2.9% |
| `list_prs` | 189 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 141 | 4 | 0 | 2.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 102 | 13 | 0 | 12.7% |
| `delegate_readonly` | 99 | 0 | 0 | 0% |
| `delegate` | 96 | 2 | 0 | 2.1% |
| `create_root_issue` | 83 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 60 | 26 | 0 | 43.3% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `delegate_large` | 47 | 3 | 0 | 6.4% |
| `delegate_readonly_large` | 43 | 0 | 3 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `get_job_log` | 14 | 2 | 0 | 14.3% |
| `get_workflow_run` | 14 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `reload_environment` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `list_workflow_runs` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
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
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 28,076 | 74.4% |
| `edit` | 3,762 | 10% |
| `search` | 3,134 | 8.3% |
| `open` | 1,498 | 4% |
| `verify` | 1,280 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 695 | 43.5% |
| `japanese` | 542 | 33.9% |
| `project/conventions` | 241 | 15.1% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `environment` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `reference-repos` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## All time

1,668 sessions.

**Ran to an end without a report:** 397 of 1,500 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 116 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,430,364,936 tokens** over 1,666 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,659 of 1,666 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,036,761 | 4,610,700 | 17,628,752 | 73,718,100 | 3,430,364,936 |
| messages per session | 101 | 256 | 439 | 731 | 203,977 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 601 | 36% |
| `reviewer` | 590 | 35.4% |
| `atomaton` | 439 | 26.3% |
| `architect` | 29 | 1.7% |
| `designer` | 8 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,750 | 847 | 564 | 2.2% |
| `read` | 24,396 | 192 | 17 | 0.8% |
| `grep` | 13,836 | 238 | 39 | 1.7% |
| `edit` | 7,446 | 164 | 1 | 2.2% |
| `fetch` | 2,396 | 196 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,390 | 52 | 0 | 3.7% |
| `load_skill` | 1,387 | 10 | 2 | 0.7% |
| `get_issue_comments` | 1,386 | 1 | 12 | 0.1% |
| `get_pr` | 1,377 | 15 | 3 | 1.1% |
| `get_issue` | 1,226 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,122 | 10 | 0 | 0.9% |
| `commit_and_push` | 1,029 | 69 | 1 | 6.7% |
| `list` | 965 | 9 | 0 | 0.9% |
| `write` | 891 | 12 | 0 | 1.3% |
| `glob` | 859 | 1 | 2 | 0.1% |
| `get_branch` | 795 | 4 | 0 | 0.5% |
| `create_pr` | 781 | 138 | 1 | 17.7% |
| `get_pr_diff` | 667 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `request_close_issue` | 520 | 5 | 0 | 1% |
| `merge_pr` | 433 | 2 | 0 | 0.5% |
| `search_issues` | 429 | 1 | 3 | 0.2% |
| `search_code` | 348 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 229 | 20 | 0 | 8.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 210 | 6 | 1 | 2.9% |
| `list_prs` | 189 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 141 | 4 | 0 | 2.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 102 | 13 | 0 | 12.7% |
| `delegate_readonly` | 99 | 0 | 0 | 0% |
| `delegate` | 96 | 2 | 0 | 2.1% |
| `create_root_issue` | 83 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 60 | 26 | 0 | 43.3% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `delegate_large` | 47 | 3 | 0 | 6.4% |
| `delegate_readonly_large` | 43 | 0 | 3 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `get_job_log` | 14 | 2 | 0 | 14.3% |
| `get_workflow_run` | 14 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `reload_environment` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `list_workflow_runs` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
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
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 28,076 | 74.4% |
| `edit` | 3,762 | 10% |
| `search` | 3,134 | 8.3% |
| `open` | 1,498 | 4% |
| `verify` | 1,280 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 695 | 43.5% |
| `japanese` | 542 | 33.9% |
| `project/conventions` | 241 | 15.1% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `environment` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `reference-repos` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-17 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-17 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-17 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `diagram`
- `explainer-video`
- `gh-actions-surface`
- `screenshot`
- `secrets-in-a-check`
