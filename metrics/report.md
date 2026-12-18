# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-18.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,245 | 1.4% | 61 | 4,391 | 9 | 8.0 |
| Last 30 days | 3,022 | 4.2% | 132 | 5,108 | 11 | 10.7 |
| Last year | 3,803 | 4.8% | 170 | 10,246 | 12 | 12.1 |
| All time | 3,803 | 4.8% | 170 | 10,246 | 12 | 12.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,619 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

544 sessions.

**Ran to an end without a report:** 108 of 539 sessions whose last run the core recorded as `completed` — 20%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**756,754,956 tokens** over 626 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 616 of 626 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 401,991 | 2,958,694 | 10,570,996 | 30,306,423 | 756,754,956 |
| messages per session | 63 | 225 | 330 | 523 | 49,951 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 189 | 34.7% |
| `reviewer` | 188 | 34.6% |
| `atomaton` | 125 | 23% |
| `architect` | 35 | 6.4% |
| `designer` | 7 | 1.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,089 | 272 | 149 | 2.7% |
| `read` | 4,565 | 60 | 6 | 1.3% |
| `grep` | 2,437 | 69 | 2 | 2.8% |
| `edit` | 1,404 | 39 | 1 | 2.8% |
| `fetch` | 431 | 44 | 1 | 10.2% |
| `check_merge_readiness` | 354 | 2 | 0 | 0.6% |
| `commit_and_push` | 337 | 28 | 1 | 8.3% |
| `load_skill` | 333 | 1 | 2 | 0.3% |
| `get_issue_comments` | 315 | 0 | 1 | 0% |
| `get_pr` | 309 | 5 | 1 | 1.6% |
| `create_pr` | 283 | 60 | 1 | 21.2% |
| `write` | 280 | 3 | 0 | 1.1% |
| `get_check_runs` | 277 | 9 | 0 | 3.2% |
| `get_issue` | 254 | 0 | 0 | 0% |
| `request_close_issue` | 183 | 1 | 0 | 0.5% |
| `get_pr_diff` | 178 | 1 | 0 | 0.6% |
| `get_branch` | 153 | 1 | 0 | 0.7% |
| `merge_pr` | 147 | 1 | 0 | 0.7% |
| `glob` | 143 | 1 | 0 | 0.7% |
| `search_code` | 115 | 0 | 0 | 0% |
| `render` | 112 | 1 | 0 | 0.9% |
| `get_pr_reviews` | 104 | 1 | 0 | 1% |
| `update_pr` | 104 | 9 | 0 | 8.7% |
| `create_sub_issue` | 100 | 5 | 1 | 5% |
| `list` | 88 | 1 | 0 | 1.1% |
| `search_issues` | 86 | 1 | 0 | 1.2% |
| `launch_sub_agent` | 66 | 3 | 0 | 4.5% |
| `list_pr_review_comments` | 51 | 0 | 0 | 0% |
| `merge_base_into_branch` | 39 | 8 | 0 | 20.5% |
| `delegate` | 34 | 1 | 0 | 2.9% |
| `delegate_readonly` | 28 | 0 | 0 | 0% |
| `get_job_log` | 28 | 3 | 0 | 10.7% |
| `list_workflow_runs` | 28 | 0 | 0 | 0% |
| `delegate_readonly_large` | 27 | 0 | 0 | 0% |
| `get_workflow_run` | 26 | 0 | 0 | 0% |
| `list_prs` | 26 | 0 | 0 | 0% |
| `search_remote_code` | 24 | 7 | 0 | 29.2% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 15 | 9 | 0 | 60% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `reload_environment` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,246 | 71.8% |
| `edit` | 1,281 | 12.7% |
| `search` | 820 | 8.1% |
| `open` | 487 | 4.8% |
| `verify` | 255 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 176 | 52.9% |
| `japanese` | 135 | 40.5% |
| `invariant-shape` | 6 | 1.8% |
| `reference-repos` | 4 | 1.2% |
| `web-search` | 4 | 1.2% |
| `vector-design` | 3 | 0.9% |
| `environment` | 2 | 0.6% |
| `visual-design` | 2 | 0.6% |
| `atomaton-surface` | 1 | 0.3% |

## Last 30 days

1,345 sessions.

**Ran to an end without a report:** 348 of 1,306 sessions whose last run the core recorded as `completed` — 26.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,358,845,223 tokens** over 1,391 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 1,381 of 1,391 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 842,435 | 3,801,367 | 11,546,188 | 35,882,108 | 2,358,845,223 |
| messages per session | 97 | 237 | 343 | 598 | 155,687 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 491 | 36.5% |
| `engineer` | 451 | 33.5% |
| `atomaton` | 354 | 26.3% |
| `architect` | 41 | 3% |
| `designer` | 8 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 29,828 | 691 | 452 | 2.3% |
| `read` | 18,449 | 163 | 17 | 0.9% |
| `grep` | 9,255 | 138 | 20 | 1.5% |
| `edit` | 5,344 | 135 | 1 | 2.5% |
| `fetch` | 1,355 | 97 | 1 | 7.2% |
| `load_skill` | 1,327 | 1 | 2 | 0.1% |
| `get_check_runs` | 1,059 | 39 | 0 | 3.7% |
| `get_pr` | 1,047 | 6 | 3 | 0.6% |
| `get_issue_comments` | 1,039 | 1 | 2 | 0.1% |
| `check_merge_readiness` | 971 | 10 | 0 | 1% |
| `get_issue` | 876 | 1 | 2 | 0.1% |
| `commit_and_push` | 874 | 62 | 1 | 7.1% |
| `write` | 695 | 10 | 0 | 1.4% |
| `create_pr` | 671 | 104 | 1 | 15.5% |
| `list` | 609 | 4 | 0 | 0.7% |
| `get_branch` | 598 | 5 | 0 | 0.8% |
| `glob` | 557 | 1 | 1 | 0.2% |
| `get_pr_diff` | 541 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 461 | 1 | 0 | 0.2% |
| `request_close_issue` | 453 | 4 | 0 | 0.9% |
| `merge_pr` | 404 | 3 | 0 | 0.7% |
| `search_code` | 317 | 0 | 2 | 0% |
| `search_issues` | 316 | 1 | 0 | 0.3% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 234 | 20 | 0 | 8.5% |
| `create_sub_issue` | 206 | 8 | 1 | 3.9% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 124 | 3 | 0 | 2.4% |
| `list_prs` | 123 | 0 | 4 | 0% |
| `search_remote_code` | 113 | 34 | 0 | 30.1% |
| `merge_base_into_branch` | 104 | 12 | 0 | 11.5% |
| `delegate_readonly` | 78 | 0 | 0 | 0% |
| `delegate` | 73 | 2 | 0 | 2.7% |
| `create_root_issue` | 52 | 1 | 0 | 1.9% |
| `sync_branch` | 45 | 19 | 0 | 42.2% |
| `delegate_readonly_large` | 44 | 0 | 0 | 0% |
| `delegate_large` | 43 | 3 | 0 | 7% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `get_job_log` | 28 | 3 | 0 | 10.7% |
| `list_workflow_runs` | 28 | 0 | 0 | 0% |
| `get_workflow_run` | 26 | 0 | 0 | 0% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 21,715 | 72.8% |
| `edit` | 3,193 | 10.7% |
| `search` | 2,621 | 8.8% |
| `open` | 1,248 | 4.2% |
| `verify` | 1,051 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 701 | 52.8% |
| `japanese` | 556 | 41.9% |
| `invariant-shape` | 16 | 1.2% |
| `web-search` | 16 | 1.2% |
| `project/conventions` | 15 | 1.1% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `research/web-search` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `writing/japanese` | 1 | 0.1% |

## Last year

1,646 sessions.

**Ran to an end without a report:** 403 of 1,594 sessions whose last run the core recorded as `completed` — 25.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,469,780,240 tokens** over 1,781 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,769 of 1,781 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 948,091 | 4,360,042 | 16,895,165 | 73,718,100 | 3,469,780,240 |
| messages per session | 102 | 256 | 439 | 731 | 207,188 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 615 | 37.4% |
| `engineer` | 548 | 33.3% |
| `atomaton` | 433 | 26.3% |
| `architect` | 42 | 2.6% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,102 | 859 | 573 | 2.3% |
| `read` | 24,594 | 195 | 17 | 0.8% |
| `grep` | 14,031 | 250 | 40 | 1.8% |
| `edit` | 7,504 | 170 | 1 | 2.3% |
| `fetch` | 2,397 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,410 | 10 | 2 | 0.7% |
| `get_check_runs` | 1,398 | 52 | 0 | 3.7% |
| `get_pr` | 1,397 | 15 | 3 | 1.1% |
| `get_issue_comments` | 1,393 | 1 | 12 | 0.1% |
| `get_issue` | 1,238 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,178 | 10 | 0 | 0.8% |
| `commit_and_push` | 1,070 | 71 | 1 | 6.6% |
| `list` | 971 | 9 | 0 | 0.9% |
| `write` | 894 | 12 | 0 | 1.3% |
| `glob` | 876 | 2 | 2 | 0.2% |
| `create_pr` | 841 | 159 | 1 | 18.9% |
| `get_branch` | 803 | 5 | 0 | 0.6% |
| `get_pr_diff` | 680 | 4 | 0 | 0.6% |
| `request_close_issue` | 556 | 5 | 0 | 0.9% |
| `get_pr_reviews` | 543 | 1 | 0 | 0.2% |
| `merge_pr` | 469 | 3 | 0 | 0.6% |
| `search_issues` | 447 | 1 | 3 | 0.2% |
| `search_code` | 369 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 234 | 20 | 0 | 8.5% |
| `create_sub_issue` | 228 | 8 | 1 | 3.5% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 190 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `launch_sub_agent` | 150 | 5 | 0 | 3.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 108 | 12 | 0 | 11.1% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate` | 102 | 2 | 0 | 2% |
| `create_root_issue` | 85 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 61 | 26 | 0 | 42.6% |
| `delegate_large` | 51 | 3 | 0 | 5.9% |
| `delegate_readonly_large` | 51 | 0 | 3 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `get_job_log` | 28 | 3 | 0 | 10.7% |
| `list_workflow_runs` | 28 | 0 | 0 | 0% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_workflow_run` | 26 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `reload_environment` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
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
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 28,326 | 74.3% |
| `edit` | 3,825 | 10% |
| `search` | 3,148 | 8.3% |
| `open` | 1,511 | 4% |
| `verify` | 1,292 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 701 | 43.3% |
| `japanese` | 556 | 34.3% |
| `project/conventions` | 241 | 14.9% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 16 | 1% |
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

1,762 sessions.

**Ran to an end without a report:** 403 of 1,594 sessions whose last run the core recorded as `completed` — 25.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 116 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,469,780,240 tokens** over 1,781 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,769 of 1,781 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 948,091 | 4,360,042 | 16,895,165 | 73,718,100 | 3,469,780,240 |
| messages per session | 95 | 251 | 425 | 731 | 207,673 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 630 | 35.8% |
| `reviewer` | 624 | 35.4% |
| `atomaton` | 457 | 25.9% |
| `architect` | 42 | 2.4% |
| `designer` | 8 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,102 | 859 | 573 | 2.3% |
| `read` | 24,594 | 195 | 17 | 0.8% |
| `grep` | 14,031 | 250 | 40 | 1.8% |
| `edit` | 7,504 | 170 | 1 | 2.3% |
| `fetch` | 2,397 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,410 | 10 | 2 | 0.7% |
| `get_check_runs` | 1,398 | 52 | 0 | 3.7% |
| `get_pr` | 1,397 | 15 | 3 | 1.1% |
| `get_issue_comments` | 1,393 | 1 | 12 | 0.1% |
| `get_issue` | 1,238 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,178 | 10 | 0 | 0.8% |
| `commit_and_push` | 1,070 | 71 | 1 | 6.6% |
| `list` | 971 | 9 | 0 | 0.9% |
| `write` | 894 | 12 | 0 | 1.3% |
| `glob` | 876 | 2 | 2 | 0.2% |
| `create_pr` | 841 | 159 | 1 | 18.9% |
| `get_branch` | 803 | 5 | 0 | 0.6% |
| `get_pr_diff` | 680 | 4 | 0 | 0.6% |
| `request_close_issue` | 556 | 5 | 0 | 0.9% |
| `get_pr_reviews` | 543 | 1 | 0 | 0.2% |
| `merge_pr` | 469 | 3 | 0 | 0.6% |
| `search_issues` | 447 | 1 | 3 | 0.2% |
| `search_code` | 369 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 234 | 20 | 0 | 8.5% |
| `create_sub_issue` | 228 | 8 | 1 | 3.5% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 190 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `launch_sub_agent` | 150 | 5 | 0 | 3.3% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 108 | 12 | 0 | 11.1% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate` | 102 | 2 | 0 | 2% |
| `create_root_issue` | 85 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 61 | 26 | 0 | 42.6% |
| `delegate_large` | 51 | 3 | 0 | 5.9% |
| `delegate_readonly_large` | 51 | 0 | 3 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `get_job_log` | 28 | 3 | 0 | 10.7% |
| `list_workflow_runs` | 28 | 0 | 0 | 0% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `get_workflow_run` | 26 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `reload_environment` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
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
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 28,326 | 74.3% |
| `edit` | 3,825 | 10% |
| `search` | 3,148 | 8.3% |
| `open` | 1,511 | 4% |
| `verify` | 1,292 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 701 | 43.3% |
| `japanese` | 556 | 34.3% |
| `project/conventions` | 241 | 14.9% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 16 | 1% |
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
| 2026-12-18 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-18 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-18 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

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
