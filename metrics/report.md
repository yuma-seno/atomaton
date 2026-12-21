# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-21.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,472 | 0.7% | 36 | 4,391 | 7 | 7.2 |
| Last 30 days | 3,639 | 3.6% | 96 | 5,108 | 10 | 10.0 |
| Last year | 4,422 | 4.3% | 137 | 10,246 | 10 | 11.3 |
| All time | 4,422 | 4.3% | 137 | 10,246 | 10 | 11.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,233 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

657 sessions.

**Ran to an end without a report:** 138 of 655 sessions whose last run the core recorded as `completed` — 21.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**572,061,767 tokens** over 793 runs that reported them, **99.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 773 of 793 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 284,349 | 1,978,332 | 6,368,466 | 11,424,370 | 572,061,767 |
| messages per session | 43 | 148 | 294 | 345 | 42,226 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 228 | 34.7% |
| `engineer` | 221 | 33.6% |
| `atomaton` | 142 | 21.6% |
| `architect` | 60 | 9.1% |
| `designer` | 6 | 0.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,285 | 252 | 110 | 3.5% |
| `read` | 3,190 | 91 | 3 | 2.9% |
| `grep` | 1,825 | 121 | 3 | 6.6% |
| `edit` | 995 | 22 | 1 | 2.2% |
| `create_pr` | 391 | 114 | 3 | 29.2% |
| `commit_and_push` | 380 | 21 | 2 | 5.5% |
| `check_merge_readiness` | 369 | 1 | 0 | 0.3% |
| `load_skill` | 255 | 1 | 2 | 0.4% |
| `request_close_issue` | 230 | 0 | 0 | 0% |
| `write` | 227 | 3 | 0 | 1.3% |
| `get_pr` | 215 | 3 | 3 | 1.4% |
| `get_issue` | 199 | 2 | 1 | 1% |
| `fetch` | 194 | 8 | 0 | 4.1% |
| `merge_pr` | 191 | 1 | 0 | 0.5% |
| `get_issue_comments` | 189 | 3 | 2 | 1.6% |
| `get_check_runs` | 182 | 6 | 0 | 3.3% |
| `get_pr_diff` | 149 | 1 | 0 | 0.7% |
| `search_code` | 137 | 0 | 0 | 0% |
| `create_sub_issue` | 135 | 4 | 2 | 3% |
| `get_branch` | 115 | 1 | 0 | 0.9% |
| `render` | 112 | 1 | 0 | 0.9% |
| `search_issues` | 105 | 1 | 0 | 1% |
| `glob` | 104 | 1 | 0 | 1% |
| `launch_sub_agent` | 97 | 7 | 1 | 7.2% |
| `update_pr` | 88 | 8 | 0 | 9.1% |
| `get_job_log` | 77 | 4 | 1 | 5.2% |
| `get_workflow_run` | 73 | 1 | 2 | 1.4% |
| `delegate` | 72 | 1 | 0 | 1.4% |
| `list_workflow_runs` | 65 | 0 | 0 | 0% |
| `list` | 60 | 0 | 0 | 0% |
| `delegate_readonly_large` | 54 | 0 | 0 | 0% |
| `get_pr_reviews` | 51 | 1 | 0 | 2% |
| `merge_base_into_branch` | 50 | 10 | 3 | 20% |
| `delegate_readonly` | 41 | 0 | 0 | 0% |
| `delegate_large` | 33 | 1 | 0 | 3% |
| `list_prs` | 23 | 0 | 0 | 0% |
| `sync_branch` | 18 | 9 | 0 | 50% |
| `list_pr_review_comments` | 16 | 0 | 0 | 0% |
| `reload_environment` | 14 | 0 | 0 | 0% |
| `publish_draft` | 13 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `search_remote_code` | 9 | 5 | 0 | 55.6% |
| `list_issues` | 5 | 0 | 0 | 0% |
| `read_public_thread` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 3 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 3 | 0 | 1 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,271 | 72.4% |
| `edit` | 1,142 | 15.7% |
| `search` | 394 | 5.4% |
| `open` | 325 | 4.5% |
| `verify` | 153 | 2.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 129 | 50.6% |
| `japanese` | 104 | 40.8% |
| `invariant-shape` | 8 | 3.1% |
| `reference-repos` | 4 | 1.6% |
| `vector-design` | 3 | 1.2% |
| `web-search` | 3 | 1.2% |
| `environment` | 2 | 0.8% |
| `agent-prompt-surface` | 1 | 0.4% |
| `visual-design` | 1 | 0.4% |

## Last 30 days

1,617 sessions.

**Ran to an end without a report:** 426 of 1,577 sessions whose last run the core recorded as `completed` — 27%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,549,407,881 tokens** over 1,723 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 1,703 of 1,723 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 640,573 | 3,466,667 | 10,793,806 | 35,882,108 | 2,549,407,881 |
| messages per session | 83 | 229 | 343 | 598 | 170,197 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 585 | 36.2% |
| `engineer` | 541 | 33.5% |
| `atomaton` | 414 | 25.6% |
| `architect` | 69 | 4.3% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 31,969 | 785 | 475 | 2.5% |
| `read` | 19,421 | 216 | 17 | 1.1% |
| `grep` | 9,924 | 212 | 22 | 2.1% |
| `edit` | 5,639 | 138 | 1 | 2.4% |
| `load_skill` | 1,391 | 1 | 2 | 0.1% |
| `fetch` | 1,366 | 97 | 1 | 7.1% |
| `check_merge_readiness` | 1,109 | 11 | 0 | 1% |
| `get_pr` | 1,097 | 7 | 5 | 0.6% |
| `get_check_runs` | 1,095 | 40 | 0 | 3.7% |
| `get_issue_comments` | 1,095 | 4 | 3 | 0.4% |
| `commit_and_push` | 1,028 | 66 | 2 | 6.4% |
| `get_issue` | 936 | 3 | 3 | 0.3% |
| `create_pr` | 841 | 158 | 3 | 18.8% |
| `write` | 728 | 11 | 0 | 1.5% |
| `get_branch` | 629 | 5 | 0 | 0.8% |
| `list` | 612 | 4 | 0 | 0.7% |
| `get_pr_diff` | 585 | 1 | 0 | 0.2% |
| `glob` | 579 | 1 | 1 | 0.2% |
| `request_close_issue` | 546 | 4 | 0 | 0.7% |
| `merge_pr` | 492 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 464 | 1 | 0 | 0.2% |
| `search_code` | 382 | 0 | 2 | 0% |
| `search_issues` | 356 | 1 | 0 | 0.3% |
| `create_sub_issue` | 264 | 9 | 2 | 3.4% |
| `update_pr` | 262 | 21 | 0 | 8% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `launch_sub_agent` | 165 | 7 | 1 | 4.2% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 129 | 0 | 4 | 0% |
| `delegate` | 122 | 3 | 0 | 2.5% |
| `merge_base_into_branch` | 122 | 14 | 3 | 11.5% |
| `search_remote_code` | 115 | 35 | 0 | 30.4% |
| `delegate_readonly` | 91 | 0 | 0 | 0% |
| `get_job_log` | 77 | 4 | 1 | 5.2% |
| `get_workflow_run` | 73 | 1 | 2 | 1.4% |
| `delegate_readonly_large` | 71 | 0 | 0 | 0% |
| `list_workflow_runs` | 65 | 0 | 0 | 0% |
| `delegate_large` | 60 | 3 | 0 | 5% |
| `create_root_issue` | 56 | 1 | 0 | 1.8% |
| `sync_branch` | 49 | 20 | 0 | 40.8% |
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
| `other` | 23,255 | 72.7% |
| `edit` | 3,556 | 11.1% |
| `search` | 2,713 | 8.5% |
| `open` | 1,340 | 4.2% |
| `verify` | 1,105 | 3.5% |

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

1,919 sessions.

**Ran to an end without a report:** 481 of 1,866 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,661,029,978 tokens** over 2,115 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 2,093 of 2,115 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 751,067 | 4,000,772 | 12,751,838 | 73,718,100 | 3,661,029,978 |
| messages per session | 91 | 245 | 403 | 731 | 221,756 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 709 | 36.9% |
| `engineer` | 638 | 33.2% |
| `atomaton` | 494 | 25.7% |
| `architect` | 70 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,245 | 953 | 596 | 2.4% |
| `read` | 25,583 | 248 | 17 | 1% |
| `grep` | 14,709 | 324 | 42 | 2.2% |
| `edit` | 7,799 | 173 | 1 | 2.2% |
| `fetch` | 2,408 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,475 | 10 | 2 | 0.7% |
| `get_issue_comments` | 1,450 | 4 | 13 | 0.3% |
| `get_pr` | 1,447 | 16 | 5 | 1.1% |
| `get_check_runs` | 1,434 | 53 | 0 | 3.7% |
| `check_merge_readiness` | 1,316 | 11 | 0 | 0.8% |
| `get_issue` | 1,300 | 17 | 8 | 1.3% |
| `commit_and_push` | 1,224 | 75 | 2 | 6.1% |
| `create_pr` | 1,011 | 213 | 3 | 21.1% |
| `list` | 982 | 9 | 0 | 0.9% |
| `write` | 927 | 13 | 0 | 1.4% |
| `glob` | 898 | 2 | 2 | 0.2% |
| `get_branch` | 834 | 5 | 0 | 0.6% |
| `get_pr_diff` | 724 | 4 | 0 | 0.6% |
| `request_close_issue` | 649 | 5 | 0 | 0.8% |
| `merge_pr` | 557 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 546 | 1 | 0 | 0.2% |
| `search_issues` | 488 | 1 | 3 | 0.2% |
| `search_code` | 434 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 286 | 9 | 2 | 3.1% |
| `update_pr` | 262 | 21 | 0 | 8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 196 | 0 | 4 | 0% |
| `launch_sub_agent` | 191 | 9 | 1 | 4.7% |
| `search_remote_code` | 158 | 49 | 0 | 31% |
| `delegate` | 151 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 126 | 14 | 3 | 11.1% |
| `delegate_readonly` | 120 | 0 | 0 | 0% |
| `create_root_issue` | 89 | 2 | 0 | 2.2% |
| `delegate_readonly_large` | 78 | 0 | 3 | 0% |
| `get_job_log` | 77 | 4 | 1 | 5.2% |
| `get_workflow_run` | 73 | 1 | 2 | 1.4% |
| `delegate_large` | 68 | 3 | 0 | 4.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `list_workflow_runs` | 65 | 0 | 0 | 0% |
| `sync_branch` | 65 | 27 | 0 | 41.5% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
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
| `other` | 29,868 | 74.2% |
| `edit` | 4,188 | 10.4% |
| `search` | 3,240 | 8.1% |
| `open` | 1,603 | 4% |
| `verify` | 1,346 | 3.3% |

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

2,038 sessions.

**Ran to an end without a report:** 481 of 1,866 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 119 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,661,029,978 tokens** over 2,115 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 2,093 of 2,115 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 751,067 | 4,000,772 | 12,751,838 | 73,718,100 | 3,661,029,978 |
| messages per session | 83 | 241 | 402 | 731 | 222,256 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 723 | 35.5% |
| `reviewer` | 718 | 35.2% |
| `atomaton` | 518 | 25.4% |
| `architect` | 70 | 3.4% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,245 | 953 | 596 | 2.4% |
| `read` | 25,583 | 248 | 17 | 1% |
| `grep` | 14,709 | 324 | 42 | 2.2% |
| `edit` | 7,799 | 173 | 1 | 2.2% |
| `fetch` | 2,408 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,475 | 10 | 2 | 0.7% |
| `get_issue_comments` | 1,450 | 4 | 13 | 0.3% |
| `get_pr` | 1,447 | 16 | 5 | 1.1% |
| `get_check_runs` | 1,434 | 53 | 0 | 3.7% |
| `check_merge_readiness` | 1,316 | 11 | 0 | 0.8% |
| `get_issue` | 1,300 | 17 | 8 | 1.3% |
| `commit_and_push` | 1,224 | 75 | 2 | 6.1% |
| `create_pr` | 1,011 | 213 | 3 | 21.1% |
| `list` | 982 | 9 | 0 | 0.9% |
| `write` | 927 | 13 | 0 | 1.4% |
| `glob` | 898 | 2 | 2 | 0.2% |
| `get_branch` | 834 | 5 | 0 | 0.6% |
| `get_pr_diff` | 724 | 4 | 0 | 0.6% |
| `request_close_issue` | 649 | 5 | 0 | 0.8% |
| `merge_pr` | 557 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 546 | 1 | 0 | 0.2% |
| `search_issues` | 488 | 1 | 3 | 0.2% |
| `search_code` | 434 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 286 | 9 | 2 | 3.1% |
| `update_pr` | 262 | 21 | 0 | 8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 196 | 0 | 4 | 0% |
| `launch_sub_agent` | 191 | 9 | 1 | 4.7% |
| `search_remote_code` | 158 | 49 | 0 | 31% |
| `delegate` | 151 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 126 | 14 | 3 | 11.1% |
| `delegate_readonly` | 120 | 0 | 0 | 0% |
| `create_root_issue` | 89 | 2 | 0 | 2.2% |
| `delegate_readonly_large` | 78 | 0 | 3 | 0% |
| `get_job_log` | 77 | 4 | 1 | 5.2% |
| `get_workflow_run` | 73 | 1 | 2 | 1.4% |
| `delegate_large` | 68 | 3 | 0 | 4.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `list_workflow_runs` | 65 | 0 | 0 | 0% |
| `sync_branch` | 65 | 27 | 0 | 41.5% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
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
| `other` | 29,868 | 74.2% |
| `edit` | 4,188 | 10.4% |
| `search` | 3,240 | 8.1% |
| `open` | 1,603 | 4% |
| `verify` | 1,346 | 3.3% |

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
| 2026-12-21 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-21 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-21 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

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
