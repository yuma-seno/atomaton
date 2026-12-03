# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-03.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 711 | 5.9% | 215 | 4,475 | 14 | 12.4 |
| Last 30 days | 1,097 | 8.3% | 240 | 6,099 | 13 | 14.8 |
| Last year | 1,556 | 7.5% | 246 | 10,246 | 14 | 15.6 |
| All time | 1,556 | 7.5% | 246 | 10,246 | 14 | 15.6 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,439 |
| `failed` | 103 |
| `stopped` | 12 |
| `context_limit` | 2 |

## Last 7 days

350 sessions.

**Ran to an end without a report:** 101 of 344 sessions whose last run the core recorded as `completed` — 29.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**590,326,932 tokens** over 316 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.3% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,239,058 | 4,154,222 | 8,883,240 | 12,578,255 | 590,326,932 |
| messages per session | 106 | 236 | 340 | 395 | 44,101 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 139 | 39.7% |
| `engineer` | 110 | 31.4% |
| `atomaton` | 100 | 28.6% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,953 | 181 | 134 | 2.3% |
| `read` | 5,749 | 51 | 6 | 0.9% |
| `grep` | 2,957 | 50 | 9 | 1.7% |
| `edit` | 1,771 | 39 | 0 | 2.2% |
| `fetch` | 565 | 29 | 0 | 5.1% |
| `load_skill` | 473 | 0 | 0 | 0% |
| `list` | 356 | 3 | 0 | 0.8% |
| `get_issue_comments` | 339 | 1 | 1 | 0.3% |
| `get_check_runs` | 332 | 13 | 0 | 3.9% |
| `get_pr` | 318 | 1 | 2 | 0.3% |
| `get_issue` | 303 | 1 | 0 | 0.3% |
| `glob` | 255 | 0 | 0 | 0% |
| `check_merge_readiness` | 246 | 1 | 0 | 0.4% |
| `commit_and_push` | 228 | 16 | 0 | 7% |
| `write` | 215 | 4 | 0 | 1.9% |
| `get_branch` | 195 | 0 | 0 | 0% |
| `create_pr` | 181 | 25 | 0 | 13.8% |
| `get_pr_reviews` | 156 | 0 | 0 | 0% |
| `search_issues` | 124 | 0 | 0 | 0% |
| `get_pr_diff` | 121 | 0 | 0 | 0% |
| `request_close_issue` | 116 | 1 | 0 | 0.9% |
| `merge_pr` | 102 | 0 | 0 | 0% |
| `search_code` | 96 | 0 | 1 | 0% |
| `list_pr_review_comments` | 89 | 0 | 0 | 0% |
| `search_remote_code` | 59 | 21 | 0 | 35.6% |
| `list_prs` | 48 | 0 | 4 | 0% |
| `create_sub_issue` | 41 | 2 | 0 | 4.9% |
| `delegate_readonly` | 34 | 0 | 0 | 0% |
| `create_root_issue` | 26 | 1 | 0 | 3.8% |
| `launch_sub_agent` | 25 | 0 | 0 | 0% |
| `update_pr` | 22 | 1 | 0 | 4.5% |
| `merge_base_into_branch` | 21 | 2 | 0 | 9.5% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 16 | 1 | 0 | 6.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `list_issues` | 13 | 1 | 0 | 7.7% |
| `delegate_large` | 11 | 1 | 0 | 9.1% |
| `sync_branch` | 9 | 2 | 0 | 22.2% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,048 | 76% |
| `edit` | 755 | 9.5% |
| `search` | 655 | 8.2% |
| `open` | 272 | 3.4% |
| `verify` | 223 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 249 | 52.6% |
| `japanese` | 208 | 44% |
| `web-search` | 7 | 1.5% |
| `pipeline-setup` | 3 | 0.6% |
| `invariant-shape` | 2 | 0.4% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

481 sessions.

**Ran to an end without a report:** 121 of 468 sessions whose last run the core recorded as `completed` — 25.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,066,758,768 tokens** over 482 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 480 of 482 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,266,684 | 5,062,615 | 13,863,651 | 29,805,044 | 1,066,758,768 |
| messages per session | 112 | 262 | 395 | 439 | 66,243 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 193 | 40.1% |
| `engineer` | 162 | 33.7% |
| `atomaton` | 124 | 25.8% |
| `architect` | 1 | 0.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,202 | 276 | 193 | 2.3% |
| `read` | 8,251 | 63 | 6 | 0.8% |
| `grep` | 5,116 | 91 | 22 | 1.8% |
| `edit` | 2,493 | 53 | 0 | 2.1% |
| `fetch` | 1,191 | 88 | 0 | 7.4% |
| `load_skill` | 574 | 7 | 0 | 1.2% |
| `list` | 509 | 5 | 0 | 1% |
| `get_check_runs` | 471 | 16 | 0 | 3.4% |
| `get_pr` | 463 | 1 | 2 | 0.2% |
| `get_issue_comments` | 450 | 1 | 1 | 0.2% |
| `glob` | 407 | 0 | 0 | 0% |
| `get_issue` | 397 | 2 | 0 | 0.5% |
| `check_merge_readiness` | 339 | 1 | 0 | 0.3% |
| `commit_and_push` | 325 | 18 | 0 | 5.5% |
| `write` | 307 | 5 | 0 | 1.6% |
| `create_pr` | 263 | 52 | 0 | 19.8% |
| `get_branch` | 263 | 0 | 0 | 0% |
| `get_pr_reviews` | 211 | 0 | 0 | 0% |
| `get_pr_diff` | 173 | 0 | 0 | 0% |
| `request_close_issue` | 165 | 1 | 0 | 0.6% |
| `search_issues` | 150 | 0 | 0 | 0% |
| `merge_pr` | 136 | 0 | 0 | 0% |
| `list_pr_review_comments` | 128 | 0 | 0 | 0% |
| `search_code` | 124 | 0 | 1 | 0% |
| `search_remote_code` | 84 | 32 | 0 | 38.1% |
| `list_prs` | 72 | 0 | 4 | 0% |
| `create_sub_issue` | 59 | 2 | 0 | 3.4% |
| `delegate_readonly` | 42 | 0 | 0 | 0% |
| `create_root_issue` | 39 | 1 | 0 | 2.6% |
| `launch_sub_agent` | 38 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 36 | 1 | 0 | 2.8% |
| `delegate` | 25 | 1 | 0 | 4% |
| `merge_base_into_branch` | 24 | 2 | 0 | 8.3% |
| `update_pr` | 22 | 1 | 0 | 4.5% |
| `render` | 21 | 0 | 0 | 0% |
| `list_issues` | 17 | 1 | 0 | 5.9% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `publish_draft` | 15 | 5 | 0 | 33.3% |
| `sync_branch` | 14 | 6 | 0 | 42.9% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 9,667 | 79.2% |
| `edit` | 1,103 | 9% |
| `search` | 794 | 6.5% |
| `open` | 392 | 3.2% |
| `verify` | 246 | 2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 251 | 41.1% |
| `japanese` | 208 | 34.1% |
| `project/conventions` | 86 | 14.1% |
| `writing/japanese` | 33 | 5.4% |
| `research/web-search` | 7 | 1.1% |
| `web-search` | 7 | 1.1% |
| `delivery/pipeline-setup` | 3 | 0.5% |
| `docs/customer-doc` | 3 | 0.5% |
| `pipeline-setup` | 3 | 0.5% |
| `engineering/secrets-in-a-check` | 2 | 0.3% |
| `invariant-shape` | 2 | 0.3% |
| `engineering/environment` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last year

675 sessions.

**Ran to an end without a report:** 163 of 656 sessions whose last run the core recorded as `completed` — 24.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,728,454,309 tokens** over 727 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 725 of 727 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,260,399 | 5,246,133 | 17,629,142 | 73,718,100 | 1,728,454,309 |
| messages per session | 113 | 279 | 528 | 731 | 97,864 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 275 | 40.7% |
| `engineer` | 218 | 32.3% |
| `atomaton` | 180 | 26.7% |
| `architect` | 1 | 0.1% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 16,550 | 353 | 257 | 2.1% |
| `read` | 12,283 | 85 | 6 | 0.7% |
| `grep` | 7,953 | 162 | 29 | 2% |
| `edit` | 4,015 | 77 | 0 | 1.9% |
| `fetch` | 1,636 | 128 | 0 | 7.8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 748 | 8 | 0 | 1.1% |
| `get_issue_comments` | 701 | 1 | 11 | 0.1% |
| `get_check_runs` | 687 | 26 | 0 | 3.8% |
| `get_pr` | 684 | 10 | 2 | 1.5% |
| `get_issue` | 670 | 15 | 5 | 2.2% |
| `glob` | 588 | 1 | 1 | 0.2% |
| `load_skill` | 576 | 9 | 0 | 1.6% |
| `check_merge_readiness` | 469 | 1 | 0 | 0.2% |
| `commit_and_push` | 437 | 26 | 0 | 5.9% |
| `write` | 420 | 6 | 0 | 1.4% |
| `get_branch` | 408 | 0 | 0 | 0% |
| `create_pr` | 365 | 84 | 0 | 23% |
| `get_pr_diff` | 265 | 3 | 0 | 1.1% |
| `search_issues` | 258 | 0 | 3 | 0% |
| `get_pr_reviews` | 249 | 0 | 0 | 0% |
| `request_close_issue` | 229 | 2 | 0 | 0.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 174 | 0 | 0 | 0% |
| `list_pr_review_comments` | 158 | 0 | 0 | 0% |
| `search_code` | 148 | 0 | 1 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 116 | 0 | 4 | 0% |
| `search_remote_code` | 107 | 38 | 0 | 35.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 64 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `create_sub_issue` | 63 | 2 | 0 | 3.2% |
| `create_root_issue` | 62 | 2 | 0 | 3.2% |
| `launch_sub_agent` | 51 | 2 | 0 | 3.9% |
| `delegate` | 45 | 1 | 0 | 2.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `list_issues` | 30 | 1 | 0 | 3.3% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `merge_base_into_branch` | 26 | 2 | 0 | 7.7% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `update_pr` | 22 | 1 | 0 | 4.5% |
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
| `other` | 12,915 | 78% |
| `edit` | 1,428 | 8.6% |
| `search` | 1,192 | 7.2% |
| `open` | 545 | 3.3% |
| `verify` | 470 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 251 | 31.9% |
| `project/conventions` | 241 | 30.7% |
| `japanese` | 208 | 26.5% |
| `writing/japanese` | 33 | 4.2% |
| `delivery/pipeline-setup` | 10 | 1.3% |
| `research/web-search` | 10 | 1.3% |
| `engineering/environment` | 7 | 0.9% |
| `web-search` | 7 | 0.9% |
| `engineering/secrets-in-a-check` | 6 | 0.8% |
| `docs/customer-doc` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `invariant-shape` | 2 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

708 sessions.

**Ran to an end without a report:** 163 of 656 sessions whose last run the core recorded as `completed` — 24.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 33 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,728,454,309 tokens** over 727 runs that reported them, **98.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 725 of 727 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,260,399 | 5,246,133 | 17,629,142 | 73,718,100 | 1,728,454,309 |
| messages per session | 109 | 276 | 482 | 731 | 98,038 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 282 | 39.8% |
| `engineer` | 238 | 33.6% |
| `atomaton` | 186 | 26.3% |
| `architect` | 1 | 0.1% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 16,550 | 353 | 257 | 2.1% |
| `read` | 12,283 | 85 | 6 | 0.7% |
| `grep` | 7,953 | 162 | 29 | 2% |
| `edit` | 4,015 | 77 | 0 | 1.9% |
| `fetch` | 1,636 | 128 | 0 | 7.8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `list` | 748 | 8 | 0 | 1.1% |
| `get_issue_comments` | 701 | 1 | 11 | 0.1% |
| `get_check_runs` | 687 | 26 | 0 | 3.8% |
| `get_pr` | 684 | 10 | 2 | 1.5% |
| `get_issue` | 670 | 15 | 5 | 2.2% |
| `glob` | 588 | 1 | 1 | 0.2% |
| `load_skill` | 576 | 9 | 0 | 1.6% |
| `check_merge_readiness` | 469 | 1 | 0 | 0.2% |
| `commit_and_push` | 437 | 26 | 0 | 5.9% |
| `write` | 420 | 6 | 0 | 1.4% |
| `get_branch` | 408 | 0 | 0 | 0% |
| `create_pr` | 365 | 84 | 0 | 23% |
| `get_pr_diff` | 265 | 3 | 0 | 1.1% |
| `search_issues` | 258 | 0 | 3 | 0% |
| `get_pr_reviews` | 249 | 0 | 0 | 0% |
| `request_close_issue` | 229 | 2 | 0 | 0.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `merge_pr` | 174 | 0 | 0 | 0% |
| `list_pr_review_comments` | 158 | 0 | 0 | 0% |
| `search_code` | 148 | 0 | 1 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 116 | 0 | 4 | 0% |
| `search_remote_code` | 107 | 38 | 0 | 35.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_readonly` | 64 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `create_sub_issue` | 63 | 2 | 0 | 3.2% |
| `create_root_issue` | 62 | 2 | 0 | 3.2% |
| `launch_sub_agent` | 51 | 2 | 0 | 3.9% |
| `delegate` | 45 | 1 | 0 | 2.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `list_issues` | 30 | 1 | 0 | 3.3% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `merge_base_into_branch` | 26 | 2 | 0 | 7.7% |
| `sync_branch` | 25 | 9 | 0 | 36% |
| `update_pr` | 22 | 1 | 0 | 4.5% |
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
| `other` | 12,915 | 78% |
| `edit` | 1,428 | 8.6% |
| `search` | 1,192 | 7.2% |
| `open` | 545 | 3.3% |
| `verify` | 470 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 251 | 31.9% |
| `project/conventions` | 241 | 30.7% |
| `japanese` | 208 | 26.5% |
| `writing/japanese` | 33 | 4.2% |
| `delivery/pipeline-setup` | 10 | 1.3% |
| `research/web-search` | 10 | 1.3% |
| `engineering/environment` | 7 | 0.9% |
| `web-search` | 7 | 0.9% |
| `engineering/secrets-in-a-check` | 6 | 0.8% |
| `docs/customer-doc` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `invariant-shape` | 2 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-03 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-03 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
