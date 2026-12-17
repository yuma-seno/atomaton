# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-17.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,293 | 1.5% | 83 | 4,391 | 10 | 9.4 |
| Last 30 days | 2,812 | 4.5% | 150 | 5,108 | 12 | 11.2 |
| Last year | 3,593 | 5.1% | 186 | 10,246 | 13 | 12.6 |
| All time | 3,593 | 5.1% | 186 | 10,246 | 13 | 12.6 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,409 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

553 sessions.

**Ran to an end without a report:** 136 of 547 sessions whose last run the core recorded as `completed` — 24.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**909,861,562 tokens** over 623 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 618 of 623 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 620,487 | 3,319,479 | 11,424,370 | 30,306,423 | 909,861,562 |
| messages per session | 88 | 234 | 331 | 523 | 59,702 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 198 | 35.8% |
| `reviewer` | 190 | 34.4% |
| `atomaton` | 136 | 24.6% |
| `architect` | 22 | 4% |
| `designer` | 7 | 1.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,271 | 315 | 172 | 2.6% |
| `read` | 6,115 | 66 | 6 | 1.1% |
| `grep` | 3,096 | 60 | 2 | 1.9% |
| `edit` | 1,795 | 39 | 1 | 2.2% |
| `fetch` | 497 | 51 | 1 | 10.3% |
| `load_skill` | 426 | 1 | 2 | 0.2% |
| `get_check_runs` | 405 | 14 | 0 | 3.5% |
| `check_merge_readiness` | 404 | 6 | 0 | 1.5% |
| `get_pr` | 402 | 5 | 1 | 1.2% |
| `get_issue_comments` | 385 | 0 | 1 | 0% |
| `commit_and_push` | 383 | 32 | 1 | 8.4% |
| `write` | 320 | 4 | 0 | 1.3% |
| `get_issue` | 302 | 0 | 0 | 0% |
| `create_pr` | 278 | 47 | 1 | 16.9% |
| `get_pr_diff` | 229 | 1 | 0 | 0.4% |
| `get_branch` | 208 | 4 | 0 | 1.9% |
| `request_close_issue` | 181 | 1 | 0 | 0.6% |
| `glob` | 161 | 0 | 1 | 0% |
| `get_pr_reviews` | 155 | 1 | 0 | 0.6% |
| `merge_pr` | 148 | 2 | 0 | 1.4% |
| `update_pr` | 136 | 11 | 0 | 8.1% |
| `list` | 112 | 1 | 0 | 0.9% |
| `render` | 112 | 1 | 0 | 0.9% |
| `search_code` | 106 | 0 | 0 | 0% |
| `create_sub_issue` | 100 | 3 | 1 | 3% |
| `search_issues` | 94 | 1 | 0 | 1.1% |
| `list_pr_review_comments` | 80 | 0 | 0 | 0% |
| `launch_sub_agent` | 64 | 2 | 0 | 3.1% |
| `merge_base_into_branch` | 43 | 10 | 0 | 23.3% |
| `list_prs` | 37 | 0 | 0 | 0% |
| `delegate` | 35 | 1 | 0 | 2.9% |
| `search_remote_code` | 26 | 8 | 0 | 30.8% |
| `delegate_readonly_large` | 21 | 0 | 0 | 0% |
| `sync_branch` | 20 | 12 | 0 | 60% |
| `delegate_readonly` | 18 | 0 | 0 | 0% |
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
| `other` | 8,928 | 72.8% |
| `edit` | 1,509 | 12.3% |
| `search` | 939 | 7.7% |
| `open` | 532 | 4.3% |
| `verify` | 363 | 3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 235 | 55.2% |
| `japanese` | 169 | 39.7% |
| `invariant-shape` | 9 | 2.1% |
| `vector-design` | 3 | 0.7% |
| `web-search` | 3 | 0.7% |
| `environment` | 2 | 0.5% |
| `reference-repos` | 2 | 0.5% |
| `visual-design` | 2 | 0.5% |
| `atomaton-surface` | 1 | 0.2% |

## Last 30 days

1,248 sessions.

**Ran to an end without a report:** 342 of 1,209 sessions whose last run the core recorded as `completed` — 28.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,315,772,637 tokens** over 1,270 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 1,265 of 1,270 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 970,227 | 4,019,818 | 11,772,980 | 35,882,108 | 2,315,772,637 |
| messages per session | 104 | 241 | 346 | 598 | 151,825 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 456 | 36.5% |
| `engineer` | 421 | 33.7% |
| `atomaton` | 336 | 26.9% |
| `architect` | 27 | 2.2% |
| `designer` | 8 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 29,462 | 679 | 442 | 2.3% |
| `read` | 18,246 | 161 | 17 | 0.9% |
| `grep` | 9,054 | 124 | 19 | 1.4% |
| `edit` | 5,281 | 129 | 1 | 2.4% |
| `fetch` | 1,354 | 98 | 1 | 7.2% |
| `load_skill` | 1,301 | 1 | 2 | 0.1% |
| `get_check_runs` | 1,051 | 39 | 0 | 3.7% |
| `get_issue_comments` | 1,032 | 1 | 2 | 0.1% |
| `get_pr` | 1,027 | 6 | 3 | 0.6% |
| `check_merge_readiness` | 911 | 10 | 0 | 1.1% |
| `get_issue` | 862 | 1 | 2 | 0.1% |
| `commit_and_push` | 831 | 59 | 1 | 7.1% |
| `write` | 692 | 10 | 0 | 1.4% |
| `create_pr` | 610 | 83 | 1 | 13.6% |
| `list` | 603 | 4 | 0 | 0.7% |
| `get_branch` | 589 | 4 | 0 | 0.7% |
| `glob` | 540 | 0 | 1 | 0% |
| `get_pr_diff` | 527 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 459 | 1 | 0 | 0.2% |
| `request_close_issue` | 414 | 4 | 0 | 1% |
| `merge_pr` | 366 | 2 | 0 | 0.5% |
| `search_issues` | 296 | 1 | 0 | 0.3% |
| `search_code` | 294 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 229 | 20 | 0 | 8.7% |
| `create_sub_issue` | 188 | 6 | 1 | 3.2% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 122 | 0 | 4 | 0% |
| `launch_sub_agent` | 114 | 2 | 0 | 1.8% |
| `search_remote_code` | 113 | 34 | 0 | 30.1% |
| `merge_base_into_branch` | 97 | 13 | 0 | 13.4% |
| `delegate` | 67 | 2 | 0 | 3% |
| `delegate_readonly` | 66 | 0 | 0 | 0% |
| `create_root_issue` | 50 | 1 | 0 | 2% |
| `sync_branch` | 44 | 19 | 0 | 43.2% |
| `delegate_large` | 39 | 3 | 0 | 7.7% |
| `delegate_readonly_large` | 35 | 0 | 0 | 0% |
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
| `other` | 21,462 | 72.8% |
| `edit` | 3,125 | 10.6% |
| `search` | 2,606 | 8.8% |
| `open` | 1,232 | 4.2% |
| `verify` | 1,037 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 693 | 53.3% |
| `japanese` | 541 | 41.6% |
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

1,549 sessions.

**Ran to an end without a report:** 397 of 1,497 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,426,707,654 tokens** over 1,660 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,653 of 1,660 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,040,498 | 4,612,012 | 17,628,752 | 73,718,100 | 3,426,707,654 |
| messages per session | 108 | 260 | 445 | 731 | 203,326 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 580 | 37.4% |
| `engineer` | 518 | 33.4% |
| `atomaton` | 415 | 26.8% |
| `architect` | 28 | 1.8% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,736 | 847 | 563 | 2.2% |
| `read` | 24,391 | 193 | 17 | 0.8% |
| `grep` | 13,830 | 236 | 39 | 1.7% |
| `edit` | 7,441 | 164 | 1 | 2.2% |
| `fetch` | 2,396 | 196 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,390 | 52 | 0 | 3.7% |
| `get_issue_comments` | 1,386 | 1 | 12 | 0.1% |
| `load_skill` | 1,384 | 10 | 2 | 0.7% |
| `get_pr` | 1,377 | 15 | 3 | 1.1% |
| `get_issue` | 1,224 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,118 | 10 | 0 | 0.9% |
| `commit_and_push` | 1,027 | 68 | 1 | 6.6% |
| `list` | 965 | 9 | 0 | 0.9% |
| `write` | 891 | 12 | 0 | 1.3% |
| `glob` | 859 | 1 | 2 | 0.1% |
| `get_branch` | 794 | 4 | 0 | 0.5% |
| `create_pr` | 780 | 138 | 1 | 17.7% |
| `get_pr_diff` | 666 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `request_close_issue` | 517 | 5 | 0 | 1% |
| `merge_pr` | 431 | 2 | 0 | 0.5% |
| `search_issues` | 427 | 1 | 3 | 0.2% |
| `search_code` | 346 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 229 | 20 | 0 | 8.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 210 | 6 | 1 | 2.9% |
| `list_prs` | 189 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 140 | 4 | 0 | 2.9% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 101 | 13 | 0 | 12.9% |
| `delegate` | 96 | 2 | 0 | 2.1% |
| `delegate_readonly` | 95 | 0 | 0 | 0% |
| `create_root_issue` | 83 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 60 | 26 | 0 | 43.3% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `delegate_large` | 47 | 3 | 0 | 6.4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_readonly_large` | 42 | 0 | 3 | 0% |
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
| `other` | 28,073 | 74.4% |
| `edit` | 3,757 | 10% |
| `search` | 3,133 | 8.3% |
| `open` | 1,495 | 4% |
| `verify` | 1,278 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 693 | 43.5% |
| `japanese` | 541 | 33.9% |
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

1,665 sessions.

**Ran to an end without a report:** 397 of 1,497 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 116 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,426,707,654 tokens** over 1,660 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,653 of 1,660 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,040,498 | 4,612,012 | 17,628,752 | 73,718,100 | 3,426,707,654 |
| messages per session | 101 | 256 | 439 | 731 | 203,811 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 600 | 36% |
| `reviewer` | 589 | 35.4% |
| `atomaton` | 439 | 26.4% |
| `architect` | 28 | 1.7% |
| `designer` | 8 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,736 | 847 | 563 | 2.2% |
| `read` | 24,391 | 193 | 17 | 0.8% |
| `grep` | 13,830 | 236 | 39 | 1.7% |
| `edit` | 7,441 | 164 | 1 | 2.2% |
| `fetch` | 2,396 | 196 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,390 | 52 | 0 | 3.7% |
| `get_issue_comments` | 1,386 | 1 | 12 | 0.1% |
| `load_skill` | 1,384 | 10 | 2 | 0.7% |
| `get_pr` | 1,377 | 15 | 3 | 1.1% |
| `get_issue` | 1,224 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,118 | 10 | 0 | 0.9% |
| `commit_and_push` | 1,027 | 68 | 1 | 6.6% |
| `list` | 965 | 9 | 0 | 0.9% |
| `write` | 891 | 12 | 0 | 1.3% |
| `glob` | 859 | 1 | 2 | 0.1% |
| `get_branch` | 794 | 4 | 0 | 0.5% |
| `create_pr` | 780 | 138 | 1 | 17.7% |
| `get_pr_diff` | 666 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `request_close_issue` | 517 | 5 | 0 | 1% |
| `merge_pr` | 431 | 2 | 0 | 0.5% |
| `search_issues` | 427 | 1 | 3 | 0.2% |
| `search_code` | 346 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 229 | 20 | 0 | 8.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 210 | 6 | 1 | 2.9% |
| `list_prs` | 189 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 140 | 4 | 0 | 2.9% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 101 | 13 | 0 | 12.9% |
| `delegate` | 96 | 2 | 0 | 2.1% |
| `delegate_readonly` | 95 | 0 | 0 | 0% |
| `create_root_issue` | 83 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 60 | 26 | 0 | 43.3% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `delegate_large` | 47 | 3 | 0 | 6.4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_readonly_large` | 42 | 0 | 3 | 0% |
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
| `other` | 28,073 | 74.4% |
| `edit` | 3,757 | 10% |
| `search` | 3,133 | 8.3% |
| `open` | 1,495 | 4% |
| `verify` | 1,278 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 693 | 43.5% |
| `japanese` | 541 | 33.9% |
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
