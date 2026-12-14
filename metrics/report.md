# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-14.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,075 | 3.7% | 161 | 5,108 | 14 | 11.1 |
| Last 30 days | 2,222 | 5.8% | 185 | 5,108 | 14 | 12.2 |
| Last year | 2,964 | 6% | 213 | 10,246 | 14 | 13.7 |
| All time | 2,964 | 6% | 213 | 10,246 | 14 | 13.7 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,785 |
| `failed` | 138 |
| `stopped` | 37 |
| `context_limit` | 4 |

## Last 7 days

467 sessions.

**Ran to an end without a report:** 143 of 441 sessions whose last run the core recorded as `completed` — 32.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,070,962,172 tokens** over 460 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.2% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,259,162 | 4,610,700 | 27,870,484 | 35,882,108 | 1,070,962,172 |
| messages per session | 120 | 256 | 337 | 523 | 63,972 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 172 | 36.8% |
| `reviewer` | 156 | 33.4% |
| `atomaton` | 131 | 28.1% |
| `architect` | 7 | 1.5% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,526 | 279 | 166 | 2.1% |
| `read` | 7,621 | 46 | 5 | 0.6% |
| `grep` | 3,747 | 41 | 5 | 1.1% |
| `edit` | 2,093 | 52 | 0 | 2.5% |
| `fetch` | 535 | 55 | 1 | 10.3% |
| `load_skill` | 485 | 0 | 0 | 0% |
| `get_issue_comments` | 438 | 0 | 0 | 0% |
| `get_check_runs` | 412 | 19 | 0 | 4.6% |
| `get_pr` | 412 | 3 | 0 | 0.7% |
| `check_merge_readiness` | 355 | 6 | 0 | 1.7% |
| `get_issue` | 330 | 0 | 0 | 0% |
| `commit_and_push` | 324 | 25 | 0 | 7.7% |
| `write` | 251 | 4 | 0 | 1.6% |
| `get_pr_diff` | 239 | 1 | 0 | 0.4% |
| `get_branch` | 219 | 4 | 0 | 1.8% |
| `create_pr` | 199 | 10 | 0 | 5% |
| `get_pr_reviews` | 185 | 0 | 0 | 0% |
| `glob` | 147 | 0 | 1 | 0% |
| `merge_pr` | 138 | 2 | 0 | 1.4% |
| `request_close_issue` | 137 | 2 | 0 | 1.5% |
| `list` | 125 | 1 | 0 | 0.8% |
| `update_pr` | 120 | 9 | 0 | 7.5% |
| `list_pr_review_comments` | 107 | 0 | 0 | 0% |
| `search_code` | 104 | 0 | 0 | 0% |
| `search_issues` | 99 | 0 | 0 | 0% |
| `create_sub_issue` | 68 | 2 | 0 | 2.9% |
| `list_prs` | 33 | 0 | 0 | 0% |
| `launch_sub_agent` | 32 | 1 | 0 | 3.1% |
| `delegate` | 29 | 1 | 0 | 3.4% |
| `search_remote_code` | 29 | 5 | 0 | 17.2% |
| `merge_base_into_branch` | 28 | 2 | 0 | 7.1% |
| `delegate_large` | 15 | 1 | 0 | 6.7% |
| `sync_branch` | 11 | 7 | 0 | 63.6% |
| `delegate_readonly` | 9 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `create_root_issue` | 8 | 0 | 0 | 0% |
| `publish_draft` | 5 | 0 | 0 | 0% |
| `delegate_readonly_large` | 4 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 9,888 | 73.1% |
| `edit` | 1,404 | 10.4% |
| `search` | 1,208 | 8.9% |
| `open` | 582 | 4.3% |
| `verify` | 444 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 265 | 54.6% |
| `japanese` | 201 | 41.4% |
| `invariant-shape` | 10 | 2.1% |
| `web-search` | 5 | 1% |
| `atomaton-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `visual-design` | 1 | 0.2% |

## Last 30 days

987 sessions.

**Ran to an end without a report:** 293 of 946 sessions whose last run the core recorded as `completed` — 31%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,060,442,923 tokens** over 956 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 955 of 956 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,249,680 | 4,610,700 | 16,096,532 | 35,882,108 | 2,060,442,923 |
| messages per session | 114 | 251 | 394 | 598 | 132,470 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 367 | 37.2% |
| `engineer` | 330 | 33.4% |
| `atomaton` | 278 | 28.2% |
| `architect` | 10 | 1% |
| `designer` | 2 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 25,603 | 542 | 373 | 2.1% |
| `read` | 16,734 | 128 | 14 | 0.8% |
| `grep` | 8,540 | 94 | 21 | 1.1% |
| `edit` | 4,754 | 116 | 0 | 2.4% |
| `fetch` | 1,316 | 122 | 1 | 9.3% |
| `load_skill` | 1,168 | 0 | 0 | 0% |
| `get_issue_comments` | 936 | 1 | 1 | 0.1% |
| `get_check_runs` | 930 | 35 | 0 | 3.8% |
| `get_pr` | 908 | 4 | 2 | 0.4% |
| `get_issue` | 763 | 1 | 2 | 0.1% |
| `check_merge_readiness` | 756 | 10 | 0 | 1.3% |
| `commit_and_push` | 664 | 46 | 0 | 6.9% |
| `list` | 586 | 4 | 0 | 0.7% |
| `get_branch` | 529 | 4 | 0 | 0.8% |
| `write` | 518 | 8 | 0 | 1.5% |
| `glob` | 511 | 0 | 1 | 0% |
| `create_pr` | 459 | 44 | 0 | 9.6% |
| `get_pr_diff` | 447 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 423 | 0 | 0 | 0% |
| `request_close_issue` | 322 | 4 | 0 | 1.2% |
| `merge_pr` | 304 | 2 | 0 | 0.7% |
| `search_issues` | 258 | 0 | 0 | 0% |
| `search_code` | 250 | 0 | 2 | 0% |
| `list_pr_review_comments` | 242 | 0 | 0 | 0% |
| `update_pr` | 177 | 13 | 0 | 7.3% |
| `create_sub_issue` | 134 | 5 | 0 | 3.7% |
| `list_prs` | 114 | 0 | 4 | 0% |
| `search_remote_code` | 108 | 32 | 0 | 29.6% |
| `launch_sub_agent` | 74 | 1 | 0 | 1.4% |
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
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 18,752 | 73.2% |
| `edit` | 2,487 | 9.7% |
| `search` | 2,359 | 9.2% |
| `open` | 1,049 | 4.1% |
| `verify` | 956 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 610 | 52.2% |
| `japanese` | 480 | 41.1% |
| `project/conventions` | 25 | 2.1% |
| `writing/japanese` | 14 | 1.2% |
| `invariant-shape` | 13 | 1.1% |
| `web-search` | 13 | 1.1% |
| `pipeline-setup` | 3 | 0.3% |
| `research/web-search` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `visual-design` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |

## Last year

1,272 sessions.

**Ran to an end without a report:** 345 of 1,220 sessions whose last run the core recorded as `completed` — 28.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,108,153,798 tokens** over 1,327 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,325 of 1,327 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,266,684 | 5,062,615 | 20,635,167 | 73,718,100 | 3,108,153,798 |
| messages per session | 116 | 273 | 459 | 731 | 180,952 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 484 | 38.1% |
| `engineer` | 422 | 33.2% |
| `atomaton` | 354 | 27.8% |
| `architect` | 10 | 0.8% |
| `designer` | 2 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 33,354 | 702 | 487 | 2.1% |
| `read` | 22,521 | 157 | 14 | 0.7% |
| `grep` | 12,925 | 203 | 39 | 1.6% |
| `edit` | 6,853 | 151 | 0 | 2.2% |
| `fetch` | 2,221 | 187 | 1 | 8.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,269 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,255 | 47 | 0 | 3.7% |
| `get_pr` | 1,238 | 13 | 2 | 1.1% |
| `load_skill` | 1,227 | 9 | 0 | 0.7% |
| `get_issue` | 1,111 | 15 | 7 | 1.4% |
| `check_merge_readiness` | 952 | 10 | 0 | 1.1% |
| `list` | 922 | 9 | 0 | 1% |
| `commit_and_push` | 852 | 55 | 0 | 6.5% |
| `glob` | 796 | 1 | 2 | 0.1% |
| `get_branch` | 721 | 4 | 0 | 0.6% |
| `write` | 712 | 10 | 0 | 1.4% |
| `create_pr` | 624 | 99 | 0 | 15.9% |
| `get_pr_diff` | 581 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 499 | 0 | 0 | 0% |
| `request_close_issue` | 420 | 5 | 0 | 1.2% |
| `search_issues` | 383 | 0 | 3 | 0% |
| `merge_pr` | 367 | 2 | 0 | 0.5% |
| `list_pr_review_comments` | 300 | 0 | 0 | 0% |
| `search_code` | 297 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `update_pr` | 177 | 13 | 0 | 7.3% |
| `list_prs` | 174 | 0 | 4 | 0% |
| `create_sub_issue` | 154 | 5 | 0 | 3.2% |
| `search_remote_code` | 149 | 44 | 0 | 29.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 99 | 3 | 0 | 3% |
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
| `reload_environment` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 24,906 | 74.7% |
| `edit` | 3,104 | 9.3% |
| `search` | 2,863 | 8.6% |
| `open` | 1,288 | 3.9% |
| `verify` | 1,193 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 610 | 42.4% |
| `japanese` | 480 | 33.4% |
| `project/conventions` | 241 | 16.8% |
| `writing/japanese` | 33 | 2.3% |
| `invariant-shape` | 13 | 0.9% |
| `web-search` | 13 | 0.9% |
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

1,380 sessions.

**Ran to an end without a report:** 345 of 1,220 sessions whose last run the core recorded as `completed` — 28.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 108 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,108,153,798 tokens** over 1,327 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,325 of 1,327 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,266,684 | 5,062,615 | 20,635,167 | 73,718,100 | 3,108,153,798 |
| messages per session | 109 | 264 | 458 | 731 | 181,414 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 497 | 36% |
| `reviewer` | 493 | 35.7% |
| `atomaton` | 378 | 27.4% |
| `architect` | 10 | 0.7% |
| `designer` | 2 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 33,354 | 702 | 487 | 2.1% |
| `read` | 22,521 | 157 | 14 | 0.7% |
| `grep` | 12,925 | 203 | 39 | 1.6% |
| `edit` | 6,853 | 151 | 0 | 2.2% |
| `fetch` | 2,221 | 187 | 1 | 8.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,269 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,255 | 47 | 0 | 3.7% |
| `get_pr` | 1,238 | 13 | 2 | 1.1% |
| `load_skill` | 1,227 | 9 | 0 | 0.7% |
| `get_issue` | 1,111 | 15 | 7 | 1.4% |
| `check_merge_readiness` | 952 | 10 | 0 | 1.1% |
| `list` | 922 | 9 | 0 | 1% |
| `commit_and_push` | 852 | 55 | 0 | 6.5% |
| `glob` | 796 | 1 | 2 | 0.1% |
| `get_branch` | 721 | 4 | 0 | 0.6% |
| `write` | 712 | 10 | 0 | 1.4% |
| `create_pr` | 624 | 99 | 0 | 15.9% |
| `get_pr_diff` | 581 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 499 | 0 | 0 | 0% |
| `request_close_issue` | 420 | 5 | 0 | 1.2% |
| `search_issues` | 383 | 0 | 3 | 0% |
| `merge_pr` | 367 | 2 | 0 | 0.5% |
| `list_pr_review_comments` | 300 | 0 | 0 | 0% |
| `search_code` | 297 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `update_pr` | 177 | 13 | 0 | 7.3% |
| `list_prs` | 174 | 0 | 4 | 0% |
| `create_sub_issue` | 154 | 5 | 0 | 3.2% |
| `search_remote_code` | 149 | 44 | 0 | 29.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 99 | 3 | 0 | 3% |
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
| `reload_environment` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 24,906 | 74.7% |
| `edit` | 3,104 | 9.3% |
| `search` | 2,863 | 8.6% |
| `open` | 1,288 | 3.9% |
| `verify` | 1,193 | 3.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 610 | 42.4% |
| `japanese` | 480 | 33.4% |
| `project/conventions` | 241 | 16.8% |
| `writing/japanese` | 33 | 2.3% |
| `invariant-shape` | 13 | 0.9% |
| `web-search` | 13 | 0.9% |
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
