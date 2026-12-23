# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,698 | 0.8% | 36 | 4,724 | 6 | 7.0 |
| Last 30 days | 4,129 | 3.2% | 90 | 5,108 | 9 | 10.0 |
| Last year | 4,939 | 4% | 118 | 10,246 | 10 | 11.1 |
| All time | 4,939 | 4% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,741 |
| `failed` | 147 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

743 sessions.

**Ran to an end without a report:** 166 of 740 sessions whose last run the core recorded as `completed` — 22.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**504,971,987 tokens** over 960 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the 938 of 960 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 286,282 | 1,164,241 | 3,909,043 | 9,592,390 | 504,971,987 |
| messages per session | 43 | 118 | 242 | 345 | 42,122 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 245 | 33% |
| `reviewer` | 245 | 33% |
| `atomaton` | 186 | 25% |
| `architect` | 66 | 8.9% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,989 | 259 | 116 | 4.3% |
| `read` | 2,835 | 95 | 6 | 3.4% |
| `grep` | 1,895 | 170 | 7 | 9% |
| `edit` | 731 | 19 | 1 | 2.6% |
| `check_merge_readiness` | 486 | 12 | 1 | 2.5% |
| `create_pr` | 446 | 138 | 3 | 30.9% |
| `commit_and_push` | 434 | 37 | 2 | 8.5% |
| `load_skill` | 307 | 8 | 3 | 2.6% |
| `get_issue_comments` | 238 | 8 | 2 | 3.4% |
| `request_close_issue` | 233 | 2 | 0 | 0.9% |
| `get_issue` | 229 | 2 | 0 | 0.9% |
| `get_pr` | 202 | 7 | 2 | 3.5% |
| `merge_pr` | 191 | 1 | 0 | 0.5% |
| `write` | 170 | 3 | 0 | 1.8% |
| `merge_base_into_branch` | 168 | 49 | 9 | 29.2% |
| `create_sub_issue` | 163 | 7 | 2 | 4.3% |
| `search_issues` | 158 | 1 | 0 | 0.6% |
| `delegate` | 156 | 1 | 0 | 0.6% |
| `get_job_log` | 153 | 9 | 1 | 5.9% |
| `get_pr_diff` | 150 | 4 | 0 | 2.7% |
| `search_code` | 148 | 0 | 0 | 0% |
| `fetch` | 143 | 4 | 0 | 2.8% |
| `get_workflow_run` | 138 | 2 | 3 | 1.4% |
| `list_workflow_runs` | 138 | 2 | 0 | 1.4% |
| `get_branch` | 135 | 4 | 0 | 3% |
| `get_check_runs` | 114 | 3 | 0 | 2.6% |
| `launch_sub_agent` | 110 | 14 | 1 | 12.7% |
| `glob` | 92 | 3 | 0 | 3.3% |
| `update_pr` | 77 | 3 | 0 | 3.9% |
| `delegate_readonly_large` | 63 | 0 | 0 | 0% |
| `delegate_large` | 61 | 0 | 0 | 0% |
| `list` | 55 | 2 | 0 | 3.6% |
| `delegate_readonly` | 47 | 0 | 0 | 0% |
| `create_root_issue` | 39 | 0 | 0 | 0% |
| `list_prs` | 30 | 0 | 0 | 0% |
| `reload_environment` | 25 | 5 | 0 | 20% |
| `sync_branch` | 25 | 8 | 0 | 32% |
| `get_pr_reviews` | 16 | 1 | 0 | 6.3% |
| `search_remote_code` | 13 | 6 | 0 | 46.2% |
| `render` | 9 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 1 | 0% |
| `publish_draft` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,186 | 69.9% |
| `edit` | 930 | 15.5% |
| `open` | 402 | 6.7% |
| `search` | 331 | 5.5% |
| `verify` | 140 | 2.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 161 | 52.4% |
| `conventions` | 126 | 41% |
| `invariant-shape` | 12 | 3.9% |
| `reference-repos` | 3 | 1% |
| `web-search` | 2 | 0.7% |
| `agent-prompt-surface` | 1 | 0.3% |
| `environment` | 1 | 0.3% |
| `vector-design` | 1 | 0.3% |

## Last 30 days

1,822 sessions.

**Ran to an end without a report:** 488 of 1,780 sessions whose last run the core recorded as `completed` — 27.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,713,304,345 tokens** over 2,014 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 1,991 of 2,014 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,522 | 3,168,414 | 9,765,436 | 35,882,108 | 2,713,304,345 |
| messages per session | 77 | 222 | 340 | 598 | 184,378 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 641 | 35.2% |
| `engineer` | 612 | 33.6% |
| `atomaton` | 484 | 26.6% |
| `architect` | 77 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,028 | 867 | 525 | 2.5% |
| `read` | 20,330 | 232 | 20 | 1.1% |
| `grep` | 10,486 | 269 | 26 | 2.6% |
| `edit` | 5,806 | 141 | 1 | 2.4% |
| `load_skill` | 1,548 | 8 | 3 | 0.5% |
| `fetch` | 1,422 | 100 | 1 | 7% |
| `check_merge_readiness` | 1,305 | 22 | 1 | 1.7% |
| `get_issue_comments` | 1,228 | 9 | 3 | 0.7% |
| `get_pr` | 1,181 | 12 | 4 | 1% |
| `commit_and_push` | 1,176 | 90 | 2 | 7.7% |
| `get_check_runs` | 1,118 | 40 | 0 | 3.6% |
| `get_issue` | 1,060 | 3 | 2 | 0.3% |
| `create_pr` | 958 | 193 | 3 | 20.1% |
| `write` | 778 | 13 | 0 | 1.7% |
| `get_branch` | 679 | 8 | 0 | 1.2% |
| `get_pr_diff` | 647 | 5 | 0 | 0.8% |
| `list` | 616 | 6 | 0 | 1% |
| `glob` | 599 | 3 | 1 | 0.5% |
| `request_close_issue` | 594 | 6 | 0 | 1% |
| `merge_pr` | 516 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 469 | 1 | 0 | 0.2% |
| `search_issues` | 422 | 1 | 0 | 0.2% |
| `search_code` | 404 | 0 | 2 | 0% |
| `create_sub_issue` | 313 | 12 | 2 | 3.8% |
| `update_pr` | 292 | 22 | 0 | 7.5% |
| `list_pr_review_comments` | 250 | 0 | 1 | 0% |
| `merge_base_into_branch` | 250 | 54 | 9 | 21.6% |
| `delegate` | 211 | 3 | 0 | 1.4% |
| `launch_sub_agent` | 196 | 16 | 1 | 8.2% |
| `get_job_log` | 153 | 9 | 1 | 5.9% |
| `list_prs` | 144 | 0 | 4 | 0% |
| `get_workflow_run` | 138 | 2 | 3 | 1.4% |
| `list_workflow_runs` | 138 | 2 | 0 | 1.4% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 117 | 34 | 0 | 29.1% |
| `delegate_readonly` | 100 | 0 | 0 | 0% |
| `delegate_large` | 90 | 3 | 0 | 3.3% |
| `create_root_issue` | 85 | 1 | 0 | 1.2% |
| `delegate_readonly_large` | 80 | 0 | 0 | 0% |
| `sync_branch` | 60 | 22 | 0 | 36.7% |
| `list_issues` | 38 | 2 | 0 | 5.3% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `reload_environment` | 27 | 5 | 0 | 18.5% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 24,756 | 72.8% |
| `edit` | 3,834 | 11.3% |
| `search` | 2,796 | 8.2% |
| `open` | 1,503 | 4.4% |
| `verify` | 1,139 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 792 | 51.2% |
| `japanese` | 683 | 44.1% |
| `invariant-shape` | 27 | 1.7% |
| `web-search` | 16 | 1% |
| `project/conventions` | 9 | 0.6% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,134 sessions.

**Ran to an end without a report:** 544 of 2,079 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,845,783,987 tokens** over 2,416 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,391 of 2,416 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,627,295 | 11,979,849 | 73,718,100 | 3,845,783,987 |
| messages per session | 84 | 237 | 401 | 731 | 237,050 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 771 | 36.1% |
| `engineer` | 713 | 33.4% |
| `atomaton` | 564 | 26.4% |
| `architect` | 78 | 3.7% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,438 | 1,038 | 647 | 2.4% |
| `read` | 26,713 | 266 | 20 | 1% |
| `grep` | 15,421 | 381 | 46 | 2.5% |
| `edit` | 8,001 | 176 | 1 | 2.2% |
| `fetch` | 2,476 | 198 | 1 | 8% |
| `load_skill` | 1,640 | 17 | 3 | 1% |
| `get_issue_comments` | 1,588 | 9 | 13 | 0.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,539 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,519 | 22 | 1 | 1.4% |
| `get_check_runs` | 1,468 | 53 | 0 | 3.6% |
| `get_issue` | 1,425 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,376 | 100 | 2 | 7.3% |
| `create_pr` | 1,132 | 249 | 3 | 22% |
| `list` | 1,003 | 11 | 0 | 1.1% |
| `write` | 978 | 15 | 0 | 1.5% |
| `glob` | 924 | 4 | 2 | 0.4% |
| `get_branch` | 891 | 8 | 0 | 0.9% |
| `get_pr_diff` | 788 | 8 | 0 | 1% |
| `request_close_issue` | 700 | 7 | 0 | 1% |
| `merge_pr` | 584 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 556 | 1 | 0 | 0.2% |
| `search_issues` | 554 | 1 | 3 | 0.2% |
| `search_code` | 456 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 292 | 22 | 0 | 7.5% |
| `merge_base_into_branch` | 254 | 54 | 9 | 21.3% |
| `delegate` | 240 | 3 | 0 | 1.3% |
| `launch_sub_agent` | 222 | 18 | 1 | 8.1% |
| `list_prs` | 211 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `get_job_log` | 153 | 9 | 1 | 5.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_workflow_run` | 138 | 2 | 3 | 1.4% |
| `list_workflow_runs` | 138 | 2 | 0 | 1.4% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 129 | 0 | 0 | 0% |
| `create_root_issue` | 119 | 2 | 0 | 1.7% |
| `delegate_large` | 98 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 87 | 0 | 3 | 0% |
| `sync_branch` | 76 | 29 | 0 | 38.2% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `reload_environment` | 28 | 5 | 0 | 17.9% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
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
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 31,464 | 74.1% |
| `edit` | 4,490 | 10.6% |
| `search` | 3,329 | 7.8% |
| `open` | 1,771 | 4.2% |
| `verify` | 1,384 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 792 | 42.8% |
| `japanese` | 683 | 36.9% |
| `project/conventions` | 241 | 13% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 27 | 1.5% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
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

2,257 sessions.

**Ran to an end without a report:** 544 of 2,079 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,845,783,987 tokens** over 2,416 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,391 of 2,416 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,627,295 | 11,979,849 | 73,718,100 | 3,845,783,987 |
| messages per session | 79 | 234 | 400 | 731 | 237,562 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 802 | 35.5% |
| `reviewer` | 780 | 34.6% |
| `atomaton` | 588 | 26.1% |
| `architect` | 78 | 3.5% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,438 | 1,038 | 647 | 2.4% |
| `read` | 26,713 | 266 | 20 | 1% |
| `grep` | 15,421 | 381 | 46 | 2.5% |
| `edit` | 8,001 | 176 | 1 | 2.2% |
| `fetch` | 2,476 | 198 | 1 | 8% |
| `load_skill` | 1,640 | 17 | 3 | 1% |
| `get_issue_comments` | 1,588 | 9 | 13 | 0.6% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,539 | 21 | 4 | 1.4% |
| `check_merge_readiness` | 1,519 | 22 | 1 | 1.4% |
| `get_check_runs` | 1,468 | 53 | 0 | 3.6% |
| `get_issue` | 1,425 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,376 | 100 | 2 | 7.3% |
| `create_pr` | 1,132 | 249 | 3 | 22% |
| `list` | 1,003 | 11 | 0 | 1.1% |
| `write` | 978 | 15 | 0 | 1.5% |
| `glob` | 924 | 4 | 2 | 0.4% |
| `get_branch` | 891 | 8 | 0 | 0.9% |
| `get_pr_diff` | 788 | 8 | 0 | 1% |
| `request_close_issue` | 700 | 7 | 0 | 1% |
| `merge_pr` | 584 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 556 | 1 | 0 | 0.2% |
| `search_issues` | 554 | 1 | 3 | 0.2% |
| `search_code` | 456 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 292 | 22 | 0 | 7.5% |
| `merge_base_into_branch` | 254 | 54 | 9 | 21.3% |
| `delegate` | 240 | 3 | 0 | 1.3% |
| `launch_sub_agent` | 222 | 18 | 1 | 8.1% |
| `list_prs` | 211 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `get_job_log` | 153 | 9 | 1 | 5.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_workflow_run` | 138 | 2 | 3 | 1.4% |
| `list_workflow_runs` | 138 | 2 | 0 | 1.4% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 129 | 0 | 0 | 0% |
| `create_root_issue` | 119 | 2 | 0 | 1.7% |
| `delegate_large` | 98 | 3 | 0 | 3.1% |
| `delegate_readonly_large` | 87 | 0 | 3 | 0% |
| `sync_branch` | 76 | 29 | 0 | 38.2% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `reload_environment` | 28 | 5 | 0 | 17.9% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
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
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 31,464 | 74.1% |
| `edit` | 4,490 | 10.6% |
| `search` | 3,329 | 7.8% |
| `open` | 1,771 | 4.2% |
| `verify` | 1,384 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 792 | 42.8% |
| `japanese` | 683 | 36.9% |
| `project/conventions` | 241 | 13% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 27 | 1.5% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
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
| 2026-12-23 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-23 | `github` | 7 | 3 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `github` | 3 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-23 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-23 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-23 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push d2ff9a3f12a9 to refs/heads/atomaton- |
| 2026-12-23 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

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
| **Atomaton Runner** | (all) | 2492 |
| Atomaton Runner | `api graphql` | 1180 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 337 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 221 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 190 |
| Atomaton Runner | `run list` | 131 |
| Atomaton Runner | `pr view` | 77 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 40 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 35 |
| Atomaton Runner | `api rate_limit` | 24 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 23 |
| Atomaton Runner | `label create` | 23 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 18 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 16 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 16 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 14 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 14 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 12 |
| Atomaton Runner | `api repos/:repo/collaborators` | 12 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 12 |
| Atomaton Runner | `pr list` | 12 |
| Atomaton Runner | `api repos/:repo/commits/b00c39cf7cf81c432e93cf981a5d0b7759d772f6/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 9 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 9 |
| Atomaton Runner | `api repos/:repo/commits/1d7784ac237ea793fd7cf3da3fe3586bdd618ea5/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/17e57c4294329cf63eef5c8b8b28cea74ba7af9d/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/44b137ce43b456af7c0ebd6f815d80081f91fa6f/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/6694d11ae0b47a4ef477644091f214c44dd16a65/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 5 |
| Atomaton Runner | `workflow run` | 5 |
| Atomaton Runner | `api repos/:repo/commits/e77dd16babd4ee2abf57f54b1d920a6697f30896/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...b00c39cf7cf81c432e93cf981a5d0b7759d772f6` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...17e57c4294329cf63eef5c8b8b28cea74ba7af9d` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...1d7784ac237ea793fd7cf3da3fe3586bdd618ea5` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...44b137ce43b456af7c0ebd6f815d80081f91fa6f` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...6694d11ae0b47a4ef477644091f214c44dd16a65` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...e77dd16babd4ee2abf57f54b1d920a6697f30896` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2109` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2116` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2123` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2133` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2134` | 1 |
| **Atomaton Check** | (all) | 1356 |
| Atomaton Check | `run list` | 488 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 356 |
| Atomaton Check | `api graphql` | 108 |
| Atomaton Check | `issue list` | 84 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 72 |
| Atomaton Check | `api repos/:repo/issues/:n` | 72 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 32 |
| Atomaton Check | `pr list` | 32 |
| Atomaton Check | `api repos/:repo/collaborators` | 28 |
| Atomaton Check | `issue create` | 28 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 8 |
| Atomaton Check | `workflow run` | 8 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 4 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 4 |
| Atomaton Check | `api repos/:repo/releases/latest` | 4 |
| Atomaton Check | `issue close` | 4 |
| Atomaton Check | `issue comment` | 4 |
| **Atomaton Validate PR** | (all) | 881 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 581 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 70 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 57 |
| Atomaton Validate PR | `pr view` | 35 |
| Atomaton Validate PR | `api graphql` | 28 |
| Atomaton Validate PR | `run list` | 28 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 14 |
| Atomaton Validate PR | `workflow run` | 14 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 7 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 4 |
| Atomaton Validate PR | `workflow view` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/b00c39cf7cf81c432e93cf981a5d0b7759d772f6/check-runs` | 3 |
| Atomaton Validate PR | `release download` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/0ffbaff8f7fa529ca49fb7055e0b25a18039fdac/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/e77dd16babd4ee2abf57f54b1d920a6697f30896/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...6f7d8490371e5b49e7c889f2c3289982154fff6f` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...7aa093603daea54004382dcb017376a434b2d0b7` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...ebebb66fa90d50217804b61b1d4fa7559eb57b95` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Validate PR | `label create` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/17e57c4294329cf63eef5c8b8b28cea74ba7af9d/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/1d7784ac237ea793fd7cf3da3fe3586bdd618ea5/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/42fa70167cf0d1cc413f5dd9784ebfc5cd4bbbe6/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/44b137ce43b456af7c0ebd6f815d80081f91fa6f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/6694d11ae0b47a4ef477644091f214c44dd16a65/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/6f7d8490371e5b49e7c889f2c3289982154fff6f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/ebebb66fa90d50217804b61b1d4fa7559eb57b95/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...c565157536ec2030f34175f63ccb425a8c5274cf` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-retry` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2071` | 1 |
| **Atomaton Entry** | (all) | 376 |
| Atomaton Entry | `api graphql` | 210 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 42 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 38 |
| Atomaton Entry | `api repos/:repo/actions/artifacts/:n/zip` | 28 |
| Atomaton Entry | `run list` | 24 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Entry | `api rate_limit` | 4 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Entry | `label create` | 4 |
| Atomaton Entry | `api repos/:repo/actions/artifacts` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Entry | `api repos/:repo/issues/comments` | 2 |
| Atomaton Entry | `pr list` | 2 |
| Atomaton Entry | `workflow run` | 2 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2133` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2134` | 1 |
| **Atomaton Run Watch** | (all) | 281 |
| Atomaton Run Watch | `run list` | 90 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 48 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 35 |
| Atomaton Run Watch | `api graphql` | 32 |
| Atomaton Run Watch | `api rate_limit` | 24 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 10 |
| Atomaton Run Watch | `label create` | 10 |
| Atomaton Run Watch | `pr view` | 8 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 6 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/0ffbaff8f7fa529ca49fb7055e0b25a18039fdac/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/44b137ce43b456af7c0ebd6f815d80081f91fa6f/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/6f7d8490371e5b49e7c889f2c3289982154fff6f/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/a9f9a0a129024cb8a97982d45ea2ffc7020137d8/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/b00c39cf7cf81c432e93cf981a5d0b7759d772f6/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/c565157536ec2030f34175f63ccb425a8c5274cf/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/ebebb66fa90d50217804b61b1d4fa7559eb57b95/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-2071` | 1 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/atomaton/issue-2076` | 1 |
| Atomaton Run Watch | `workflow run` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 173 |
| Atomaton Sub-Issue Closed | `api graphql` | 104 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 37 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 16 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 6 |
| Atomaton Sub-Issue Closed | `pr list` | 5 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2116` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2129` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2131` | 1 |
| **Atomaton Manual Comment** | (all) | 152 |
| Atomaton Manual Comment | `run list` | 51 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 32 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 19 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 10 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 7 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 7 |
| Atomaton Manual Comment | `pr view` | 7 |
| Atomaton Manual Comment | `workflow run` | 7 |
| Atomaton Manual Comment | `api graphql` | 4 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Manual Comment | `issue comment` | 2 |
| **Atomaton PR Closed** | (all) | 42 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 12 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 9 |
| Atomaton PR Closed | `api graphql` | 8 |
| Atomaton PR Closed | `pr view` | 4 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton PR Closed | `workflow run` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/6694d11ae0b47a4ef477644091f214c44dd16a65/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/e77dd16babd4ee2abf57f54b1d920a6697f30896/check-runs` | 1 |
| Atomaton PR Closed | `issue comment` | 1 |
| **Atomaton Deploy** | (all) | 8 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 4 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/0298a5a562cedd0d5c89306a1e84c4451d25c86c...a43a6e4d52305f6ccd855d653a0fb8440ee7e9b7` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/a43a6e4d52305f6ccd855d653a0fb8440ee7e9b7...d651686535df894fe5416a984036792705877091` | 1 |
| **Atomaton Patrol** | (all) | 4 |
| Atomaton Patrol | `api rate_limit` | 4 |
| **Atomaton Deploy Entry** | (all) | 2 |
| Atomaton Deploy Entry | `workflow run` | 2 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 5769 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 20:00 | 36 | 6604 | Atomaton Run Watch: 100, Atomaton Check: 1694, Atomaton Entry: 697, Atomaton Runner: 3729, Atomaton Validate PR: 312, Atomaton Manual Comment: 59, Atomaton Patrol: 11, Atomaton New Release: 2 |
| 2026-12-22 21:00 | 53 | 11879 | Atomaton Validate PR: 738, Atomaton Runner: 8044, Atomaton Check: 2373, Atomaton Run Watch: 134, Atomaton Manual Comment: 248, Atomaton Deploy: 64, Atomaton Update: 191, Atomaton PR Closed: 9, Atomaton Patrol: 6, Atomaton Sub-Issue Closed: 69, Atomaton Deploy Entry: 1, Atomaton New Release: 2 |
| 2026-12-22 22:00 | 25 | 5254 | Atomaton Sub-Issue Closed: 20, Atomaton Manual Comment: 38, Atomaton Validate PR: 400, Atomaton Run Watch: 43, Atomaton Runner: 3368, Atomaton Deploy: 4, Atomaton Check: 1356, Atomaton Entry: 3, Atomaton Patrol: 11, Atomaton PR Closed: 9, Atomaton Deploy Entry: 1, Atomaton New Release: 1 |
| 2026-12-22 23:00 | 24 | 3905 | Atomaton Runner: 2907, Atomaton Patrol: 6, Atomaton Validate PR: 153, Atomaton Check: 337, Atomaton Entry: 326, Atomaton Sub-Issue Closed: 118, Atomaton New Release: 1, Atomaton Run Watch: 39, Atomaton Manual Comment: 18 |
| 2026-12-23 00:00 | 68 | 9631 | Atomaton Validate PR: 606, Atomaton Run Watch: 121, Atomaton Check: 3390, Atomaton Manual Comment: 368, Atomaton Patrol: 6, Atomaton Entry: 329, Atomaton Runner: 4752, Atomaton New Release: 2, Atomaton Deploy: 3, Atomaton Sub-Issue Closed: 54 |
| 2026-12-23 01:00 | 69 | 5769 | Atomaton Patrol: 4, Atomaton Check: 1356, Atomaton Validate PR: 881, Atomaton New Release: 2, Atomaton Runner: 2492, Atomaton Entry: 376, Atomaton Sub-Issue Closed: 173, Atomaton PR Closed: 42, Atomaton Deploy: 8, Atomaton Deploy Entry: 2, Atomaton Run Watch: 281, Atomaton Manual Comment: 152 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51221030112#1** |  |  | 243 | 499 |
| 51221030112 | Atomaton Runner / run | `api graphql` | 94 |  |
| 51221030112 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 50 |  |
| 51221030112 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 21 |  |
| 51221030112 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51221030112 | Atomaton Runner / run | `run list` | 12 |  |
| 51221030112 | Atomaton Runner / run | `pr view` | 11 |  |
| 51221030112 | Atomaton Runner / run | `api repos/:repo/commits/b00c39cf7cf81c432e93cf981a5d0b7759d772f6/check-runs` | 5 |  |
| 51221030112 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51221030112 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51221030112 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51221030112 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51221030112 | Atomaton Runner / run | `api repos/:repo/compare/main...b00c39cf7cf81c432e93cf981a5d0b7759d772f6` | 2 |  |
| 51221030112 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51221030112 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51221030112 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51221030112 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51221030112 | Atomaton Runner / run | `label create` | 2 |  |
| 51221030112 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51221030112 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51221030112 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51221030112 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51221030112 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51221030112 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51221030112 | Atomaton Runner / run | `pr list` | 1 |  |
| 51221030112 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51221159518#1** |  |  | 250 | 517 |
| 51221159518 | Atomaton Runner / run | `api graphql` | 94 |  |
| 51221159518 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 55 |  |
| 51221159518 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 22 |  |
| 51221159518 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51221159518 | Atomaton Runner / run | `run list` | 12 |  |
| 51221159518 | Atomaton Runner / run | `pr view` | 11 |  |
| 51221159518 | Atomaton Runner / run | `api repos/:repo/commits/17e57c4294329cf63eef5c8b8b28cea74ba7af9d/check-runs` | 5 |  |
| 51221159518 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51221159518 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51221159518 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51221159518 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51221159518 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51221159518 | Atomaton Runner / run | `api repos/:repo/compare/main...17e57c4294329cf63eef5c8b8b28cea74ba7af9d` | 2 |  |
| 51221159518 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51221159518 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51221159518 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51221159518 | Atomaton Runner / run | `label create` | 2 |  |
| 51221159518 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51221159518 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51221159518 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51221159518 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51221159518 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51221159518 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51221159518 | Atomaton Runner / run | `pr list` | 1 |  |
| 51221159518 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51221231109#1** |  |  | 207 | 508 |
| 51221231109 | Atomaton Runner / run | `api graphql` | 94 |  |
| 51221231109 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |
| 51221231109 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |
| 51221231109 | Atomaton Runner / run | `run list` | 12 |  |
| 51221231109 | Atomaton Runner / run | `pr view` | 11 |  |
| 51221231109 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 7 |  |
| 51221231109 | Atomaton Runner / run | `api repos/:repo/commits/44b137ce43b456af7c0ebd6f815d80081f91fa6f/check-runs` | 5 |  |
| 51221231109 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |
| 51221231109 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |
| 51221231109 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51221231109 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |
| 51221231109 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |
| 51221231109 | Atomaton Runner / run | `api repos/:repo/compare/main...44b137ce43b456af7c0ebd6f815d80081f91fa6f` | 2 |  |
| 51221231109 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51221231109 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51221231109 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |
| 51221231109 | Atomaton Runner / run | `label create` | 2 |  |
| 51221231109 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51221231109 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51221231109 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51221231109 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51221231109 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51221231109 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51221231109 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51221231109 | Atomaton Runner / run | `pr list` | 1 |  |
| 51221231109 | Atomaton Runner / run | `workflow run` | 1 |  |
| **51220898809#1** |  |  | 251 | 548 |
| 51220898809 | Atomaton Runner / run | `api graphql` | 126 |  |
| 51220898809 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 55 |  |
| 51220898809 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 32 |  |
| 51220898809 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |
| 51220898809 | Atomaton Runner / run | `run list` | 8 |  |
| 51220898809 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51220898809 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51220898809 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51220898809 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51220898809 | Atomaton Runner / run | `label create` | 2 |  |
| 51220898809 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51220898809 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51220898809 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2133` | 1 |  |
| 51220898809 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51220898809 | Atomaton Runner / run | `pr list` | 1 |  |
| **51220944150#1** |  |  | 167 | 548 |
| 51220944150 | Atomaton Runner / run | `api graphql` | 102 |  |
| 51220944150 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51220944150 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 14 |  |
| 51220944150 | Atomaton Runner / run | `run list` | 12 |  |
| 51220944150 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 8 |  |
| 51220944150 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51220944150 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51220944150 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51220944150 | Atomaton Runner / run | `label create` | 2 |  |
| 51220944150 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 1 |  |
| 51220944150 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51220944150 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51220944150 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2134` | 1 |  |
| 51220944150 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51220944150 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51220944150 | Atomaton Runner / run | `pr list` | 1 |  |
| **51222704040#1** |  |  | 17 |  |
| 51222704040 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51222704040 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51222704040 | Atomaton Manual Comment / parse | `api graphql` | 2 |  |
| 51222704040 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51222704040 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51222704040 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51222704040 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51222704040 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51222704040 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51222704040 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51222738317#1** |  |  | 15 |  |
| 51222738317 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51222738317 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51222738317 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51222738317 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51222738317 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51222738317 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51222738317 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51222738317 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51222736668#1** |  |  | 15 |  |
| 51222736668 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51222736668 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51222736668 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51222736668 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51222736668 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51222736668 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51222736668 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51222736668 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51222807566#1** |  |  | 25 | 10 |
| 51222807566 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51222807566 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51222807566 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51222807566 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51222807566 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51222807566 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51222807566 | Atomaton Run Watch / watch | `api repos/:repo/commits/0ffbaff8f7fa529ca49fb7055e0b25a18039fdac/check-runs` | 1 |  |
| 51222807566 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51222807566 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51222807566 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51222807566 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51222829670#1** |  |  | 25 | 20 |
| 51222829670 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51222829670 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51222829670 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51222829670 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51222829670 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51222829670 | Atomaton Run Watch / watch | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 1 |  |
| 51222829670 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51222829670 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51222829670 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51222829670 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51222829670 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51222832540#1** |  |  | 25 | 28 |
| 51222832540 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51222832540 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51222832540 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51222832540 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51222832540 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51222832540 | Atomaton Run Watch / watch | `api repos/:repo/commits/ebebb66fa90d50217804b61b1d4fa7559eb57b95/check-runs` | 1 |  |
| 51222832540 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51222832540 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51222832540 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51222832540 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51222832540 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51222786907#1** |  |  | 26 |  |
| 51222786907 | Atomaton Validate PR / machinery | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...7aa093603daea54004382dcb017376a434b2d0b7` | 1 |  |
| 51222786907 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| 51222786907 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51222786907 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51222786907 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51222786907 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51222786907 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51222786907 | Atomaton Validate PR / validate | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 1 |  |
| 51222786907 | Atomaton Validate PR / validate | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...7aa093603daea54004382dcb017376a434b2d0b7` | 1 |  |
| 51222786907 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51222786907 | Atomaton Validate PR / validate | `release download` | 1 |  |
| 51222786907 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51222763505#1** |  |  | 24 |  |
| 51222763505 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51222763505 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51222763505 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51222763505 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51222763505 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51222763505 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51222763505 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51222763505 | Atomaton Validate PR / validate | `api repos/:repo/commits/0ffbaff8f7fa529ca49fb7055e0b25a18039fdac/check-runs` | 1 |  |
| 51222763505 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51222763505 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51222788830#1** |  |  | 22 |  |
| 51222788830 | Atomaton Validate PR / machinery | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...ebebb66fa90d50217804b61b1d4fa7559eb57b95` | 1 |  |
| 51222788830 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
| 51222788830 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51222788830 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51222788830 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51222788830 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51222788830 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51222788830 | Atomaton Validate PR / validate | `api repos/:repo/commits/ebebb66fa90d50217804b61b1d4fa7559eb57b95/check-runs` | 1 |  |
| 51222788830 | Atomaton Validate PR / validate | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...ebebb66fa90d50217804b61b1d4fa7559eb57b95` | 1 |  |
| 51222788830 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51222788830 | Atomaton Validate PR / validate | `release download` | 1 |  |
| 51222788830 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51222873826#1** |  |  | 16 |  |
| 51222873826 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51222873826 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51222873826 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51222873826 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51222873826 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51222873826 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51222873826 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51222873826 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51222873826 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51222873826 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51222929755#1** |  |  | 18 |  |
| 51222929755 | Atomaton Manual Comment / parse | `run list` | 8 |  |
| 51222929755 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51222929755 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51222929755 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51222929755 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |
| **51222970067#1** |  |  | 25 | 32 |
| 51222970067 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51222970067 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51222970067 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51222970067 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51222970067 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51222970067 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51222970067 | Atomaton Run Watch / watch | `api repos/:repo/commits/a9f9a0a129024cb8a97982d45ea2ffc7020137d8/check-runs` | 1 |  |
| 51222970067 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51222970067 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/atomaton/issue-2076` | 1 |  |
| 51222970067 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51222970067 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51222924526#1** |  |  | 0 |  |
| **51223010992#1** |  |  | 29 | 29 |
| 51223010992 | Atomaton Run Watch / watch | `run list` | 10 |  |
| 51223010992 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51223010992 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51223010992 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51223010992 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51223010992 | Atomaton Run Watch / watch | `api repos/:repo/commits/c565157536ec2030f34175f63ccb425a8c5274cf/check-runs` | 1 |  |
| 51223010992 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51223010992 | Atomaton Run Watch / watch | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51223010992 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51223010992 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51223010992 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| 51223010992 | Atomaton Run Watch / watch | `workflow run` | 1 |  |
| **51223099668#1** |  |  | 2 |  |
| 51223099668 | Atomaton Validate PR / machinery | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...c565157536ec2030f34175f63ccb425a8c5274cf` | 1 |  |
| 51223099668 | Atomaton Validate PR / machinery | `pr view` | 1 |  |
