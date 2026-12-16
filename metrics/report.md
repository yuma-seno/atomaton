# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-16.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,191 | 1.6% | 108 | 5,108 | 11 | 10.2 |
| Last 30 days | 2,628 | 4.8% | 167 | 5,108 | 13 | 11.7 |
| Last year | 3,408 | 5.4% | 200 | 10,246 | 13 | 13.1 |
| All time | 3,408 | 5.4% | 200 | 10,246 | 13 | 13.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,224 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

507 sessions.

**Ran to an end without a report:** 142 of 501 sessions whose last run the core recorded as `completed` — 28.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**974,943,120 tokens** over 542 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 541 of 542 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 960,606 | 3,898,048 | 11,979,849 | 30,306,423 | 974,943,120 |
| messages per session | 106 | 245 | 331 | 523 | 61,547 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 189 | 37.3% |
| `reviewer` | 175 | 34.5% |
| `atomaton` | 122 | 24.1% |
| `architect` | 14 | 2.8% |
| `designer` | 7 | 1.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,118 | 304 | 170 | 2.3% |
| `read` | 6,506 | 60 | 6 | 0.9% |
| `grep` | 3,264 | 43 | 2 | 1.3% |
| `edit` | 1,875 | 46 | 1 | 2.5% |
| `fetch` | 510 | 53 | 1 | 10.4% |
| `load_skill` | 447 | 1 | 1 | 0.2% |
| `get_pr` | 423 | 5 | 1 | 1.2% |
| `get_check_runs` | 411 | 16 | 0 | 3.9% |
| `get_issue_comments` | 399 | 0 | 1 | 0% |
| `check_merge_readiness` | 380 | 6 | 0 | 1.6% |
| `commit_and_push` | 369 | 35 | 1 | 9.5% |
| `write` | 328 | 4 | 0 | 1.2% |
| `get_issue` | 301 | 0 | 0 | 0% |
| `create_pr` | 247 | 29 | 1 | 11.7% |
| `get_pr_diff` | 234 | 1 | 0 | 0.4% |
| `get_branch` | 211 | 4 | 0 | 1.9% |
| `request_close_issue` | 173 | 1 | 0 | 0.6% |
| `get_pr_reviews` | 169 | 1 | 0 | 0.6% |
| `glob` | 158 | 0 | 1 | 0% |
| `merge_pr` | 139 | 2 | 0 | 1.4% |
| `update_pr` | 136 | 12 | 0 | 8.8% |
| `render` | 112 | 1 | 0 | 0.9% |
| `list` | 109 | 1 | 0 | 0.9% |
| `list_pr_review_comments` | 88 | 0 | 0 | 0% |
| `create_sub_issue` | 85 | 2 | 1 | 2.4% |
| `search_issues` | 85 | 1 | 0 | 1.2% |
| `search_code` | 83 | 0 | 0 | 0% |
| `launch_sub_agent` | 54 | 2 | 0 | 3.7% |
| `merge_base_into_branch` | 44 | 10 | 0 | 22.7% |
| `list_prs` | 39 | 0 | 0 | 0% |
| `delegate` | 31 | 1 | 0 | 3.2% |
| `search_remote_code` | 25 | 7 | 0 | 28% |
| `sync_branch` | 20 | 12 | 0 | 60% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `delegate_readonly_large` | 15 | 0 | 0 | 0% |
| `delegate_readonly` | 13 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 11 | 2 | 0 | 18.2% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `reload_environment` | 6 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 9,709 | 74% |
| `edit` | 1,604 | 12.2% |
| `search` | 923 | 7% |
| `open` | 505 | 3.8% |
| `verify` | 377 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 242 | 54.1% |
| `japanese` | 181 | 40.5% |
| `invariant-shape` | 10 | 2.2% |
| `web-search` | 5 | 1.1% |
| `vector-design` | 3 | 0.7% |
| `reference-repos` | 2 | 0.4% |
| `visual-design` | 2 | 0.4% |
| `atomaton-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |

## Last 30 days

1,167 sessions.

**Ran to an end without a report:** 332 of 1,128 sessions whose last run the core recorded as `completed` — 29.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,272,943,200 tokens** over 1,155 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 1,154 of 1,155 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,122,585 | 4,222,892 | 11,979,849 | 35,882,108 | 2,272,943,200 |
| messages per session | 108 | 245 | 355 | 598 | 147,776 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 428 | 36.7% |
| `engineer` | 396 | 33.9% |
| `atomaton` | 317 | 27.2% |
| `architect` | 18 | 1.5% |
| `designer` | 8 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 28,910 | 651 | 431 | 2.3% |
| `read` | 17,950 | 151 | 17 | 0.8% |
| `grep` | 8,855 | 106 | 19 | 1.2% |
| `edit` | 5,194 | 127 | 1 | 2.4% |
| `fetch` | 1,334 | 96 | 1 | 7.2% |
| `load_skill` | 1,282 | 1 | 1 | 0.1% |
| `get_check_runs` | 1,043 | 39 | 0 | 3.7% |
| `get_issue_comments` | 1,025 | 1 | 2 | 0.1% |
| `get_pr` | 1,017 | 6 | 3 | 0.6% |
| `check_merge_readiness` | 867 | 10 | 0 | 1.2% |
| `get_issue` | 851 | 1 | 2 | 0.1% |
| `commit_and_push` | 790 | 59 | 1 | 7.5% |
| `write` | 671 | 10 | 0 | 1.5% |
| `list` | 592 | 4 | 0 | 0.7% |
| `get_branch` | 583 | 4 | 0 | 0.7% |
| `create_pr` | 558 | 64 | 1 | 11.5% |
| `glob` | 527 | 0 | 1 | 0% |
| `get_pr_diff` | 517 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 459 | 1 | 0 | 0.2% |
| `request_close_issue` | 393 | 4 | 0 | 1% |
| `merge_pr` | 346 | 2 | 0 | 0.6% |
| `search_issues` | 274 | 1 | 0 | 0.4% |
| `search_code` | 267 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 225 | 20 | 0 | 8.9% |
| `create_sub_issue` | 173 | 5 | 1 | 2.9% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 121 | 0 | 4 | 0% |
| `search_remote_code` | 112 | 33 | 0 | 29.5% |
| `launch_sub_agent` | 104 | 2 | 0 | 1.9% |
| `merge_base_into_branch` | 95 | 12 | 0 | 12.6% |
| `delegate` | 63 | 2 | 0 | 3.2% |
| `delegate_readonly` | 61 | 0 | 0 | 0% |
| `create_root_issue` | 48 | 1 | 0 | 2.1% |
| `sync_branch` | 44 | 19 | 0 | 43.2% |
| `delegate_large` | 34 | 3 | 0 | 8.8% |
| `list_issues` | 31 | 2 | 0 | 6.5% |
| `delegate_readonly_large` | 29 | 0 | 0 | 0% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 21,104 | 73% |
| `edit` | 3,033 | 10.5% |
| `search` | 2,559 | 8.9% |
| `open` | 1,192 | 4.1% |
| `verify` | 1,022 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 683 | 53.3% |
| `japanese` | 531 | 41.4% |
| `invariant-shape` | 16 | 1.2% |
| `project/conventions` | 16 | 1.2% |
| `web-search` | 15 | 1.2% |
| `vector-design` | 4 | 0.3% |
| `environment` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `reference-repos` | 2 | 0.2% |
| `research/web-search` | 2 | 0.2% |
| `writing/japanese` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

1,467 sessions.

**Ran to an end without a report:** 387 of 1,415 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,383,878,217 tokens** over 1,545 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,542 of 1,545 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,178,987 | 4,853,084 | 17,629,142 | 73,718,100 | 3,383,878,217 |
| messages per session | 111 | 266 | 450 | 731 | 199,250 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 552 | 37.6% |
| `engineer` | 493 | 33.6% |
| `atomaton` | 395 | 26.9% |
| `architect` | 19 | 1.3% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,181 | 819 | 552 | 2.2% |
| `read` | 24,091 | 183 | 17 | 0.8% |
| `grep` | 13,629 | 218 | 39 | 1.6% |
| `edit` | 7,354 | 162 | 1 | 2.2% |
| `fetch` | 2,376 | 194 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,382 | 52 | 0 | 3.8% |
| `get_issue_comments` | 1,378 | 1 | 12 | 0.1% |
| `get_pr` | 1,366 | 15 | 3 | 1.1% |
| `load_skill` | 1,363 | 10 | 1 | 0.7% |
| `get_issue` | 1,211 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,074 | 10 | 0 | 0.9% |
| `commit_and_push` | 986 | 68 | 1 | 6.9% |
| `list` | 954 | 9 | 0 | 0.9% |
| `write` | 870 | 12 | 0 | 1.4% |
| `glob` | 845 | 1 | 2 | 0.1% |
| `get_branch` | 788 | 4 | 0 | 0.5% |
| `create_pr` | 728 | 119 | 1 | 16.3% |
| `get_pr_diff` | 656 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `request_close_issue` | 495 | 5 | 0 | 1% |
| `merge_pr` | 411 | 2 | 0 | 0.5% |
| `search_issues` | 405 | 1 | 3 | 0.2% |
| `search_code` | 319 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 225 | 20 | 0 | 8.9% |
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
| `create_root_issue` | 81 | 2 | 0 | 2.5% |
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
| `reload_environment` | 7 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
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
| `other` | 27,713 | 74.5% |
| `edit` | 3,665 | 9.9% |
| `search` | 3,086 | 8.3% |
| `open` | 1,455 | 3.9% |
| `verify` | 1,262 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 683 | 43.4% |
| `japanese` | 531 | 33.8% |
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

1,582 sessions.

**Ran to an end without a report:** 387 of 1,415 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 115 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,383,878,217 tokens** over 1,545 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,542 of 1,545 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,178,987 | 4,853,084 | 17,629,142 | 73,718,100 | 3,383,878,217 |
| messages per session | 105 | 258 | 445 | 731 | 199,732 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 574 | 36.3% |
| `reviewer` | 561 | 35.5% |
| `atomaton` | 419 | 26.5% |
| `architect` | 19 | 1.2% |
| `designer` | 8 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,181 | 819 | 552 | 2.2% |
| `read` | 24,091 | 183 | 17 | 0.8% |
| `grep` | 13,629 | 218 | 39 | 1.6% |
| `edit` | 7,354 | 162 | 1 | 2.2% |
| `fetch` | 2,376 | 194 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,382 | 52 | 0 | 3.8% |
| `get_issue_comments` | 1,378 | 1 | 12 | 0.1% |
| `get_pr` | 1,366 | 15 | 3 | 1.1% |
| `load_skill` | 1,363 | 10 | 1 | 0.7% |
| `get_issue` | 1,211 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,074 | 10 | 0 | 0.9% |
| `commit_and_push` | 986 | 68 | 1 | 6.9% |
| `list` | 954 | 9 | 0 | 0.9% |
| `write` | 870 | 12 | 0 | 1.4% |
| `glob` | 845 | 1 | 2 | 0.1% |
| `get_branch` | 788 | 4 | 0 | 0.5% |
| `create_pr` | 728 | 119 | 1 | 16.3% |
| `get_pr_diff` | 656 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `request_close_issue` | 495 | 5 | 0 | 1% |
| `merge_pr` | 411 | 2 | 0 | 0.5% |
| `search_issues` | 405 | 1 | 3 | 0.2% |
| `search_code` | 319 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 225 | 20 | 0 | 8.9% |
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
| `create_root_issue` | 81 | 2 | 0 | 2.5% |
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
| `reload_environment` | 7 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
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
| `other` | 27,713 | 74.5% |
| `edit` | 3,665 | 9.9% |
| `search` | 3,086 | 8.3% |
| `open` | 1,455 | 3.9% |
| `verify` | 1,262 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 683 | 43.4% |
| `japanese` | 531 | 33.8% |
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
| 2026-12-16 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-16 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-16 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
