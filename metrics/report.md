# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-08.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 757 | 6.5% | 270 | 4,828 | 17 | 13.7 |
| Last 30 days | 1,351 | 9.3% | 237 | 5,064 | 14 | 13.7 |
| Last year | 1,993 | 7.9% | 246 | 10,246 | 14 | 15.3 |
| All time | 1,993 | 7.9% | 246 | 10,246 | 14 | 15.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,835 |
| `failed` | 125 |
| `stopped` | 30 |
| `context_limit` | 3 |

## Last 7 days

382 sessions.

**Ran to an end without a report:** 105 of 355 sessions whose last run the core recorded as `completed` — 29.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**768,537,841 tokens** over 331 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,448,559 | 5,062,615 | 11,772,980 | 30,692,076 | 768,537,841 |
| messages per session | 110 | 243 | 458 | 598 | 50,999 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 143 | 37.4% |
| `atomaton` | 125 | 32.7% |
| `engineer` | 112 | 29.3% |
| `architect` | 2 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 9,251 | 198 | 161 | 2.1% |
| `read` | 7,067 | 63 | 9 | 0.9% |
| `grep` | 3,219 | 33 | 10 | 1% |
| `edit` | 1,885 | 43 | 0 | 2.3% |
| `load_skill` | 478 | 0 | 0 | 0% |
| `fetch` | 463 | 31 | 0 | 6.7% |
| `get_issue_comments` | 368 | 1 | 1 | 0.3% |
| `get_check_runs` | 363 | 14 | 0 | 3.9% |
| `get_pr` | 326 | 0 | 2 | 0% |
| `get_issue` | 324 | 0 | 2 | 0% |
| `check_merge_readiness` | 289 | 4 | 0 | 1.4% |
| `list` | 246 | 0 | 0 | 0% |
| `get_branch` | 244 | 0 | 0 | 0% |
| `commit_and_push` | 230 | 13 | 0 | 5.7% |
| `glob` | 203 | 0 | 0 | 0% |
| `write` | 175 | 3 | 0 | 1.7% |
| `get_pr_diff` | 168 | 0 | 0 | 0% |
| `get_pr_reviews` | 164 | 0 | 0 | 0% |
| `create_pr` | 163 | 13 | 0 | 8% |
| `search_issues` | 121 | 0 | 0 | 0% |
| `merge_pr` | 115 | 0 | 0 | 0% |
| `request_close_issue` | 115 | 2 | 0 | 1.7% |
| `list_pr_review_comments` | 90 | 0 | 0 | 0% |
| `search_code` | 90 | 0 | 2 | 0% |
| `create_sub_issue` | 61 | 3 | 0 | 4.9% |
| `search_remote_code` | 60 | 15 | 0 | 25% |
| `update_pr` | 60 | 4 | 0 | 6.7% |
| `list_prs` | 55 | 0 | 4 | 0% |
| `merge_base_into_branch` | 36 | 0 | 0 | 0% |
| `launch_sub_agent` | 34 | 0 | 0 | 0% |
| `create_root_issue` | 19 | 1 | 0 | 5.3% |
| `list_issues` | 17 | 2 | 0 | 11.8% |
| `delegate` | 16 | 1 | 0 | 6.3% |
| `sync_branch` | 16 | 3 | 0 | 18.8% |
| `delegate_readonly` | 15 | 0 | 0 | 0% |
| `delegate_large` | 10 | 1 | 0 | 10% |
| `publish_draft` | 7 | 5 | 0 | 71.4% |
| `attach_file` | 2 | 2 | 0 | 100% |
| `delegate_readonly_large` | 2 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 6,583 | 71.2% |
| `search` | 1,101 | 11.9% |
| `edit` | 703 | 7.6% |
| `open` | 458 | 5% |
| `verify` | 406 | 4.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 269 | 56.3% |
| `japanese` | 193 | 40.4% |
| `web-search` | 8 | 1.7% |
| `invariant-shape` | 5 | 1% |
| `pipeline-setup` | 2 | 0.4% |
| `environment` | 1 | 0.2% |

## Last 30 days

616 sessions.

**Ran to an end without a report:** 170 of 583 sessions whose last run the core recorded as `completed` — 29.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,223,170,846 tokens** over 577 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.7% of that prompt was served from cache**, over the 575 of 577 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,260,399 | 4,883,044 | 12,553,063 | 30,692,076 | 1,223,170,846 |
| messages per session | 111 | 252 | 398 | 598 | 82,839 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 242 | 39.3% |
| `engineer` | 192 | 31.2% |
| `atomaton` | 178 | 28.9% |
| `architect` | 3 | 0.5% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 15,132 | 326 | 250 | 2.2% |
| `read` | 10,848 | 90 | 9 | 0.8% |
| `grep` | 5,917 | 69 | 26 | 1.2% |
| `edit` | 3,130 | 74 | 0 | 2.4% |
| `fetch` | 1,027 | 85 | 0 | 8.3% |
| `load_skill` | 798 | 0 | 0 | 0% |
| `get_check_runs` | 609 | 22 | 0 | 3.6% |
| `get_issue_comments` | 590 | 1 | 1 | 0.2% |
| `get_pr` | 559 | 1 | 2 | 0.2% |
| `get_issue` | 523 | 1 | 2 | 0.2% |
| `list` | 510 | 5 | 0 | 1% |
| `check_merge_readiness` | 453 | 4 | 0 | 0.9% |
| `glob` | 424 | 0 | 0 | 0% |
| `commit_and_push` | 393 | 24 | 0 | 6.1% |
| `get_branch` | 351 | 0 | 0 | 0% |
| `write` | 337 | 6 | 0 | 1.8% |
| `create_pr` | 303 | 44 | 0 | 14.5% |
| `get_pr_reviews` | 272 | 0 | 0 | 0% |
| `get_pr_diff` | 252 | 0 | 0 | 0% |
| `request_close_issue` | 207 | 2 | 0 | 1% |
| `merge_pr` | 186 | 0 | 0 | 0% |
| `search_code` | 183 | 0 | 2 | 0% |
| `search_issues` | 175 | 0 | 0 | 0% |
| `list_pr_review_comments` | 156 | 0 | 0 | 0% |
| `list_prs` | 87 | 0 | 4 | 0% |
| `create_sub_issue` | 83 | 3 | 0 | 3.6% |
| `search_remote_code` | 81 | 28 | 0 | 34.6% |
| `update_pr` | 60 | 4 | 0 | 6.7% |
| `launch_sub_agent` | 47 | 0 | 0 | 0% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `merge_base_into_branch` | 46 | 2 | 0 | 4.3% |
| `create_root_issue` | 39 | 1 | 0 | 2.6% |
| `delegate` | 25 | 1 | 0 | 4% |
| `list_issues` | 22 | 2 | 0 | 9.1% |
| `sync_branch` | 22 | 5 | 0 | 22.7% |
| `render` | 21 | 0 | 0 | 0% |
| `delegate_large` | 16 | 1 | 0 | 6.3% |
| `open_base_edit_pr` | 15 | 13 | 0 | 86.7% |
| `delegate_readonly_large` | 13 | 0 | 0 | 0% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 11,104 | 73.4% |
| `search` | 1,487 | 9.8% |
| `edit` | 1,328 | 8.8% |
| `open` | 659 | 4.4% |
| `verify` | 554 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 394 | 49.4% |
| `japanese` | 301 | 37.7% |
| `project/conventions` | 42 | 5.3% |
| `writing/japanese` | 33 | 4.1% |
| `web-search` | 9 | 1.1% |
| `research/web-search` | 6 | 0.8% |
| `invariant-shape` | 5 | 0.6% |
| `pipeline-setup` | 3 | 0.4% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

876 sessions.

**Ran to an end without a report:** 219 of 833 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,155,257,157 tokens** over 909 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 907 of 909 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,401 | 5,246,133 | 17,629,142 | 73,718,100 | 2,155,257,157 |
| messages per session | 113 | 276 | 528 | 731 | 125,265 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 347 | 39.6% |
| `engineer` | 274 | 31.3% |
| `atomaton` | 251 | 28.7% |
| `architect` | 3 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 21,627 | 462 | 349 | 2.1% |
| `read` | 15,961 | 117 | 9 | 0.7% |
| `grep` | 9,627 | 167 | 35 | 1.7% |
| `edit` | 5,058 | 104 | 0 | 2.1% |
| `fetch` | 1,770 | 140 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 898 | 1 | 11 | 0.1% |
| `get_check_runs` | 893 | 34 | 0 | 3.8% |
| `get_pr` | 859 | 10 | 2 | 1.2% |
| `get_issue` | 852 | 15 | 7 | 1.8% |
| `load_skill` | 817 | 9 | 0 | 1.1% |
| `list` | 809 | 8 | 0 | 1% |
| `glob` | 661 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 625 | 4 | 0 | 0.6% |
| `commit_and_push` | 556 | 32 | 0 | 5.8% |
| `get_branch` | 537 | 0 | 0 | 0% |
| `write` | 495 | 8 | 0 | 1.6% |
| `create_pr` | 444 | 89 | 0 | 20% |
| `get_pr_diff` | 371 | 3 | 0 | 0.8% |
| `get_pr_reviews` | 336 | 0 | 0 | 0% |
| `search_issues` | 296 | 0 | 3 | 0% |
| `request_close_issue` | 295 | 3 | 0 | 1% |
| `merge_pr` | 244 | 0 | 0 | 0% |
| `search_code` | 219 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 204 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 146 | 0 | 4 | 0% |
| `search_remote_code` | 122 | 40 | 0 | 32.8% |
| `create_sub_issue` | 103 | 3 | 0 | 2.9% |
| `delegate_readonly` | 72 | 0 | 0 | 0% |
| `launch_sub_agent` | 72 | 2 | 0 | 2.8% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `update_pr` | 60 | 4 | 0 | 6.7% |
| `delegate` | 53 | 1 | 0 | 1.9% |
| `merge_base_into_branch` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 38 | 2 | 0 | 5.3% |
| `sync_branch` | 37 | 12 | 0 | 32.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_large` | 23 | 1 | 0 | 4.3% |
| `render` | 21 | 0 | 0 | 0% |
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
| `other` | 16,208 | 74.9% |
| `search` | 1,962 | 9.1% |
| `edit` | 1,812 | 8.4% |
| `open` | 854 | 3.9% |
| `verify` | 791 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 394 | 38.4% |
| `japanese` | 301 | 29.3% |
| `project/conventions` | 241 | 23.5% |
| `writing/japanese` | 33 | 3.2% |
| `delivery/pipeline-setup` | 10 | 1% |
| `research/web-search` | 10 | 1% |
| `web-search` | 9 | 0.9% |
| `engineering/environment` | 7 | 0.7% |
| `engineering/secrets-in-a-check` | 6 | 0.6% |
| `invariant-shape` | 5 | 0.5% |
| `docs/customer-doc` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `docs/design-doc` | 1 | 0.1% |
| `environment` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

927 sessions.

**Ran to an end without a report:** 219 of 833 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 51 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**2,155,257,157 tokens** over 909 runs that reported them, **98.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 907 of 909 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,279,401 | 5,246,133 | 17,629,142 | 73,718,100 | 2,155,257,157 |
| messages per session | 108 | 269 | 482 | 731 | 125,493 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 354 | 38.2% |
| `engineer` | 306 | 33% |
| `atomaton` | 263 | 28.4% |
| `architect` | 3 | 0.3% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 21,627 | 462 | 349 | 2.1% |
| `read` | 15,961 | 117 | 9 | 0.7% |
| `grep` | 9,627 | 167 | 35 | 1.7% |
| `edit` | 5,058 | 104 | 0 | 2.1% |
| `fetch` | 1,770 | 140 | 0 | 7.9% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 898 | 1 | 11 | 0.1% |
| `get_check_runs` | 893 | 34 | 0 | 3.8% |
| `get_pr` | 859 | 10 | 2 | 1.2% |
| `get_issue` | 852 | 15 | 7 | 1.8% |
| `load_skill` | 817 | 9 | 0 | 1.1% |
| `list` | 809 | 8 | 0 | 1% |
| `glob` | 661 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 625 | 4 | 0 | 0.6% |
| `commit_and_push` | 556 | 32 | 0 | 5.8% |
| `get_branch` | 537 | 0 | 0 | 0% |
| `write` | 495 | 8 | 0 | 1.6% |
| `create_pr` | 444 | 89 | 0 | 20% |
| `get_pr_diff` | 371 | 3 | 0 | 0.8% |
| `get_pr_reviews` | 336 | 0 | 0 | 0% |
| `search_issues` | 296 | 0 | 3 | 0% |
| `request_close_issue` | 295 | 3 | 0 | 1% |
| `merge_pr` | 244 | 0 | 0 | 0% |
| `search_code` | 219 | 0 | 2 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_pr_review_comments` | 204 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `list_prs` | 146 | 0 | 4 | 0% |
| `search_remote_code` | 122 | 40 | 0 | 32.8% |
| `create_sub_issue` | 103 | 3 | 0 | 2.9% |
| `delegate_readonly` | 72 | 0 | 0 | 0% |
| `launch_sub_agent` | 72 | 2 | 0 | 2.8% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `update_pr` | 60 | 4 | 0 | 6.7% |
| `delegate` | 53 | 1 | 0 | 1.9% |
| `merge_base_into_branch` | 48 | 2 | 0 | 4.2% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `list_issues` | 38 | 2 | 0 | 5.3% |
| `sync_branch` | 37 | 12 | 0 | 32.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_large` | 23 | 1 | 0 | 4.3% |
| `render` | 21 | 0 | 0 | 0% |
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
| `other` | 16,208 | 74.9% |
| `search` | 1,962 | 9.1% |
| `edit` | 1,812 | 8.4% |
| `open` | 854 | 3.9% |
| `verify` | 791 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 394 | 38.4% |
| `japanese` | 301 | 29.3% |
| `project/conventions` | 241 | 23.5% |
| `writing/japanese` | 33 | 3.2% |
| `delivery/pipeline-setup` | 10 | 1% |
| `research/web-search` | 10 | 1% |
| `web-search` | 9 | 0.9% |
| `engineering/environment` | 7 | 0.7% |
| `engineering/secrets-in-a-check` | 6 | 0.6% |
| `invariant-shape` | 5 | 0.5% |
| `docs/customer-doc` | 3 | 0.3% |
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
| 2026-12-07 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-07 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
