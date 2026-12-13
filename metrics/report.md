# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-13.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 983 | 3.3% | 163 | 5,108 | 13 | 11.8 |
| Last 30 days | 2,090 | 5.6% | 191 | 5,108 | 13 | 12.3 |
| Last year | 2,817 | 6% | 215 | 10,246 | 14 | 13.9 |
| All time | 2,817 | 6% | 215 | 10,246 | 14 | 13.9 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,649 |
| `failed` | 133 |
| `stopped` | 32 |
| `context_limit` | 3 |

## Last 7 days

416 sessions.

**Ran to an end without a report:** 130 of 394 sessions whose last run the core recorded as `completed` — 33%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**934,909,133 tokens** over 416 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,230,830 | 4,527,281 | 22,942,755 | 35,882,108 | 934,909,133 |
| messages per session | 117 | 259 | 337 | 403 | 56,916 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 144 | 34.6% |
| `engineer` | 142 | 34.1% |
| `atomaton` | 124 | 29.8% |
| `architect` | 5 | 1.2% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,394 | 237 | 139 | 2.1% |
| `read` | 7,150 | 44 | 2 | 0.6% |
| `grep` | 3,595 | 33 | 6 | 0.9% |
| `edit` | 1,880 | 43 | 0 | 2.3% |
| `load_skill` | 443 | 0 | 0 | 0% |
| `get_check_runs` | 392 | 18 | 0 | 4.6% |
| `get_issue_comments` | 391 | 0 | 0 | 0% |
| `fetch` | 386 | 35 | 0 | 9.1% |
| `get_pr` | 374 | 0 | 0 | 0% |
| `check_merge_readiness` | 337 | 5 | 0 | 1.5% |
| `get_issue` | 294 | 0 | 0 | 0% |
| `commit_and_push` | 284 | 17 | 0 | 6% |
| `get_pr_diff` | 222 | 0 | 0 | 0% |
| `get_branch` | 210 | 4 | 0 | 1.9% |
| `write` | 178 | 4 | 0 | 2.2% |
| `create_pr` | 177 | 11 | 0 | 6.2% |
| `get_pr_reviews` | 174 | 0 | 0 | 0% |
| `merge_pr` | 131 | 2 | 0 | 1.5% |
| `request_close_issue` | 130 | 3 | 0 | 2.3% |
| `glob` | 129 | 0 | 1 | 0% |
| `list` | 118 | 0 | 0 | 0% |
| `update_pr` | 105 | 8 | 0 | 7.6% |
| `search_code` | 100 | 0 | 0 | 0% |
| `list_pr_review_comments` | 96 | 0 | 0 | 0% |
| `search_issues` | 95 | 0 | 0 | 0% |
| `create_sub_issue` | 59 | 2 | 0 | 3.4% |
| `launch_sub_agent` | 29 | 0 | 0 | 0% |
| `list_prs` | 28 | 0 | 0 | 0% |
| `merge_base_into_branch` | 28 | 2 | 0 | 7.1% |
| `search_remote_code` | 25 | 4 | 0 | 16% |
| `delegate` | 24 | 0 | 0 | 0% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 12 | 7 | 0 | 58.3% |
| `delegate_readonly` | 10 | 0 | 0 | 0% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `publish_draft` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 8,337 | 73.2% |
| `edit` | 1,185 | 10.4% |
| `search` | 992 | 8.7% |
| `open` | 443 | 3.9% |
| `verify` | 437 | 3.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 240 | 54.2% |
| `japanese` | 189 | 42.7% |
| `invariant-shape` | 7 | 1.6% |
| `web-search` | 4 | 0.9% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

918 sessions.

**Ran to an end without a report:** 272 of 882 sessions whose last run the core recorded as `completed` — 30.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,913,601,160 tokens** over 901 runs that reported them, **98.9% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 899 of 901 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,227,988 | 4,633,477 | 12,751,838 | 35,882,108 | 1,913,601,160 |
| messages per session | 114 | 252 | 373 | 598 | 123,491 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 349 | 38% |
| `engineer` | 299 | 32.6% |
| `atomaton` | 260 | 28.3% |
| `architect` | 8 | 0.9% |
| `designer` | 2 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 23,156 | 488 | 332 | 2.1% |
| `read` | 16,010 | 119 | 11 | 0.7% |
| `grep` | 8,337 | 88 | 21 | 1.1% |
| `edit` | 4,474 | 106 | 0 | 2.4% |
| `fetch` | 1,223 | 108 | 0 | 8.8% |
| `load_skill` | 1,108 | 0 | 0 | 0% |
| `get_check_runs` | 891 | 34 | 0 | 3.8% |
| `get_issue_comments` | 873 | 1 | 1 | 0.1% |
| `get_pr` | 852 | 1 | 2 | 0.1% |
| `check_merge_readiness` | 723 | 9 | 0 | 1.2% |
| `get_issue` | 707 | 1 | 2 | 0.1% |
| `commit_and_push` | 610 | 35 | 0 | 5.7% |
| `list` | 573 | 4 | 0 | 0.7% |
| `get_branch` | 504 | 4 | 0 | 0.8% |
| `glob` | 491 | 0 | 1 | 0% |
| `write` | 448 | 8 | 0 | 1.8% |
| `create_pr` | 429 | 46 | 0 | 10.7% |
| `get_pr_diff` | 419 | 0 | 0 | 0% |
| `get_pr_reviews` | 405 | 0 | 0 | 0% |
| `request_close_issue` | 304 | 4 | 0 | 1.3% |
| `merge_pr` | 287 | 2 | 0 | 0.7% |
| `search_issues` | 247 | 0 | 0 | 0% |
| `search_code` | 230 | 0 | 2 | 0% |
| `list_pr_review_comments` | 229 | 0 | 0 | 0% |
| `update_pr` | 161 | 12 | 0 | 7.5% |
| `create_sub_issue` | 118 | 5 | 0 | 4.2% |
| `list_prs` | 107 | 0 | 4 | 0% |
| `search_remote_code` | 101 | 30 | 0 | 29.7% |
| `merge_base_into_branch` | 71 | 4 | 0 | 5.6% |
| `launch_sub_agent` | 65 | 0 | 0 | 0% |
| `delegate_readonly` | 53 | 0 | 0 | 0% |
| `create_root_issue` | 44 | 1 | 0 | 2.3% |
| `delegate` | 44 | 1 | 0 | 2.3% |
| `sync_branch` | 31 | 10 | 0 | 32.3% |
| `delegate_large` | 28 | 2 | 0 | 7.1% |
| `list_issues` | 27 | 2 | 0 | 7.4% |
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
| `other` | 17,142 | 74% |
| `edit` | 2,234 | 9.6% |
| `search` | 2,048 | 8.8% |
| `open` | 866 | 3.7% |
| `verify` | 866 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 568 | 51.3% |
| `japanese` | 457 | 41.2% |
| `project/conventions` | 29 | 2.6% |
| `writing/japanese` | 19 | 1.7% |
| `web-search` | 12 | 1.1% |
| `invariant-shape` | 10 | 0.9% |
| `research/web-search` | 4 | 0.4% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `visual-design` | 2 | 0.2% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |

## Last year

1,197 sessions.

**Ran to an end without a report:** 324 of 1,150 sessions whose last run the core recorded as `completed` — 28.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,920,799,507 tokens** over 1,262 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,260 of 1,262 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,645 | 5,040,204 | 20,308,488 | 73,718,100 | 2,920,799,507 |
| messages per session | 115 | 275 | 459 | 731 | 170,509 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 462 | 38.6% |
| `engineer` | 389 | 32.5% |
| `atomaton` | 336 | 28.1% |
| `architect` | 8 | 0.7% |
| `designer` | 2 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 30,715 | 640 | 446 | 2.1% |
| `read` | 21,537 | 147 | 11 | 0.7% |
| `grep` | 12,487 | 195 | 38 | 1.6% |
| `edit` | 6,525 | 140 | 0 | 2.1% |
| `fetch` | 2,065 | 167 | 0 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,209 | 46 | 0 | 3.8% |
| `get_issue_comments` | 1,200 | 1 | 11 | 0.1% |
| `get_pr` | 1,176 | 10 | 2 | 0.9% |
| `load_skill` | 1,157 | 9 | 0 | 0.8% |
| `get_issue` | 1,052 | 15 | 7 | 1.4% |
| `check_merge_readiness` | 914 | 9 | 0 | 1% |
| `list` | 905 | 8 | 0 | 0.9% |
| `commit_and_push` | 795 | 44 | 0 | 5.5% |
| `glob` | 769 | 1 | 2 | 0.1% |
| `get_branch` | 692 | 4 | 0 | 0.6% |
| `write` | 635 | 10 | 0 | 1.6% |
| `create_pr` | 591 | 99 | 0 | 16.8% |
| `get_pr_diff` | 549 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 476 | 0 | 0 | 0% |
| `request_close_issue` | 401 | 5 | 0 | 1.2% |
| `search_issues` | 372 | 0 | 3 | 0% |
| `merge_pr` | 349 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 283 | 0 | 0 | 0% |
| `search_code` | 277 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 166 | 0 | 4 | 0% |
| `update_pr` | 161 | 12 | 0 | 7.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 142 | 42 | 0 | 29.6% |
| `create_sub_issue` | 138 | 5 | 0 | 3.6% |
| `launch_sub_agent` | 90 | 2 | 0 | 2.2% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 75 | 4 | 0 | 5.3% |
| `delegate` | 72 | 1 | 0 | 1.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 46 | 17 | 0 | 37% |
| `list_issues` | 43 | 2 | 0 | 4.7% |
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
| `other` | 23,126 | 75.3% |
| `edit` | 2,829 | 9.2% |
| `search` | 2,552 | 8.3% |
| `open` | 1,105 | 3.6% |
| `verify` | 1,103 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 568 | 41.6% |
| `japanese` | 457 | 33.4% |
| `project/conventions` | 241 | 17.6% |
| `writing/japanese` | 33 | 2.4% |
| `web-search` | 12 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.7% |
| `invariant-shape` | 10 | 0.7% |
| `research/web-search` | 10 | 0.7% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.1% |
| `visual-design` | 2 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |

## All time

1,290 sessions.

**Ran to an end without a report:** 324 of 1,150 sessions whose last run the core recorded as `completed` — 28.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 93 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,920,799,507 tokens** over 1,262 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 1,260 of 1,262 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,242,645 | 5,040,204 | 20,308,488 | 73,718,100 | 2,920,799,507 |
| messages per session | 110 | 268 | 458 | 731 | 170,923 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 471 | 36.5% |
| `engineer` | 453 | 35.1% |
| `atomaton` | 356 | 27.6% |
| `architect` | 8 | 0.6% |
| `designer` | 2 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 30,715 | 640 | 446 | 2.1% |
| `read` | 21,537 | 147 | 11 | 0.7% |
| `grep` | 12,487 | 195 | 38 | 1.6% |
| `edit` | 6,525 | 140 | 0 | 2.1% |
| `fetch` | 2,065 | 167 | 0 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,209 | 46 | 0 | 3.8% |
| `get_issue_comments` | 1,200 | 1 | 11 | 0.1% |
| `get_pr` | 1,176 | 10 | 2 | 0.9% |
| `load_skill` | 1,157 | 9 | 0 | 0.8% |
| `get_issue` | 1,052 | 15 | 7 | 1.4% |
| `check_merge_readiness` | 914 | 9 | 0 | 1% |
| `list` | 905 | 8 | 0 | 0.9% |
| `commit_and_push` | 795 | 44 | 0 | 5.5% |
| `glob` | 769 | 1 | 2 | 0.1% |
| `get_branch` | 692 | 4 | 0 | 0.6% |
| `write` | 635 | 10 | 0 | 1.6% |
| `create_pr` | 591 | 99 | 0 | 16.8% |
| `get_pr_diff` | 549 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 476 | 0 | 0 | 0% |
| `request_close_issue` | 401 | 5 | 0 | 1.2% |
| `search_issues` | 372 | 0 | 3 | 0% |
| `merge_pr` | 349 | 2 | 0 | 0.6% |
| `list_pr_review_comments` | 283 | 0 | 0 | 0% |
| `search_code` | 277 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 166 | 0 | 4 | 0% |
| `update_pr` | 161 | 12 | 0 | 7.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 142 | 42 | 0 | 29.6% |
| `create_sub_issue` | 138 | 5 | 0 | 3.6% |
| `launch_sub_agent` | 90 | 2 | 0 | 2.2% |
| `delegate_readonly` | 79 | 0 | 0 | 0% |
| `create_root_issue` | 76 | 2 | 0 | 2.6% |
| `merge_base_into_branch` | 75 | 4 | 0 | 5.3% |
| `delegate` | 72 | 1 | 0 | 1.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 46 | 17 | 0 | 37% |
| `list_issues` | 43 | 2 | 0 | 4.7% |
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
| `other` | 23,126 | 75.3% |
| `edit` | 2,829 | 9.2% |
| `search` | 2,552 | 8.3% |
| `open` | 1,105 | 3.6% |
| `verify` | 1,103 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 568 | 41.6% |
| `japanese` | 457 | 33.4% |
| `project/conventions` | 241 | 17.6% |
| `writing/japanese` | 33 | 2.4% |
| `web-search` | 12 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.7% |
| `invariant-shape` | 10 | 0.7% |
| `research/web-search` | 10 | 0.7% |
| `engineering/environment` | 7 | 0.5% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `environment` | 2 | 0.1% |
| `visual-design` | 2 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-10 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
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
