# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-17.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,170 | 1.6% | 104 | 4,391 | 11 | 10.0 |
| Last 30 days | 2,652 | 4.8% | 165 | 5,108 | 13 | 11.6 |
| Last year | 3,433 | 5.4% | 198 | 10,246 | 13 | 13.0 |
| All time | 3,433 | 5.4% | 198 | 10,246 | 13 | 13.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,249 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

497 sessions.

**Ran to an end without a report:** 134 of 491 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**901,922,597 tokens** over 539 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 537 of 539 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 883,503 | 3,619,418 | 11,979,849 | 30,306,423 | 901,922,597 |
| messages per session | 102 | 240 | 334 | 523 | 58,199 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 181 | 36.4% |
| `reviewer` | 172 | 34.6% |
| `atomaton` | 123 | 24.7% |
| `architect` | 14 | 2.8% |
| `designer` | 7 | 1.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,166 | 291 | 167 | 2.4% |
| `read` | 6,142 | 62 | 6 | 1% |
| `grep` | 3,084 | 45 | 2 | 1.5% |
| `edit` | 1,754 | 38 | 1 | 2.2% |
| `fetch` | 510 | 53 | 1 | 10.4% |
| `load_skill` | 425 | 1 | 2 | 0.2% |
| `get_check_runs` | 407 | 16 | 0 | 3.9% |
| `get_pr` | 405 | 5 | 1 | 1.2% |
| `get_issue_comments` | 390 | 0 | 1 | 0% |
| `check_merge_readiness` | 378 | 6 | 0 | 1.6% |
| `commit_and_push` | 359 | 34 | 1 | 9.5% |
| `write` | 301 | 4 | 0 | 1.3% |
| `get_issue` | 294 | 0 | 0 | 0% |
| `create_pr` | 242 | 31 | 1 | 12.8% |
| `get_pr_diff` | 227 | 1 | 0 | 0.4% |
| `get_branch` | 206 | 4 | 0 | 1.9% |
| `request_close_issue` | 170 | 1 | 0 | 0.6% |
| `get_pr_reviews` | 162 | 1 | 0 | 0.6% |
| `glob` | 155 | 0 | 1 | 0% |
| `merge_pr` | 137 | 2 | 0 | 1.5% |
| `update_pr` | 133 | 11 | 0 | 8.3% |
| `render` | 112 | 1 | 0 | 0.9% |
| `list` | 103 | 1 | 0 | 1% |
| `create_sub_issue` | 85 | 2 | 1 | 2.4% |
| `list_pr_review_comments` | 85 | 0 | 0 | 0% |
| `search_issues` | 85 | 1 | 0 | 1.2% |
| `search_code` | 84 | 0 | 0 | 0% |
| `launch_sub_agent` | 54 | 2 | 0 | 3.7% |
| `merge_base_into_branch` | 41 | 9 | 0 | 22% |
| `list_prs` | 38 | 0 | 0 | 0% |
| `delegate` | 31 | 1 | 0 | 3.2% |
| `search_remote_code` | 25 | 7 | 0 | 28% |
| `sync_branch` | 20 | 12 | 0 | 60% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `delegate_readonly_large` | 15 | 0 | 0 | 0% |
| `create_root_issue` | 13 | 0 | 0 | 0% |
| `delegate_readonly` | 13 | 0 | 0 | 0% |
| `delegate_large` | 11 | 2 | 0 | 18.2% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `reload_environment` | 7 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `get_job_log` | 2 | 2 | 0 | 100% |
| `get_workflow_run` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 8,944 | 73.5% |
| `edit` | 1,460 | 12% |
| `search` | 908 | 7.5% |
| `open` | 504 | 4.1% |
| `verify` | 350 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 233 | 54.8% |
| `japanese` | 169 | 39.8% |
| `invariant-shape` | 9 | 2.1% |
| `web-search` | 5 | 1.2% |
| `vector-design` | 3 | 0.7% |
| `reference-repos` | 2 | 0.5% |
| `visual-design` | 2 | 0.5% |
| `atomaton-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |

## Last 30 days

1,176 sessions.

**Ran to an end without a report:** 335 of 1,137 sessions whose last run the core recorded as `completed` — 29.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,280,262,266 tokens** over 1,171 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 1,169 of 1,171 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,109,713 | 4,200,006 | 11,979,849 | 35,882,108 | 2,280,262,266 |
| messages per session | 108 | 245 | 355 | 598 | 148,208 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 432 | 36.7% |
| `engineer` | 397 | 33.8% |
| `atomaton` | 321 | 27.3% |
| `architect` | 18 | 1.5% |
| `designer` | 8 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 28,970 | 654 | 435 | 2.3% |
| `read` | 17,986 | 155 | 17 | 0.9% |
| `grep` | 8,871 | 108 | 19 | 1.2% |
| `edit` | 5,200 | 127 | 1 | 2.4% |
| `fetch` | 1,335 | 96 | 1 | 7.2% |
| `load_skill` | 1,281 | 1 | 2 | 0.1% |
| `get_check_runs` | 1,044 | 39 | 0 | 3.7% |
| `get_issue_comments` | 1,025 | 1 | 2 | 0.1% |
| `get_pr` | 1,018 | 6 | 3 | 0.6% |
| `check_merge_readiness` | 873 | 10 | 0 | 1.1% |
| `get_issue` | 849 | 1 | 2 | 0.1% |
| `commit_and_push` | 796 | 59 | 1 | 7.4% |
| `write` | 671 | 10 | 0 | 1.5% |
| `list` | 592 | 4 | 0 | 0.7% |
| `get_branch` | 583 | 4 | 0 | 0.7% |
| `create_pr` | 565 | 67 | 1 | 11.9% |
| `glob` | 526 | 0 | 1 | 0% |
| `get_pr_diff` | 518 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 459 | 1 | 0 | 0.2% |
| `request_close_issue` | 396 | 4 | 0 | 1% |
| `merge_pr` | 349 | 2 | 0 | 0.6% |
| `search_issues` | 274 | 1 | 0 | 0.4% |
| `search_code` | 270 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 226 | 20 | 0 | 8.8% |
| `create_sub_issue` | 173 | 5 | 1 | 2.9% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 121 | 0 | 4 | 0% |
| `search_remote_code` | 112 | 33 | 0 | 29.5% |
| `launch_sub_agent` | 104 | 2 | 0 | 1.9% |
| `merge_base_into_branch` | 95 | 12 | 0 | 12.6% |
| `delegate` | 63 | 2 | 0 | 3.2% |
| `delegate_readonly` | 61 | 0 | 0 | 0% |
| `create_root_issue` | 49 | 1 | 0 | 2% |
| `sync_branch` | 44 | 19 | 0 | 43.2% |
| `delegate_large` | 34 | 3 | 0 | 8.8% |
| `list_issues` | 31 | 2 | 0 | 6.5% |
| `delegate_readonly_large` | 29 | 0 | 0 | 0% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 7 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `get_job_log` | 2 | 2 | 0 | 100% |
| `get_workflow_run` | 2 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 21,148 | 73% |
| `edit` | 3,045 | 10.5% |
| `search` | 2,560 | 8.8% |
| `open` | 1,193 | 4.1% |
| `verify` | 1,024 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 684 | 53.4% |
| `japanese` | 531 | 41.5% |
| `invariant-shape` | 16 | 1.2% |
| `project/conventions` | 15 | 1.2% |
| `web-search` | 15 | 1.2% |
| `vector-design` | 4 | 0.3% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `reference-repos` | 2 | 0.2% |
| `research/web-search` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `writing/japanese` | 1 | 0.1% |

## Last year

1,477 sessions.

**Ran to an end without a report:** 390 of 1,425 sessions whose last run the core recorded as `completed` — 27.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,391,197,283 tokens** over 1,561 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,557 of 1,561 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,153,763 | 4,796,819 | 17,629,142 | 73,718,100 | 3,391,197,283 |
| messages per session | 111 | 265 | 450 | 731 | 199,709 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 556 | 37.6% |
| `engineer` | 494 | 33.4% |
| `atomaton` | 400 | 27.1% |
| `architect` | 19 | 1.3% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,244 | 822 | 556 | 2.2% |
| `read` | 24,131 | 187 | 17 | 0.8% |
| `grep` | 13,647 | 220 | 39 | 1.6% |
| `edit` | 7,360 | 162 | 1 | 2.2% |
| `fetch` | 2,377 | 194 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,383 | 52 | 0 | 3.8% |
| `get_issue_comments` | 1,379 | 1 | 12 | 0.1% |
| `get_pr` | 1,368 | 15 | 3 | 1.1% |
| `load_skill` | 1,364 | 10 | 2 | 0.7% |
| `get_issue` | 1,211 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,080 | 10 | 0 | 0.9% |
| `commit_and_push` | 992 | 68 | 1 | 6.9% |
| `list` | 954 | 9 | 0 | 0.9% |
| `write` | 870 | 12 | 0 | 1.4% |
| `glob` | 845 | 1 | 2 | 0.1% |
| `get_branch` | 788 | 4 | 0 | 0.5% |
| `create_pr` | 735 | 122 | 1 | 16.6% |
| `get_pr_diff` | 657 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `request_close_issue` | 499 | 5 | 0 | 1% |
| `merge_pr` | 414 | 2 | 0 | 0.5% |
| `search_issues` | 405 | 1 | 3 | 0.2% |
| `search_code` | 322 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 226 | 20 | 0 | 8.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 195 | 5 | 1 | 2.6% |
| `list_prs` | 188 | 0 | 4 | 0% |
| `search_remote_code` | 155 | 47 | 0 | 30.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 130 | 4 | 0 | 3.1% |
| `merge_base_into_branch` | 99 | 12 | 0 | 12.1% |
| `delegate` | 92 | 2 | 0 | 2.2% |
| `delegate_readonly` | 90 | 0 | 0 | 0% |
| `create_root_issue` | 82 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 60 | 26 | 0 | 43.3% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 42 | 3 | 0 | 7.1% |
| `delegate_readonly_large` | 36 | 0 | 3 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `reload_environment` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `get_job_log` | 2 | 2 | 0 | 100% |
| `get_workflow_run` | 2 | 0 | 0 | 0% |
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
| `other` | 27,759 | 74.5% |
| `edit` | 3,677 | 9.9% |
| `search` | 3,087 | 8.3% |
| `open` | 1,456 | 3.9% |
| `verify` | 1,265 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 684 | 43.5% |
| `japanese` | 531 | 33.7% |
| `project/conventions` | 241 | 15.3% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 1% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `vector-design` | 4 | 0.3% |
| `docs/customer-doc` | 3 | 0.2% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `reference-repos` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## All time

1,592 sessions.

**Ran to an end without a report:** 390 of 1,425 sessions whose last run the core recorded as `completed` — 27.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 115 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,391,197,283 tokens** over 1,561 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,557 of 1,561 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,153,763 | 4,796,819 | 17,629,142 | 73,718,100 | 3,391,197,283 |
| messages per session | 104 | 258 | 445 | 731 | 200,191 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 575 | 36.1% |
| `reviewer` | 565 | 35.5% |
| `atomaton` | 424 | 26.6% |
| `architect` | 19 | 1.2% |
| `designer` | 8 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,244 | 822 | 556 | 2.2% |
| `read` | 24,131 | 187 | 17 | 0.8% |
| `grep` | 13,647 | 220 | 39 | 1.6% |
| `edit` | 7,360 | 162 | 1 | 2.2% |
| `fetch` | 2,377 | 194 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,383 | 52 | 0 | 3.8% |
| `get_issue_comments` | 1,379 | 1 | 12 | 0.1% |
| `get_pr` | 1,368 | 15 | 3 | 1.1% |
| `load_skill` | 1,364 | 10 | 2 | 0.7% |
| `get_issue` | 1,211 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,080 | 10 | 0 | 0.9% |
| `commit_and_push` | 992 | 68 | 1 | 6.9% |
| `list` | 954 | 9 | 0 | 0.9% |
| `write` | 870 | 12 | 0 | 1.4% |
| `glob` | 845 | 1 | 2 | 0.1% |
| `get_branch` | 788 | 4 | 0 | 0.5% |
| `create_pr` | 735 | 122 | 1 | 16.6% |
| `get_pr_diff` | 657 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `request_close_issue` | 499 | 5 | 0 | 1% |
| `merge_pr` | 414 | 2 | 0 | 0.5% |
| `search_issues` | 405 | 1 | 3 | 0.2% |
| `search_code` | 322 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 226 | 20 | 0 | 8.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 195 | 5 | 1 | 2.6% |
| `list_prs` | 188 | 0 | 4 | 0% |
| `search_remote_code` | 155 | 47 | 0 | 30.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 130 | 4 | 0 | 3.1% |
| `merge_base_into_branch` | 99 | 12 | 0 | 12.1% |
| `delegate` | 92 | 2 | 0 | 2.2% |
| `delegate_readonly` | 90 | 0 | 0 | 0% |
| `create_root_issue` | 82 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 60 | 26 | 0 | 43.3% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 42 | 3 | 0 | 7.1% |
| `delegate_readonly_large` | 36 | 0 | 3 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `reload_environment` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `get_job_log` | 2 | 2 | 0 | 100% |
| `get_workflow_run` | 2 | 0 | 0 | 0% |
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
| `other` | 27,759 | 74.5% |
| `edit` | 3,677 | 9.9% |
| `search` | 3,087 | 8.3% |
| `open` | 1,456 | 3.9% |
| `verify` | 1,265 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 684 | 43.5% |
| `japanese` | 531 | 33.7% |
| `project/conventions` | 241 | 15.3% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 1% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `vector-design` | 4 | 0.3% |
| `docs/customer-doc` | 3 | 0.2% |
| `environment` | 3 | 0.2% |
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
- `gh-actions-surface`
- `secrets-in-a-check`
