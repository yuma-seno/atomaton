# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-22.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,582 | 0.5% | 33 | 4,391 | 6 | 6.8 |
| Last 30 days | 3,931 | 3.3% | 89 | 5,108 | 9 | 10.0 |
| Last year | 4,723 | 4% | 120 | 10,246 | 10 | 11.1 |
| All time | 4,723 | 4% | 120 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,534 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

683 sessions.

**Ran to an end without a report:** 153 of 682 sessions whose last run the core recorded as `completed` — 22.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**479,050,115 tokens** over 893 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.5% of that prompt was served from cache**, over the 872 of 893 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 260,382 | 1,107,853 | 4,714,238 | 10,378,153 | 479,050,115 |
| messages per session | 39 | 118 | 265 | 345 | 37,287 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 238 | 34.8% |
| `engineer` | 220 | 32.2% |
| `atomaton` | 159 | 23.3% |
| `architect` | 62 | 9.1% |
| `designer` | 4 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,550 | 236 | 108 | 4.3% |
| `read` | 2,366 | 89 | 5 | 3.8% |
| `grep` | 1,569 | 140 | 6 | 8.9% |
| `edit` | 765 | 19 | 1 | 2.5% |
| `check_merge_readiness` | 432 | 6 | 1 | 1.4% |
| `create_pr` | 423 | 135 | 3 | 31.9% |
| `commit_and_push` | 379 | 25 | 2 | 6.6% |
| `request_close_issue` | 243 | 2 | 0 | 0.8% |
| `load_skill` | 195 | 5 | 2 | 2.6% |
| `merge_pr` | 194 | 1 | 0 | 0.5% |
| `get_pr` | 189 | 8 | 2 | 4.2% |
| `get_issue` | 167 | 2 | 0 | 1.2% |
| `create_sub_issue` | 160 | 7 | 2 | 4.4% |
| `write` | 149 | 3 | 0 | 2% |
| `search_code` | 143 | 0 | 0 | 0% |
| `get_issue_comments` | 142 | 6 | 2 | 4.2% |
| `merge_base_into_branch` | 137 | 37 | 8 | 27% |
| `get_pr_diff` | 126 | 0 | 0 | 0% |
| `fetch` | 125 | 7 | 0 | 5.6% |
| `get_branch` | 121 | 3 | 0 | 2.5% |
| `get_check_runs` | 115 | 5 | 0 | 4.3% |
| `launch_sub_agent` | 106 | 10 | 1 | 9.4% |
| `search_issues` | 102 | 1 | 0 | 1% |
| `get_job_log` | 94 | 7 | 1 | 7.4% |
| `list_workflow_runs` | 92 | 1 | 0 | 1.1% |
| `get_workflow_run` | 91 | 1 | 3 | 1.1% |
| `render` | 90 | 0 | 0 | 0% |
| `glob` | 85 | 2 | 0 | 2.4% |
| `delegate` | 81 | 1 | 0 | 1.2% |
| `update_pr` | 68 | 3 | 0 | 4.4% |
| `delegate_readonly_large` | 57 | 0 | 0 | 0% |
| `list` | 47 | 0 | 0 | 0% |
| `delegate_readonly` | 44 | 0 | 0 | 0% |
| `delegate_large` | 36 | 0 | 0 | 0% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `sync_branch` | 22 | 8 | 0 | 36.4% |
| `get_pr_reviews` | 17 | 1 | 0 | 5.9% |
| `reload_environment` | 15 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 5 | 0 | 41.7% |
| `create_root_issue` | 11 | 0 | 0 | 0% |
| `publish_draft` | 6 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 5 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `list_pr_review_comments` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,878 | 69.9% |
| `edit` | 921 | 16.6% |
| `search` | 313 | 5.6% |
| `open` | 295 | 5.3% |
| `verify` | 143 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 100 | 51.3% |
| `japanese` | 79 | 40.5% |
| `invariant-shape` | 6 | 3.1% |
| `reference-repos` | 3 | 1.5% |
| `web-search` | 3 | 1.5% |
| `vector-design` | 2 | 1% |
| `agent-prompt-surface` | 1 | 0.5% |
| `environment` | 1 | 0.5% |

## Last 30 days

1,716 sessions.

**Ran to an end without a report:** 465 of 1,676 sessions whose last run the core recorded as `completed` — 27.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,633,182,677 tokens** over 1,909 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 1,888 of 1,909 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,200 | 3,250,135 | 10,378,153 | 35,882,108 | 2,633,182,677 |
| messages per session | 79 | 225 | 340 | 598 | 175,487 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 619 | 36.1% |
| `engineer` | 574 | 33.4% |
| `atomaton` | 443 | 25.8% |
| `architect` | 72 | 4.2% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 32,649 | 821 | 495 | 2.5% |
| `read` | 19,579 | 220 | 19 | 1.1% |
| `grep` | 10,077 | 235 | 25 | 2.3% |
| `edit` | 5,764 | 141 | 1 | 2.4% |
| `load_skill` | 1,407 | 5 | 2 | 0.4% |
| `fetch` | 1,357 | 97 | 1 | 7.1% |
| `check_merge_readiness` | 1,232 | 16 | 1 | 1.3% |
| `get_pr` | 1,147 | 12 | 4 | 1% |
| `get_issue_comments` | 1,109 | 7 | 3 | 0.6% |
| `get_check_runs` | 1,106 | 40 | 0 | 3.6% |
| `commit_and_push` | 1,096 | 75 | 2 | 6.8% |
| `get_issue` | 962 | 3 | 2 | 0.3% |
| `create_pr` | 907 | 180 | 3 | 19.8% |
| `write` | 743 | 13 | 0 | 1.7% |
| `get_branch` | 657 | 7 | 0 | 1.1% |
| `get_pr_diff` | 610 | 1 | 0 | 0.2% |
| `list` | 605 | 4 | 0 | 0.7% |
| `request_close_issue` | 586 | 6 | 0 | 1% |
| `glob` | 579 | 2 | 1 | 0.3% |
| `merge_pr` | 512 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 464 | 1 | 0 | 0.2% |
| `search_code` | 394 | 0 | 2 | 0% |
| `search_issues` | 363 | 1 | 0 | 0.3% |
| `create_sub_issue` | 293 | 12 | 2 | 4.1% |
| `update_pr` | 278 | 21 | 0 | 7.6% |
| `list_pr_review_comments` | 250 | 0 | 0 | 0% |
| `merge_base_into_branch` | 215 | 41 | 8 | 19.1% |
| `launch_sub_agent` | 181 | 11 | 1 | 6.1% |
| `delegate` | 134 | 3 | 0 | 2.2% |
| `list_prs` | 134 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 117 | 34 | 0 | 29.1% |
| `delegate_readonly` | 96 | 0 | 0 | 0% |
| `get_job_log` | 94 | 7 | 1 | 7.4% |
| `list_workflow_runs` | 92 | 1 | 0 | 1.1% |
| `get_workflow_run` | 91 | 1 | 3 | 1.1% |
| `delegate_readonly_large` | 74 | 0 | 0 | 0% |
| `delegate_large` | 65 | 3 | 0 | 4.6% |
| `create_root_issue` | 57 | 1 | 0 | 1.8% |
| `sync_branch` | 55 | 21 | 0 | 38.2% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 15 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 5 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 23,752 | 72.7% |
| `edit` | 3,658 | 11.2% |
| `search` | 2,739 | 8.4% |
| `open` | 1,375 | 4.2% |
| `verify` | 1,125 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 749 | 53.2% |
| `japanese` | 587 | 41.7% |
| `invariant-shape` | 21 | 1.5% |
| `web-search` | 16 | 1.1% |
| `project/conventions` | 13 | 0.9% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,021 sessions.

**Ran to an end without a report:** 520 of 1,968 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,760,516,871 tokens** over 2,305 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,282 of 2,305 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 663,589 | 3,743,512 | 12,553,063 | 73,718,100 | 3,760,516,871 |
| messages per session | 87 | 241 | 402 | 731 | 227,607 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 745 | 36.9% |
| `engineer` | 672 | 33.3% |
| `atomaton` | 523 | 25.9% |
| `architect` | 73 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,996 | 989 | 616 | 2.4% |
| `read` | 25,870 | 253 | 19 | 1% |
| `grep` | 14,933 | 347 | 45 | 2.3% |
| `edit` | 7,938 | 176 | 1 | 2.2% |
| `fetch` | 2,410 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,499 | 21 | 4 | 1.4% |
| `load_skill` | 1,495 | 14 | 2 | 0.9% |
| `get_issue_comments` | 1,466 | 7 | 13 | 0.5% |
| `get_check_runs` | 1,452 | 53 | 0 | 3.7% |
| `check_merge_readiness` | 1,442 | 16 | 1 | 1.1% |
| `get_issue` | 1,327 | 17 | 7 | 1.3% |
| `commit_and_push` | 1,293 | 85 | 2 | 6.6% |
| `create_pr` | 1,077 | 235 | 3 | 21.8% |
| `list` | 989 | 9 | 0 | 0.9% |
| `write` | 943 | 15 | 0 | 1.6% |
| `glob` | 902 | 3 | 2 | 0.3% |
| `get_branch` | 865 | 7 | 0 | 0.8% |
| `get_pr_diff` | 750 | 4 | 0 | 0.5% |
| `request_close_issue` | 689 | 7 | 0 | 1% |
| `merge_pr` | 577 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 547 | 1 | 0 | 0.2% |
| `search_issues` | 495 | 1 | 3 | 0.2% |
| `search_code` | 446 | 0 | 2 | 0% |
| `create_sub_issue` | 315 | 12 | 2 | 3.8% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 278 | 21 | 0 | 7.6% |
| `merge_base_into_branch` | 219 | 41 | 8 | 18.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `launch_sub_agent` | 207 | 13 | 1 | 6.3% |
| `list_prs` | 201 | 0 | 4 | 0% |
| `delegate` | 163 | 3 | 0 | 1.8% |
| `search_remote_code` | 162 | 50 | 0 | 30.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_job_log` | 94 | 7 | 1 | 7.4% |
| `list_workflow_runs` | 92 | 1 | 0 | 1.1% |
| `create_root_issue` | 91 | 2 | 0 | 2.2% |
| `get_workflow_run` | 91 | 1 | 3 | 1.1% |
| `delegate_readonly_large` | 81 | 0 | 3 | 0% |
| `delegate_large` | 73 | 3 | 0 | 4.1% |
| `sync_branch` | 71 | 28 | 0 | 39.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 16 | 0 | 0 | 0% |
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
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 5 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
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
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 30,413 | 74.2% |
| `edit` | 4,313 | 10.5% |
| `search` | 3,266 | 8% |
| `open` | 1,638 | 4% |
| `verify` | 1,366 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 749 | 43.9% |
| `japanese` | 587 | 34.4% |
| `project/conventions` | 241 | 14.1% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 21 | 1.2% |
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

2,140 sessions.

**Ran to an end without a report:** 520 of 1,968 sessions whose last run the core recorded as `completed` — 26.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 119 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,760,516,871 tokens** over 2,305 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,282 of 2,305 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 663,589 | 3,743,512 | 12,553,063 | 73,718,100 | 3,760,516,871 |
| messages per session | 80 | 237 | 401 | 731 | 228,107 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 757 | 35.4% |
| `reviewer` | 754 | 35.2% |
| `atomaton` | 547 | 25.6% |
| `architect` | 73 | 3.4% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,996 | 989 | 616 | 2.4% |
| `read` | 25,870 | 253 | 19 | 1% |
| `grep` | 14,933 | 347 | 45 | 2.3% |
| `edit` | 7,938 | 176 | 1 | 2.2% |
| `fetch` | 2,410 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,499 | 21 | 4 | 1.4% |
| `load_skill` | 1,495 | 14 | 2 | 0.9% |
| `get_issue_comments` | 1,466 | 7 | 13 | 0.5% |
| `get_check_runs` | 1,452 | 53 | 0 | 3.7% |
| `check_merge_readiness` | 1,442 | 16 | 1 | 1.1% |
| `get_issue` | 1,327 | 17 | 7 | 1.3% |
| `commit_and_push` | 1,293 | 85 | 2 | 6.6% |
| `create_pr` | 1,077 | 235 | 3 | 21.8% |
| `list` | 989 | 9 | 0 | 0.9% |
| `write` | 943 | 15 | 0 | 1.6% |
| `glob` | 902 | 3 | 2 | 0.3% |
| `get_branch` | 865 | 7 | 0 | 0.8% |
| `get_pr_diff` | 750 | 4 | 0 | 0.5% |
| `request_close_issue` | 689 | 7 | 0 | 1% |
| `merge_pr` | 577 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 547 | 1 | 0 | 0.2% |
| `search_issues` | 495 | 1 | 3 | 0.2% |
| `search_code` | 446 | 0 | 2 | 0% |
| `create_sub_issue` | 315 | 12 | 2 | 3.8% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 278 | 21 | 0 | 7.6% |
| `merge_base_into_branch` | 219 | 41 | 8 | 18.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `launch_sub_agent` | 207 | 13 | 1 | 6.3% |
| `list_prs` | 201 | 0 | 4 | 0% |
| `delegate` | 163 | 3 | 0 | 1.8% |
| `search_remote_code` | 162 | 50 | 0 | 30.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_job_log` | 94 | 7 | 1 | 7.4% |
| `list_workflow_runs` | 92 | 1 | 0 | 1.1% |
| `create_root_issue` | 91 | 2 | 0 | 2.2% |
| `get_workflow_run` | 91 | 1 | 3 | 1.1% |
| `delegate_readonly_large` | 81 | 0 | 3 | 0% |
| `delegate_large` | 73 | 3 | 0 | 4.1% |
| `sync_branch` | 71 | 28 | 0 | 39.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 49 | 2 | 0 | 4.1% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 16 | 0 | 0 | 0% |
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
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 5 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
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
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 30,413 | 74.2% |
| `edit` | 4,313 | 10.5% |
| `search` | 3,266 | 8% |
| `open` | 1,638 | 4% |
| `verify` | 1,366 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 749 | 43.9% |
| `japanese` | 587 | 34.4% |
| `project/conventions` | 241 | 14.1% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 21 | 1.2% |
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
| 2026-12-22 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-22 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-22 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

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
