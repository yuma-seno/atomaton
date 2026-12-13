# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-13.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,030 | 2.9% | 165 | 5,108 | 14 | 11.2 |
| Last 30 days | 2,170 | 5.4% | 188 | 5,108 | 13 | 12.2 |
| Last year | 2,907 | 5.8% | 213 | 10,246 | 14 | 13.8 |
| All time | 2,907 | 5.8% | 213 | 10,246 | 14 | 13.8 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,738 |
| `failed` | 133 |
| `stopped` | 33 |
| `context_limit` | 3 |

## Last 7 days

447 sessions.

**Ran to an end without a report:** 136 of 425 sessions whose last run the core recorded as `completed` — 32%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,026,886,677 tokens** over 443 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.3% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,244,771 | 4,596,674 | 27,870,484 | 35,882,108 | 1,026,886,677 |
| messages per session | 117 | 256 | 337 | 523 | 60,964 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 157 | 35.1% |
| `reviewer` | 151 | 33.8% |
| `atomaton` | 133 | 29.8% |
| `architect` | 5 | 1.1% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,598 | 275 | 161 | 2.2% |
| `read` | 7,421 | 49 | 5 | 0.7% |
| `grep` | 3,681 | 39 | 5 | 1.1% |
| `edit` | 2,005 | 52 | 0 | 2.6% |
| `fetch` | 493 | 49 | 1 | 9.9% |
| `load_skill` | 469 | 0 | 0 | 0% |
| `get_issue_comments` | 416 | 0 | 0 | 0% |
| `get_check_runs` | 408 | 19 | 0 | 4.7% |
| `get_pr` | 406 | 3 | 0 | 0.7% |
| `check_merge_readiness` | 345 | 6 | 0 | 1.7% |
| `get_issue` | 304 | 0 | 0 | 0% |
| `commit_and_push` | 303 | 21 | 0 | 6.9% |
| `get_pr_diff` | 228 | 0 | 0 | 0% |
| `write` | 225 | 4 | 0 | 1.8% |
| `get_branch` | 215 | 4 | 0 | 1.9% |
| `create_pr` | 187 | 10 | 0 | 5.3% |
| `get_pr_reviews` | 179 | 0 | 0 | 0% |
| `glob` | 142 | 0 | 1 | 0% |
| `request_close_issue` | 137 | 2 | 0 | 1.5% |
| `merge_pr` | 135 | 2 | 0 | 1.5% |
| `list` | 118 | 1 | 0 | 0.8% |
| `update_pr` | 115 | 9 | 0 | 7.8% |
| `search_code` | 104 | 0 | 0 | 0% |
| `list_pr_review_comments` | 103 | 0 | 0 | 0% |
| `search_issues` | 95 | 0 | 0 | 0% |
| `create_sub_issue` | 61 | 2 | 0 | 3.3% |
| `list_prs` | 30 | 0 | 0 | 0% |
| `search_remote_code` | 29 | 5 | 0 | 17.2% |
| `delegate` | 28 | 1 | 0 | 3.6% |
| `launch_sub_agent` | 28 | 0 | 0 | 0% |
| `merge_base_into_branch` | 28 | 2 | 0 | 7.1% |
| `delegate_large` | 15 | 1 | 0 | 6.7% |
| `sync_branch` | 11 | 7 | 0 | 63.6% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `publish_draft` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 9,098 | 72.2% |
| `edit` | 1,304 | 10.4% |
| `search` | 1,188 | 9.4% |
| `open` | 566 | 4.5% |
| `verify` | 442 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 254 | 54.2% |
| `japanese` | 198 | 42.2% |
| `invariant-shape` | 8 | 1.7% |
| `web-search` | 5 | 1.1% |
| `atomaton-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

961 sessions.

**Ran to an end without a report:** 284 of 924 sessions whose last run the core recorded as `completed` — 30.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,018,188,151 tokens** over 940 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 938 of 940 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,239,058 | 4,610,700 | 16,096,532 | 35,882,108 | 2,018,188,151 |
| messages per session | 114 | 251 | 394 | 598 | 128,962 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 361 | 37.6% |
| `engineer` | 313 | 32.6% |
| `atomaton` | 277 | 28.8% |
| `architect` | 8 | 0.8% |
| `designer` | 2 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 24,569 | 532 | 363 | 2.2% |
| `read` | 16,476 | 129 | 14 | 0.8% |
| `grep` | 8,481 | 93 | 22 | 1.1% |
| `edit` | 4,642 | 116 | 0 | 2.5% |
| `fetch` | 1,269 | 116 | 1 | 9.1% |
| `load_skill` | 1,148 | 0 | 0 | 0% |
| `get_check_runs` | 923 | 35 | 0 | 3.8% |
| `get_issue_comments` | 910 | 1 | 1 | 0.1% |
| `get_pr` | 898 | 4 | 2 | 0.4% |
| `check_merge_readiness` | 746 | 10 | 0 | 1.3% |
| `get_issue` | 735 | 1 | 2 | 0.1% |
| `commit_and_push` | 641 | 42 | 0 | 6.6% |
| `list` | 581 | 4 | 0 | 0.7% |
| `get_branch` | 521 | 4 | 0 | 0.8% |
| `glob` | 506 | 0 | 1 | 0% |
| `write` | 492 | 8 | 0 | 1.6% |
| `create_pr` | 445 | 44 | 0 | 9.9% |
| `get_pr_diff` | 437 | 0 | 0 | 0% |
| `get_pr_reviews` | 417 | 0 | 0 | 0% |
| `request_close_issue` | 318 | 4 | 0 | 1.3% |
| `merge_pr` | 299 | 2 | 0 | 0.7% |
| `search_issues` | 252 | 0 | 0 | 0% |
| `search_code` | 246 | 0 | 2 | 0% |
| `list_pr_review_comments` | 237 | 0 | 0 | 0% |
| `update_pr` | 172 | 13 | 0 | 7.6% |
| `create_sub_issue` | 125 | 5 | 0 | 4% |
| `list_prs` | 112 | 0 | 4 | 0% |
| `search_remote_code` | 108 | 32 | 0 | 29.6% |
| `merge_base_into_branch` | 72 | 4 | 0 | 5.6% |
| `launch_sub_agent` | 69 | 0 | 0 | 0% |
| `delegate_readonly` | 52 | 0 | 0 | 0% |
| `delegate` | 50 | 2 | 0 | 4% |
| `create_root_issue` | 45 | 1 | 0 | 2.2% |
| `sync_branch` | 32 | 11 | 0 | 34.4% |
| `delegate_large` | 28 | 2 | 0 | 7.1% |
| `list_issues` | 28 | 2 | 0 | 7.1% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 17 | 0 | 0 | 0% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
| `publish_draft` | 10 | 5 | 0 | 50% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 17,902 | 72.9% |
| `edit` | 2,386 | 9.7% |
| `search` | 2,317 | 9.4% |
| `open` | 1,015 | 4.1% |
| `verify` | 949 | 3.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 596 | 51.9% |
| `japanese` | 474 | 41.3% |
| `project/conventions` | 26 | 2.3% |
| `writing/japanese` | 15 | 1.3% |
| `web-search` | 13 | 1.1% |
| `invariant-shape` | 11 | 1% |
| `pipeline-setup` | 3 | 0.3% |
| `research/web-search` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `visual-design` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |

## Last year

1,245 sessions.

**Ran to an end without a report:** 336 of 1,197 sessions whose last run the core recorded as `completed` — 28.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,056,581,534 tokens** over 1,306 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,304 of 1,306 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,259,162 | 5,062,615 | 20,635,167 | 73,718,100 | 3,056,581,534 |
| messages per session | 116 | 274 | 459 | 731 | 177,208 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 477 | 38.3% |
| `engineer` | 405 | 32.5% |
| `atomaton` | 353 | 28.4% |
| `architect` | 8 | 0.6% |
| `designer` | 2 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 32,320 | 692 | 477 | 2.1% |
| `read` | 22,199 | 157 | 14 | 0.7% |
| `grep` | 12,802 | 201 | 39 | 1.6% |
| `edit` | 6,741 | 151 | 0 | 2.2% |
| `fetch` | 2,174 | 181 | 1 | 8.3% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,246 | 47 | 0 | 3.8% |
| `get_issue_comments` | 1,241 | 1 | 11 | 0.1% |
| `get_pr` | 1,225 | 13 | 2 | 1.1% |
| `load_skill` | 1,205 | 9 | 0 | 0.7% |
| `get_issue` | 1,081 | 15 | 7 | 1.4% |
| `check_merge_readiness` | 940 | 10 | 0 | 1.1% |
| `list` | 915 | 9 | 0 | 1% |
| `commit_and_push` | 829 | 51 | 0 | 6.2% |
| `glob` | 789 | 1 | 2 | 0.1% |
| `get_branch` | 712 | 4 | 0 | 0.6% |
| `write` | 686 | 10 | 0 | 1.5% |
| `create_pr` | 610 | 99 | 0 | 16.2% |
| `get_pr_diff` | 569 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 491 | 0 | 0 | 0% |
| `request_close_issue` | 416 | 5 | 0 | 1.2% |
| `search_issues` | 377 | 0 | 3 | 0% |
| `merge_pr` | 362 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 294 | 0 | 0 | 0% |
| `search_code` | 293 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `update_pr` | 172 | 13 | 0 | 7.6% |
| `list_prs` | 171 | 0 | 4 | 0% |
| `search_remote_code` | 149 | 44 | 0 | 29.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_sub_issue` | 145 | 5 | 0 | 3.4% |
| `launch_sub_agent` | 94 | 2 | 0 | 2.1% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `delegate` | 78 | 2 | 0 | 2.6% |
| `create_root_issue` | 77 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 76 | 4 | 0 | 5.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 47 | 18 | 0 | 38.3% |
| `list_issues` | 44 | 2 | 0 | 4.5% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `publish_draft` | 19 | 5 | 0 | 26.3% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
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
| `other` | 24,056 | 74.4% |
| `edit` | 3,003 | 9.3% |
| `search` | 2,821 | 8.7% |
| `open` | 1,254 | 3.9% |
| `verify` | 1,186 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 596 | 42.1% |
| `japanese` | 474 | 33.5% |
| `project/conventions` | 241 | 17% |
| `writing/japanese` | 33 | 2.3% |
| `web-search` | 13 | 0.9% |
| `invariant-shape` | 11 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.7% |
| `research/web-search` | 10 | 0.7% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.1% |
| `visual-design` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |

## All time

1,345 sessions.

**Ran to an end without a report:** 336 of 1,197 sessions whose last run the core recorded as `completed` — 28.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 100 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,056,581,534 tokens** over 1,306 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,304 of 1,306 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,259,162 | 5,062,615 | 20,635,167 | 73,718,100 | 3,056,581,534 |
| messages per session | 110 | 266 | 458 | 731 | 177,646 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 486 | 36.1% |
| `engineer` | 472 | 35.1% |
| `atomaton` | 377 | 28% |
| `architect` | 8 | 0.6% |
| `designer` | 2 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 32,320 | 692 | 477 | 2.1% |
| `read` | 22,199 | 157 | 14 | 0.7% |
| `grep` | 12,802 | 201 | 39 | 1.6% |
| `edit` | 6,741 | 151 | 0 | 2.2% |
| `fetch` | 2,174 | 181 | 1 | 8.3% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,246 | 47 | 0 | 3.8% |
| `get_issue_comments` | 1,241 | 1 | 11 | 0.1% |
| `get_pr` | 1,225 | 13 | 2 | 1.1% |
| `load_skill` | 1,205 | 9 | 0 | 0.7% |
| `get_issue` | 1,081 | 15 | 7 | 1.4% |
| `check_merge_readiness` | 940 | 10 | 0 | 1.1% |
| `list` | 915 | 9 | 0 | 1% |
| `commit_and_push` | 829 | 51 | 0 | 6.2% |
| `glob` | 789 | 1 | 2 | 0.1% |
| `get_branch` | 712 | 4 | 0 | 0.6% |
| `write` | 686 | 10 | 0 | 1.5% |
| `create_pr` | 610 | 99 | 0 | 16.2% |
| `get_pr_diff` | 569 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 491 | 0 | 0 | 0% |
| `request_close_issue` | 416 | 5 | 0 | 1.2% |
| `search_issues` | 377 | 0 | 3 | 0% |
| `merge_pr` | 362 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 294 | 0 | 0 | 0% |
| `search_code` | 293 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `update_pr` | 172 | 13 | 0 | 7.6% |
| `list_prs` | 171 | 0 | 4 | 0% |
| `search_remote_code` | 149 | 44 | 0 | 29.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `create_sub_issue` | 145 | 5 | 0 | 3.4% |
| `launch_sub_agent` | 94 | 2 | 0 | 2.1% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `delegate` | 78 | 2 | 0 | 2.6% |
| `create_root_issue` | 77 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 76 | 4 | 0 | 5.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 47 | 18 | 0 | 38.3% |
| `list_issues` | 44 | 2 | 0 | 4.5% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `publish_draft` | 19 | 5 | 0 | 26.3% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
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
| `other` | 24,056 | 74.4% |
| `edit` | 3,003 | 9.3% |
| `search` | 2,821 | 8.7% |
| `open` | 1,254 | 3.9% |
| `verify` | 1,186 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 596 | 42.1% |
| `japanese` | 474 | 33.5% |
| `project/conventions` | 241 | 17% |
| `writing/japanese` | 33 | 2.3% |
| `web-search` | 13 | 0.9% |
| `invariant-shape` | 11 | 0.8% |
| `delivery/pipeline-setup` | 10 | 0.7% |
| `research/web-search` | 10 | 0.7% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.1% |
| `visual-design` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-13 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-13 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-13 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
