# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-10.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 677 | 6.5% | 200 | 5,108 | 15 | 12.5 |
| Last 30 days | 1,662 | 7.9% | 219 | 5,108 | 14 | 13.2 |
| Last year | 2,332 | 7.1% | 238 | 10,246 | 14 | 14.7 |
| All time | 2,332 | 7.1% | 238 | 10,246 | 14 | 14.7 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 2,167 |
| `failed` | 131 |
| `stopped` | 31 |
| `context_limit` | 3 |

## Last 7 days

319 sessions.

**Ran to an end without a report:** 92 of 294 sessions whose last run the core recorded as `completed` — 31.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| messages per session | 116 | 264 | 355 | 403 | 43,415 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 109 | 34.2% |
| `atomaton` | 103 | 32.3% |
| `engineer` | 103 | 32.3% |
| `architect` | 4 | 1.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 8,431 | 165 | 120 | 2% |
| `read` | 5,737 | 41 | 2 | 0.7% |
| `grep` | 2,692 | 17 | 6 | 0.6% |
| `edit` | 1,505 | 49 | 0 | 3.3% |
| `load_skill` | 370 | 0 | 0 | 0% |
| `get_issue_comments` | 300 | 0 | 0 | 0% |
| `get_check_runs` | 270 | 13 | 0 | 4.8% |
| `get_pr` | 270 | 0 | 0 | 0% |
| `fetch` | 248 | 15 | 0 | 6% |
| `get_issue` | 241 | 0 | 0 | 0% |
| `check_merge_readiness` | 216 | 0 | 0 | 0% |
| `commit_and_push` | 198 | 11 | 0 | 5.6% |
| `write` | 161 | 2 | 0 | 1.2% |
| `get_branch` | 159 | 0 | 0 | 0% |
| `get_pr_diff` | 158 | 0 | 0 | 0% |
| `create_pr` | 129 | 6 | 0 | 4.7% |
| `get_pr_reviews` | 128 | 0 | 0 | 0% |
| `glob` | 113 | 0 | 0 | 0% |
| `list` | 105 | 0 | 0 | 0% |
| `request_close_issue` | 94 | 2 | 0 | 2.1% |
| `merge_pr` | 92 | 0 | 0 | 0% |
| `search_code` | 91 | 0 | 0 | 0% |
| `list_pr_review_comments` | 75 | 0 | 0 | 0% |
| `search_issues` | 68 | 0 | 0 | 0% |
| `update_pr` | 65 | 9 | 0 | 13.8% |
| `create_sub_issue` | 53 | 0 | 0 | 0% |
| `launch_sub_agent` | 27 | 0 | 0 | 0% |
| `list_prs` | 26 | 0 | 0 | 0% |
| `merge_base_into_branch` | 21 | 2 | 0 | 9.5% |
| `delegate` | 17 | 0 | 0 | 0% |
| `search_remote_code` | 16 | 3 | 0 | 18.8% |
| `delegate_large` | 15 | 1 | 0 | 6.7% |
| `sync_branch` | 14 | 5 | 0 | 35.7% |
| `delegate_readonly` | 11 | 0 | 0 | 0% |
| `list_issues` | 8 | 1 | 0 | 12.5% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `delegate_readonly_large` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,994 | 71.1% |
| `edit` | 845 | 10% |
| `search` | 828 | 9.8% |
| `open` | 392 | 4.6% |
| `verify` | 372 | 4.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 200 | 54.1% |
| `japanese` | 158 | 42.7% |
| `invariant-shape` | 6 | 1.6% |
| `web-search` | 4 | 1.1% |
| `environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |

## Last 30 days

746 sessions.

**Ran to an end without a report:** 214 of 710 sessions whose last run the core recorded as `completed` — 30.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| messages per session | 114 | 257 | 397 | 598 | 101,278 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 284 | 38.1% |
| `engineer` | 241 | 32.3% |
| `atomaton` | 214 | 28.7% |
| `architect` | 6 | 0.8% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 18,959 | 398 | 292 | 2.1% |
| `read` | 13,187 | 100 | 11 | 0.8% |
| `grep` | 6,895 | 75 | 20 | 1.1% |
| `edit` | 3,671 | 92 | 0 | 2.5% |
| `fetch` | 1,145 | 90 | 0 | 7.9% |
| `load_skill` | 945 | 0 | 0 | 0% |
| `get_check_runs` | 696 | 27 | 0 | 3.9% |
| `get_issue_comments` | 694 | 1 | 1 | 0.1% |
| `get_pr` | 686 | 1 | 2 | 0.1% |
| `get_issue` | 603 | 1 | 2 | 0.2% |
| `check_merge_readiness` | 549 | 4 | 0 | 0.7% |
| `list` | 533 | 5 | 0 | 0.9% |
| `commit_and_push` | 489 | 28 | 0 | 5.7% |
| `glob` | 445 | 0 | 0 | 0% |
| `write` | 410 | 6 | 0 | 1.5% |
| `get_branch` | 407 | 0 | 0 | 0% |
| `create_pr` | 362 | 45 | 0 | 12.4% |
| `get_pr_reviews` | 327 | 0 | 0 | 0% |
| `get_pr_diff` | 324 | 0 | 0 | 0% |
| `request_close_issue` | 249 | 3 | 0 | 1.2% |
| `merge_pr` | 225 | 0 | 0 | 0% |
| `search_issues` | 210 | 0 | 0 | 0% |
| `search_code` | 202 | 0 | 2 | 0% |
| `list_pr_review_comments` | 185 | 0 | 0 | 0% |
| `update_pr` | 102 | 10 | 0 | 9.8% |
| `create_sub_issue` | 101 | 3 | 0 | 3% |
| `list_prs` | 94 | 0 | 4 | 0% |
| `search_remote_code` | 90 | 29 | 0 | 32.2% |
| `merge_base_into_branch` | 58 | 4 | 0 | 6.9% |
| `launch_sub_agent` | 56 | 0 | 0 | 0% |
| `delegate_readonly` | 51 | 0 | 0 | 0% |
| `create_root_issue` | 39 | 1 | 0 | 2.6% |
| `delegate` | 37 | 1 | 0 | 2.7% |
| `delegate_large` | 27 | 2 | 0 | 7.4% |
| `sync_branch` | 25 | 7 | 0 | 28% |
| `list_issues` | 23 | 2 | 0 | 8.7% |
| `render` | 21 | 0 | 0 | 0% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
| `delegate_readonly_large` | 14 | 0 | 0 | 0% |
| `publish_draft` | 13 | 5 | 0 | 38.5% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 13,909 | 73.4% |
| `edit` | 1,799 | 9.5% |
| `search` | 1,746 | 9.2% |
| `open` | 771 | 4.1% |
| `verify` | 734 | 3.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 467 | 49.4% |
| `japanese` | 382 | 40.4% |
| `project/conventions` | 35 | 3.7% |
| `writing/japanese` | 27 | 2.9% |
| `web-search` | 12 | 1.3% |
| `invariant-shape` | 8 | 0.8% |
| `research/web-search` | 5 | 0.5% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `engineering/secrets-in-a-check` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Last year

1,016 sessions.

**Ran to an end without a report:** 266 of 970 sessions whose last run the core recorded as `completed` — 27.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| messages per session | 115 | 279 | 463 | 731 | 146,180 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 393 | 38.7% |
| `engineer` | 328 | 32.3% |
| `atomaton` | 288 | 28.3% |
| `architect` | 6 | 0.6% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 26,103 | 543 | 400 | 2.1% |
| `read` | 18,499 | 128 | 11 | 0.7% |
| `grep` | 10,817 | 178 | 37 | 1.6% |
| `edit` | 5,710 | 126 | 0 | 2.2% |
| `fetch` | 1,905 | 146 | 0 | 7.7% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,017 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,003 | 39 | 0 | 3.9% |
| `get_pr` | 995 | 10 | 2 | 1% |
| `load_skill` | 978 | 9 | 0 | 0.9% |
| `get_issue` | 939 | 15 | 7 | 1.6% |
| `list` | 857 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 735 | 4 | 0 | 0.5% |
| `glob` | 706 | 1 | 1 | 0.1% |
| `commit_and_push` | 662 | 37 | 0 | 5.6% |
| `get_branch` | 595 | 0 | 0 | 0% |
| `write` | 589 | 8 | 0 | 1.4% |
| `create_pr` | 510 | 91 | 0 | 17.8% |
| `get_pr_diff` | 448 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 395 | 0 | 0 | 0% |
| `request_close_issue` | 341 | 4 | 0 | 1.2% |
| `search_issues` | 335 | 0 | 3 | 0% |
| `merge_pr` | 286 | 0 | 0 | 0% |
| `search_code` | 242 | 0 | 2 | 0% |
| `list_pr_review_comments` | 237 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 153 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 131 | 41 | 0 | 31.3% |
| `create_sub_issue` | 121 | 3 | 0 | 2.5% |
| `update_pr` | 102 | 10 | 0 | 9.8% |
| `launch_sub_agent` | 81 | 2 | 0 | 2.5% |
| `delegate_readonly` | 77 | 0 | 0 | 0% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate` | 65 | 1 | 0 | 1.5% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `merge_base_into_branch` | 62 | 4 | 0 | 6.5% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 40 | 14 | 0 | 35% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `delegate_large` | 34 | 2 | 0 | 5.9% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 21 | 0 | 3 | 0% |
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
| `other` | 19,591 | 75.1% |
| `edit` | 2,333 | 8.9% |
| `search` | 2,229 | 8.5% |
| `open` | 979 | 3.8% |
| `verify` | 971 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 467 | 39.3% |
| `japanese` | 382 | 32.2% |
| `project/conventions` | 241 | 20.3% |
| `writing/japanese` | 33 | 2.8% |
| `web-search` | 12 | 1% |
| `delivery/pipeline-setup` | 10 | 0.8% |
| `research/web-search` | 10 | 0.8% |
| `invariant-shape` | 8 | 0.7% |
| `engineering/environment` | 7 | 0.6% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `docs/customer-doc` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## All time

1,093 sessions.

**Ran to an end without a report:** 266 of 970 sessions whose last run the core recorded as `completed` — 27.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 77 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| messages per session | 109 | 274 | 463 | 731 | 146,500 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 402 | 36.8% |
| `engineer` | 378 | 34.6% |
| `atomaton` | 306 | 28% |
| `architect` | 6 | 0.5% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 26,103 | 543 | 400 | 2.1% |
| `read` | 18,499 | 128 | 11 | 0.7% |
| `grep` | 10,817 | 178 | 37 | 1.6% |
| `edit` | 5,710 | 126 | 0 | 2.2% |
| `fetch` | 1,905 | 146 | 0 | 7.7% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_issue_comments` | 1,017 | 1 | 11 | 0.1% |
| `get_check_runs` | 1,003 | 39 | 0 | 3.9% |
| `get_pr` | 995 | 10 | 2 | 1% |
| `load_skill` | 978 | 9 | 0 | 0.9% |
| `get_issue` | 939 | 15 | 7 | 1.6% |
| `list` | 857 | 8 | 0 | 0.9% |
| `check_merge_readiness` | 735 | 4 | 0 | 0.5% |
| `glob` | 706 | 1 | 1 | 0.1% |
| `commit_and_push` | 662 | 37 | 0 | 5.6% |
| `get_branch` | 595 | 0 | 0 | 0% |
| `write` | 589 | 8 | 0 | 1.4% |
| `create_pr` | 510 | 91 | 0 | 17.8% |
| `get_pr_diff` | 448 | 3 | 0 | 0.7% |
| `get_pr_reviews` | 395 | 0 | 0 | 0% |
| `request_close_issue` | 341 | 4 | 0 | 1.2% |
| `search_issues` | 335 | 0 | 3 | 0% |
| `merge_pr` | 286 | 0 | 0 | 0% |
| `search_code` | 242 | 0 | 2 | 0% |
| `list_pr_review_comments` | 237 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 153 | 0 | 4 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `search_remote_code` | 131 | 41 | 0 | 31.3% |
| `create_sub_issue` | 121 | 3 | 0 | 2.5% |
| `update_pr` | 102 | 10 | 0 | 9.8% |
| `launch_sub_agent` | 81 | 2 | 0 | 2.5% |
| `delegate_readonly` | 77 | 0 | 0 | 0% |
| `create_root_issue` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate` | 65 | 1 | 0 | 1.5% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `merge_base_into_branch` | 62 | 4 | 0 | 6.5% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `sync_branch` | 40 | 14 | 0 | 35% |
| `list_issues` | 39 | 2 | 0 | 5.1% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `delegate_large` | 34 | 2 | 0 | 5.9% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `delegate_readonly_large` | 21 | 0 | 3 | 0% |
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
| `other` | 19,591 | 75.1% |
| `edit` | 2,333 | 8.9% |
| `search` | 2,229 | 8.5% |
| `open` | 979 | 3.8% |
| `verify` | 971 | 3.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 467 | 39.3% |
| `japanese` | 382 | 32.2% |
| `project/conventions` | 241 | 20.3% |
| `writing/japanese` | 33 | 2.8% |
| `web-search` | 12 | 1% |
| `delivery/pipeline-setup` | 10 | 0.8% |
| `research/web-search` | 10 | 0.8% |
| `invariant-shape` | 8 | 0.7% |
| `engineering/environment` | 7 | 0.6% |
| `engineering/secrets-in-a-check` | 6 | 0.5% |
| `docs/customer-doc` | 3 | 0.3% |
| `pipeline-setup` | 3 | 0.3% |
| `environment` | 2 | 0.2% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `vector-design` | 1 | 0.1% |
| `visual-design` | 1 | 0.1% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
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
