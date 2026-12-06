# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-06.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 786 | 3.8% | 248 | 4,828 | 15 | 13.6 |
| Last 30 days | 1,267 | 8.4% | 233 | 5,064 | 14 | 13.8 |
| Last year | 1,852 | 7.4% | 243 | 10,246 | 14 | 15.3 |
| All time | 1,852 | 7.4% | 243 | 10,246 | 14 | 15.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,715 |
| `failed` | 120 |
| `stopped` | 14 |
| `context_limit` | 3 |

## Last 7 days

375 sessions.

**Ran to an end without a report:** 106 of 364 sessions whose last run the core recorded as `completed` — 29.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**721,752,939 tokens** over 350 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.1% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,300,651 | 4,883,044 | 9,217,315 | 12,578,255 | 721,752,939 |
| messages per session | 111 | 245 | 458 | 598 | 50,281 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 153 | 40.8% |
| `atomaton` | 110 | 29.3% |
| `engineer` | 109 | 29.1% |
| `architect` | 2 | 0.5% |
| `designer` | 1 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,848 | 199 | 158 | 2.2% |
| `read` | 6,864 | 67 | 9 | 1% |
| `grep` | 3,263 | 31 | 10 | 1% |
| `edit` | 1,960 | 46 | 0 | 2.3% |
| `fetch` | 499 | 30 | 0 | 6% |
| `load_skill` | 496 | 0 | 0 | 0% |
| `get_check_runs` | 393 | 12 | 0 | 3.1% |
| `get_issue_comments` | 368 | 1 | 1 | 0.3% |
| `get_pr` | 365 | 0 | 2 | 0% |
| `list` | 327 | 2 | 0 | 0.6% |
| `get_issue` | 314 | 1 | 2 | 0.3% |
| `check_merge_readiness` | 306 | 4 | 0 | 1.3% |
| `glob` | 268 | 0 | 0 | 0% |
| `commit_and_push` | 251 | 15 | 0 | 6% |
| `get_branch` | 241 | 0 | 0 | 0% |
| `write` | 209 | 3 | 0 | 1.4% |
| `create_pr` | 188 | 22 | 0 | 11.7% |
| `get_pr_reviews` | 177 | 0 | 0 | 0% |
| `get_pr_diff` | 159 | 0 | 0 | 0% |
| `request_close_issue` | 124 | 1 | 0 | 0.8% |
| `search_issues` | 120 | 0 | 0 | 0% |
| `merge_pr` | 119 | 0 | 0 | 0% |
| `list_pr_review_comments` | 98 | 0 | 0 | 0% |
| `search_code` | 67 | 0 | 2 | 0% |
| `search_remote_code` | 67 | 19 | 0 | 28.4% |
| `list_prs` | 59 | 0 | 4 | 0% |
| `update_pr` | 56 | 4 | 0 | 7.1% |
| `create_sub_issue` | 54 | 3 | 0 | 5.6% |
| `merge_base_into_branch` | 37 | 0 | 0 | 0% |
| `launch_sub_agent` | 33 | 0 | 0 | 0% |
| `create_root_issue` | 25 | 1 | 0 | 4% |
| `delegate_readonly` | 22 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate` | 19 | 1 | 0 | 5.3% |
| `list_issues` | 15 | 2 | 0 | 13.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `sync_branch` | 14 | 2 | 0 | 14.3% |
| `delegate_large` | 11 | 1 | 0 | 9.1% |
| `publish_draft` | 8 | 5 | 0 | 62.5% |
| `delegate_readonly_large` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,410 | 72.4% |
| `search` | 914 | 10.3% |
| `edit` | 736 | 8.3% |
| `verify` | 429 | 4.8% |
| `open` | 359 | 4.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 270 | 54.4% |
| `japanese` | 211 | 42.5% |
| `web-search` | 7 | 1.4% |
| `invariant-shape` | 3 | 0.6% |
| `pipeline-setup` | 2 | 0.4% |
| `environment` | 1 | 0.2% |
| `vector-design` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

558 sessions.

**Ran to an end without a report:** 151 of 542 sessions whose last run the core recorded as `completed` — 27.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,179,887,682 tokens** over 557 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.8% of that prompt was served from cache**, over the 555 of 557 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 5,062,615 | 12,553,063 | 20,308,488 | 1,179,887,682 |
| messages per session | 115 | 266 | 408 | 598 | 78,055 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 227 | 40.7% |
| `engineer` | 174 | 31.2% |
| `atomaton` | 153 | 27.4% |
| `architect` | 3 | 0.5% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 14,172 | 308 | 228 | 2.2% |
| `read` | 10,008 | 85 | 9 | 0.8% |
| `grep` | 5,803 | 78 | 26 | 1.3% |
| `edit` | 2,962 | 71 | 0 | 2.4% |
| `fetch` | 1,100 | 87 | 0 | 7.9% |
| `load_skill` | 721 | 1 | 0 | 0.1% |
| `get_check_runs` | 566 | 16 | 0 | 2.8% |
| `get_pr` | 553 | 1 | 2 | 0.2% |
| `get_issue_comments` | 548 | 1 | 1 | 0.2% |
| `list` | 524 | 5 | 0 | 1% |
| `get_issue` | 475 | 2 | 2 | 0.4% |
| `glob` | 428 | 0 | 0 | 0% |
| `check_merge_readiness` | 424 | 4 | 0 | 0.9% |
| `commit_and_push` | 378 | 21 | 0 | 5.6% |
| `write` | 335 | 4 | 0 | 1.2% |
| `get_branch` | 324 | 0 | 0 | 0% |
| `create_pr` | 290 | 48 | 0 | 16.6% |
| `get_pr_reviews` | 254 | 0 | 0 | 0% |
| `get_pr_diff` | 225 | 0 | 0 | 0% |
| `request_close_issue` | 193 | 1 | 0 | 0.5% |
| `merge_pr` | 170 | 0 | 0 | 0% |
| `search_issues` | 170 | 0 | 0 | 0% |
| `search_code` | 162 | 0 | 2 | 0% |
| `list_pr_review_comments` | 151 | 0 | 0 | 0% |
| `list_prs` | 90 | 0 | 4 | 0% |
| `search_remote_code` | 90 | 30 | 0 | 33.3% |
| `create_sub_issue` | 66 | 3 | 0 | 4.5% |
| `update_pr` | 56 | 4 | 0 | 7.1% |
| `merge_base_into_branch` | 45 | 2 | 0 | 4.4% |
| `delegate_readonly` | 44 | 0 | 0 | 0% |
| `launch_sub_agent` | 41 | 0 | 0 | 0% |
| `create_root_issue` | 40 | 1 | 0 | 2.5% |
| `delegate` | 27 | 1 | 0 | 3.7% |
| `render` | 21 | 0 | 0 | 0% |
| `sync_branch` | 21 | 5 | 0 | 23.8% |
| `list_issues` | 20 | 2 | 0 | 10% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `atoma_builtin__load_skill` | 4 | 1 | 0 | 25% |
| `generate` | 3 | 3 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 10,721 | 75.6% |
| `edit` | 1,270 | 9% |
| `search` | 1,177 | 8.3% |
| `open` | 512 | 3.6% |
| `verify` | 492 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 337 | 46.5% |
| `japanese` | 273 | 37.7% |
| `project/conventions` | 55 | 7.6% |
| `writing/japanese` | 33 | 4.6% |
| `web-search` | 8 | 1.1% |
| `research/web-search` | 7 | 1% |
| `invariant-shape` | 3 | 0.4% |
| `pipeline-setup` | 3 | 0.4% |
| `engineering/secrets-in-a-check` | 2 | 0.3% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

794 sessions.

**Ran to an end without a report:** 198 of 768 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,998,119,941 tokens** over 854 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 852 of 854 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 5,255,408 | 16,895,165 | 73,718,100 | 1,998,119,941 |
| messages per session | 115 | 281 | 543 | 731 | 115,443 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 323 | 40.7% |
| `engineer` | 247 | 31.1% |
| `atomaton` | 220 | 27.7% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 19,597 | 414 | 313 | 2.1% |
| `read` | 14,651 | 109 | 9 | 0.7% |
| `grep` | 9,062 | 162 | 34 | 1.8% |
| `edit` | 4,705 | 98 | 0 | 2.1% |
| `fetch` | 1,681 | 132 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 828 | 28 | 0 | 3.4% |
| `get_issue_comments` | 826 | 1 | 11 | 0.1% |
| `get_pr` | 811 | 10 | 2 | 1.2% |
| `list` | 799 | 8 | 0 | 1% |
| `get_issue` | 775 | 15 | 7 | 1.9% |
| `load_skill` | 729 | 9 | 0 | 1.2% |
| `glob` | 646 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 583 | 4 | 0 | 0.7% |
| `commit_and_push` | 520 | 29 | 0 | 5.6% |
| `get_branch` | 492 | 0 | 0 | 0% |
| `write` | 462 | 6 | 0 | 1.3% |
| `create_pr` | 420 | 89 | 0 | 21.2% |
| `get_pr_diff` | 337 | 3 | 0 | 0.9% |
| `get_pr_reviews` | 307 | 0 | 0 | 0% |
| `search_issues` | 283 | 0 | 3 | 0% |
| `request_close_issue` | 275 | 2 | 0 | 0.7% |
| `merge_pr` | 222 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 191 | 0 | 0 | 0% |
| `search_code` | 188 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 141 | 0 | 4 | 0% |
| `search_remote_code` | 120 | 39 | 0 | 32.5% |
| `create_sub_issue` | 83 | 3 | 0 | 3.6% |
| `delegate_readonly` | 69 | 0 | 0 | 0% |
| `create_root_issue` | 68 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `launch_sub_agent` | 65 | 2 | 0 | 3.1% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `update_pr` | 56 | 4 | 0 | 7.1% |
| `delegate` | 50 | 1 | 0 | 2% |
| `merge_base_into_branch` | 47 | 2 | 0 | 4.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `sync_branch` | 35 | 11 | 0 | 31.4% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_large` | 20 | 1 | 0 | 5% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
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
| `other` | 14,881 | 75.9% |
| `edit` | 1,682 | 8.6% |
| `search` | 1,623 | 8.3% |
| `verify` | 724 | 3.7% |
| `open` | 687 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 337 | 35.9% |
| `japanese` | 273 | 29.1% |
| `project/conventions` | 241 | 25.7% |
| `writing/japanese` | 33 | 3.5% |
| `delivery/pipeline-setup` | 10 | 1.1% |
| `research/web-search` | 10 | 1.1% |
| `web-search` | 8 | 0.9% |
| `engineering/environment` | 7 | 0.7% |
| `engineering/secrets-in-a-check` | 6 | 0.6% |
| `docs/customer-doc` | 3 | 0.3% |
| `invariant-shape` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

837 sessions.

**Ran to an end without a report:** 198 of 768 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 43 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,998,119,941 tokens** over 854 runs that reported them, **98.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 852 of 854 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,255,811 | 5,255,408 | 16,895,165 | 73,718,100 | 1,998,119,941 |
| messages per session | 110 | 277 | 528 | 731 | 115,647 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 330 | 39.4% |
| `engineer` | 273 | 32.6% |
| `atomaton` | 230 | 27.5% |
| `architect` | 3 | 0.4% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 19,597 | 414 | 313 | 2.1% |
| `read` | 14,651 | 109 | 9 | 0.7% |
| `grep` | 9,062 | 162 | 34 | 1.8% |
| `edit` | 4,705 | 98 | 0 | 2.1% |
| `fetch` | 1,681 | 132 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 828 | 28 | 0 | 3.4% |
| `get_issue_comments` | 826 | 1 | 11 | 0.1% |
| `get_pr` | 811 | 10 | 2 | 1.2% |
| `list` | 799 | 8 | 0 | 1% |
| `get_issue` | 775 | 15 | 7 | 1.9% |
| `load_skill` | 729 | 9 | 0 | 1.2% |
| `glob` | 646 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 583 | 4 | 0 | 0.7% |
| `commit_and_push` | 520 | 29 | 0 | 5.6% |
| `get_branch` | 492 | 0 | 0 | 0% |
| `write` | 462 | 6 | 0 | 1.3% |
| `create_pr` | 420 | 89 | 0 | 21.2% |
| `get_pr_diff` | 337 | 3 | 0 | 0.9% |
| `get_pr_reviews` | 307 | 0 | 0 | 0% |
| `search_issues` | 283 | 0 | 3 | 0% |
| `request_close_issue` | 275 | 2 | 0 | 0.7% |
| `merge_pr` | 222 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 191 | 0 | 0 | 0% |
| `search_code` | 188 | 0 | 2 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 141 | 0 | 4 | 0% |
| `search_remote_code` | 120 | 39 | 0 | 32.5% |
| `create_sub_issue` | 83 | 3 | 0 | 3.6% |
| `delegate_readonly` | 69 | 0 | 0 | 0% |
| `create_root_issue` | 68 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `launch_sub_agent` | 65 | 2 | 0 | 3.1% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `update_pr` | 56 | 4 | 0 | 7.1% |
| `delegate` | 50 | 1 | 0 | 2% |
| `merge_base_into_branch` | 47 | 2 | 0 | 4.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `list_issues` | 35 | 2 | 0 | 5.7% |
| `sync_branch` | 35 | 11 | 0 | 31.4% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_large` | 20 | 1 | 0 | 5% |
| `delegate_readonly_large` | 20 | 0 | 3 | 0% |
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
| `other` | 14,881 | 75.9% |
| `edit` | 1,682 | 8.6% |
| `search` | 1,623 | 8.3% |
| `verify` | 724 | 3.7% |
| `open` | 687 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 337 | 35.9% |
| `japanese` | 273 | 29.1% |
| `project/conventions` | 241 | 25.7% |
| `writing/japanese` | 33 | 3.5% |
| `delivery/pipeline-setup` | 10 | 1.1% |
| `research/web-search` | 10 | 1.1% |
| `web-search` | 8 | 0.9% |
| `engineering/environment` | 7 | 0.7% |
| `engineering/secrets-in-a-check` | 6 | 0.6% |
| `docs/customer-doc` | 3 | 0.3% |
| `invariant-shape` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-06 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-06 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
