# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-11.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 844 | 4.4% | 177 | 5,108 | 14 | 12.1 |
| Last 30 days | 1,907 | 7% | 208 | 5,108 | 14 | 13.0 |
| Last year | 2,577 | 6.5% | 230 | 10,246 | 14 | 14.2 |
| All time | 2,577 | 6.5% | 230 | 10,246 | 14 | 14.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,410 |
| `failed` | 132 |
| `stopped` | 32 |
| `context_limit` | 3 |

## Last 7 days

379 sessions.

**Ran to an end without a report:** 118 of 357 sessions whose last run the core recorded as `completed` — 33.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**842,980,934 tokens** over 370 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,288,673 | 4,970,453 | 21,326,450 | 35,882,108 | 842,980,934 |
| messages per session | 116 | 252 | 337 | 403 | 50,962 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 132 | 34.8% |
| `engineer` | 131 | 34.6% |
| `atomaton` | 112 | 29.6% |
| `architect` | 4 | 1.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,910 | 204 | 132 | 2.1% |
| `read` | 6,666 | 46 | 2 | 0.7% |
| `grep` | 3,212 | 23 | 7 | 0.7% |
| `edit` | 1,768 | 47 | 0 | 2.7% |
| `load_skill` | 440 | 0 | 0 | 0% |
| `get_check_runs` | 373 | 18 | 0 | 4.8% |
| `get_pr` | 343 | 0 | 0 | 0% |
| `get_issue_comments` | 331 | 0 | 0 | 0% |
| `fetch` | 304 | 20 | 0 | 6.6% |
| `check_merge_readiness` | 296 | 5 | 0 | 1.7% |
| `commit_and_push` | 261 | 17 | 0 | 6.5% |
| `get_issue` | 260 | 0 | 0 | 0% |
| `get_pr_diff` | 204 | 0 | 0 | 0% |
| `get_branch` | 193 | 4 | 0 | 2.1% |
| `write` | 179 | 3 | 0 | 1.7% |
| `create_pr` | 168 | 13 | 0 | 7.7% |
| `get_pr_reviews` | 162 | 0 | 0 | 0% |
| `glob` | 121 | 0 | 1 | 0% |
| `merge_pr` | 120 | 2 | 0 | 1.7% |
| `request_close_issue` | 120 | 2 | 0 | 1.7% |
| `list` | 117 | 0 | 0 | 0% |
| `update_pr` | 94 | 9 | 0 | 9.6% |
| `list_pr_review_comments` | 89 | 0 | 0 | 0% |
| `search_issues` | 87 | 0 | 0 | 0% |
| `search_code` | 85 | 0 | 0 | 0% |
| `create_sub_issue` | 52 | 0 | 0 | 0% |
| `list_prs` | 32 | 0 | 0 | 0% |
| `merge_base_into_branch` | 27 | 2 | 0 | 7.4% |
| `launch_sub_agent` | 25 | 0 | 0 | 0% |
| `delegate` | 21 | 0 | 0 | 0% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `search_remote_code` | 16 | 3 | 0 | 18.8% |
| `sync_branch` | 13 | 7 | 0 | 53.8% |
| `delegate_readonly` | 12 | 0 | 0 | 0% |
| `create_root_issue` | 10 | 0 | 0 | 0% |
| `list_issues` | 5 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,192 | 72.6% |
| `edit` | 1,007 | 10.2% |
| `search` | 866 | 8.7% |
| `verify` | 423 | 4.3% |
| `open` | 422 | 4.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 240 | 54.5% |
| `japanese` | 187 | 42.5% |
| `invariant-shape` | 7 | 1.6% |
| `web-search` | 4 | 0.9% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |

## Last 30 days

842 sessions.

**Ran to an end without a report:** 247 of 805 sessions whose last run the core recorded as `completed` — 30.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,763,890,018 tokens** over 819 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.9% of that prompt was served from cache**, over the 817 of 819 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,239,058 | 4,959,291 | 12,578,255 | 35,882,108 | 1,763,890,018 |
| messages per session | 114 | 252 | 394 | 598 | 113,785 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 320 | 38% |
| `engineer` | 277 | 32.9% |
| `atomaton` | 237 | 28.1% |
| `architect` | 7 | 0.8% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 21,216 | 450 | 319 | 2.1% |
| `read` | 14,872 | 110 | 11 | 0.7% |
| `grep` | 7,762 | 82 | 21 | 1.1% |
| `edit` | 4,100 | 97 | 0 | 2.4% |
| `fetch` | 1,206 | 95 | 0 | 7.9% |
| `load_skill` | 1,053 | 0 | 0 | 0% |
| `get_check_runs` | 828 | 32 | 0 | 3.9% |
| `get_pr` | 786 | 1 | 2 | 0.1% |
| `get_issue_comments` | 758 | 1 | 1 | 0.1% |
| `check_merge_readiness` | 655 | 9 | 0 | 1.4% |
| `get_issue` | 652 | 1 | 2 | 0.2% |
| `commit_and_push` | 571 | 34 | 0 | 6% |
| `list` | 563 | 5 | 0 | 0.9% |
| `glob` | 479 | 0 | 1 | 0% |
| `get_branch` | 465 | 4 | 0 | 0.9% |
| `write` | 437 | 7 | 0 | 1.6% |
| `create_pr` | 415 | 53 | 0 | 12.8% |
| `get_pr_diff` | 380 | 0 | 0 | 0% |
| `get_pr_reviews` | 373 | 0 | 0 | 0% |
| `request_close_issue` | 283 | 3 | 0 | 1.1% |
| `merge_pr` | 262 | 2 | 0 | 0.8% |
| `search_issues` | 237 | 0 | 0 | 0% |
| `search_code` | 216 | 0 | 2 | 0% |
| `list_pr_review_comments` | 210 | 0 | 0 | 0% |
| `update_pr` | 136 | 11 | 0 | 8.1% |
| `create_sub_issue` | 108 | 3 | 0 | 2.8% |
| `list_prs` | 106 | 0 | 4 | 0% |
| `search_remote_code` | 91 | 29 | 0 | 31.9% |
| `merge_base_into_branch` | 69 | 4 | 0 | 5.8% |
| `launch_sub_agent` | 59 | 0 | 0 | 0% |
| `delegate_readonly` | 53 | 0 | 0 | 0% |
| `create_root_issue` | 46 | 1 | 0 | 2.2% |
| `delegate` | 41 | 1 | 0 | 2.4% |
| `sync_branch` | 31 | 10 | 0 | 32.3% |
| `delegate_large` | 28 | 2 | 0 | 7.1% |
| `list_issues` | 24 | 2 | 0 | 8.3% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_readonly_large` | 17 | 0 | 0 | 0% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 15,703 | 74% |
| `edit` | 2,043 | 9.6% |
| `search` | 1,853 | 8.7% |
| `open` | 817 | 3.9% |
| `verify` | 800 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 530 | 50.3% |
| `japanese` | 425 | 40.4% |
| `project/conventions` | 35 | 3.3% |
| `writing/japanese` | 27 | 2.6% |
| `web-search` | 12 | 1.1% |
| `invariant-shape` | 10 | 0.9% |
| `research/web-search` | 5 | 0.5% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

1,112 sessions.

**Ran to an end without a report:** 299 of 1,065 sessions whose last run the core recorded as `completed` — 28.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,731,059,648 tokens** over 1,165 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,163 of 1,165 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,260,399 | 5,156,029 | 17,629,142 | 73,718,100 | 2,731,059,648 |
| messages per session | 115 | 275 | 459 | 731 | 158,687 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 429 | 38.6% |
| `engineer` | 364 | 32.7% |
| `atomaton` | 311 | 28% |
| `architect` | 7 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 28,360 | 595 | 427 | 2.1% |
| `read` | 20,184 | 138 | 11 | 0.7% |
| `grep` | 11,684 | 185 | 38 | 1.6% |
| `edit` | 6,139 | 131 | 0 | 2.1% |
| `fetch` | 1,966 | 151 | 0 | 7.7% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,135 | 44 | 0 | 3.9% |
| `get_pr` | 1,095 | 10 | 2 | 0.9% |
| `load_skill` | 1,086 | 9 | 0 | 0.8% |
| `get_issue_comments` | 1,081 | 1 | 11 | 0.1% |
| `get_issue` | 988 | 15 | 7 | 1.5% |
| `list` | 887 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 841 | 9 | 0 | 1.1% |
| `commit_and_push` | 744 | 43 | 0 | 5.8% |
| `glob` | 740 | 1 | 2 | 0.1% |
| `get_branch` | 653 | 4 | 0 | 0.6% |
| `write` | 616 | 9 | 0 | 1.5% |
| `create_pr` | 563 | 99 | 0 | 17.6% |
| `get_pr_diff` | 504 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 441 | 0 | 0 | 0% |
| `request_close_issue` | 375 | 4 | 0 | 1.1% |
| `search_issues` | 362 | 0 | 3 | 0% |
| `merge_pr` | 323 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 262 | 0 | 0 | 0% |
| `search_code` | 256 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 165 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `update_pr` | 136 | 11 | 0 | 8.1% |
| `search_remote_code` | 132 | 41 | 0 | 31.1% |
| `create_sub_issue` | 128 | 3 | 0 | 2.3% |
| `launch_sub_agent` | 84 | 2 | 0 | 2.4% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 73 | 4 | 0 | 5.5% |
| `delegate` | 69 | 1 | 0 | 1.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 46 | 17 | 0 | 37% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 40 | 2 | 0 | 5% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `publish_draft` | 17 | 5 | 0 | 29.4% |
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
| `other` | 21,385 | 75.4% |
| `edit` | 2,577 | 9.1% |
| `search` | 2,336 | 8.2% |
| `verify` | 1,037 | 3.7% |
| `open` | 1,025 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 530 | 40.9% |
| `japanese` | 425 | 32.8% |
| `project/conventions` | 241 | 18.6% |
| `writing/japanese` | 33 | 2.5% |
| `web-search` | 12 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.8% |
| `invariant-shape` | 10 | 0.8% |
| `research/web-search` | 10 | 0.8% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

1,196 sessions.

**Ran to an end without a report:** 299 of 1,065 sessions whose last run the core recorded as `completed` — 28.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 84 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,731,059,648 tokens** over 1,165 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,163 of 1,165 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,260,399 | 5,156,029 | 17,629,142 | 73,718,100 | 2,731,059,648 |
| messages per session | 109 | 268 | 459 | 731 | 159,058 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 438 | 36.6% |
| `engineer` | 421 | 35.2% |
| `atomaton` | 329 | 27.5% |
| `architect` | 7 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 28,360 | 595 | 427 | 2.1% |
| `read` | 20,184 | 138 | 11 | 0.7% |
| `grep` | 11,684 | 185 | 38 | 1.6% |
| `edit` | 6,139 | 131 | 0 | 2.1% |
| `fetch` | 1,966 | 151 | 0 | 7.7% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,135 | 44 | 0 | 3.9% |
| `get_pr` | 1,095 | 10 | 2 | 0.9% |
| `load_skill` | 1,086 | 9 | 0 | 0.8% |
| `get_issue_comments` | 1,081 | 1 | 11 | 0.1% |
| `get_issue` | 988 | 15 | 7 | 1.5% |
| `list` | 887 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 841 | 9 | 0 | 1.1% |
| `commit_and_push` | 744 | 43 | 0 | 5.8% |
| `glob` | 740 | 1 | 2 | 0.1% |
| `get_branch` | 653 | 4 | 0 | 0.6% |
| `write` | 616 | 9 | 0 | 1.5% |
| `create_pr` | 563 | 99 | 0 | 17.6% |
| `get_pr_diff` | 504 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 441 | 0 | 0 | 0% |
| `request_close_issue` | 375 | 4 | 0 | 1.1% |
| `search_issues` | 362 | 0 | 3 | 0% |
| `merge_pr` | 323 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 262 | 0 | 0 | 0% |
| `search_code` | 256 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 165 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `update_pr` | 136 | 11 | 0 | 8.1% |
| `search_remote_code` | 132 | 41 | 0 | 31.1% |
| `create_sub_issue` | 128 | 3 | 0 | 2.3% |
| `launch_sub_agent` | 84 | 2 | 0 | 2.4% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 73 | 4 | 0 | 5.5% |
| `delegate` | 69 | 1 | 0 | 1.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 46 | 17 | 0 | 37% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 40 | 2 | 0 | 5% |
| `delegate_large` | 35 | 2 | 0 | 5.7% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 24 | 0 | 3 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `publish_draft` | 17 | 5 | 0 | 29.4% |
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
| `other` | 21,385 | 75.4% |
| `edit` | 2,577 | 9.1% |
| `search` | 2,336 | 8.2% |
| `verify` | 1,037 | 3.7% |
| `open` | 1,025 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 530 | 40.9% |
| `japanese` | 425 | 32.8% |
| `project/conventions` | 241 | 18.6% |
| `writing/japanese` | 33 | 2.5% |
| `web-search` | 12 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.8% |
| `invariant-shape` | 10 | 0.8% |
| `research/web-search` | 10 | 0.8% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-11 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-11 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-11 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
