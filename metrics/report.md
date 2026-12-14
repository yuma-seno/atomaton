# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-14.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,072 | 3.6% | 160 | 5,108 | 14 | 11.1 |
| Last 30 days | 2,215 | 5.7% | 185 | 5,108 | 14 | 12.2 |
| Last year | 2,956 | 6% | 213 | 10,246 | 14 | 13.7 |
| All time | 2,956 | 6% | 213 | 10,246 | 14 | 13.7 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,778 |
| `failed` | 138 |
| `stopped` | 37 |
| `context_limit` | 3 |

## Last 7 days

468 sessions.

**Ran to an end without a report:** 145 of 443 sessions whose last run the core recorded as `completed` — 32.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,063,920,122 tokens** over 459 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.3% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,249,680 | 4,609,976 | 27,870,484 | 35,882,108 | 1,063,920,122 |
| messages per session | 120 | 256 | 337 | 523 | 64,018 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 171 | 36.5% |
| `reviewer` | 156 | 33.3% |
| `atomaton` | 133 | 28.4% |
| `architect` | 7 | 1.5% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,464 | 282 | 169 | 2.1% |
| `read` | 7,685 | 46 | 5 | 0.6% |
| `grep` | 3,773 | 41 | 5 | 1.1% |
| `edit` | 2,101 | 52 | 0 | 2.5% |
| `fetch` | 528 | 55 | 1 | 10.4% |
| `load_skill` | 488 | 0 | 0 | 0% |
| `get_issue_comments` | 443 | 0 | 0 | 0% |
| `get_check_runs` | 413 | 19 | 0 | 4.6% |
| `get_pr` | 412 | 3 | 0 | 0.7% |
| `check_merge_readiness` | 353 | 6 | 0 | 1.7% |
| `get_issue` | 334 | 0 | 0 | 0% |
| `commit_and_push` | 321 | 24 | 0 | 7.5% |
| `write` | 243 | 4 | 0 | 1.6% |
| `get_pr_diff` | 236 | 0 | 0 | 0% |
| `get_branch` | 220 | 4 | 0 | 1.8% |
| `create_pr` | 199 | 10 | 0 | 5% |
| `get_pr_reviews` | 185 | 0 | 0 | 0% |
| `glob` | 149 | 0 | 1 | 0% |
| `request_close_issue` | 139 | 2 | 0 | 1.4% |
| `merge_pr` | 138 | 2 | 0 | 1.4% |
| `list` | 125 | 1 | 0 | 0.8% |
| `update_pr` | 118 | 9 | 0 | 7.6% |
| `search_code` | 108 | 0 | 0 | 0% |
| `list_pr_review_comments` | 107 | 0 | 0 | 0% |
| `search_issues` | 101 | 0 | 0 | 0% |
| `create_sub_issue` | 70 | 2 | 0 | 2.9% |
| `launch_sub_agent` | 32 | 1 | 0 | 3.1% |
| `list_prs` | 32 | 0 | 0 | 0% |
| `delegate` | 29 | 1 | 0 | 3.4% |
| `search_remote_code` | 29 | 5 | 0 | 17.2% |
| `merge_base_into_branch` | 28 | 2 | 0 | 7.1% |
| `delegate_large` | 15 | 1 | 0 | 6.7% |
| `sync_branch` | 11 | 7 | 0 | 63.6% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `publish_draft` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 9,806 | 72.8% |
| `edit` | 1,378 | 10.2% |
| `search` | 1,234 | 9.2% |
| `open` | 602 | 4.5% |
| `verify` | 444 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 266 | 54.5% |
| `japanese` | 204 | 41.8% |
| `invariant-shape` | 9 | 1.8% |
| `web-search` | 5 | 1% |
| `atomaton-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

984 sessions.

**Ran to an end without a report:** 294 of 944 sessions whose last run the core recorded as `completed` — 31.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,052,188,017 tokens** over 955 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 954 of 955 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,241,599 | 4,609,976 | 16,096,532 | 35,882,108 | 2,052,188,017 |
| messages per session | 114 | 251 | 394 | 598 | 132,018 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 366 | 37.2% |
| `engineer` | 328 | 33.3% |
| `atomaton` | 278 | 28.3% |
| `architect` | 10 | 1% |
| `designer` | 2 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 25,461 | 541 | 373 | 2.1% |
| `read` | 16,723 | 128 | 14 | 0.8% |
| `grep` | 8,526 | 94 | 21 | 1.1% |
| `edit` | 4,746 | 116 | 0 | 2.4% |
| `fetch` | 1,309 | 122 | 1 | 9.3% |
| `load_skill` | 1,167 | 0 | 0 | 0% |
| `get_issue_comments` | 937 | 1 | 1 | 0.1% |
| `get_check_runs` | 928 | 35 | 0 | 3.8% |
| `get_pr` | 905 | 4 | 2 | 0.4% |
| `get_issue` | 764 | 1 | 2 | 0.1% |
| `check_merge_readiness` | 753 | 10 | 0 | 1.3% |
| `commit_and_push` | 660 | 45 | 0 | 6.8% |
| `list` | 586 | 4 | 0 | 0.7% |
| `get_branch` | 527 | 4 | 0 | 0.8% |
| `glob` | 511 | 0 | 1 | 0% |
| `write` | 510 | 8 | 0 | 1.6% |
| `create_pr` | 458 | 44 | 0 | 9.6% |
| `get_pr_diff` | 444 | 0 | 0 | 0% |
| `get_pr_reviews` | 422 | 0 | 0 | 0% |
| `request_close_issue` | 321 | 4 | 0 | 1.2% |
| `merge_pr` | 303 | 2 | 0 | 0.7% |
| `search_issues` | 258 | 0 | 0 | 0% |
| `search_code` | 250 | 0 | 2 | 0% |
| `list_pr_review_comments` | 241 | 0 | 0 | 0% |
| `update_pr` | 175 | 13 | 0 | 7.4% |
| `create_sub_issue` | 134 | 5 | 0 | 3.7% |
| `list_prs` | 113 | 0 | 4 | 0% |
| `search_remote_code` | 108 | 32 | 0 | 29.6% |
| `launch_sub_agent` | 73 | 1 | 0 | 1.4% |
| `merge_base_into_branch` | 72 | 4 | 0 | 5.6% |
| `delegate_readonly` | 52 | 0 | 0 | 0% |
| `delegate` | 51 | 2 | 0 | 3.9% |
| `create_root_issue` | 45 | 1 | 0 | 2.2% |
| `sync_branch` | 32 | 11 | 0 | 34.4% |
| `delegate_large` | 28 | 2 | 0 | 7.1% |
| `list_issues` | 28 | 2 | 0 | 7.1% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 17 | 0 | 0 | 0% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 18,620 | 73.1% |
| `edit` | 2,460 | 9.7% |
| `search` | 2,370 | 9.3% |
| `open` | 1,055 | 4.1% |
| `verify` | 956 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 610 | 52.3% |
| `japanese` | 480 | 41.1% |
| `project/conventions` | 25 | 2.1% |
| `writing/japanese` | 14 | 1.2% |
| `web-search` | 13 | 1.1% |
| `invariant-shape` | 12 | 1% |
| `pipeline-setup` | 3 | 0.3% |
| `research/web-search` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `visual-design` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |

## Last year

1,269 sessions.

**Ran to an end without a report:** 346 of 1,218 sessions whose last run the core recorded as `completed` — 28.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,099,809,276 tokens** over 1,325 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,323 of 1,325 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,261,614 | 5,062,615 | 20,635,167 | 73,718,100 | 3,099,809,276 |
| messages per session | 116 | 273 | 459 | 731 | 180,500 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 483 | 38.1% |
| `engineer` | 420 | 33.1% |
| `atomaton` | 354 | 27.9% |
| `architect` | 10 | 0.8% |
| `designer` | 2 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 33,212 | 701 | 487 | 2.1% |
| `read` | 22,510 | 157 | 14 | 0.7% |
| `grep` | 12,911 | 203 | 39 | 1.6% |
| `edit` | 6,845 | 151 | 0 | 2.2% |
| `fetch` | 2,214 | 187 | 1 | 8.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,270 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,253 | 47 | 0 | 3.8% |
| `get_pr` | 1,235 | 13 | 2 | 1.1% |
| `load_skill` | 1,226 | 9 | 0 | 0.7% |
| `get_issue` | 1,112 | 15 | 7 | 1.3% |
| `check_merge_readiness` | 949 | 10 | 0 | 1.1% |
| `list` | 922 | 9 | 0 | 1% |
| `commit_and_push` | 848 | 54 | 0 | 6.4% |
| `glob` | 796 | 1 | 2 | 0.1% |
| `get_branch` | 719 | 4 | 0 | 0.6% |
| `write` | 704 | 10 | 0 | 1.4% |
| `create_pr` | 623 | 99 | 0 | 15.9% |
| `get_pr_diff` | 578 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 498 | 0 | 0 | 0% |
| `request_close_issue` | 419 | 5 | 0 | 1.2% |
| `search_issues` | 383 | 0 | 3 | 0% |
| `merge_pr` | 366 | 2 | 0 | 0.5% |
| `list_pr_review_comments` | 299 | 0 | 0 | 0% |
| `search_code` | 297 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `update_pr` | 175 | 13 | 0 | 7.4% |
| `list_prs` | 173 | 0 | 4 | 0% |
| `create_sub_issue` | 154 | 5 | 0 | 3.2% |
| `search_remote_code` | 149 | 44 | 0 | 29.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 98 | 3 | 0 | 3.1% |
| `delegate` | 79 | 2 | 0 | 2.5% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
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
| `publish_draft` | 22 | 5 | 0 | 22.7% |
| `render` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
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
| `reload_environment` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 24,774 | 74.6% |
| `edit` | 3,077 | 9.3% |
| `search` | 2,874 | 8.7% |
| `open` | 1,294 | 3.9% |
| `verify` | 1,193 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 610 | 42.5% |
| `japanese` | 480 | 33.4% |
| `project/conventions` | 241 | 16.8% |
| `writing/japanese` | 33 | 2.3% |
| `web-search` | 13 | 0.9% |
| `invariant-shape` | 12 | 0.8% |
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

1,371 sessions.

**Ran to an end without a report:** 346 of 1,218 sessions whose last run the core recorded as `completed` — 28.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 102 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,099,809,276 tokens** over 1,325 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,323 of 1,325 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,261,614 | 5,062,615 | 20,635,167 | 73,718,100 | 3,099,809,276 |
| messages per session | 110 | 264 | 458 | 731 | 180,944 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 492 | 35.9% |
| `engineer` | 489 | 35.7% |
| `atomaton` | 378 | 27.6% |
| `architect` | 10 | 0.7% |
| `designer` | 2 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 33,212 | 701 | 487 | 2.1% |
| `read` | 22,510 | 157 | 14 | 0.7% |
| `grep` | 12,911 | 203 | 39 | 1.6% |
| `edit` | 6,845 | 151 | 0 | 2.2% |
| `fetch` | 2,214 | 187 | 1 | 8.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,270 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,253 | 47 | 0 | 3.8% |
| `get_pr` | 1,235 | 13 | 2 | 1.1% |
| `load_skill` | 1,226 | 9 | 0 | 0.7% |
| `get_issue` | 1,112 | 15 | 7 | 1.3% |
| `check_merge_readiness` | 949 | 10 | 0 | 1.1% |
| `list` | 922 | 9 | 0 | 1% |
| `commit_and_push` | 848 | 54 | 0 | 6.4% |
| `glob` | 796 | 1 | 2 | 0.1% |
| `get_branch` | 719 | 4 | 0 | 0.6% |
| `write` | 704 | 10 | 0 | 1.4% |
| `create_pr` | 623 | 99 | 0 | 15.9% |
| `get_pr_diff` | 578 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 498 | 0 | 0 | 0% |
| `request_close_issue` | 419 | 5 | 0 | 1.2% |
| `search_issues` | 383 | 0 | 3 | 0% |
| `merge_pr` | 366 | 2 | 0 | 0.5% |
| `list_pr_review_comments` | 299 | 0 | 0 | 0% |
| `search_code` | 297 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `update_pr` | 175 | 13 | 0 | 7.4% |
| `list_prs` | 173 | 0 | 4 | 0% |
| `create_sub_issue` | 154 | 5 | 0 | 3.2% |
| `search_remote_code` | 149 | 44 | 0 | 29.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 98 | 3 | 0 | 3.1% |
| `delegate` | 79 | 2 | 0 | 2.5% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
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
| `publish_draft` | 22 | 5 | 0 | 22.7% |
| `render` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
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
| `reload_environment` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 24,774 | 74.6% |
| `edit` | 3,077 | 9.3% |
| `search` | 2,874 | 8.7% |
| `open` | 1,294 | 3.9% |
| `verify` | 1,193 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 610 | 42.5% |
| `japanese` | 480 | 33.4% |
| `project/conventions` | 241 | 16.8% |
| `writing/japanese` | 33 | 2.3% |
| `web-search` | 13 | 0.9% |
| `invariant-shape` | 12 | 0.8% |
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
| 2026-12-14 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-14 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-14 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `gh-actions-surface`
- `reference-repos`
- `secrets-in-a-check`
