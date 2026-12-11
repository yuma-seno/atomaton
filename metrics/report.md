# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-11.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 864 | 4.3% | 174 | 5,108 | 14 | 12.0 |
| Last 30 days | 1,928 | 6.9% | 208 | 5,108 | 14 | 12.9 |
| Last year | 2,598 | 6.4% | 230 | 10,246 | 14 | 14.2 |
| All time | 2,598 | 6.4% | 230 | 10,246 | 14 | 14.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,431 |
| `failed` | 132 |
| `stopped` | 32 |
| `context_limit` | 3 |

## Last 7 days

386 sessions.

**Ran to an end without a report:** 119 of 364 sessions whose last run the core recorded as `completed` — 32.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**882,012,076 tokens** over 379 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,288,472 | 5,020,062 | 22,942,755 | 35,882,108 | 882,012,076 |
| messages per session | 117 | 252 | 337 | 403 | 52,171 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 136 | 35.2% |
| `engineer` | 133 | 34.5% |
| `atomaton` | 113 | 29.3% |
| `architect` | 4 | 1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,151 | 208 | 132 | 2% |
| `read` | 6,813 | 47 | 2 | 0.7% |
| `grep` | 3,303 | 24 | 7 | 0.7% |
| `edit` | 1,786 | 47 | 0 | 2.6% |
| `load_skill` | 448 | 0 | 0 | 0% |
| `get_check_runs` | 381 | 18 | 0 | 4.7% |
| `get_pr` | 352 | 0 | 0 | 0% |
| `get_issue_comments` | 332 | 0 | 0 | 0% |
| `fetch` | 325 | 28 | 0 | 8.6% |
| `check_merge_readiness` | 305 | 5 | 0 | 1.6% |
| `commit_and_push` | 266 | 17 | 0 | 6.4% |
| `get_issue` | 263 | 0 | 0 | 0% |
| `get_pr_diff` | 208 | 0 | 0 | 0% |
| `get_branch` | 196 | 4 | 0 | 2% |
| `write` | 180 | 3 | 0 | 1.7% |
| `create_pr` | 171 | 13 | 0 | 7.6% |
| `get_pr_reviews` | 168 | 0 | 0 | 0% |
| `merge_pr` | 125 | 2 | 0 | 1.6% |
| `glob` | 124 | 0 | 1 | 0% |
| `request_close_issue` | 122 | 2 | 0 | 1.6% |
| `list` | 117 | 0 | 0 | 0% |
| `update_pr` | 96 | 9 | 0 | 9.4% |
| `list_pr_review_comments` | 95 | 0 | 0 | 0% |
| `search_issues` | 87 | 0 | 0 | 0% |
| `search_code` | 85 | 0 | 0 | 0% |
| `create_sub_issue` | 52 | 0 | 0 | 0% |
| `list_prs` | 32 | 0 | 0 | 0% |
| `merge_base_into_branch` | 27 | 2 | 0 | 7.4% |
| `launch_sub_agent` | 25 | 0 | 0 | 0% |
| `delegate` | 21 | 0 | 0 | 0% |
| `search_remote_code` | 17 | 4 | 0 | 23.5% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 13 | 7 | 0 | 53.8% |
| `delegate_readonly` | 12 | 0 | 0 | 0% |
| `create_root_issue` | 10 | 0 | 0 | 0% |
| `list_issues` | 5 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 7,381 | 72.7% |
| `edit` | 1,031 | 10.2% |
| `search` | 885 | 8.7% |
| `open` | 428 | 4.2% |
| `verify` | 426 | 4.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 242 | 54% |
| `japanese` | 193 | 43.1% |
| `invariant-shape` | 7 | 1.6% |
| `web-search` | 4 | 0.9% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |

## Last 30 days

849 sessions.

**Ran to an end without a report:** 248 of 812 sessions whose last run the core recorded as `completed` — 30.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,806,902,563 tokens** over 829 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 827 of 829 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,239,058 | 4,970,453 | 12,751,838 | 35,882,108 | 1,806,902,563 |
| messages per session | 115 | 253 | 394 | 598 | 114,994 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 324 | 38.2% |
| `engineer` | 279 | 32.9% |
| `atomaton` | 238 | 28% |
| `architect` | 7 | 0.8% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 21,457 | 454 | 319 | 2.1% |
| `read` | 15,019 | 111 | 11 | 0.7% |
| `grep` | 7,853 | 83 | 21 | 1.1% |
| `edit` | 4,118 | 97 | 0 | 2.4% |
| `fetch` | 1,227 | 103 | 0 | 8.4% |
| `load_skill` | 1,061 | 0 | 0 | 0% |
| `get_check_runs` | 836 | 32 | 0 | 3.8% |
| `get_pr` | 795 | 1 | 2 | 0.1% |
| `get_issue_comments` | 759 | 1 | 1 | 0.1% |
| `check_merge_readiness` | 664 | 9 | 0 | 1.4% |
| `get_issue` | 655 | 1 | 2 | 0.2% |
| `commit_and_push` | 576 | 34 | 0 | 5.9% |
| `list` | 563 | 5 | 0 | 0.9% |
| `glob` | 482 | 0 | 1 | 0% |
| `get_branch` | 468 | 4 | 0 | 0.9% |
| `write` | 438 | 7 | 0 | 1.6% |
| `create_pr` | 418 | 53 | 0 | 12.7% |
| `get_pr_diff` | 384 | 0 | 0 | 0% |
| `get_pr_reviews` | 379 | 0 | 0 | 0% |
| `request_close_issue` | 285 | 3 | 0 | 1.1% |
| `merge_pr` | 267 | 2 | 0 | 0.7% |
| `search_issues` | 237 | 0 | 0 | 0% |
| `list_pr_review_comments` | 216 | 0 | 0 | 0% |
| `search_code` | 216 | 0 | 2 | 0% |
| `update_pr` | 138 | 11 | 0 | 8% |
| `create_sub_issue` | 108 | 3 | 0 | 2.8% |
| `list_prs` | 106 | 0 | 4 | 0% |
| `search_remote_code` | 92 | 30 | 0 | 32.6% |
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
| `other` | 15,892 | 74.1% |
| `edit` | 2,067 | 9.6% |
| `search` | 1,872 | 8.7% |
| `open` | 823 | 3.8% |
| `verify` | 803 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 532 | 50.1% |
| `japanese` | 431 | 40.6% |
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

1,119 sessions.

**Ran to an end without a report:** 300 of 1,072 sessions whose last run the core recorded as `completed` — 28%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,774,072,193 tokens** over 1,175 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,173 of 1,175 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,260,399 | 5,175,119 | 20,308,488 | 73,718,100 | 2,774,072,193 |
| messages per session | 116 | 275 | 459 | 731 | 159,896 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 433 | 38.7% |
| `engineer` | 366 | 32.7% |
| `atomaton` | 312 | 27.9% |
| `architect` | 7 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 28,601 | 599 | 427 | 2.1% |
| `read` | 20,331 | 139 | 11 | 0.7% |
| `grep` | 11,775 | 186 | 38 | 1.6% |
| `edit` | 6,157 | 131 | 0 | 2.1% |
| `fetch` | 1,987 | 159 | 0 | 8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,143 | 44 | 0 | 3.8% |
| `get_pr` | 1,104 | 10 | 2 | 0.9% |
| `load_skill` | 1,094 | 9 | 0 | 0.8% |
| `get_issue_comments` | 1,082 | 1 | 11 | 0.1% |
| `get_issue` | 991 | 15 | 7 | 1.5% |
| `list` | 887 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 850 | 9 | 0 | 1.1% |
| `commit_and_push` | 749 | 43 | 0 | 5.7% |
| `glob` | 743 | 1 | 2 | 0.1% |
| `get_branch` | 656 | 4 | 0 | 0.6% |
| `write` | 617 | 9 | 0 | 1.5% |
| `create_pr` | 566 | 99 | 0 | 17.5% |
| `get_pr_diff` | 508 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 447 | 0 | 0 | 0% |
| `request_close_issue` | 377 | 4 | 0 | 1.1% |
| `search_issues` | 362 | 0 | 3 | 0% |
| `merge_pr` | 328 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 268 | 0 | 0 | 0% |
| `search_code` | 256 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 165 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `update_pr` | 138 | 11 | 0 | 8% |
| `search_remote_code` | 133 | 42 | 0 | 31.6% |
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
| `other` | 21,574 | 75.4% |
| `edit` | 2,601 | 9.1% |
| `search` | 2,355 | 8.2% |
| `verify` | 1,040 | 3.6% |
| `open` | 1,031 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 532 | 40.8% |
| `japanese` | 431 | 33.1% |
| `project/conventions` | 241 | 18.5% |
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

1,207 sessions.

**Ran to an end without a report:** 300 of 1,072 sessions whose last run the core recorded as `completed` — 28%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 88 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,774,072,193 tokens** over 1,175 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,173 of 1,175 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,260,399 | 5,175,119 | 20,308,488 | 73,718,100 | 2,774,072,193 |
| messages per session | 109 | 268 | 458 | 731 | 160,285 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 442 | 36.6% |
| `engineer` | 425 | 35.2% |
| `atomaton` | 332 | 27.5% |
| `architect` | 7 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 28,601 | 599 | 427 | 2.1% |
| `read` | 20,331 | 139 | 11 | 0.7% |
| `grep` | 11,775 | 186 | 38 | 1.6% |
| `edit` | 6,157 | 131 | 0 | 2.1% |
| `fetch` | 1,987 | 159 | 0 | 8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,143 | 44 | 0 | 3.8% |
| `get_pr` | 1,104 | 10 | 2 | 0.9% |
| `load_skill` | 1,094 | 9 | 0 | 0.8% |
| `get_issue_comments` | 1,082 | 1 | 11 | 0.1% |
| `get_issue` | 991 | 15 | 7 | 1.5% |
| `list` | 887 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 850 | 9 | 0 | 1.1% |
| `commit_and_push` | 749 | 43 | 0 | 5.7% |
| `glob` | 743 | 1 | 2 | 0.1% |
| `get_branch` | 656 | 4 | 0 | 0.6% |
| `write` | 617 | 9 | 0 | 1.5% |
| `create_pr` | 566 | 99 | 0 | 17.5% |
| `get_pr_diff` | 508 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 447 | 0 | 0 | 0% |
| `request_close_issue` | 377 | 4 | 0 | 1.1% |
| `search_issues` | 362 | 0 | 3 | 0% |
| `merge_pr` | 328 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 268 | 0 | 0 | 0% |
| `search_code` | 256 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 165 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `update_pr` | 138 | 11 | 0 | 8% |
| `search_remote_code` | 133 | 42 | 0 | 31.6% |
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
| `other` | 21,574 | 75.4% |
| `edit` | 2,601 | 9.1% |
| `search` | 2,355 | 8.2% |
| `verify` | 1,040 | 3.6% |
| `open` | 1,031 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 532 | 40.8% |
| `japanese` | 431 | 33.1% |
| `project/conventions` | 241 | 18.5% |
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
