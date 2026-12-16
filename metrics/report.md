# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-16.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,159 | 1.9% | 132 | 5,108 | 13 | 10.8 |
| Last 30 days | 2,566 | 4.9% | 175 | 5,108 | 13 | 12.0 |
| Last year | 3,346 | 5.5% | 205 | 10,246 | 14 | 13.3 |
| All time | 3,346 | 5.5% | 205 | 10,246 | 14 | 13.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,162 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

497 sessions.

**Ran to an end without a report:** 150 of 491 sessions whose last run the core recorded as `completed` — 30.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**969,179,293 tokens** over 512 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 511 of 512 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,032,983 | 4,019,818 | 11,979,849 | 30,306,423 | 969,179,293 |
| messages per session | 109 | 248 | 334 | 523 | 62,012 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 188 | 37.8% |
| `reviewer` | 168 | 33.8% |
| `atomaton` | 122 | 24.5% |
| `architect` | 12 | 2.4% |
| `designer` | 7 | 1.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 13,326 | 311 | 171 | 2.3% |
| `read` | 6,616 | 56 | 4 | 0.8% |
| `grep` | 3,290 | 40 | 2 | 1.2% |
| `edit` | 1,929 | 48 | 1 | 2.5% |
| `fetch` | 514 | 54 | 1 | 10.5% |
| `load_skill` | 457 | 1 | 1 | 0.2% |
| `get_pr` | 421 | 5 | 1 | 1.2% |
| `get_check_runs` | 413 | 16 | 0 | 3.9% |
| `get_issue_comments` | 413 | 0 | 1 | 0% |
| `check_merge_readiness` | 363 | 6 | 0 | 1.7% |
| `commit_and_push` | 363 | 32 | 1 | 8.8% |
| `write` | 329 | 4 | 0 | 1.2% |
| `get_issue` | 310 | 0 | 0 | 0% |
| `create_pr` | 239 | 28 | 1 | 11.7% |
| `get_pr_diff` | 231 | 1 | 0 | 0.4% |
| `get_branch` | 208 | 4 | 0 | 1.9% |
| `get_pr_reviews` | 170 | 1 | 0 | 0.6% |
| `request_close_issue` | 164 | 1 | 0 | 0.6% |
| `glob` | 159 | 0 | 1 | 0% |
| `update_pr` | 136 | 12 | 0 | 8.8% |
| `merge_pr` | 135 | 2 | 0 | 1.5% |
| `list` | 114 | 1 | 0 | 0.9% |
| `render` | 112 | 1 | 0 | 0.9% |
| `search_code` | 94 | 0 | 0 | 0% |
| `search_issues` | 91 | 0 | 0 | 0% |
| `list_pr_review_comments` | 89 | 0 | 0 | 0% |
| `create_sub_issue` | 83 | 2 | 0 | 2.4% |
| `launch_sub_agent` | 50 | 2 | 0 | 4% |
| `merge_base_into_branch` | 40 | 10 | 0 | 25% |
| `list_prs` | 37 | 0 | 0 | 0% |
| `delegate` | 32 | 1 | 0 | 3.1% |
| `search_remote_code` | 24 | 6 | 0 | 25% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `sync_branch` | 18 | 11 | 0 | 61.1% |
| `delegate_readonly_large` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `delegate_large` | 12 | 2 | 0 | 16.7% |
| `delegate_readonly` | 12 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `reload_environment` | 6 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 9,899 | 74.3% |
| `edit` | 1,601 | 12% |
| `search` | 947 | 7.1% |
| `open` | 506 | 3.8% |
| `verify` | 373 | 2.8% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 248 | 54.3% |
| `japanese` | 183 | 40% |
| `invariant-shape` | 11 | 2.4% |
| `web-search` | 6 | 1.3% |
| `vector-design` | 3 | 0.7% |
| `reference-repos` | 2 | 0.4% |
| `visual-design` | 2 | 0.4% |
| `atomaton-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |

## Last 30 days

1,145 sessions.

**Ran to an end without a report:** 337 of 1,106 sessions whose last run the core recorded as `completed` — 30.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,253,411,027 tokens** over 1,114 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 1,113 of 1,114 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,179,634 | 4,260,230 | 11,979,849 | 35,882,108 | 2,253,411,027 |
| messages per session | 110 | 245 | 355 | 598 | 146,853 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 419 | 36.6% |
| `engineer` | 390 | 34.1% |
| `atomaton` | 312 | 27.2% |
| `architect` | 16 | 1.4% |
| `designer` | 8 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 28,822 | 647 | 426 | 2.2% |
| `read` | 17,898 | 147 | 15 | 0.8% |
| `grep` | 8,825 | 103 | 19 | 1.2% |
| `edit` | 5,185 | 127 | 1 | 2.4% |
| `fetch` | 1,324 | 96 | 1 | 7.3% |
| `load_skill` | 1,279 | 1 | 1 | 0.1% |
| `get_check_runs` | 1,036 | 39 | 0 | 3.8% |
| `get_issue_comments` | 1,025 | 1 | 2 | 0.1% |
| `get_pr` | 1,010 | 6 | 3 | 0.6% |
| `get_issue` | 848 | 1 | 2 | 0.1% |
| `check_merge_readiness` | 845 | 10 | 0 | 1.2% |
| `commit_and_push` | 779 | 56 | 1 | 7.2% |
| `write` | 668 | 10 | 0 | 1.5% |
| `list` | 592 | 4 | 0 | 0.7% |
| `get_branch` | 575 | 4 | 0 | 0.7% |
| `create_pr` | 546 | 63 | 1 | 11.5% |
| `glob` | 527 | 0 | 1 | 0% |
| `get_pr_diff` | 512 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 459 | 1 | 0 | 0.2% |
| `request_close_issue` | 383 | 4 | 0 | 1% |
| `merge_pr` | 340 | 2 | 0 | 0.6% |
| `search_issues` | 272 | 0 | 0 | 0% |
| `search_code` | 265 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 224 | 20 | 0 | 8.9% |
| `create_sub_issue` | 171 | 5 | 0 | 2.9% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 119 | 0 | 4 | 0% |
| `search_remote_code` | 111 | 32 | 0 | 28.8% |
| `launch_sub_agent` | 100 | 2 | 0 | 2% |
| `merge_base_into_branch` | 91 | 12 | 0 | 13.2% |
| `delegate` | 63 | 2 | 0 | 3.2% |
| `delegate_readonly` | 60 | 0 | 0 | 0% |
| `create_root_issue` | 48 | 1 | 0 | 2.1% |
| `sync_branch` | 42 | 18 | 0 | 42.9% |
| `delegate_large` | 34 | 3 | 0 | 8.8% |
| `list_issues` | 31 | 2 | 0 | 6.5% |
| `delegate_readonly_large` | 28 | 0 | 0 | 0% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 21,063 | 73.1% |
| `edit` | 3,013 | 10.5% |
| `search` | 2,549 | 8.8% |
| `open` | 1,181 | 4.1% |
| `verify` | 1,016 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 682 | 53.3% |
| `japanese` | 529 | 41.4% |
| `invariant-shape` | 16 | 1.3% |
| `project/conventions` | 16 | 1.3% |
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

1,445 sessions.

**Ran to an end without a report:** 392 of 1,393 sessions whose last run the core recorded as `completed` — 28.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,364,346,044 tokens** over 1,504 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,501 of 1,504 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,220,259 | 4,914,173 | 17,629,142 | 73,718,100 | 3,364,346,044 |
| messages per session | 113 | 268 | 450 | 731 | 198,327 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 543 | 37.6% |
| `engineer` | 487 | 33.7% |
| `atomaton` | 390 | 27% |
| `architect` | 17 | 1.2% |
| `designer` | 8 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,093 | 815 | 547 | 2.2% |
| `read` | 24,039 | 179 | 15 | 0.7% |
| `grep` | 13,599 | 215 | 39 | 1.6% |
| `edit` | 7,345 | 162 | 1 | 2.2% |
| `fetch` | 2,366 | 194 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,378 | 1 | 12 | 0.1% |
| `get_check_runs` | 1,375 | 52 | 0 | 3.8% |
| `load_skill` | 1,360 | 10 | 1 | 0.7% |
| `get_pr` | 1,359 | 15 | 3 | 1.1% |
| `get_issue` | 1,208 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,052 | 10 | 0 | 1% |
| `commit_and_push` | 975 | 65 | 1 | 6.7% |
| `list` | 954 | 9 | 0 | 0.9% |
| `write` | 867 | 12 | 0 | 1.4% |
| `glob` | 845 | 1 | 2 | 0.1% |
| `get_branch` | 780 | 4 | 0 | 0.5% |
| `create_pr` | 716 | 118 | 1 | 16.5% |
| `get_pr_diff` | 651 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `request_close_issue` | 485 | 5 | 0 | 1% |
| `merge_pr` | 405 | 2 | 0 | 0.5% |
| `search_issues` | 403 | 0 | 3 | 0% |
| `search_code` | 317 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 224 | 20 | 0 | 8.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 193 | 5 | 0 | 2.6% |
| `list_prs` | 186 | 0 | 4 | 0% |
| `search_remote_code` | 154 | 46 | 0 | 29.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 126 | 4 | 0 | 3.2% |
| `merge_base_into_branch` | 95 | 12 | 0 | 12.6% |
| `delegate` | 92 | 2 | 0 | 2.2% |
| `delegate_readonly` | 89 | 0 | 0 | 0% |
| `create_root_issue` | 81 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 58 | 25 | 0 | 43.1% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 42 | 3 | 0 | 7.1% |
| `delegate_readonly_large` | 35 | 0 | 3 | 0% |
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
| `other` | 27,672 | 74.6% |
| `edit` | 3,645 | 9.8% |
| `search` | 3,076 | 8.3% |
| `open` | 1,444 | 3.9% |
| `verify` | 1,256 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 682 | 43.4% |
| `japanese` | 529 | 33.7% |
| `project/conventions` | 241 | 15.4% |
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

1,560 sessions.

**Ran to an end without a report:** 392 of 1,393 sessions whose last run the core recorded as `completed` — 28.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 115 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,364,346,044 tokens** over 1,504 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,501 of 1,504 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,220,259 | 4,914,173 | 17,629,142 | 73,718,100 | 3,364,346,044 |
| messages per session | 105 | 259 | 445 | 731 | 198,809 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 568 | 36.4% |
| `reviewer` | 552 | 35.4% |
| `atomaton` | 414 | 26.5% |
| `architect` | 17 | 1.1% |
| `designer` | 8 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,093 | 815 | 547 | 2.2% |
| `read` | 24,039 | 179 | 15 | 0.7% |
| `grep` | 13,599 | 215 | 39 | 1.6% |
| `edit` | 7,345 | 162 | 1 | 2.2% |
| `fetch` | 2,366 | 194 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,378 | 1 | 12 | 0.1% |
| `get_check_runs` | 1,375 | 52 | 0 | 3.8% |
| `load_skill` | 1,360 | 10 | 1 | 0.7% |
| `get_pr` | 1,359 | 15 | 3 | 1.1% |
| `get_issue` | 1,208 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,052 | 10 | 0 | 1% |
| `commit_and_push` | 975 | 65 | 1 | 6.7% |
| `list` | 954 | 9 | 0 | 0.9% |
| `write` | 867 | 12 | 0 | 1.4% |
| `glob` | 845 | 1 | 2 | 0.1% |
| `get_branch` | 780 | 4 | 0 | 0.5% |
| `create_pr` | 716 | 118 | 1 | 16.5% |
| `get_pr_diff` | 651 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `request_close_issue` | 485 | 5 | 0 | 1% |
| `merge_pr` | 405 | 2 | 0 | 0.5% |
| `search_issues` | 403 | 0 | 3 | 0% |
| `search_code` | 317 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 224 | 20 | 0 | 8.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 193 | 5 | 0 | 2.6% |
| `list_prs` | 186 | 0 | 4 | 0% |
| `search_remote_code` | 154 | 46 | 0 | 29.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `launch_sub_agent` | 126 | 4 | 0 | 3.2% |
| `merge_base_into_branch` | 95 | 12 | 0 | 12.6% |
| `delegate` | 92 | 2 | 0 | 2.2% |
| `delegate_readonly` | 89 | 0 | 0 | 0% |
| `create_root_issue` | 81 | 2 | 0 | 2.5% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 58 | 25 | 0 | 43.1% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_large` | 42 | 3 | 0 | 7.1% |
| `delegate_readonly_large` | 35 | 0 | 3 | 0% |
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
| `other` | 27,672 | 74.6% |
| `edit` | 3,645 | 9.8% |
| `search` | 3,076 | 8.3% |
| `open` | 1,444 | 3.9% |
| `verify` | 1,256 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 682 | 43.4% |
| `japanese` | 529 | 33.7% |
| `project/conventions` | 241 | 15.4% |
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
