# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-20.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,424 | 1.5% | 38 | 4,391 | 7 | 7.2 |
| Last 30 days | 3,468 | 3.8% | 104 | 5,108 | 10 | 10.0 |
| Last year | 4,251 | 4.4% | 146 | 10,246 | 11 | 11.4 |
| All time | 4,251 | 4.4% | 146 | 10,246 | 11 | 11.4 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,062 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

648 sessions.

**Ran to an end without a report:** 130 of 642 sessions whose last run the core recorded as `completed` — 20.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**617,134,944 tokens** over 746 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.4% of that prompt was served from cache**, over the 729 of 746 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 298,581 | 2,148,661 | 7,417,513 | 30,306,423 | 617,134,944 |
| messages per session | 46 | 187 | 303 | 523 | 47,170 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 221 | 34.1% |
| `reviewer` | 219 | 33.8% |
| `atomaton` | 142 | 21.9% |
| `architect` | 60 | 9.3% |
| `designer` | 6 | 0.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,893 | 293 | 145 | 3.3% |
| `read` | 3,781 | 86 | 6 | 2.3% |
| `grep` | 2,084 | 118 | 4 | 5.7% |
| `edit` | 1,163 | 31 | 1 | 2.7% |
| `commit_and_push` | 376 | 31 | 2 | 8.2% |
| `create_pr` | 372 | 100 | 2 | 26.9% |
| `check_merge_readiness` | 366 | 2 | 0 | 0.5% |
| `fetch` | 341 | 28 | 1 | 8.2% |
| `load_skill` | 307 | 1 | 2 | 0.3% |
| `write` | 280 | 2 | 0 | 0.7% |
| `get_pr` | 260 | 5 | 2 | 1.9% |
| `get_issue_comments` | 236 | 3 | 1 | 1.3% |
| `get_issue` | 233 | 3 | 0 | 1.3% |
| `request_close_issue` | 223 | 0 | 0 | 0% |
| `get_check_runs` | 217 | 7 | 0 | 3.2% |
| `merge_pr` | 185 | 1 | 0 | 0.5% |
| `get_pr_diff` | 156 | 1 | 0 | 0.6% |
| `search_code` | 148 | 0 | 0 | 0% |
| `get_branch` | 135 | 1 | 0 | 0.7% |
| `create_sub_issue` | 128 | 5 | 2 | 3.9% |
| `glob` | 124 | 1 | 0 | 0.8% |
| `search_issues` | 113 | 1 | 0 | 0.9% |
| `render` | 112 | 1 | 0 | 0.9% |
| `launch_sub_agent` | 85 | 7 | 0 | 8.2% |
| `update_pr` | 85 | 8 | 0 | 9.4% |
| `list` | 71 | 1 | 0 | 1.4% |
| `delegate` | 69 | 2 | 0 | 2.9% |
| `get_pr_reviews` | 68 | 1 | 0 | 1.5% |
| `get_job_log` | 65 | 4 | 1 | 6.2% |
| `get_workflow_run` | 62 | 1 | 2 | 1.6% |
| `list_workflow_runs` | 60 | 0 | 0 | 0% |
| `delegate_readonly_large` | 49 | 0 | 0 | 0% |
| `merge_base_into_branch` | 47 | 10 | 3 | 21.3% |
| `delegate_readonly` | 41 | 0 | 0 | 0% |
| `delegate_large` | 30 | 1 | 0 | 3.3% |
| `list_pr_review_comments` | 30 | 0 | 0 | 0% |
| `list_prs` | 29 | 0 | 0 | 0% |
| `sync_branch` | 18 | 9 | 0 | 50% |
| `publish_draft` | 16 | 0 | 0 | 0% |
| `search_remote_code` | 15 | 7 | 0 | 46.7% |
| `create_root_issue` | 13 | 0 | 0 | 0% |
| `reload_environment` | 13 | 0 | 0 | 0% |
| `list_issues` | 6 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,287 | 70.7% |
| `edit` | 1,264 | 14.2% |
| `search` | 648 | 7.3% |
| `open` | 463 | 5.2% |
| `verify` | 231 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 161 | 52.4% |
| `japanese` | 124 | 40.4% |
| `invariant-shape` | 8 | 2.6% |
| `reference-repos` | 4 | 1.3% |
| `vector-design` | 3 | 1% |
| `web-search` | 3 | 1% |
| `environment` | 2 | 0.7% |
| `atomaton-surface` | 1 | 0.3% |
| `visual-design` | 1 | 0.3% |

## Last 30 days

1,545 sessions.

**Ran to an end without a report:** 400 of 1,505 sessions whose last run the core recorded as `completed` — 26.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,464,295,578 tokens** over 1,622 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 1,605 of 1,622 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 662,367 | 3,561,766 | 11,128,319 | 35,882,108 | 2,464,295,578 |
| messages per session | 85 | 232 | 343 | 598 | 166,362 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 557 | 36.1% |
| `engineer` | 514 | 33.3% |
| `atomaton` | 399 | 25.8% |
| `architect` | 67 | 4.3% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 31,415 | 766 | 472 | 2.4% |
| `read` | 19,175 | 202 | 17 | 1.1% |
| `grep` | 9,786 | 201 | 22 | 2.1% |
| `edit` | 5,538 | 137 | 1 | 2.5% |
| `load_skill` | 1,382 | 1 | 2 | 0.1% |
| `fetch` | 1,366 | 97 | 1 | 7.1% |
| `get_check_runs` | 1,087 | 40 | 0 | 3.7% |
| `get_pr` | 1,086 | 6 | 4 | 0.6% |
| `get_issue_comments` | 1,081 | 4 | 2 | 0.4% |
| `check_merge_readiness` | 1,073 | 11 | 0 | 1% |
| `commit_and_push` | 976 | 66 | 2 | 6.8% |
| `get_issue` | 921 | 4 | 2 | 0.4% |
| `create_pr` | 794 | 144 | 2 | 18.1% |
| `write` | 721 | 10 | 0 | 1.4% |
| `get_branch` | 622 | 5 | 0 | 0.8% |
| `list` | 608 | 4 | 0 | 0.7% |
| `glob` | 574 | 1 | 1 | 0.2% |
| `get_pr_diff` | 566 | 1 | 0 | 0.2% |
| `request_close_issue` | 521 | 4 | 0 | 0.8% |
| `merge_pr` | 469 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 462 | 1 | 0 | 0.2% |
| `search_code` | 373 | 0 | 2 | 0% |
| `search_issues` | 354 | 1 | 0 | 0.3% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 246 | 20 | 0 | 8.1% |
| `create_sub_issue` | 244 | 10 | 2 | 4.1% |
| `launch_sub_agent` | 149 | 7 | 0 | 4.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 128 | 0 | 4 | 0% |
| `merge_base_into_branch` | 118 | 14 | 3 | 11.9% |
| `search_remote_code` | 114 | 35 | 0 | 30.7% |
| `delegate` | 112 | 3 | 0 | 2.7% |
| `delegate_readonly` | 91 | 0 | 0 | 0% |
| `delegate_readonly_large` | 66 | 0 | 0 | 0% |
| `get_job_log` | 65 | 4 | 1 | 6.2% |
| `get_workflow_run` | 62 | 1 | 2 | 1.6% |
| `list_workflow_runs` | 60 | 0 | 0 | 0% |
| `delegate_large` | 57 | 3 | 0 | 5.3% |
| `create_root_issue` | 56 | 1 | 0 | 1.8% |
| `sync_branch` | 48 | 19 | 0 | 39.6% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 13 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 22,837 | 72.7% |
| `edit` | 3,465 | 11% |
| `search` | 2,694 | 8.6% |
| `open` | 1,326 | 4.2% |
| `verify` | 1,093 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 730 | 52.8% |
| `japanese` | 581 | 42% |
| `invariant-shape` | 18 | 1.3% |
| `web-search` | 16 | 1.2% |
| `project/conventions` | 15 | 1.1% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `research/web-search` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

1,847 sessions.

**Ran to an end without a report:** 455 of 1,794 sessions whose last run the core recorded as `completed` — 25.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,575,917,675 tokens** over 2,014 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,995 of 2,014 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 778,404 | 4,080,144 | 13,477,611 | 73,718,100 | 3,575,917,675 |
| messages per session | 93 | 247 | 408 | 731 | 217,921 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 681 | 36.9% |
| `engineer` | 611 | 33.1% |
| `atomaton` | 479 | 25.9% |
| `architect` | 68 | 3.7% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 39,691 | 934 | 593 | 2.4% |
| `read` | 25,337 | 234 | 17 | 0.9% |
| `grep` | 14,571 | 313 | 42 | 2.1% |
| `edit` | 7,698 | 172 | 1 | 2.2% |
| `fetch` | 2,408 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,466 | 10 | 2 | 0.7% |
| `get_issue_comments` | 1,436 | 4 | 12 | 0.3% |
| `get_pr` | 1,436 | 15 | 4 | 1% |
| `get_check_runs` | 1,426 | 53 | 0 | 3.7% |
| `get_issue` | 1,285 | 18 | 7 | 1.4% |
| `check_merge_readiness` | 1,280 | 11 | 0 | 0.9% |
| `commit_and_push` | 1,172 | 75 | 2 | 6.4% |
| `list` | 978 | 9 | 0 | 0.9% |
| `create_pr` | 964 | 199 | 2 | 20.6% |
| `write` | 920 | 12 | 0 | 1.3% |
| `glob` | 893 | 2 | 2 | 0.2% |
| `get_branch` | 827 | 5 | 0 | 0.6% |
| `get_pr_diff` | 705 | 4 | 0 | 0.6% |
| `request_close_issue` | 624 | 5 | 0 | 0.8% |
| `get_pr_reviews` | 544 | 1 | 0 | 0.2% |
| `merge_pr` | 534 | 3 | 0 | 0.6% |
| `search_issues` | 486 | 1 | 3 | 0.2% |
| `search_code` | 425 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 266 | 10 | 2 | 3.8% |
| `update_pr` | 246 | 20 | 0 | 8.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 195 | 0 | 4 | 0% |
| `launch_sub_agent` | 175 | 9 | 0 | 5.1% |
| `search_remote_code` | 157 | 49 | 0 | 31.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate` | 141 | 3 | 0 | 2.1% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 122 | 14 | 3 | 11.5% |
| `delegate_readonly` | 120 | 0 | 0 | 0% |
| `create_root_issue` | 89 | 2 | 0 | 2.2% |
| `delegate_readonly_large` | 73 | 0 | 3 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_large` | 65 | 3 | 0 | 4.6% |
| `get_job_log` | 65 | 4 | 1 | 6.2% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 64 | 26 | 0 | 40.6% |
| `get_workflow_run` | 62 | 1 | 2 | 1.6% |
| `list_workflow_runs` | 60 | 0 | 0 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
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
| `reload_environment` | 14 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 29,450 | 74.2% |
| `edit` | 4,097 | 10.3% |
| `search` | 3,221 | 8.1% |
| `open` | 1,589 | 4% |
| `verify` | 1,334 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 730 | 43.6% |
| `japanese` | 581 | 34.7% |
| `project/conventions` | 241 | 14.4% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 18 | 1.1% |
| `web-search` | 16 | 1% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `environment` | 4 | 0.2% |
| `reference-repos` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## All time

1,965 sessions.

**Ran to an end without a report:** 455 of 1,794 sessions whose last run the core recorded as `completed` — 25.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 118 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,575,917,675 tokens** over 2,014 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,995 of 2,014 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 778,404 | 4,080,144 | 13,477,611 | 73,718,100 | 3,575,917,675 |
| messages per session | 86 | 242 | 403 | 731 | 218,418 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 695 | 35.4% |
| `reviewer` | 690 | 35.1% |
| `atomaton` | 503 | 25.6% |
| `architect` | 68 | 3.5% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 39,691 | 934 | 593 | 2.4% |
| `read` | 25,337 | 234 | 17 | 0.9% |
| `grep` | 14,571 | 313 | 42 | 2.1% |
| `edit` | 7,698 | 172 | 1 | 2.2% |
| `fetch` | 2,408 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,466 | 10 | 2 | 0.7% |
| `get_issue_comments` | 1,436 | 4 | 12 | 0.3% |
| `get_pr` | 1,436 | 15 | 4 | 1% |
| `get_check_runs` | 1,426 | 53 | 0 | 3.7% |
| `get_issue` | 1,285 | 18 | 7 | 1.4% |
| `check_merge_readiness` | 1,280 | 11 | 0 | 0.9% |
| `commit_and_push` | 1,172 | 75 | 2 | 6.4% |
| `list` | 978 | 9 | 0 | 0.9% |
| `create_pr` | 964 | 199 | 2 | 20.6% |
| `write` | 920 | 12 | 0 | 1.3% |
| `glob` | 893 | 2 | 2 | 0.2% |
| `get_branch` | 827 | 5 | 0 | 0.6% |
| `get_pr_diff` | 705 | 4 | 0 | 0.6% |
| `request_close_issue` | 624 | 5 | 0 | 0.8% |
| `get_pr_reviews` | 544 | 1 | 0 | 0.2% |
| `merge_pr` | 534 | 3 | 0 | 0.6% |
| `search_issues` | 486 | 1 | 3 | 0.2% |
| `search_code` | 425 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 266 | 10 | 2 | 3.8% |
| `update_pr` | 246 | 20 | 0 | 8.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 195 | 0 | 4 | 0% |
| `launch_sub_agent` | 175 | 9 | 0 | 5.1% |
| `search_remote_code` | 157 | 49 | 0 | 31.2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate` | 141 | 3 | 0 | 2.1% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 122 | 14 | 3 | 11.5% |
| `delegate_readonly` | 120 | 0 | 0 | 0% |
| `create_root_issue` | 89 | 2 | 0 | 2.2% |
| `delegate_readonly_large` | 73 | 0 | 3 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_large` | 65 | 3 | 0 | 4.6% |
| `get_job_log` | 65 | 4 | 1 | 6.2% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 64 | 26 | 0 | 40.6% |
| `get_workflow_run` | 62 | 1 | 2 | 1.6% |
| `list_workflow_runs` | 60 | 0 | 0 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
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
| `reload_environment` | 14 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 29,450 | 74.2% |
| `edit` | 4,097 | 10.3% |
| `search` | 3,221 | 8.1% |
| `open` | 1,589 | 4% |
| `verify` | 1,334 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 730 | 43.6% |
| `japanese` | 581 | 34.7% |
| `project/conventions` | 241 | 14.4% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 18 | 1.1% |
| `web-search` | 16 | 1% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `environment` | 4 | 0.2% |
| `reference-repos` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-20 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-20 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-20 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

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
