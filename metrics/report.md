# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-22.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,552 | 0.6% | 33 | 2,965 | 6 | 6.7 |
| Last 30 days | 3,950 | 3.4% | 88 | 5,108 | 9 | 10.0 |
| Last year | 4,742 | 4.1% | 118 | 10,246 | 10 | 11.1 |
| All time | 4,742 | 4.1% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,548 |
| `failed` | 146 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

666 sessions.

**Ran to an end without a report:** 145 of 661 sessions whose last run the core recorded as `completed` — 21.9%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**432,714,229 tokens** over 885 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.1% of that prompt was served from cache**, over the 864 of 885 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 258,312 | 1,026,414 | 4,006,545 | 9,592,390 | 432,714,229 |
| messages per session | 37 | 112 | 258 | 345 | 34,567 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 233 | 35% |
| `engineer` | 214 | 32.1% |
| `atomaton` | 155 | 23.3% |
| `architect` | 63 | 9.5% |
| `designer` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 4,899 | 217 | 95 | 4.4% |
| `read` | 2,116 | 88 | 5 | 4.2% |
| `grep` | 1,459 | 138 | 6 | 9.5% |
| `edit` | 727 | 19 | 1 | 2.6% |
| `check_merge_readiness` | 427 | 6 | 1 | 1.4% |
| `create_pr` | 410 | 131 | 3 | 32% |
| `commit_and_push` | 368 | 24 | 2 | 6.5% |
| `request_close_issue` | 232 | 2 | 0 | 0.9% |
| `merge_pr` | 189 | 1 | 0 | 0.5% |
| `get_pr` | 172 | 7 | 2 | 4.1% |
| `load_skill` | 167 | 5 | 3 | 3% |
| `create_sub_issue` | 154 | 7 | 2 | 4.5% |
| `search_code` | 141 | 0 | 0 | 0% |
| `get_issue` | 140 | 2 | 0 | 1.4% |
| `write` | 140 | 3 | 0 | 2.1% |
| `merge_base_into_branch` | 136 | 37 | 9 | 27.2% |
| `get_issue_comments` | 122 | 6 | 2 | 4.9% |
| `get_pr_diff` | 120 | 0 | 0 | 0% |
| `get_branch` | 113 | 3 | 0 | 2.7% |
| `get_check_runs` | 103 | 3 | 0 | 2.9% |
| `launch_sub_agent` | 102 | 10 | 1 | 9.8% |
| `search_issues` | 100 | 1 | 0 | 1% |
| `get_job_log` | 94 | 7 | 1 | 7.4% |
| `list_workflow_runs` | 92 | 1 | 0 | 1.1% |
| `get_workflow_run` | 91 | 1 | 3 | 1.1% |
| `fetch` | 86 | 1 | 0 | 1.2% |
| `delegate` | 81 | 1 | 0 | 1.2% |
| `glob` | 75 | 2 | 0 | 2.7% |
| `update_pr` | 66 | 3 | 0 | 4.5% |
| `delegate_readonly_large` | 57 | 0 | 0 | 0% |
| `delegate_readonly` | 44 | 0 | 0 | 0% |
| `list` | 43 | 0 | 0 | 0% |
| `delegate_large` | 36 | 0 | 0 | 0% |
| `list_prs` | 21 | 0 | 0 | 0% |
| `sync_branch` | 20 | 7 | 0 | 35% |
| `reload_environment` | 15 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 5 | 0 | 41.7% |
| `create_root_issue` | 11 | 0 | 0 | 0% |
| `get_pr_reviews` | 9 | 1 | 0 | 11.1% |
| `render` | 9 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 5 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `list_issues` | 1 | 0 | 0 | 0% |
| `publish_draft` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,407 | 69.5% |
| `edit` | 800 | 16.3% |
| `open` | 286 | 5.8% |
| `search` | 275 | 5.6% |
| `verify` | 131 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 87 | 52.1% |
| `japanese` | 66 | 39.5% |
| `invariant-shape` | 6 | 3.6% |
| `reference-repos` | 3 | 1.8% |
| `web-search` | 2 | 1.2% |
| `agent-prompt-surface` | 1 | 0.6% |
| `environment` | 1 | 0.6% |
| `vector-design` | 1 | 0.6% |

## Last 30 days

1,724 sessions.

**Ran to an end without a report:** 467 of 1,680 sessions whose last run the core recorded as `completed` — 27.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,639,624,938 tokens** over 1,918 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 1,897 of 1,918 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,522 | 3,243,705 | 10,378,153 | 35,882,108 | 2,639,624,938 |
| messages per session | 79 | 225 | 340 | 598 | 175,801 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 621 | 36% |
| `engineer` | 575 | 33.4% |
| `atomaton` | 447 | 25.9% |
| `architect` | 73 | 4.2% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 32,691 | 821 | 500 | 2.5% |
| `read` | 19,595 | 221 | 19 | 1.1% |
| `grep` | 10,085 | 236 | 25 | 2.3% |
| `edit` | 5,768 | 141 | 1 | 2.4% |
| `load_skill` | 1,407 | 5 | 3 | 0.4% |
| `fetch` | 1,357 | 97 | 1 | 7.1% |
| `check_merge_readiness` | 1,236 | 16 | 1 | 1.3% |
| `get_pr` | 1,152 | 12 | 4 | 1% |
| `get_issue_comments` | 1,109 | 7 | 3 | 0.6% |
| `get_check_runs` | 1,107 | 40 | 0 | 3.6% |
| `commit_and_push` | 1,100 | 76 | 2 | 6.9% |
| `get_issue` | 962 | 3 | 2 | 0.3% |
| `create_pr` | 910 | 181 | 3 | 19.9% |
| `write` | 743 | 13 | 0 | 1.7% |
| `get_branch` | 657 | 7 | 0 | 1.1% |
| `get_pr_diff` | 612 | 1 | 0 | 0.2% |
| `list` | 605 | 4 | 0 | 0.7% |
| `request_close_issue` | 588 | 6 | 0 | 1% |
| `glob` | 579 | 2 | 1 | 0.3% |
| `merge_pr` | 513 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 464 | 1 | 0 | 0.2% |
| `search_code` | 394 | 0 | 2 | 0% |
| `search_issues` | 363 | 1 | 0 | 0.3% |
| `create_sub_issue` | 297 | 12 | 2 | 4% |
| `update_pr` | 281 | 22 | 0 | 7.8% |
| `list_pr_review_comments` | 250 | 0 | 0 | 0% |
| `merge_base_into_branch` | 217 | 41 | 9 | 18.9% |
| `launch_sub_agent` | 182 | 11 | 1 | 6% |
| `delegate` | 134 | 3 | 0 | 2.2% |
| `list_prs` | 134 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 118 | 34 | 0 | 28.8% |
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
| `other` | 23,779 | 72.7% |
| `edit` | 3,665 | 11.2% |
| `search` | 2,739 | 8.4% |
| `open` | 1,379 | 4.2% |
| `verify` | 1,129 | 3.5% |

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

2,029 sessions.

**Ran to an end without a report:** 522 of 1,972 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,766,959,132 tokens** over 2,314 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,291 of 2,314 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 663,589 | 3,717,132 | 12,553,063 | 73,718,100 | 3,766,959,132 |
| messages per session | 87 | 241 | 402 | 731 | 227,921 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 747 | 36.8% |
| `engineer` | 673 | 33.2% |
| `atomaton` | 527 | 26% |
| `architect` | 74 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 41,038 | 989 | 621 | 2.4% |
| `read` | 25,886 | 254 | 19 | 1% |
| `grep` | 14,941 | 348 | 45 | 2.3% |
| `edit` | 7,942 | 176 | 1 | 2.2% |
| `fetch` | 2,410 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,504 | 21 | 4 | 1.4% |
| `load_skill` | 1,495 | 14 | 3 | 0.9% |
| `get_issue_comments` | 1,466 | 7 | 13 | 0.5% |
| `get_check_runs` | 1,453 | 53 | 0 | 3.6% |
| `check_merge_readiness` | 1,446 | 16 | 1 | 1.1% |
| `get_issue` | 1,327 | 17 | 7 | 1.3% |
| `commit_and_push` | 1,297 | 86 | 2 | 6.6% |
| `create_pr` | 1,080 | 236 | 3 | 21.9% |
| `list` | 989 | 9 | 0 | 0.9% |
| `write` | 943 | 15 | 0 | 1.6% |
| `glob` | 902 | 3 | 2 | 0.3% |
| `get_branch` | 865 | 7 | 0 | 0.8% |
| `get_pr_diff` | 752 | 4 | 0 | 0.5% |
| `request_close_issue` | 691 | 7 | 0 | 1% |
| `merge_pr` | 578 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 547 | 1 | 0 | 0.2% |
| `search_issues` | 495 | 1 | 3 | 0.2% |
| `search_code` | 446 | 0 | 2 | 0% |
| `create_sub_issue` | 319 | 12 | 2 | 3.8% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 281 | 22 | 0 | 7.8% |
| `merge_base_into_branch` | 221 | 41 | 9 | 18.6% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `launch_sub_agent` | 208 | 13 | 1 | 6.3% |
| `list_prs` | 201 | 0 | 4 | 0% |
| `delegate` | 163 | 3 | 0 | 1.8% |
| `search_remote_code` | 163 | 50 | 0 | 30.7% |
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
| `other` | 30,440 | 74.2% |
| `edit` | 4,320 | 10.5% |
| `search` | 3,266 | 8% |
| `open` | 1,642 | 4% |
| `verify` | 1,370 | 3.3% |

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

2,148 sessions.

**Ran to an end without a report:** 522 of 1,972 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 119 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,766,959,132 tokens** over 2,314 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,291 of 2,314 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 663,589 | 3,717,132 | 12,553,063 | 73,718,100 | 3,766,959,132 |
| messages per session | 80 | 236 | 401 | 731 | 228,421 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 758 | 35.3% |
| `reviewer` | 756 | 35.2% |
| `atomaton` | 551 | 25.7% |
| `architect` | 74 | 3.4% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 41,038 | 989 | 621 | 2.4% |
| `read` | 25,886 | 254 | 19 | 1% |
| `grep` | 14,941 | 348 | 45 | 2.3% |
| `edit` | 7,942 | 176 | 1 | 2.2% |
| `fetch` | 2,410 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,504 | 21 | 4 | 1.4% |
| `load_skill` | 1,495 | 14 | 3 | 0.9% |
| `get_issue_comments` | 1,466 | 7 | 13 | 0.5% |
| `get_check_runs` | 1,453 | 53 | 0 | 3.6% |
| `check_merge_readiness` | 1,446 | 16 | 1 | 1.1% |
| `get_issue` | 1,327 | 17 | 7 | 1.3% |
| `commit_and_push` | 1,297 | 86 | 2 | 6.6% |
| `create_pr` | 1,080 | 236 | 3 | 21.9% |
| `list` | 989 | 9 | 0 | 0.9% |
| `write` | 943 | 15 | 0 | 1.6% |
| `glob` | 902 | 3 | 2 | 0.3% |
| `get_branch` | 865 | 7 | 0 | 0.8% |
| `get_pr_diff` | 752 | 4 | 0 | 0.5% |
| `request_close_issue` | 691 | 7 | 0 | 1% |
| `merge_pr` | 578 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 547 | 1 | 0 | 0.2% |
| `search_issues` | 495 | 1 | 3 | 0.2% |
| `search_code` | 446 | 0 | 2 | 0% |
| `create_sub_issue` | 319 | 12 | 2 | 3.8% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 281 | 22 | 0 | 7.8% |
| `merge_base_into_branch` | 221 | 41 | 9 | 18.6% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `launch_sub_agent` | 208 | 13 | 1 | 6.3% |
| `list_prs` | 201 | 0 | 4 | 0% |
| `delegate` | 163 | 3 | 0 | 1.8% |
| `search_remote_code` | 163 | 50 | 0 | 30.7% |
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
| `other` | 30,440 | 74.2% |
| `edit` | 4,320 | 10.5% |
| `search` | 3,266 | 8% |
| `open` | 1,642 | 4% |
| `verify` | 1,370 | 3.3% |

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

## GitHub API calls

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 2262 |
| Atomaton Runner | `api graphql` | 924 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 740 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 154 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 131 |
| Atomaton Runner | `run list` | 88 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 25 |
| Atomaton Runner | `pr view` | 23 |
| Atomaton Runner | `api rate_limit` | 16 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 16 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 14 |
| Atomaton Runner | `label create` | 14 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 11 |
| Atomaton Runner | `api repos/:repo/pulls` | 11 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 11 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 8 |
| Atomaton Runner | `api repos/:repo/collaborators` | 8 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 8 |
| Atomaton Runner | `pr list` | 8 |
| Atomaton Runner | `api repos/:repo/commits/5eed3b7a5c9956bcb6b358463618e1630e2689c6/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 6 |
| Atomaton Runner | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 5 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 4 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 3 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...5eed3b7a5c9956bcb6b358463618e1630e2689c6` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...ccfb3ca57adb38bd521fa35e0417d0d29bcc8946` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2035` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2034` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2036` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2037` | 1 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Runner | `workflow run` | 1 |
| **Atomaton Check** | (all) | 1010 |
| Atomaton Check | `run list` | 366 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 266 |
| Atomaton Check | `api graphql` | 81 |
| Atomaton Check | `issue list` | 60 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 54 |
| Atomaton Check | `api repos/:repo/issues/:n` | 54 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 24 |
| Atomaton Check | `pr list` | 24 |
| Atomaton Check | `api repos/:repo/collaborators` | 21 |
| Atomaton Check | `issue create` | 18 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 6 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 6 |
| Atomaton Check | `workflow run` | 6 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 3 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 3 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 3 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 3 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Check | `api repos/:repo/releases/latest` | 3 |
| Atomaton Check | `issue close` | 3 |
| Atomaton Check | `issue comment` | 3 |
| **Atomaton Patrol** | (all) | 895 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 398 |
| Atomaton Patrol | `api graphql` | 354 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 54 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 11 |
| Atomaton Patrol | `run list` | 10 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `pr view` | 8 |
| Atomaton Patrol | `api rate_limit` | 6 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 5 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `label create` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/5eed3b7a5c9956bcb6b358463618e1630e2689c6/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...c50a0da96cc10be6ef26536be99e407100e68215` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 359 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 255 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 23 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 23 |
| Atomaton Validate PR | `pr view` | 12 |
| Atomaton Validate PR | `api graphql` | 10 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 7 |
| Atomaton Validate PR | `workflow run` | 5 |
| Atomaton Validate PR | `run list` | 4 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/5eed3b7a5c9956bcb6b358463618e1630e2689c6/check-runs` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/c50a0da96cc10be6ef26536be99e407100e68215/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Validate PR | `label create` | 2 |
| Atomaton Validate PR | `workflow view` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| **Atomaton Manual Comment** | (all) | 311 |
| Atomaton Manual Comment | `api graphql` | 132 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts/:n/zip` | 74 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 41 |
| Atomaton Manual Comment | `run list` | 17 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 15 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 9 |
| Atomaton Manual Comment | `api rate_limit` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 2 |
| Atomaton Manual Comment | `label create` | 2 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 1 |
| Atomaton Manual Comment | `pr list` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton Run Watch** | (all) | 102 |
| Atomaton Run Watch | `api graphql` | 40 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 26 |
| Atomaton Run Watch | `run list` | 16 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 8 |
| Atomaton Run Watch | `api rate_limit` | 4 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Run Watch | `label create` | 2 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/5eed3b7a5c9956bcb6b358463618e1630e2689c6/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton Run Watch | `pr view` | 1 |
| **Atomaton PR Closed** | (all) | 17 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 5 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton PR Closed | `api graphql` | 2 |
| Atomaton PR Closed | `pr view` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/5eed3b7a5c9956bcb6b358463618e1630e2689c6/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 1 |
| Atomaton PR Closed | `workflow run` | 1 |
| **Atomaton Deploy** | (all) | 4 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/7d5dbd1a6e9fbc7aa9b2997c8c7793250bbd08eb...bc42d7f43563aca436356b383559d0a09801d90a` | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 4963 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 04:00 | 3 | 13 | Atomaton PR Closed: 8, Atomaton Deploy: 4, Atomaton Deploy Entry: 1 |
| 2026-12-22 05:00 | 19 | 1523 | Atomaton Runner: 467, Atomaton Validate PR: 26, Atomaton Check: 0, Atomaton Patrol: 843, Atomaton Run Watch: 105, Atomaton Manual Comment: 80, Atomaton New Release: 2 |
| 2026-12-22 06:00 | 17 | 2708 | Atomaton Validate PR: 189, Atomaton Manual Comment: 34, Atomaton Check: 674, Atomaton Run Watch: 54, Atomaton Runner: 935, Atomaton Patrol: 820, Atomaton New Release: 2 |
| 2026-12-22 07:00 | 29 | 4638 | Atomaton Validate PR: 210, Atomaton Runner: 2453, Atomaton Check: 673, Atomaton PR Closed: 17, Atomaton Manual Comment: 333, Atomaton Deploy Entry: 1, Atomaton Run Watch: 130, Atomaton Deploy: 4, Atomaton Patrol: 815, Atomaton New Release: 2 |
| 2026-12-22 08:00 | 6 | 1277 | Atomaton Validate PR: 149, Atomaton Patrol: 480, Atomaton Check: 337, Atomaton New Release: 2, Atomaton Runner: 309 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **50988724634#1** |  |  | 2 |  |
| 50988724634 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 50988724634 | Atomaton New Release / notify | `issue list` | 1 |  |
| **50982271546#1** |  |  | 236 | 63 |
| 50982271546 | Atomaton Runner / run | `api graphql` | 106 |  |
| 50982271546 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 23 |  |
| 50982271546 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 23 |  |
| 50982271546 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 21 |  |
| 50982271546 | Atomaton Runner / run | `run list` | 12 |  |
| 50982271546 | Atomaton Runner / run | `pr view` | 11 |  |
| 50982271546 | Atomaton Runner / run | `api repos/:repo/commits/0618fee93d9f2807cf89f247b68d67511ec7e224/check-runs` | 5 |  |
| 50982271546 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-1991` | 5 |  |
| 50982271546 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 50982271546 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 50982271546 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 50982271546 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-1991...0618fee93d9f2807cf89f247b68d67511ec7e224` | 2 |  |
| 50982271546 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 50982271546 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 50982271546 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 50982271546 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 50982271546 | Atomaton Runner / run | `label create` | 2 |  |
| 50982271546 | Atomaton Runner / run | `pr list` | 2 |  |
| 50982271546 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 50982271546 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 50982271546 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 50982271546 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |  |
| 50982271546 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 50982271546 | Atomaton Runner / run | `api repos/:repo/merges` | 1 |  |
| 50982271546 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 50982271546 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 50982271546 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 50982271546 | Atomaton Runner / run | `workflow run` | 1 |  |
| **50986629906#1** |  |  | 413 | 1 |
| 50986629906 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 192 |  |
| 50986629906 | Atomaton Patrol / patrol | `api graphql` | 169 |  |
| 50986629906 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 21 |  |
| 50986629906 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 6 |  |
| 50986629906 | Atomaton Patrol / patrol | `run list` | 5 |  |
| 50986629906 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 50986629906 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 50986629906 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 2 |  |
| 50986629906 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 50986629906 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 50986629906 | Atomaton Patrol / patrol | `pr view` | 2 |  |
| 50986629906 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 50986629906 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 50986629906 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 50986629906 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 1 |  |
| 50986629906 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| **50981804824#1** |  |  | 421 | 23 |
| 50981804824 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 191 |  |
| 50981804824 | Atomaton Patrol / patrol | `api graphql` | 171 |  |
| 50981804824 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 21 |  |
| 50981804824 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 6 |  |
| 50981804824 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 50981804824 | Atomaton Patrol / patrol | `pr view` | 4 |  |
| 50981804824 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 50981804824 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 50981804824 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 3 |  |
| 50981804824 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 50981804824 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 50981804824 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 2 |  |
| 50981804824 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 50981804824 | Atomaton Patrol / patrol | `api repos/:repo/commits/0618fee93d9f2807cf89f247b68d67511ec7e224/check-runs` | 1 |  |
| 50981804824 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 50981804824 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 50981804824 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1991...0618fee93d9f2807cf89f247b68d67511ec7e224` | 1 |  |
| 50981804824 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| 50981804824 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |  |
| **50982003882#1** |  |  | 26 |  |
| 50982003882 | Atomaton Validate PR / machinery | `api repos/:repo/compare/d779feacdd30df29753b108e6f981dc6349507e3...0618fee93d9f2807cf89f247b68d67511ec7e224` | 1 |  |
| 50982003882 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| 50982003882 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 50982003882 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 50982003882 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 50982003882 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 50982003882 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 50982003882 | Atomaton Validate PR / validate | `api repos/:repo/commits/0618fee93d9f2807cf89f247b68d67511ec7e224/check-runs` | 1 |  |
| 50982003882 | Atomaton Validate PR / validate | `api repos/:repo/compare/d779feacdd30df29753b108e6f981dc6349507e3...0618fee93d9f2807cf89f247b68d67511ec7e224` | 1 |  |
| 50982003882 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |  |
| 50982003882 | Atomaton Validate PR / validate | `release download` | 1 |  |
| 50982003882 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **50982045149#1** |  |  | 25 | 6 |
| 50982045149 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 50982045149 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 50982045149 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 50982045149 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 50982045149 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 50982045149 | Atomaton Run Watch / watch | `api repos/:repo/commits/0618fee93d9f2807cf89f247b68d67511ec7e224/check-runs` | 1 |  |
| 50982045149 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 50982045149 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 50982045149 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |  |
| 50982045149 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 50982045149 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **50981688534#1** |  |  | 29 |  |
| 50981688534 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 7 |  |
| 50981688534 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 5 |  |
| 50981688534 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 50981688534 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 50981688534 | Atomaton Manual Comment / parse | `api graphql` | 1 |  |
| 50981688534 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 50981688534 | Atomaton Manual Comment / parse | `api repos/:repo/commits/0618fee93d9f2807cf89f247b68d67511ec7e224/check-runs` | 1 |  |
| 50981688534 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/labels` | 1 |  |
| 50981688534 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 50981688534 | Atomaton Manual Comment / parse | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |  |
| 50981688534 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |
| 50981688534 | Atomaton Manual Comment / parse | `label create` | 1 |  |
| 50981688534 | Atomaton Manual Comment / parse | `pr list` | 1 |  |
| 50981688534 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| **50979574181#1** |  |  | 5 |  |
| 50979574181 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 50979574181 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 50979574181 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **50981815439#1** |  |  | 19 | 6 |
| 50981815439 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 50981815439 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 50981815439 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 50981815439 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 50981815439 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| 50981815439 | Atomaton Run Watch / watch | `api repos/:repo/commits/0618fee93d9f2807cf89f247b68d67511ec7e224/check-runs` | 1 |  |
| 50981815439 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 50981815439 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |  |
| 50981815439 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 50981815439 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **50981914312#1** |  |  | 15 |  |
| 50981914312 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 50981914312 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 50981914312 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 50981914312 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 50981914312 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 50981914312 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 50981914312 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 50981914312 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **50981766475#1** |  |  | 19 | 7 |
| 50981766475 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 50981766475 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 50981766475 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 50981766475 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 50981766475 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| 50981766475 | Atomaton Run Watch / watch | `api repos/:repo/commits/0618fee93d9f2807cf89f247b68d67511ec7e224/check-runs` | 1 |  |
| 50981766475 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 50981766475 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |  |
| 50981766475 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 50981766475 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **50978359954#1** |  |  | 2 |  |
| 50978359954 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 50978359954 | Atomaton New Release / notify | `issue list` | 1 |  |
| **50979632777#1** |  |  | 18 | 3 |
| 50979632777 | Atomaton Run Watch / watch | `api graphql` | 4 |  |
| 50979632777 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 50979632777 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 50979632777 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 50979632777 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
| 50979632777 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 50979632777 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **50981741497#1** |  |  | 13 |  |
| 50981741497 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 4 |  |
| 50981741497 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 50981741497 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 3 |  |
| 50981741497 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 50981741497 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |
| **50977388597#1** |  |  | 422 | 2 |
| 50977388597 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 192 |  |
| 50977388597 | Atomaton Patrol / patrol | `api graphql` | 171 |  |
| 50977388597 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 21 |  |
| 50977388597 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 6 |  |
| 50977388597 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |
| 50977388597 | Atomaton Patrol / patrol | `pr view` | 4 |  |
| 50977388597 | Atomaton Patrol / patrol | `run list` | 4 |  |
| 50977388597 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |
| 50977388597 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 3 |  |
| 50977388597 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |
| 50977388597 | Atomaton Patrol / patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 50977388597 | Atomaton Patrol / patrol | `api repos/:repo/pulls/:n/files` | 2 |  |
| 50977388597 | Atomaton Patrol / patrol | `issue list` | 2 |  |
| 50977388597 | Atomaton Patrol / patrol | `api repos/:repo/commits/0618fee93d9f2807cf89f247b68d67511ec7e224/check-runs` | 1 |  |
| 50977388597 | Atomaton Patrol / patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |  |
| 50977388597 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |  |
| 50977388597 | Atomaton Patrol / patrol | `api repos/:repo/compare/atomaton/issue-1991...0618fee93d9f2807cf89f247b68d67511ec7e224` | 1 |  |
| 50977388597 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |  |
| 50977388597 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |  |
| **50977187407#1** |  |  | 18 |  |
| 50977187407 | Atomaton Manual Comment / parse | `run list` | 8 |  |
| 50977187407 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 4 |  |
| 50977187407 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 4 |  |
| 50977187407 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 50977187407 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |
| **50977259862#1** |  |  | 24 | 5 |
| 50977259862 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 50977259862 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 50977259862 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 50977259862 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 50977259862 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 50977259862 | Atomaton Run Watch / watch | `api repos/:repo/commits/0618fee93d9f2807cf89f247b68d67511ec7e224/check-runs` | 1 |  |
| 50977259862 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 50977259862 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |  |
| 50977259862 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 50977259862 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **50972910754#1** |  |  | 8 |  |
| 50972910754 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 1 |  |
| 50972910754 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |
| 50972910754 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |
| 50972910754 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |
| 50972910754 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/cc17ea5f5f7374bcf735a8b78193858d812a0336/check-runs` | 1 |  |
| 50972910754 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |
| 50972910754 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |
| **50972941305#1** |  |  | 4 |  |
| 50972941305 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/c998beb5ebf05f821227f1086875296de3aa1c52...7d5dbd1a6e9fbc7aa9b2997c8c7793250bbd08eb` | 1 |  |
| 50972941305 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| 50972941305 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |
| 50972941305 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |
| **50972910425#1** |  |  | 1 |  |
| 50972910425 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |
