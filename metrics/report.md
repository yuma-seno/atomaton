# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-12.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 823 | 4.3% | 180 | 5,108 | 14 | 12.2 |
| Last 30 days | 1,946 | 6.8% | 207 | 5,108 | 14 | 12.8 |
| Last year | 2,616 | 6.4% | 229 | 10,246 | 14 | 14.1 |
| All time | 2,616 | 6.4% | 229 | 10,246 | 14 | 14.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,449 |
| `failed` | 132 |
| `stopped` | 32 |
| `context_limit` | 3 |

## Last 7 days

368 sessions.

**Ran to an end without a report:** 117 of 346 sessions whose last run the core recorded as `completed` — 33.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**821,601,706 tokens** over 358 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,234,702 | 4,739,375 | 22,942,755 | 35,882,108 | 821,601,706 |
| messages per session | 116 | 253 | 337 | 403 | 49,483 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 127 | 34.5% |
| `reviewer` | 126 | 34.2% |
| `atomaton` | 110 | 29.9% |
| `architect` | 5 | 1.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,787 | 205 | 123 | 2.1% |
| `read` | 6,419 | 43 | 2 | 0.7% |
| `grep` | 3,098 | 26 | 6 | 0.8% |
| `edit` | 1,666 | 36 | 0 | 2.2% |
| `load_skill` | 418 | 0 | 0 | 0% |
| `get_check_runs` | 346 | 16 | 0 | 4.6% |
| `get_pr` | 324 | 0 | 0 | 0% |
| `fetch` | 310 | 27 | 0 | 8.7% |
| `get_issue_comments` | 293 | 0 | 0 | 0% |
| `check_merge_readiness` | 289 | 5 | 0 | 1.7% |
| `commit_and_push` | 255 | 16 | 0 | 6.3% |
| `get_issue` | 248 | 0 | 0 | 0% |
| `get_pr_diff` | 194 | 0 | 0 | 0% |
| `get_branch` | 184 | 4 | 0 | 2.2% |
| `write` | 173 | 3 | 0 | 1.7% |
| `create_pr` | 165 | 13 | 0 | 7.9% |
| `get_pr_reviews` | 156 | 0 | 0 | 0% |
| `glob` | 122 | 0 | 1 | 0% |
| `merge_pr` | 118 | 2 | 0 | 1.7% |
| `list` | 117 | 0 | 0 | 0% |
| `request_close_issue` | 116 | 2 | 0 | 1.7% |
| `search_code` | 90 | 0 | 0 | 0% |
| `list_pr_review_comments` | 89 | 0 | 0 | 0% |
| `update_pr` | 88 | 8 | 0 | 9.1% |
| `search_issues` | 87 | 0 | 0 | 0% |
| `create_sub_issue` | 50 | 0 | 0 | 0% |
| `list_prs` | 28 | 0 | 0 | 0% |
| `merge_base_into_branch` | 27 | 2 | 0 | 7.4% |
| `launch_sub_agent` | 24 | 0 | 0 | 0% |
| `delegate` | 21 | 0 | 0 | 0% |
| `search_remote_code` | 17 | 4 | 0 | 23.5% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `list_issues` | 5 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,072 | 72.3% |
| `edit` | 1,009 | 10.3% |
| `search` | 869 | 8.9% |
| `open` | 419 | 4.3% |
| `verify` | 418 | 4.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 227 | 54.3% |
| `japanese` | 178 | 42.6% |
| `invariant-shape` | 7 | 1.7% |
| `web-search` | 4 | 1% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |

## Last 30 days

859 sessions.

**Ran to an end without a report:** 253 of 822 sessions whose last run the core recorded as `completed` — 30.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,813,772,060 tokens** over 839 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 837 of 839 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,231,574 | 4,959,291 | 12,751,838 | 35,882,108 | 1,813,772,060 |
| messages per session | 114 | 252 | 394 | 598 | 115,896 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 327 | 38.1% |
| `engineer` | 282 | 32.8% |
| `atomaton` | 241 | 28.1% |
| `architect` | 8 | 0.9% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 21,629 | 459 | 319 | 2.1% |
| `read` | 15,147 | 112 | 11 | 0.7% |
| `grep` | 7,916 | 85 | 21 | 1.1% |
| `edit` | 4,153 | 97 | 0 | 2.3% |
| `fetch` | 1,227 | 103 | 0 | 8.4% |
| `load_skill` | 1,071 | 0 | 0 | 0% |
| `get_check_runs` | 843 | 32 | 0 | 3.8% |
| `get_pr` | 800 | 1 | 2 | 0.1% |
| `get_issue_comments` | 764 | 1 | 1 | 0.1% |
| `check_merge_readiness` | 668 | 9 | 0 | 1.3% |
| `get_issue` | 659 | 1 | 2 | 0.2% |
| `commit_and_push` | 580 | 34 | 0 | 5.9% |
| `list` | 568 | 5 | 0 | 0.9% |
| `glob` | 487 | 0 | 1 | 0% |
| `get_branch` | 471 | 4 | 0 | 0.8% |
| `write` | 439 | 7 | 0 | 1.6% |
| `create_pr` | 421 | 53 | 0 | 12.6% |
| `get_pr_diff` | 387 | 0 | 0 | 0% |
| `get_pr_reviews` | 382 | 0 | 0 | 0% |
| `request_close_issue` | 288 | 3 | 0 | 1% |
| `merge_pr` | 269 | 2 | 0 | 0.7% |
| `search_issues` | 237 | 0 | 0 | 0% |
| `search_code` | 223 | 0 | 2 | 0% |
| `list_pr_review_comments` | 218 | 0 | 0 | 0% |
| `update_pr` | 139 | 11 | 0 | 7.9% |
| `create_sub_issue` | 109 | 3 | 0 | 2.8% |
| `list_prs` | 106 | 0 | 4 | 0% |
| `search_remote_code` | 92 | 30 | 0 | 32.6% |
| `merge_base_into_branch` | 69 | 4 | 0 | 5.8% |
| `launch_sub_agent` | 60 | 0 | 0 | 0% |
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
| `other` | 15,974 | 73.9% |
| `edit` | 2,086 | 9.6% |
| `search` | 1,908 | 8.8% |
| `open` | 847 | 3.9% |
| `verify` | 814 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 538 | 50.2% |
| `japanese` | 435 | 40.6% |
| `project/conventions` | 35 | 3.3% |
| `writing/japanese` | 27 | 2.5% |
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

1,129 sessions.

**Ran to an end without a report:** 305 of 1,082 sessions whose last run the core recorded as `completed` — 28.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,780,941,690 tokens** over 1,185 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,183 of 1,185 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,253,691 | 5,156,029 | 20,308,488 | 73,718,100 | 2,780,941,690 |
| messages per session | 115 | 275 | 459 | 731 | 160,798 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 436 | 38.6% |
| `engineer` | 369 | 32.7% |
| `atomaton` | 315 | 27.9% |
| `architect` | 8 | 0.7% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 28,773 | 604 | 427 | 2.1% |
| `read` | 20,459 | 140 | 11 | 0.7% |
| `grep` | 11,838 | 188 | 38 | 1.6% |
| `edit` | 6,192 | 131 | 0 | 2.1% |
| `fetch` | 1,987 | 159 | 0 | 8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,150 | 44 | 0 | 3.8% |
| `get_pr` | 1,109 | 10 | 2 | 0.9% |
| `load_skill` | 1,104 | 9 | 0 | 0.8% |
| `get_issue_comments` | 1,087 | 1 | 11 | 0.1% |
| `get_issue` | 995 | 15 | 7 | 1.5% |
| `list` | 892 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 854 | 9 | 0 | 1.1% |
| `commit_and_push` | 753 | 43 | 0 | 5.7% |
| `glob` | 748 | 1 | 2 | 0.1% |
| `get_branch` | 659 | 4 | 0 | 0.6% |
| `write` | 618 | 9 | 0 | 1.5% |
| `create_pr` | 569 | 99 | 0 | 17.4% |
| `get_pr_diff` | 511 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 450 | 0 | 0 | 0% |
| `request_close_issue` | 380 | 4 | 0 | 1.1% |
| `search_issues` | 362 | 0 | 3 | 0% |
| `merge_pr` | 330 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 270 | 0 | 0 | 0% |
| `search_code` | 263 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 165 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `update_pr` | 139 | 11 | 0 | 7.9% |
| `search_remote_code` | 133 | 42 | 0 | 31.6% |
| `create_sub_issue` | 129 | 3 | 0 | 2.3% |
| `launch_sub_agent` | 85 | 2 | 0 | 2.4% |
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
| `other` | 21,656 | 75.3% |
| `edit` | 2,620 | 9.1% |
| `search` | 2,391 | 8.3% |
| `open` | 1,055 | 3.7% |
| `verify` | 1,051 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 538 | 40.9% |
| `japanese` | 435 | 33.1% |
| `project/conventions` | 241 | 18.3% |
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

1,217 sessions.

**Ran to an end without a report:** 305 of 1,082 sessions whose last run the core recorded as `completed` — 28.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 88 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,780,941,690 tokens** over 1,185 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,183 of 1,185 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,253,691 | 5,156,029 | 20,308,488 | 73,718,100 | 2,780,941,690 |
| messages per session | 109 | 268 | 458 | 731 | 161,187 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 445 | 36.6% |
| `engineer` | 428 | 35.2% |
| `atomaton` | 335 | 27.5% |
| `architect` | 8 | 0.7% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 28,773 | 604 | 427 | 2.1% |
| `read` | 20,459 | 140 | 11 | 0.7% |
| `grep` | 11,838 | 188 | 38 | 1.6% |
| `edit` | 6,192 | 131 | 0 | 2.1% |
| `fetch` | 1,987 | 159 | 0 | 8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,150 | 44 | 0 | 3.8% |
| `get_pr` | 1,109 | 10 | 2 | 0.9% |
| `load_skill` | 1,104 | 9 | 0 | 0.8% |
| `get_issue_comments` | 1,087 | 1 | 11 | 0.1% |
| `get_issue` | 995 | 15 | 7 | 1.5% |
| `list` | 892 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 854 | 9 | 0 | 1.1% |
| `commit_and_push` | 753 | 43 | 0 | 5.7% |
| `glob` | 748 | 1 | 2 | 0.1% |
| `get_branch` | 659 | 4 | 0 | 0.6% |
| `write` | 618 | 9 | 0 | 1.5% |
| `create_pr` | 569 | 99 | 0 | 17.4% |
| `get_pr_diff` | 511 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 450 | 0 | 0 | 0% |
| `request_close_issue` | 380 | 4 | 0 | 1.1% |
| `search_issues` | 362 | 0 | 3 | 0% |
| `merge_pr` | 330 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 270 | 0 | 0 | 0% |
| `search_code` | 263 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 165 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `update_pr` | 139 | 11 | 0 | 7.9% |
| `search_remote_code` | 133 | 42 | 0 | 31.6% |
| `create_sub_issue` | 129 | 3 | 0 | 2.3% |
| `launch_sub_agent` | 85 | 2 | 0 | 2.4% |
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
| `other` | 21,656 | 75.3% |
| `edit` | 2,620 | 9.1% |
| `search` | 2,391 | 8.3% |
| `open` | 1,055 | 3.7% |
| `verify` | 1,051 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 538 | 40.9% |
| `japanese` | 435 | 33.1% |
| `project/conventions` | 241 | 18.3% |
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
| 2026-12-12 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-12 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-12 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
