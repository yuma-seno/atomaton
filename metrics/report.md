# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-21.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,573 | 0.5% | 34 | 4,391 | 6 | 7.0 |
| Last 30 days | 3,868 | 3.3% | 90 | 5,108 | 9 | 10.0 |
| Last year | 4,660 | 4.1% | 122 | 10,246 | 10 | 11.2 |
| All time | 4,660 | 4.1% | 122 | 10,246 | 10 | 11.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,471 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

689 sessions.

**Ran to an end without a report:** 150 of 688 sessions whose last run the core recorded as `completed` — 21.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**502,032,492 tokens** over 890 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.5% of that prompt was served from cache**, over the 869 of 890 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 260,549 | 1,221,686 | 5,663,406 | 10,570,996 | 502,032,492 |
| messages per session | 41 | 125 | 275 | 345 | 39,331 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 237 | 34.4% |
| `engineer` | 222 | 32.2% |
| `atomaton` | 162 | 23.5% |
| `architect` | 63 | 9.1% |
| `designer` | 5 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,955 | 242 | 118 | 4.1% |
| `read` | 2,663 | 90 | 5 | 3.4% |
| `grep` | 1,689 | 136 | 7 | 8.1% |
| `edit` | 893 | 22 | 1 | 2.5% |
| `check_merge_readiness` | 440 | 6 | 1 | 1.4% |
| `create_pr` | 413 | 131 | 3 | 31.7% |
| `commit_and_push` | 381 | 25 | 2 | 6.6% |
| `request_close_issue` | 243 | 2 | 0 | 0.8% |
| `load_skill` | 224 | 4 | 2 | 1.8% |
| `get_pr` | 205 | 6 | 2 | 2.9% |
| `merge_pr` | 197 | 1 | 0 | 0.5% |
| `get_issue` | 186 | 3 | 0 | 1.6% |
| `get_issue_comments` | 165 | 4 | 2 | 2.4% |
| `write` | 161 | 3 | 0 | 1.9% |
| `create_sub_issue` | 159 | 7 | 3 | 4.4% |
| `fetch` | 155 | 7 | 0 | 4.5% |
| `get_check_runs` | 153 | 5 | 0 | 3.3% |
| `search_code` | 145 | 2 | 0 | 1.4% |
| `get_pr_diff` | 137 | 0 | 0 | 0% |
| `get_branch` | 130 | 3 | 0 | 2.3% |
| `merge_base_into_branch` | 125 | 33 | 7 | 26.4% |
| `render` | 112 | 1 | 0 | 0.9% |
| `search_issues` | 106 | 1 | 0 | 0.9% |
| `launch_sub_agent` | 102 | 8 | 1 | 7.8% |
| `glob` | 95 | 2 | 0 | 2.1% |
| `get_job_log` | 88 | 7 | 1 | 8% |
| `list_workflow_runs` | 87 | 1 | 0 | 1.1% |
| `get_workflow_run` | 85 | 1 | 3 | 1.2% |
| `delegate` | 82 | 1 | 0 | 1.2% |
| `update_pr` | 82 | 7 | 0 | 8.5% |
| `delegate_readonly_large` | 57 | 0 | 0 | 0% |
| `list` | 52 | 0 | 0 | 0% |
| `delegate_readonly` | 45 | 0 | 0 | 0% |
| `delegate_large` | 37 | 1 | 0 | 2.7% |
| `get_pr_reviews` | 27 | 1 | 0 | 3.7% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `sync_branch` | 22 | 10 | 0 | 45.5% |
| `reload_environment` | 15 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 5 | 0 | 41.7% |
| `publish_draft` | 11 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `edit_sub_issue_body` | 4 | 0 | 1 | 0% |
| `list_pr_review_comments` | 4 | 0 | 0 | 0% |
| `list_issues` | 3 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,177 | 70.1% |
| `edit` | 938 | 15.8% |
| `search` | 369 | 6.2% |
| `open` | 320 | 5.4% |
| `verify` | 151 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 116 | 51.8% |
| `japanese` | 89 | 39.7% |
| `invariant-shape` | 8 | 3.6% |
| `reference-repos` | 3 | 1.3% |
| `vector-design` | 3 | 1.3% |
| `web-search` | 3 | 1.3% |
| `agent-prompt-surface` | 1 | 0.4% |
| `environment` | 1 | 0.4% |

## Last 30 days

1,695 sessions.

**Ran to an end without a report:** 455 of 1,655 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,607,658,183 tokens** over 1,875 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 1,854 of 1,875 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 583,920 | 3,264,920 | 10,570,996 | 35,882,108 | 2,607,658,183 |
| messages per session | 79 | 225 | 343 | 598 | 173,851 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 609 | 35.9% |
| `engineer` | 566 | 33.4% |
| `atomaton` | 440 | 26% |
| `architect` | 72 | 4.2% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 32,353 | 806 | 496 | 2.5% |
| `read` | 19,490 | 219 | 19 | 1.1% |
| `grep` | 10,018 | 228 | 26 | 2.3% |
| `edit` | 5,731 | 140 | 1 | 2.4% |
| `load_skill` | 1,404 | 4 | 2 | 0.3% |
| `fetch` | 1,356 | 97 | 1 | 7.2% |
| `check_merge_readiness` | 1,209 | 16 | 1 | 1.3% |
| `get_pr` | 1,133 | 10 | 4 | 0.9% |
| `get_issue_comments` | 1,105 | 5 | 3 | 0.5% |
| `get_check_runs` | 1,103 | 40 | 0 | 3.6% |
| `commit_and_push` | 1,079 | 75 | 2 | 7% |
| `get_issue` | 954 | 4 | 2 | 0.4% |
| `create_pr` | 889 | 175 | 3 | 19.7% |
| `write` | 737 | 12 | 0 | 1.6% |
| `get_branch` | 653 | 7 | 0 | 1.1% |
| `list` | 605 | 4 | 0 | 0.7% |
| `get_pr_diff` | 600 | 1 | 0 | 0.2% |
| `glob` | 579 | 2 | 1 | 0.3% |
| `request_close_issue` | 575 | 6 | 0 | 1% |
| `merge_pr` | 508 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 463 | 1 | 0 | 0.2% |
| `search_code` | 393 | 2 | 2 | 0.5% |
| `search_issues` | 362 | 1 | 0 | 0.3% |
| `create_sub_issue` | 291 | 12 | 3 | 4.1% |
| `update_pr` | 272 | 21 | 0 | 7.7% |
| `list_pr_review_comments` | 250 | 0 | 0 | 0% |
| `merge_base_into_branch` | 198 | 37 | 7 | 18.7% |
| `launch_sub_agent` | 176 | 9 | 1 | 5.1% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate` | 132 | 3 | 0 | 2.3% |
| `list_prs` | 132 | 0 | 4 | 0% |
| `search_remote_code` | 116 | 33 | 0 | 28.4% |
| `delegate_readonly` | 96 | 0 | 0 | 0% |
| `get_job_log` | 88 | 7 | 1 | 8% |
| `list_workflow_runs` | 87 | 1 | 0 | 1.1% |
| `get_workflow_run` | 85 | 1 | 3 | 1.2% |
| `delegate_readonly_large` | 74 | 0 | 0 | 0% |
| `delegate_large` | 64 | 3 | 0 | 4.7% |
| `create_root_issue` | 57 | 1 | 0 | 1.8% |
| `sync_branch` | 53 | 21 | 0 | 39.6% |
| `list_issues` | 32 | 2 | 0 | 6.3% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `reload_environment` | 15 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `edit_sub_issue_body` | 4 | 0 | 1 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 23,528 | 72.7% |
| `edit` | 3,599 | 11.1% |
| `search` | 2,738 | 8.5% |
| `open` | 1,366 | 4.2% |
| `verify` | 1,122 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 746 | 53.1% |
| `japanese` | 587 | 41.8% |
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

2,000 sessions.

**Ran to an end without a report:** 510 of 1,947 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,734,992,377 tokens** over 2,271 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,248 of 2,271 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 670,908 | 3,772,716 | 12,578,255 | 73,718,100 | 3,734,992,377 |
| messages per session | 87 | 241 | 403 | 731 | 225,971 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 735 | 36.8% |
| `engineer` | 664 | 33.2% |
| `atomaton` | 520 | 26% |
| `architect` | 73 | 3.7% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,700 | 974 | 617 | 2.4% |
| `read` | 25,781 | 252 | 19 | 1% |
| `grep` | 14,874 | 340 | 46 | 2.3% |
| `edit` | 7,905 | 175 | 1 | 2.2% |
| `fetch` | 2,409 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,492 | 13 | 2 | 0.9% |
| `get_pr` | 1,485 | 19 | 4 | 1.3% |
| `get_issue_comments` | 1,462 | 5 | 13 | 0.3% |
| `get_check_runs` | 1,449 | 53 | 0 | 3.7% |
| `check_merge_readiness` | 1,419 | 16 | 1 | 1.1% |
| `get_issue` | 1,319 | 18 | 7 | 1.4% |
| `commit_and_push` | 1,276 | 85 | 2 | 6.7% |
| `create_pr` | 1,059 | 230 | 3 | 21.7% |
| `list` | 989 | 9 | 0 | 0.9% |
| `write` | 937 | 14 | 0 | 1.5% |
| `glob` | 902 | 3 | 2 | 0.3% |
| `get_branch` | 861 | 7 | 0 | 0.8% |
| `get_pr_diff` | 740 | 4 | 0 | 0.5% |
| `request_close_issue` | 678 | 7 | 0 | 1% |
| `merge_pr` | 573 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 546 | 1 | 0 | 0.2% |
| `search_issues` | 494 | 1 | 3 | 0.2% |
| `search_code` | 445 | 2 | 2 | 0.4% |
| `create_sub_issue` | 313 | 12 | 3 | 3.8% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 272 | 21 | 0 | 7.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `launch_sub_agent` | 202 | 11 | 1 | 5.4% |
| `merge_base_into_branch` | 202 | 37 | 7 | 18.3% |
| `list_prs` | 199 | 0 | 4 | 0% |
| `delegate` | 161 | 3 | 0 | 1.9% |
| `search_remote_code` | 161 | 49 | 0 | 30.4% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `create_root_issue` | 91 | 2 | 0 | 2.2% |
| `get_job_log` | 88 | 7 | 1 | 8% |
| `list_workflow_runs` | 87 | 1 | 0 | 1.1% |
| `get_workflow_run` | 85 | 1 | 3 | 1.2% |
| `delegate_readonly_large` | 81 | 0 | 3 | 0% |
| `delegate_large` | 72 | 3 | 0 | 4.2% |
| `sync_branch` | 69 | 28 | 0 | 40.6% |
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
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 4 | 0 | 1 | 0% |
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
| `other` | 30,189 | 74.2% |
| `edit` | 4,254 | 10.5% |
| `search` | 3,265 | 8% |
| `open` | 1,629 | 4% |
| `verify` | 1,363 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 746 | 43.8% |
| `japanese` | 587 | 34.5% |
| `project/conventions` | 241 | 14.2% |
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

2,119 sessions.

**Ran to an end without a report:** 510 of 1,947 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 119 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,734,992,377 tokens** over 2,271 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,248 of 2,271 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 670,908 | 3,772,716 | 12,578,255 | 73,718,100 | 3,734,992,377 |
| messages per session | 81 | 237 | 401 | 731 | 226,471 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 749 | 35.3% |
| `reviewer` | 744 | 35.1% |
| `atomaton` | 544 | 25.7% |
| `architect` | 73 | 3.4% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,700 | 974 | 617 | 2.4% |
| `read` | 25,781 | 252 | 19 | 1% |
| `grep` | 14,874 | 340 | 46 | 2.3% |
| `edit` | 7,905 | 175 | 1 | 2.2% |
| `fetch` | 2,409 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,492 | 13 | 2 | 0.9% |
| `get_pr` | 1,485 | 19 | 4 | 1.3% |
| `get_issue_comments` | 1,462 | 5 | 13 | 0.3% |
| `get_check_runs` | 1,449 | 53 | 0 | 3.7% |
| `check_merge_readiness` | 1,419 | 16 | 1 | 1.1% |
| `get_issue` | 1,319 | 18 | 7 | 1.4% |
| `commit_and_push` | 1,276 | 85 | 2 | 6.7% |
| `create_pr` | 1,059 | 230 | 3 | 21.7% |
| `list` | 989 | 9 | 0 | 0.9% |
| `write` | 937 | 14 | 0 | 1.5% |
| `glob` | 902 | 3 | 2 | 0.3% |
| `get_branch` | 861 | 7 | 0 | 0.8% |
| `get_pr_diff` | 740 | 4 | 0 | 0.5% |
| `request_close_issue` | 678 | 7 | 0 | 1% |
| `merge_pr` | 573 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 546 | 1 | 0 | 0.2% |
| `search_issues` | 494 | 1 | 3 | 0.2% |
| `search_code` | 445 | 2 | 2 | 0.4% |
| `create_sub_issue` | 313 | 12 | 3 | 3.8% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 272 | 21 | 0 | 7.7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `launch_sub_agent` | 202 | 11 | 1 | 5.4% |
| `merge_base_into_branch` | 202 | 37 | 7 | 18.3% |
| `list_prs` | 199 | 0 | 4 | 0% |
| `delegate` | 161 | 3 | 0 | 1.9% |
| `search_remote_code` | 161 | 49 | 0 | 30.4% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `create_root_issue` | 91 | 2 | 0 | 2.2% |
| `get_job_log` | 88 | 7 | 1 | 8% |
| `list_workflow_runs` | 87 | 1 | 0 | 1.1% |
| `get_workflow_run` | 85 | 1 | 3 | 1.2% |
| `delegate_readonly_large` | 81 | 0 | 3 | 0% |
| `delegate_large` | 72 | 3 | 0 | 4.2% |
| `sync_branch` | 69 | 28 | 0 | 40.6% |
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
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 4 | 0 | 1 | 0% |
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
| `other` | 30,189 | 74.2% |
| `edit` | 4,254 | 10.5% |
| `search` | 3,265 | 8% |
| `open` | 1,629 | 4% |
| `verify` | 1,363 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 746 | 43.8% |
| `japanese` | 587 | 34.5% |
| `project/conventions` | 241 | 14.2% |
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
