# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-21.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,450 | 1.3% | 36 | 4,391 | 7 | 7.2 |
| Last 30 days | 3,586 | 3.7% | 98 | 5,108 | 10 | 10.0 |
| Last year | 4,369 | 4.3% | 140 | 10,246 | 10 | 11.3 |
| All time | 4,369 | 4.3% | 140 | 10,246 | 10 | 11.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,180 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

644 sessions.

**Ran to an end without a report:** 136 of 640 sessions whose last run the core recorded as `completed` — 21.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**570,678,073 tokens** over 770 runs that reported them, **99.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 752 of 770 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 286,369 | 2,034,694 | 6,680,539 | 11,424,370 | 570,678,073 |
| messages per session | 44 | 163 | 294 | 345 | 42,906 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 222 | 34.5% |
| `engineer` | 220 | 34.2% |
| `atomaton` | 134 | 20.8% |
| `architect` | 62 | 9.6% |
| `designer` | 6 | 0.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,669 | 254 | 116 | 3.3% |
| `read` | 3,268 | 84 | 3 | 2.6% |
| `grep` | 1,838 | 121 | 3 | 6.6% |
| `edit` | 988 | 21 | 1 | 2.1% |
| `create_pr` | 379 | 107 | 3 | 28.2% |
| `commit_and_push` | 370 | 22 | 2 | 5.9% |
| `check_merge_readiness` | 366 | 1 | 0 | 0.3% |
| `load_skill` | 265 | 1 | 2 | 0.4% |
| `write` | 234 | 3 | 0 | 1.3% |
| `request_close_issue` | 225 | 0 | 0 | 0% |
| `get_pr` | 218 | 3 | 3 | 1.4% |
| `get_issue` | 213 | 2 | 1 | 0.9% |
| `fetch` | 211 | 8 | 0 | 3.8% |
| `get_issue_comments` | 205 | 3 | 2 | 1.5% |
| `merge_pr` | 186 | 1 | 0 | 0.5% |
| `get_check_runs` | 183 | 6 | 0 | 3.3% |
| `get_pr_diff` | 148 | 1 | 0 | 0.7% |
| `search_code` | 139 | 0 | 0 | 0% |
| `create_sub_issue` | 136 | 4 | 2 | 2.9% |
| `get_branch` | 116 | 1 | 0 | 0.9% |
| `render` | 112 | 1 | 0 | 0.9% |
| `search_issues` | 109 | 1 | 0 | 0.9% |
| `glob` | 106 | 1 | 0 | 0.9% |
| `launch_sub_agent` | 95 | 7 | 1 | 7.4% |
| `update_pr` | 84 | 8 | 0 | 9.5% |
| `get_job_log` | 72 | 4 | 1 | 5.6% |
| `delegate` | 70 | 1 | 0 | 1.4% |
| `get_workflow_run` | 69 | 1 | 2 | 1.4% |
| `list` | 65 | 0 | 0 | 0% |
| `list_workflow_runs` | 64 | 0 | 0 | 0% |
| `delegate_readonly_large` | 54 | 0 | 0 | 0% |
| `get_pr_reviews` | 53 | 1 | 0 | 1.9% |
| `merge_base_into_branch` | 49 | 10 | 3 | 20.4% |
| `delegate_readonly` | 41 | 0 | 0 | 0% |
| `delegate_large` | 32 | 1 | 0 | 3.1% |
| `list_prs` | 24 | 0 | 0 | 0% |
| `list_pr_review_comments` | 18 | 0 | 0 | 0% |
| `sync_branch` | 17 | 8 | 0 | 47.1% |
| `reload_environment` | 14 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `search_remote_code` | 9 | 5 | 0 | 55.6% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `list_issues` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 1 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,600 | 73% |
| `edit` | 1,155 | 15.1% |
| `search` | 414 | 5.4% |
| `open` | 344 | 4.5% |
| `verify` | 156 | 2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 135 | 50.9% |
| `japanese` | 108 | 40.8% |
| `invariant-shape` | 8 | 3% |
| `reference-repos` | 4 | 1.5% |
| `vector-design` | 3 | 1.1% |
| `web-search` | 3 | 1.1% |
| `environment` | 2 | 0.8% |
| `agent-prompt-surface` | 1 | 0.4% |
| `visual-design` | 1 | 0.4% |

## Last 30 days

1,590 sessions.

**Ran to an end without a report:** 418 of 1,550 sessions whose last run the core recorded as `completed` — 27%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,522,628,643 tokens** over 1,690 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 1,672 of 1,690 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 650,288 | 3,498,181 | 11,128,319 | 35,882,108 | 2,522,628,643 |
| messages per session | 84 | 230 | 343 | 598 | 169,010 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 576 | 36.2% |
| `engineer` | 531 | 33.4% |
| `atomaton` | 406 | 25.5% |
| `architect` | 69 | 4.3% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 31,830 | 784 | 474 | 2.5% |
| `read` | 19,324 | 209 | 17 | 1.1% |
| `grep` | 9,876 | 210 | 22 | 2.1% |
| `edit` | 5,581 | 137 | 1 | 2.5% |
| `load_skill` | 1,391 | 1 | 2 | 0.1% |
| `fetch` | 1,366 | 97 | 1 | 7.1% |
| `check_merge_readiness` | 1,101 | 11 | 0 | 1% |
| `get_pr` | 1,094 | 7 | 5 | 0.6% |
| `get_issue_comments` | 1,093 | 4 | 3 | 0.4% |
| `get_check_runs` | 1,092 | 40 | 0 | 3.7% |
| `commit_and_push` | 1,009 | 66 | 2 | 6.5% |
| `get_issue` | 932 | 3 | 3 | 0.3% |
| `create_pr` | 823 | 151 | 3 | 18.3% |
| `write` | 727 | 11 | 0 | 1.5% |
| `get_branch` | 629 | 5 | 0 | 0.8% |
| `list` | 611 | 4 | 0 | 0.7% |
| `get_pr_diff` | 579 | 1 | 0 | 0.2% |
| `glob` | 578 | 1 | 1 | 0.2% |
| `request_close_issue` | 538 | 4 | 0 | 0.7% |
| `merge_pr` | 484 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 463 | 1 | 0 | 0.2% |
| `search_code` | 380 | 0 | 2 | 0% |
| `search_issues` | 355 | 1 | 0 | 0.3% |
| `create_sub_issue` | 259 | 9 | 2 | 3.5% |
| `update_pr` | 256 | 21 | 0 | 8.2% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `launch_sub_agent` | 163 | 7 | 1 | 4.3% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 129 | 0 | 4 | 0% |
| `merge_base_into_branch` | 121 | 14 | 3 | 11.6% |
| `delegate` | 119 | 3 | 0 | 2.5% |
| `search_remote_code` | 115 | 35 | 0 | 30.4% |
| `delegate_readonly` | 91 | 0 | 0 | 0% |
| `get_job_log` | 72 | 4 | 1 | 5.6% |
| `delegate_readonly_large` | 71 | 0 | 0 | 0% |
| `get_workflow_run` | 69 | 1 | 2 | 1.4% |
| `list_workflow_runs` | 64 | 0 | 0 | 0% |
| `delegate_large` | 59 | 3 | 0 | 5.1% |
| `create_root_issue` | 56 | 1 | 0 | 1.8% |
| `sync_branch` | 48 | 19 | 0 | 39.6% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 14 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 1 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 23,153 | 72.7% |
| `edit` | 3,532 | 11.1% |
| `search` | 2,709 | 8.5% |
| `open` | 1,335 | 4.2% |
| `verify` | 1,101 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 735 | 52.8% |
| `japanese` | 583 | 41.9% |
| `invariant-shape` | 19 | 1.4% |
| `web-search` | 16 | 1.2% |
| `project/conventions` | 15 | 1.1% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `research/web-search` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

1,892 sessions.

**Ran to an end without a report:** 473 of 1,839 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,634,250,740 tokens** over 2,082 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 2,062 of 2,082 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 766,041 | 4,006,545 | 13,477,611 | 73,718,100 | 3,634,250,740 |
| messages per session | 92 | 245 | 408 | 731 | 220,569 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 700 | 37% |
| `engineer` | 628 | 33.2% |
| `atomaton` | 486 | 25.7% |
| `architect` | 70 | 3.7% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,106 | 952 | 595 | 2.4% |
| `read` | 25,486 | 241 | 17 | 0.9% |
| `grep` | 14,661 | 322 | 42 | 2.2% |
| `edit` | 7,741 | 172 | 1 | 2.2% |
| `fetch` | 2,408 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,475 | 10 | 2 | 0.7% |
| `get_issue_comments` | 1,448 | 4 | 13 | 0.3% |
| `get_pr` | 1,444 | 16 | 5 | 1.1% |
| `get_check_runs` | 1,431 | 53 | 0 | 3.7% |
| `check_merge_readiness` | 1,308 | 11 | 0 | 0.8% |
| `get_issue` | 1,296 | 17 | 8 | 1.3% |
| `commit_and_push` | 1,205 | 75 | 2 | 6.2% |
| `create_pr` | 993 | 206 | 3 | 20.7% |
| `list` | 981 | 9 | 0 | 0.9% |
| `write` | 926 | 13 | 0 | 1.4% |
| `glob` | 897 | 2 | 2 | 0.2% |
| `get_branch` | 834 | 5 | 0 | 0.6% |
| `get_pr_diff` | 718 | 4 | 0 | 0.6% |
| `request_close_issue` | 641 | 5 | 0 | 0.8% |
| `merge_pr` | 549 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 545 | 1 | 0 | 0.2% |
| `search_issues` | 487 | 1 | 3 | 0.2% |
| `search_code` | 432 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 281 | 9 | 2 | 3.2% |
| `update_pr` | 256 | 21 | 0 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 196 | 0 | 4 | 0% |
| `launch_sub_agent` | 189 | 9 | 1 | 4.8% |
| `search_remote_code` | 158 | 49 | 0 | 31% |
| `delegate` | 148 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 125 | 14 | 3 | 11.2% |
| `delegate_readonly` | 120 | 0 | 0 | 0% |
| `create_root_issue` | 89 | 2 | 0 | 2.2% |
| `delegate_readonly_large` | 78 | 0 | 3 | 0% |
| `get_job_log` | 72 | 4 | 1 | 5.6% |
| `get_workflow_run` | 69 | 1 | 2 | 1.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_large` | 67 | 3 | 0 | 4.5% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_workflow_runs` | 64 | 0 | 0 | 0% |
| `sync_branch` | 64 | 26 | 0 | 40.6% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `reload_environment` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 1 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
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
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 29,766 | 74.2% |
| `edit` | 4,164 | 10.4% |
| `search` | 3,236 | 8.1% |
| `open` | 1,598 | 4% |
| `verify` | 1,342 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 735 | 43.6% |
| `japanese` | 583 | 34.6% |
| `project/conventions` | 241 | 14.3% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 19 | 1.1% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `environment` | 4 | 0.2% |
| `reference-repos` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## All time

2,011 sessions.

**Ran to an end without a report:** 473 of 1,839 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 119 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,634,250,740 tokens** over 2,082 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 2,062 of 2,082 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 766,041 | 4,006,545 | 13,477,611 | 73,718,100 | 3,634,250,740 |
| messages per session | 85 | 241 | 402 | 731 | 221,069 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 713 | 35.5% |
| `reviewer` | 709 | 35.3% |
| `atomaton` | 510 | 25.4% |
| `architect` | 70 | 3.5% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,106 | 952 | 595 | 2.4% |
| `read` | 25,486 | 241 | 17 | 0.9% |
| `grep` | 14,661 | 322 | 42 | 2.2% |
| `edit` | 7,741 | 172 | 1 | 2.2% |
| `fetch` | 2,408 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,475 | 10 | 2 | 0.7% |
| `get_issue_comments` | 1,448 | 4 | 13 | 0.3% |
| `get_pr` | 1,444 | 16 | 5 | 1.1% |
| `get_check_runs` | 1,431 | 53 | 0 | 3.7% |
| `check_merge_readiness` | 1,308 | 11 | 0 | 0.8% |
| `get_issue` | 1,296 | 17 | 8 | 1.3% |
| `commit_and_push` | 1,205 | 75 | 2 | 6.2% |
| `create_pr` | 993 | 206 | 3 | 20.7% |
| `list` | 981 | 9 | 0 | 0.9% |
| `write` | 926 | 13 | 0 | 1.4% |
| `glob` | 897 | 2 | 2 | 0.2% |
| `get_branch` | 834 | 5 | 0 | 0.6% |
| `get_pr_diff` | 718 | 4 | 0 | 0.6% |
| `request_close_issue` | 641 | 5 | 0 | 0.8% |
| `merge_pr` | 549 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 545 | 1 | 0 | 0.2% |
| `search_issues` | 487 | 1 | 3 | 0.2% |
| `search_code` | 432 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 281 | 9 | 2 | 3.2% |
| `update_pr` | 256 | 21 | 0 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 196 | 0 | 4 | 0% |
| `launch_sub_agent` | 189 | 9 | 1 | 4.8% |
| `search_remote_code` | 158 | 49 | 0 | 31% |
| `delegate` | 148 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 125 | 14 | 3 | 11.2% |
| `delegate_readonly` | 120 | 0 | 0 | 0% |
| `create_root_issue` | 89 | 2 | 0 | 2.2% |
| `delegate_readonly_large` | 78 | 0 | 3 | 0% |
| `get_job_log` | 72 | 4 | 1 | 5.6% |
| `get_workflow_run` | 69 | 1 | 2 | 1.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `delegate_large` | 67 | 3 | 0 | 4.5% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_workflow_runs` | 64 | 0 | 0 | 0% |
| `sync_branch` | 64 | 26 | 0 | 40.6% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `reload_environment` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 1 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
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
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 29,766 | 74.2% |
| `edit` | 4,164 | 10.4% |
| `search` | 3,236 | 8.1% |
| `open` | 1,598 | 4% |
| `verify` | 1,342 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 735 | 43.6% |
| `japanese` | 583 | 34.6% |
| `project/conventions` | 241 | 14.3% |
| `writing/japanese` | 33 | 2% |
| `invariant-shape` | 19 | 1.1% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `environment` | 4 | 0.2% |
| `reference-repos` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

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

- `customer-doc`
- `diagram`
- `explainer-video`
- `gh-actions-surface`
- `screenshot`
- `secrets-in-a-check`
