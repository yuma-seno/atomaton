# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-17.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,295 | 1.5% | 83 | 4,391 | 10 | 9.3 |
| Last 30 days | 2,839 | 4.4% | 148 | 5,108 | 12 | 11.1 |
| Last year | 3,620 | 5.1% | 184 | 10,246 | 12 | 12.5 |
| All time | 3,620 | 5.1% | 184 | 10,246 | 12 | 12.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,436 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

553 sessions.

**Ran to an end without a report:** 132 of 547 sessions whose last run the core recorded as `completed` — 24.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**899,695,011 tokens** over 630 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 624 of 630 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 563,679 | 3,293,566 | 11,424,370 | 30,306,423 | 899,695,011 |
| messages per session | 84 | 231 | 330 | 523 | 58,141 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 194 | 35.1% |
| `reviewer` | 189 | 34.2% |
| `atomaton` | 137 | 24.8% |
| `architect` | 26 | 4.7% |
| `designer` | 7 | 1.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,741 | 307 | 165 | 2.6% |
| `read` | 6,002 | 64 | 6 | 1.1% |
| `grep` | 3,066 | 60 | 2 | 2% |
| `edit` | 1,753 | 43 | 1 | 2.5% |
| `fetch` | 491 | 50 | 1 | 10.2% |
| `load_skill` | 426 | 1 | 2 | 0.2% |
| `check_merge_readiness` | 392 | 6 | 0 | 1.5% |
| `get_check_runs` | 387 | 13 | 0 | 3.4% |
| `get_pr` | 386 | 5 | 1 | 1.3% |
| `get_issue_comments` | 375 | 0 | 1 | 0% |
| `commit_and_push` | 371 | 32 | 1 | 8.6% |
| `write` | 303 | 4 | 0 | 1.3% |
| `get_issue` | 302 | 0 | 0 | 0% |
| `create_pr` | 275 | 47 | 1 | 17.1% |
| `get_pr_diff` | 223 | 1 | 0 | 0.4% |
| `get_branch` | 203 | 4 | 0 | 2% |
| `request_close_issue` | 180 | 1 | 0 | 0.6% |
| `glob` | 161 | 1 | 1 | 0.6% |
| `merge_pr` | 148 | 2 | 0 | 1.4% |
| `get_pr_reviews` | 147 | 1 | 0 | 0.7% |
| `update_pr` | 128 | 10 | 0 | 7.8% |
| `render` | 112 | 1 | 0 | 0.9% |
| `list` | 111 | 1 | 0 | 0.9% |
| `search_code` | 110 | 0 | 0 | 0% |
| `create_sub_issue` | 100 | 3 | 1 | 3% |
| `search_issues` | 100 | 1 | 0 | 1% |
| `list_pr_review_comments` | 76 | 0 | 0 | 0% |
| `launch_sub_agent` | 65 | 2 | 0 | 3.1% |
| `merge_base_into_branch` | 40 | 9 | 0 | 22.5% |
| `list_prs` | 38 | 0 | 0 | 0% |
| `delegate` | 35 | 1 | 0 | 2.9% |
| `search_remote_code` | 25 | 7 | 0 | 28% |
| `delegate_readonly` | 23 | 0 | 0 | 0% |
| `delegate_readonly_large` | 23 | 0 | 0 | 0% |
| `sync_branch` | 20 | 12 | 0 | 60% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `delegate_large` | 16 | 2 | 0 | 12.5% |
| `get_workflow_run` | 16 | 0 | 0 | 0% |
| `get_job_log` | 15 | 2 | 0 | 13.3% |
| `create_root_issue` | 14 | 0 | 0 | 0% |
| `list_workflow_runs` | 11 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `reload_environment` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 8,553 | 72.8% |
| `edit` | 1,440 | 12.3% |
| `search` | 917 | 7.8% |
| `open` | 519 | 4.4% |
| `verify` | 312 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 235 | 55.2% |
| `japanese` | 169 | 39.7% |
| `invariant-shape` | 8 | 1.9% |
| `reference-repos` | 3 | 0.7% |
| `vector-design` | 3 | 0.7% |
| `web-search` | 3 | 0.7% |
| `environment` | 2 | 0.5% |
| `visual-design` | 2 | 0.5% |
| `atomaton-surface` | 1 | 0.2% |

## Last 30 days

1,258 sessions.

**Ran to an end without a report:** 342 of 1,219 sessions whose last run the core recorded as `completed` — 28.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,324,761,536 tokens** over 1,290 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 1,284 of 1,290 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 951,509 | 4,000,772 | 11,772,980 | 35,882,108 | 2,324,761,536 |
| messages per session | 103 | 241 | 346 | 598 | 152,394 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 458 | 36.4% |
| `engineer` | 423 | 33.6% |
| `atomaton` | 338 | 26.9% |
| `architect` | 31 | 2.5% |
| `designer` | 8 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 29,515 | 680 | 443 | 2.3% |
| `read` | 18,289 | 160 | 17 | 0.9% |
| `grep` | 9,091 | 126 | 19 | 1.4% |
| `edit` | 5,297 | 134 | 1 | 2.5% |
| `fetch` | 1,354 | 98 | 1 | 7.2% |
| `load_skill` | 1,308 | 1 | 2 | 0.1% |
| `get_check_runs` | 1,051 | 39 | 0 | 3.7% |
| `get_issue_comments` | 1,032 | 1 | 2 | 0.1% |
| `get_pr` | 1,029 | 6 | 3 | 0.6% |
| `check_merge_readiness` | 920 | 10 | 0 | 1.1% |
| `get_issue` | 864 | 1 | 2 | 0.1% |
| `commit_and_push` | 836 | 60 | 1 | 7.2% |
| `write` | 692 | 10 | 0 | 1.4% |
| `create_pr` | 613 | 83 | 1 | 13.5% |
| `list` | 604 | 4 | 0 | 0.7% |
| `get_branch` | 591 | 4 | 0 | 0.7% |
| `glob` | 544 | 1 | 1 | 0.2% |
| `get_pr_diff` | 531 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 460 | 1 | 0 | 0.2% |
| `request_close_issue` | 418 | 4 | 0 | 1% |
| `merge_pr` | 369 | 2 | 0 | 0.5% |
| `search_issues` | 303 | 1 | 0 | 0.3% |
| `search_code` | 298 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 230 | 20 | 0 | 8.7% |
| `create_sub_issue` | 188 | 6 | 1 | 3.2% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 123 | 0 | 4 | 0% |
| `launch_sub_agent` | 115 | 2 | 0 | 1.7% |
| `search_remote_code` | 113 | 34 | 0 | 30.1% |
| `merge_base_into_branch` | 98 | 13 | 0 | 13.3% |
| `delegate_readonly` | 71 | 0 | 0 | 0% |
| `delegate` | 67 | 2 | 0 | 3% |
| `create_root_issue` | 50 | 1 | 0 | 2% |
| `sync_branch` | 44 | 19 | 0 | 43.2% |
| `delegate_large` | 39 | 3 | 0 | 7.7% |
| `delegate_readonly_large` | 37 | 0 | 0 | 0% |
| `list_issues` | 31 | 2 | 0 | 6.5% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `get_workflow_run` | 16 | 0 | 0 | 0% |
| `get_job_log` | 15 | 2 | 0 | 13.3% |
| `list_workflow_runs` | 11 | 0 | 0 | 0% |
| `reload_environment` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 21,493 | 72.8% |
| `edit` | 3,140 | 10.6% |
| `search` | 2,607 | 8.8% |
| `open` | 1,235 | 4.2% |
| `verify` | 1,040 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 695 | 53.1% |
| `japanese` | 545 | 41.7% |
| `invariant-shape` | 16 | 1.2% |
| `project/conventions` | 15 | 1.1% |
| `web-search` | 15 | 1.1% |
| `environment` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `reference-repos` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `research/web-search` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `writing/japanese` | 1 | 0.1% |

## Last year

1,559 sessions.

**Ran to an end without a report:** 397 of 1,507 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,435,696,553 tokens** over 1,680 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,672 of 1,680 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,024,843 | 4,609,976 | 17,628,752 | 73,718,100 | 3,435,696,553 |
| messages per session | 107 | 259 | 445 | 731 | 203,895 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 582 | 37.3% |
| `engineer` | 520 | 33.4% |
| `atomaton` | 417 | 26.7% |
| `architect` | 32 | 2.1% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,789 | 848 | 564 | 2.2% |
| `read` | 24,434 | 192 | 17 | 0.8% |
| `grep` | 13,867 | 238 | 39 | 1.7% |
| `edit` | 7,457 | 169 | 1 | 2.3% |
| `fetch` | 2,396 | 196 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,391 | 10 | 2 | 0.7% |
| `get_check_runs` | 1,390 | 52 | 0 | 3.7% |
| `get_issue_comments` | 1,386 | 1 | 12 | 0.1% |
| `get_pr` | 1,379 | 15 | 3 | 1.1% |
| `get_issue` | 1,226 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,127 | 10 | 0 | 0.9% |
| `commit_and_push` | 1,032 | 69 | 1 | 6.7% |
| `list` | 966 | 9 | 0 | 0.9% |
| `write` | 891 | 12 | 0 | 1.3% |
| `glob` | 863 | 2 | 2 | 0.2% |
| `get_branch` | 796 | 4 | 0 | 0.5% |
| `create_pr` | 783 | 138 | 1 | 17.6% |
| `get_pr_diff` | 670 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 542 | 1 | 0 | 0.2% |
| `request_close_issue` | 521 | 5 | 0 | 1% |
| `merge_pr` | 434 | 2 | 0 | 0.5% |
| `search_issues` | 434 | 1 | 3 | 0.2% |
| `search_code` | 350 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 230 | 20 | 0 | 8.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 210 | 6 | 1 | 2.9% |
| `list_prs` | 190 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 141 | 4 | 0 | 2.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 102 | 13 | 0 | 12.7% |
| `delegate_readonly` | 100 | 0 | 0 | 0% |
| `delegate` | 96 | 2 | 0 | 2.1% |
| `create_root_issue` | 83 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 60 | 26 | 0 | 43.3% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `delegate_large` | 47 | 3 | 0 | 6.4% |
| `delegate_readonly_large` | 44 | 0 | 3 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `get_workflow_run` | 16 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `get_job_log` | 15 | 2 | 0 | 13.3% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `list_workflow_runs` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `reload_environment` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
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
| `other` | 28,104 | 74.4% |
| `edit` | 3,772 | 10% |
| `search` | 3,134 | 8.3% |
| `open` | 1,498 | 4% |
| `verify` | 1,281 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 695 | 43.4% |
| `japanese` | 545 | 34% |
| `project/conventions` | 241 | 15.1% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `reference-repos` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## All time

1,675 sessions.

**Ran to an end without a report:** 397 of 1,507 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 116 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,435,696,553 tokens** over 1,680 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,672 of 1,680 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,024,843 | 4,609,976 | 17,628,752 | 73,718,100 | 3,435,696,553 |
| messages per session | 101 | 256 | 439 | 731 | 204,380 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 602 | 35.9% |
| `reviewer` | 591 | 35.3% |
| `atomaton` | 441 | 26.3% |
| `architect` | 32 | 1.9% |
| `designer` | 8 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,789 | 848 | 564 | 2.2% |
| `read` | 24,434 | 192 | 17 | 0.8% |
| `grep` | 13,867 | 238 | 39 | 1.7% |
| `edit` | 7,457 | 169 | 1 | 2.3% |
| `fetch` | 2,396 | 196 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,391 | 10 | 2 | 0.7% |
| `get_check_runs` | 1,390 | 52 | 0 | 3.7% |
| `get_issue_comments` | 1,386 | 1 | 12 | 0.1% |
| `get_pr` | 1,379 | 15 | 3 | 1.1% |
| `get_issue` | 1,226 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,127 | 10 | 0 | 0.9% |
| `commit_and_push` | 1,032 | 69 | 1 | 6.7% |
| `list` | 966 | 9 | 0 | 0.9% |
| `write` | 891 | 12 | 0 | 1.3% |
| `glob` | 863 | 2 | 2 | 0.2% |
| `get_branch` | 796 | 4 | 0 | 0.5% |
| `create_pr` | 783 | 138 | 1 | 17.6% |
| `get_pr_diff` | 670 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 542 | 1 | 0 | 0.2% |
| `request_close_issue` | 521 | 5 | 0 | 1% |
| `merge_pr` | 434 | 2 | 0 | 0.5% |
| `search_issues` | 434 | 1 | 3 | 0.2% |
| `search_code` | 350 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 230 | 20 | 0 | 8.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 210 | 6 | 1 | 2.9% |
| `list_prs` | 190 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 141 | 4 | 0 | 2.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 102 | 13 | 0 | 12.7% |
| `delegate_readonly` | 100 | 0 | 0 | 0% |
| `delegate` | 96 | 2 | 0 | 2.1% |
| `create_root_issue` | 83 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 60 | 26 | 0 | 43.3% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `delegate_large` | 47 | 3 | 0 | 6.4% |
| `delegate_readonly_large` | 44 | 0 | 3 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `get_workflow_run` | 16 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `get_job_log` | 15 | 2 | 0 | 13.3% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `list_workflow_runs` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `reload_environment` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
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
| `other` | 28,104 | 74.4% |
| `edit` | 3,772 | 10% |
| `search` | 3,134 | 8.3% |
| `open` | 1,498 | 4% |
| `verify` | 1,281 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 695 | 43.4% |
| `japanese` | 545 | 34% |
| `project/conventions` | 241 | 15.1% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `reference-repos` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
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
