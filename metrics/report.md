# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-22.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,564 | 0.8% | 34 | 4,323 | 6 | 7.0 |
| Last 30 days | 3,998 | 3.3% | 89 | 5,108 | 9 | 10.0 |
| Last year | 4,803 | 4.1% | 118 | 10,246 | 10 | 11.1 |
| All time | 4,803 | 4.1% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,606 |
| `failed` | 146 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

671 sessions.

**Ran to an end without a report:** 148 of 668 sessions whose last run the core recorded as `completed` — 22.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**455,280,764 tokens** over 897 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92% of that prompt was served from cache**, over the 877 of 897 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 267,553 | 1,099,153 | 4,006,545 | 9,592,390 | 455,280,764 |
| messages per session | 40 | 113 | 237 | 345 | 35,695 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 228 | 34% |
| `engineer` | 218 | 32.5% |
| `atomaton` | 162 | 24.1% |
| `architect` | 62 | 9.2% |
| `designer` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,107 | 226 | 97 | 4.4% |
| `read` | 2,185 | 88 | 5 | 4% |
| `grep` | 1,525 | 142 | 6 | 9.3% |
| `edit` | 689 | 19 | 1 | 2.8% |
| `check_merge_readiness` | 432 | 11 | 1 | 2.5% |
| `create_pr` | 403 | 125 | 3 | 31% |
| `commit_and_push` | 374 | 24 | 2 | 6.4% |
| `request_close_issue` | 226 | 2 | 0 | 0.9% |
| `load_skill` | 196 | 6 | 3 | 3.1% |
| `merge_pr` | 188 | 1 | 0 | 0.5% |
| `get_pr` | 178 | 7 | 2 | 3.9% |
| `get_issue` | 161 | 2 | 0 | 1.2% |
| `get_issue_comments` | 152 | 7 | 2 | 4.6% |
| `create_sub_issue` | 151 | 7 | 2 | 4.6% |
| `merge_base_into_branch` | 144 | 40 | 9 | 27.8% |
| `write` | 143 | 3 | 0 | 2.1% |
| `search_code` | 140 | 0 | 0 | 0% |
| `get_pr_diff` | 124 | 0 | 0 | 0% |
| `get_job_log` | 122 | 7 | 1 | 5.7% |
| `fetch` | 120 | 3 | 0 | 2.5% |
| `get_branch` | 116 | 3 | 0 | 2.6% |
| `search_issues` | 112 | 1 | 0 | 0.9% |
| `get_workflow_run` | 102 | 1 | 3 | 1% |
| `list_workflow_runs` | 101 | 2 | 0 | 2% |
| `get_check_runs` | 100 | 3 | 0 | 3% |
| `launch_sub_agent` | 100 | 11 | 1 | 11% |
| `delegate` | 85 | 1 | 0 | 1.2% |
| `glob` | 71 | 2 | 0 | 2.8% |
| `update_pr` | 68 | 3 | 0 | 4.4% |
| `delegate_readonly_large` | 58 | 0 | 0 | 0% |
| `delegate_large` | 51 | 0 | 0 | 0% |
| `list` | 45 | 0 | 0 | 0% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `list_prs` | 22 | 0 | 0 | 0% |
| `sync_branch` | 21 | 7 | 0 | 33.3% |
| `reload_environment` | 17 | 0 | 0 | 0% |
| `create_root_issue` | 15 | 0 | 0 | 0% |
| `search_remote_code` | 13 | 6 | 0 | 46.2% |
| `get_pr_reviews` | 9 | 1 | 0 | 11.1% |
| `render` | 9 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `publish_draft` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,536 | 69.2% |
| `edit` | 827 | 16.2% |
| `open` | 317 | 6.2% |
| `search` | 294 | 5.8% |
| `verify` | 133 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 95 | 48.5% |
| `japanese` | 87 | 44.4% |
| `invariant-shape` | 6 | 3.1% |
| `reference-repos` | 3 | 1.5% |
| `web-search` | 2 | 1% |
| `agent-prompt-surface` | 1 | 0.5% |
| `environment` | 1 | 0.5% |
| `vector-design` | 1 | 0.5% |

## Last 30 days

1,749 sessions.

**Ran to an end without a report:** 470 of 1,707 sessions whose last run the core recorded as `completed` — 27.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,666,986,714 tokens** over 1,952 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 1,931 of 1,952 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 578,212 | 3,202,052 | 10,378,153 | 35,882,108 | 2,666,986,714 |
| messages per session | 78 | 224 | 340 | 598 | 178,033 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 624 | 35.7% |
| `engineer` | 584 | 33.4% |
| `atomaton` | 460 | 26.3% |
| `architect` | 73 | 4.2% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 33,145 | 834 | 506 | 2.5% |
| `read` | 19,703 | 225 | 19 | 1.1% |
| `grep` | 10,142 | 241 | 25 | 2.4% |
| `edit` | 5,764 | 141 | 1 | 2.4% |
| `load_skill` | 1,438 | 6 | 3 | 0.4% |
| `fetch` | 1,399 | 99 | 1 | 7.1% |
| `check_merge_readiness` | 1,251 | 21 | 1 | 1.7% |
| `get_pr` | 1,158 | 12 | 4 | 1% |
| `get_issue_comments` | 1,144 | 8 | 3 | 0.7% |
| `commit_and_push` | 1,116 | 77 | 2 | 6.9% |
| `get_check_runs` | 1,106 | 40 | 0 | 3.6% |
| `get_issue` | 991 | 3 | 2 | 0.3% |
| `create_pr` | 915 | 180 | 3 | 19.7% |
| `write` | 751 | 13 | 0 | 1.7% |
| `get_branch` | 662 | 7 | 0 | 1.1% |
| `get_pr_diff` | 622 | 1 | 0 | 0.2% |
| `list` | 606 | 4 | 0 | 0.7% |
| `request_close_issue` | 587 | 6 | 0 | 1% |
| `glob` | 579 | 2 | 1 | 0.3% |
| `merge_pr` | 513 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 464 | 1 | 0 | 0.2% |
| `search_code` | 396 | 0 | 2 | 0% |
| `search_issues` | 376 | 1 | 0 | 0.3% |
| `create_sub_issue` | 301 | 12 | 2 | 4% |
| `update_pr` | 283 | 22 | 0 | 7.8% |
| `list_pr_review_comments` | 248 | 0 | 0 | 0% |
| `merge_base_into_branch` | 226 | 45 | 9 | 19.9% |
| `launch_sub_agent` | 186 | 13 | 1 | 7% |
| `delegate` | 140 | 3 | 0 | 2.1% |
| `list_prs` | 136 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `get_job_log` | 122 | 7 | 1 | 5.7% |
| `search_remote_code` | 117 | 34 | 0 | 29.1% |
| `get_workflow_run` | 102 | 1 | 3 | 1% |
| `list_workflow_runs` | 101 | 2 | 0 | 2% |
| `delegate_readonly` | 96 | 0 | 0 | 0% |
| `delegate_large` | 80 | 3 | 0 | 3.8% |
| `delegate_readonly_large` | 75 | 0 | 0 | 0% |
| `create_root_issue` | 61 | 1 | 0 | 1.6% |
| `sync_branch` | 56 | 21 | 0 | 37.5% |
| `list_issues` | 33 | 2 | 0 | 6.1% |
| `publish_draft` | 27 | 5 | 0 | 18.5% |
| `reload_environment` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 24,105 | 72.7% |
| `edit` | 3,731 | 11.3% |
| `search` | 2,759 | 8.3% |
| `open` | 1,418 | 4.3% |
| `verify` | 1,132 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 761 | 52.9% |
| `japanese` | 609 | 42.4% |
| `invariant-shape` | 21 | 1.5% |
| `web-search` | 16 | 1.1% |
| `project/conventions` | 10 | 0.7% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,060 sessions.

**Ran to an end without a report:** 526 of 2,005 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,795,829,591 tokens** over 2,351 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,328 of 2,351 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 662,367 | 3,669,745 | 12,553,063 | 73,718,100 | 3,795,829,591 |
| messages per session | 86 | 240 | 402 | 731 | 230,602 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 753 | 36.6% |
| `engineer` | 685 | 33.3% |
| `atomaton` | 540 | 26.2% |
| `architect` | 74 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 41,555 | 1,005 | 628 | 2.4% |
| `read` | 26,063 | 259 | 19 | 1% |
| `grep` | 15,051 | 353 | 45 | 2.3% |
| `edit` | 7,959 | 176 | 1 | 2.2% |
| `fetch` | 2,453 | 197 | 1 | 8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,529 | 15 | 3 | 1% |
| `get_pr` | 1,514 | 21 | 4 | 1.4% |
| `get_issue_comments` | 1,502 | 8 | 13 | 0.5% |
| `check_merge_readiness` | 1,464 | 21 | 1 | 1.4% |
| `get_check_runs` | 1,454 | 53 | 0 | 3.6% |
| `get_issue` | 1,356 | 17 | 7 | 1.3% |
| `commit_and_push` | 1,316 | 87 | 2 | 6.6% |
| `create_pr` | 1,089 | 236 | 3 | 21.7% |
| `list` | 993 | 9 | 0 | 0.9% |
| `write` | 951 | 15 | 0 | 1.6% |
| `glob` | 903 | 3 | 2 | 0.3% |
| `get_branch` | 872 | 7 | 0 | 0.8% |
| `get_pr_diff` | 762 | 4 | 0 | 0.5% |
| `request_close_issue` | 693 | 7 | 0 | 1% |
| `merge_pr` | 581 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 549 | 1 | 0 | 0.2% |
| `search_issues` | 508 | 1 | 3 | 0.2% |
| `search_code` | 448 | 0 | 2 | 0% |
| `create_sub_issue` | 323 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 283 | 22 | 0 | 7.8% |
| `merge_base_into_branch` | 230 | 45 | 9 | 19.6% |
| `launch_sub_agent` | 212 | 15 | 1 | 7.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 203 | 0 | 4 | 0% |
| `delegate` | 169 | 3 | 0 | 1.8% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_job_log` | 122 | 7 | 1 | 5.7% |
| `get_workflow_run` | 102 | 1 | 3 | 1% |
| `list_workflow_runs` | 101 | 2 | 0 | 2% |
| `create_root_issue` | 95 | 2 | 0 | 2.1% |
| `delegate_large` | 88 | 3 | 0 | 3.4% |
| `delegate_readonly_large` | 82 | 0 | 3 | 0% |
| `sync_branch` | 72 | 28 | 0 | 38.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 50 | 2 | 0 | 4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 20 | 0 | 0 | 0% |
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
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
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
| `other` | 30,813 | 74.1% |
| `edit` | 4,387 | 10.6% |
| `search` | 3,292 | 7.9% |
| `open` | 1,686 | 4.1% |
| `verify` | 1,377 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 761 | 43.8% |
| `japanese` | 609 | 35% |
| `project/conventions` | 241 | 13.9% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 21 | 1.2% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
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

2,181 sessions.

**Ran to an end without a report:** 526 of 2,005 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 121 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,795,829,591 tokens** over 2,351 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,328 of 2,351 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 662,367 | 3,669,745 | 12,553,063 | 73,718,100 | 3,795,829,591 |
| messages per session | 80 | 235 | 401 | 731 | 231,108 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 772 | 35.4% |
| `reviewer` | 762 | 34.9% |
| `atomaton` | 564 | 25.9% |
| `architect` | 74 | 3.4% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 41,555 | 1,005 | 628 | 2.4% |
| `read` | 26,063 | 259 | 19 | 1% |
| `grep` | 15,051 | 353 | 45 | 2.3% |
| `edit` | 7,959 | 176 | 1 | 2.2% |
| `fetch` | 2,453 | 197 | 1 | 8% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,529 | 15 | 3 | 1% |
| `get_pr` | 1,514 | 21 | 4 | 1.4% |
| `get_issue_comments` | 1,502 | 8 | 13 | 0.5% |
| `check_merge_readiness` | 1,464 | 21 | 1 | 1.4% |
| `get_check_runs` | 1,454 | 53 | 0 | 3.6% |
| `get_issue` | 1,356 | 17 | 7 | 1.3% |
| `commit_and_push` | 1,316 | 87 | 2 | 6.6% |
| `create_pr` | 1,089 | 236 | 3 | 21.7% |
| `list` | 993 | 9 | 0 | 0.9% |
| `write` | 951 | 15 | 0 | 1.6% |
| `glob` | 903 | 3 | 2 | 0.3% |
| `get_branch` | 872 | 7 | 0 | 0.8% |
| `get_pr_diff` | 762 | 4 | 0 | 0.5% |
| `request_close_issue` | 693 | 7 | 0 | 1% |
| `merge_pr` | 581 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 549 | 1 | 0 | 0.2% |
| `search_issues` | 508 | 1 | 3 | 0.2% |
| `search_code` | 448 | 0 | 2 | 0% |
| `create_sub_issue` | 323 | 12 | 2 | 3.7% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 283 | 22 | 0 | 7.8% |
| `merge_base_into_branch` | 230 | 45 | 9 | 19.6% |
| `launch_sub_agent` | 212 | 15 | 1 | 7.1% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_prs` | 203 | 0 | 4 | 0% |
| `delegate` | 169 | 3 | 0 | 1.8% |
| `search_remote_code` | 164 | 51 | 0 | 31.1% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_job_log` | 122 | 7 | 1 | 5.7% |
| `get_workflow_run` | 102 | 1 | 3 | 1% |
| `list_workflow_runs` | 101 | 2 | 0 | 2% |
| `create_root_issue` | 95 | 2 | 0 | 2.1% |
| `delegate_large` | 88 | 3 | 0 | 3.4% |
| `delegate_readonly_large` | 82 | 0 | 3 | 0% |
| `sync_branch` | 72 | 28 | 0 | 38.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 50 | 2 | 0 | 4% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 36 | 5 | 0 | 13.9% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `reload_environment` | 20 | 0 | 0 | 0% |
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
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `edit_sub_issue_body` | 6 | 0 | 1 | 0% |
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
| `other` | 30,813 | 74.1% |
| `edit` | 4,387 | 10.6% |
| `search` | 3,292 | 7.9% |
| `open` | 1,686 | 4.1% |
| `verify` | 1,377 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 761 | 43.8% |
| `japanese` | 609 | 35% |
| `project/conventions` | 241 | 13.9% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 21 | 1.2% |
| `web-search` | 16 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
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
| **Atomaton Runner** | (all) | 3725 |
| Atomaton Runner | `api repos/:repo/actions/artifacts/:n/zip` | 2215 |
| Atomaton Runner | `api graphql` | 786 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 140 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 136 |
| Atomaton Runner | `run list` | 94 |
| Atomaton Runner | `pr view` | 64 |
| Atomaton Runner | `api repos/:repo/actions/artifacts` | 28 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 24 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 21 |
| Atomaton Runner | `api rate_limit` | 16 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 16 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 14 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 13 |
| Atomaton Runner | `label create` | 13 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 11 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 11 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 11 |
| Atomaton Runner | `api repos/:repo/commits/6fad205d11aa0f865101ffd66c06bd13a996c45a/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/commits/99c2ec81aed776262a2ddad1a0c75e291de0a025/check-runs` | 9 |
| Atomaton Runner | `pr list` | 9 |
| Atomaton Runner | `api repos/:repo/collaborators` | 8 |
| Atomaton Runner | `api repos/:repo/issues/comments` | 8 |
| Atomaton Runner | `api repos/:repo/pulls` | 7 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 7 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 7 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 6 |
| Atomaton Runner | `api repos/:repo/commits/86de8e883de478a8c3dbe034f11786da4d14789f/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-1991` | 5 |
| Atomaton Runner | `workflow run` | 5 |
| Atomaton Runner | `api repos/:repo/commits/42e40f4ed350ea6d77342fcce266ebfc682d3bdf/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...6fad205d11aa0f865101ffd66c06bd13a996c45a` | 4 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...99c2ec81aed776262a2ddad1a0c75e291de0a025` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1991...86de8e883de478a8c3dbe034f11786da4d14789f` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...42e40f4ed350ea6d77342fcce266ebfc682d3bdf` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Runner | `api repos/:repo/commits/823816fd89a52c361686941ff6a14e6923c3b8e1/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2034` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2059` | 1 |
| Atomaton Runner | `api repos/:repo/merges` | 1 |
| **Atomaton Manual Comment** | (all) | 1503 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts/:n/zip` | 880 |
| Atomaton Manual Comment | `api graphql` | 311 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 76 |
| Atomaton Manual Comment | `run list` | 68 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 59 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 38 |
| Atomaton Manual Comment | `api repos/:repo/actions/artifacts` | 12 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 10 |
| Atomaton Manual Comment | `api rate_limit` | 6 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 6 |
| Atomaton Manual Comment | `label create` | 6 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 5 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 4 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 3 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments` | 3 |
| Atomaton Manual Comment | `pr list` | 3 |
| Atomaton Manual Comment | `workflow run` | 3 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1957` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2059` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2060` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `issue comment` | 1 |
| **Atomaton Check** | (all) | 676 |
| Atomaton Check | `run list` | 244 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 178 |
| Atomaton Check | `api graphql` | 54 |
| Atomaton Check | `issue list` | 41 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 36 |
| Atomaton Check | `api repos/:repo/issues/:n` | 36 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 16 |
| Atomaton Check | `pr list` | 16 |
| Atomaton Check | `api repos/:repo/collaborators` | 14 |
| Atomaton Check | `issue create` | 13 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 4 |
| Atomaton Check | `workflow run` | 4 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 2 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 2 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 2 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 2 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Check | `api repos/:repo/releases/latest` | 2 |
| Atomaton Check | `issue close` | 2 |
| Atomaton Check | `issue comment` | 2 |
| **Atomaton Patrol** | (all) | 663 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 314 |
| Atomaton Patrol | `api graphql` | 237 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 48 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 21 |
| Atomaton Patrol | `api rate_limit` | 5 |
| Atomaton Patrol | `pr view` | 5 |
| Atomaton Patrol | `run list` | 5 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Patrol | `label create` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Patrol | `workflow run` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/42e40f4ed350ea6d77342fcce266ebfc682d3bdf/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/e4f2d97420dedc85e02f858a93ccc1ea0ad1d30f/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...e4f2d97420dedc85e02f858a93ccc1ea0ad1d30f` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 1 |
| **Atomaton Entry** | (all) | 438 |
| Atomaton Entry | `api repos/:repo/actions/artifacts/:n/zip` | 262 |
| Atomaton Entry | `api graphql` | 101 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 23 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 21 |
| Atomaton Entry | `run list` | 12 |
| Atomaton Entry | `api repos/:repo/actions/artifacts` | 3 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 3 |
| Atomaton Entry | `api rate_limit` | 2 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Entry | `label create` | 2 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators` | 1 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2056` | 1 |
| Atomaton Entry | `api repos/:repo/issues/comments` | 1 |
| Atomaton Entry | `pr list` | 1 |
| Atomaton Entry | `workflow run` | 1 |
| **Atomaton Validate PR** | (all) | 290 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 216 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 18 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 15 |
| Atomaton Validate PR | `run list` | 8 |
| Atomaton Validate PR | `api graphql` | 7 |
| Atomaton Validate PR | `pr view` | 6 |
| Atomaton Validate PR | `workflow run` | 6 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 3 |
| Atomaton Validate PR | `workflow view` | 3 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/6fad205d11aa0f865101ffd66c06bd13a996c45a/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/823816fd89a52c361686941ff6a14e6923c3b8e1/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/86de8e883de478a8c3dbe034f11786da4d14789f/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |
| **Atomaton Run Watch** | (all) | 270 |
| Atomaton Run Watch | `api graphql` | 78 |
| Atomaton Run Watch | `run list` | 68 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 47 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 40 |
| Atomaton Run Watch | `api rate_limit` | 20 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 8 |
| Atomaton Run Watch | `label create` | 8 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 146 |
| Atomaton Sub-Issue Closed | `api graphql` | 99 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 27 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 8 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 4 |
| Atomaton Sub-Issue Closed | `pr list` | 4 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1785` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2059` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| **Atomaton Deploy** | (all) | 3 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 7716 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-22 13:00 | 2 | 25 | Atomaton Check: 0, Atomaton Run Watch: 25 |
| 2026-12-22 14:00 | 10 | 967 | Atomaton Runner: 373, Atomaton Validate PR: 251, Atomaton Check: 340, Atomaton Entry: 3 |
| 2026-12-22 15:00 | 46 | 7241 | Atomaton Runner: 3352, Atomaton Validate PR: 188, Atomaton Manual Comment: 1503, Atomaton Sub-Issue Closed: 146, Atomaton Check: 676, Atomaton Run Watch: 270, Atomaton Patrol: 663, Atomaton Entry: 438, Atomaton Deploy: 3, Atomaton New Release: 2 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51082202739#2** |  |  | 79 |  |
| 51082202739 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 51 |  |
| 51082202739 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51082202739 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51082202739 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51082202739 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51082202739 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51082202739 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51082202739 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51082202739 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51082202739 | Atomaton Validate PR / validate | `api repos/:repo/commits/6fad205d11aa0f865101ffd66c06bd13a996c45a/check-runs` | 1 |  |
| 51082202739 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51082202739 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51090658132#1** |  |  | 38 | 71 |
| 51090658132 | Atomaton Run Watch / watch | `api graphql` | 14 |  |
| 51090658132 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51090658132 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51090658132 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51090658132 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51090658132 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51090658132 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51090658132 | Atomaton Run Watch / watch | `label create` | 1 |  |
| **51092171224#1** |  |  | 458 | 1175 |
| 51092171224 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts/:n/zip` | 277 |  |
| 51092171224 | Atomaton Manual Comment / run | `api graphql` | 101 |  |
| 51092171224 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 20 |  |
| 51092171224 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 19 |  |
| 51092171224 | Atomaton Manual Comment / run | `run list` | 12 |  |
| 51092171224 | Atomaton Manual Comment / run | `api repos/:repo/actions/artifacts` | 4 |  |
| 51092171224 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |
| 51092171224 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51092171224 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 2 |  |
| 51092171224 | Atomaton Manual Comment / run | `label create` | 2 |  |
| 51092171224 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51092171224 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 1 |  |
| 51092171224 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2059` | 1 |  |
| 51092171224 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments` | 1 |  |
| 51092171224 | Atomaton Manual Comment / run | `pr list` | 1 |  |
| 51092171224 | Atomaton Manual Comment / run | `workflow run` | 1 |  |
| 51092171224 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51092171224 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51092171224 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51092171224 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51092171224 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| **51091639920#1** |  |  | 2 |  |
| 51091639920 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |
| 51091639920 | Atomaton New Release / notify | `issue list` | 1 |  |
| **51082514045#2** |  |  | 436 | 1179 |
| 51082514045 | Atomaton Entry / run | `api repos/:repo/actions/artifacts/:n/zip` | 262 |  |
| 51082514045 | Atomaton Entry / run | `api graphql` | 101 |  |
| 51082514045 | Atomaton Entry / run | `api repos/:repo/issues/:n/comments` | 23 |  |
| 51082514045 | Atomaton Entry / run | `api repos/:repo/issues/:n` | 17 |  |
| 51082514045 | Atomaton Entry / run | `run list` | 12 |  |
| 51082514045 | Atomaton Entry / run | `api repos/:repo/actions/artifacts` | 3 |  |
| 51082514045 | Atomaton Entry / run | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51082514045 | Atomaton Entry / run | `api rate_limit` | 2 |  |
| 51082514045 | Atomaton Entry / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51082514045 | Atomaton Entry / run | `label create` | 2 |  |
| 51082514045 | Atomaton Entry / run | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51082514045 | Atomaton Entry / run | `api repos/:repo/collaborators` | 1 |  |
| 51082514045 | Atomaton Entry / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2056` | 1 |  |
| 51082514045 | Atomaton Entry / run | `api repos/:repo/issues/comments` | 1 |  |
| 51082514045 | Atomaton Entry / run | `pr list` | 1 |  |
| 51082514045 | Atomaton Entry / run | `workflow run` | 1 |  |
| 51082514045 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |
| 51082514045 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| **51080851969#1** |  |  | 373 | 266 |
| 51080851969 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 242 |  |
| 51080851969 | Atomaton Runner / run | `api graphql` | 57 |  |
| 51080851969 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 11 |  |
| 51080851969 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 10 |  |
| 51080851969 | Atomaton Runner / run | `run list` | 10 |  |
| 51080851969 | Atomaton Runner / run | `pr view` | 8 |  |
| 51080851969 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 3 |  |
| 51080851969 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |
| 51080851969 | Atomaton Runner / run | `api repos/:repo/commits/99c2ec81aed776262a2ddad1a0c75e291de0a025/check-runs` | 3 |  |
| 51080851969 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |
| 51080851969 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 3 |  |
| 51080851969 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51080851969 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 2 |  |
| 51080851969 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51080851969 | Atomaton Runner / run | `label create` | 2 |  |
| 51080851969 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 1 |  |
| 51080851969 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51080851969 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51080851969 | Atomaton Runner / run | `api repos/:repo/compare/main...99c2ec81aed776262a2ddad1a0c75e291de0a025` | 1 |  |
| 51080851969 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 1 |  |
| 51080851969 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |
| 51080851969 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51080851969 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51080851969 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |
| 51080851969 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51080851969 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51080851969 | Atomaton Runner / run | `pr list` | 1 |  |
| **51090103479#1** |  |  | 2 | -3886 |
| 51090103479 | Atomaton Patrol / patrol | `api rate_limit` | 2 |  |
| **51084616304#1** |  |  | 102 |  |
| 51084616304 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 84 |  |
| 51084616304 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51084616304 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |
| 51084616304 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51084616304 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51084616304 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51084616304 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51084616304 | Atomaton Validate PR / validate | `api repos/:repo/commits/823816fd89a52c361686941ff6a14e6923c3b8e1/check-runs` | 1 |  |
| 51084616304 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51084616304 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51090514498#1** |  |  | 27 |  |
| 51090514498 | Atomaton Manual Comment / parse | `api graphql` | 8 |  |
| 51090514498 | Atomaton Manual Comment / parse | `run list` | 8 |  |
| 51090514498 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51090514498 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 2 |  |
| 51090514498 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |
| 51090514498 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51090514498 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51090514498 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |
| **51089904124#1** |  |  | 427 | -3570 |
| 51089904124 | Atomaton Runner / run | `api repos/:repo/actions/artifacts/:n/zip` | 258 |  |
| 51089904124 | Atomaton Runner / run | `api graphql` | 109 |  |
| 51089904124 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |
| 51089904124 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 13 |  |
| 51089904124 | Atomaton Runner / run | `run list` | 8 |  |
| 51089904124 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |
| 51089904124 | Atomaton Runner / run | `api repos/:repo/actions/artifacts` | 3 |  |
| 51089904124 | Atomaton Runner / run | `api rate_limit` | 2 |  |
| 51089904124 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` | 2 |  |
| 51089904124 | Atomaton Runner / run | `api repos/:repo/pulls` | 2 |  |
| 51089904124 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |
| 51089904124 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |
| 51089904124 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2034` | 1 |  |
| 51089904124 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51089904124 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51089904124 | Atomaton Runner / run | `api repos/:repo/issues/comments` | 1 |  |
| 51089904124 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |
| 51089904124 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |
| 51089904124 | Atomaton Runner / run | `label create` | 1 |  |
| 51089904124 | Atomaton Runner / run | `pr list` | 1 |  |
| **51078535837#1** |  |  | 2 |  |
| 51078535837 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51078535837 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| **51077275490#1** |  |  | 338 |  |
| 51077275490 | Atomaton Check / checks-w1 | `run list` | 122 |  |
| 51077275490 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n/comments` | 88 |  |
| 51077275490 | Atomaton Check / checks-w1 | `api graphql` | 27 |  |
| 51077275490 | Atomaton Check / checks-w1 | `issue list` | 21 |  |
| 51077275490 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n` | 18 |  |
| 51077275490 | Atomaton Check / checks-w1 | `api repos/:repo/issues/:n` | 18 |  |
| 51077275490 | Atomaton Check / checks-w1 | `api repos/:repo/actions/runs/:n/jobs` | 8 |  |
| 51077275490 | Atomaton Check / checks-w1 | `pr list` | 8 |  |
| 51077275490 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators` | 7 |  |
| 51077275490 | Atomaton Check / checks-w1 | `issue create` | 7 |  |
| 51077275490 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/alice/permission` | 2 |  |
| 51077275490 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/denied/permission` | 2 |  |
| 51077275490 | Atomaton Check / checks-w1 | `workflow run` | 2 |  |
| 51077275490 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/bob/permission` | 1 |  |
| 51077275490 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/broken/permission` | 1 |  |
| 51077275490 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/gone/permission` | 1 |  |
| 51077275490 | Atomaton Check / checks-w1 | `api repos/:repo/collaborators/outsider/permission` | 1 |  |
| 51077275490 | Atomaton Check / checks-w1 | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51077275490 | Atomaton Check / checks-w1 | `api repos/:repo/releases/latest` | 1 |  |
| 51077275490 | Atomaton Check / checks-w1 | `issue close` | 1 |  |
| 51077275490 | Atomaton Check / checks-w1 | `issue comment` | 1 |  |
| **51077415765#1** |  |  | 0 |  |
| **51076913718#1** |  |  | 0 |  |
| **51077216691#1** |  |  | 0 |  |
| **51076921301#1** |  |  | 46 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 9 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 9 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 7 |  |
| 51076921301 | Atomaton Validate PR / validate | `api graphql` | 5 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51076921301 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51076921301 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/commits/b61229151e585e6a5db96c91602bb011ed24f0d5/check-runs` | 1 |  |
| 51076921301 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51076921301 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| **51075879111#1** |  |  | 0 |  |
| **51074484749#1** |  |  | 103 |  |
| 51074484749 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 79 |  |
| 51074484749 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 6 |  |
| 51074484749 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51074484749 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51074484749 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51074484749 | Atomaton Validate PR / validate | `workflow run` | 2 |  |
| 51074484749 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51074484749 | Atomaton Validate PR / validate | `api repos/:repo/commits/8e5e42faf590a8b872777e17cb02f39fcf081416/check-runs` | 1 |  |
| 51074484749 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-1991` | 1 |  |
| 51074484749 | Atomaton Validate PR / validate | `issue comment` | 1 |  |
| 51074484749 | Atomaton Validate PR / validate | `workflow view` | 1 |  |
| **51079146192#1** |  |  | 3 |  |
| 51079146192 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |
| 51079146192 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| **51063834913#1** |  |  | 25 | 12 |
| 51063834913 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51063834913 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51063834913 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51063834913 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51063834913 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51063834913 | Atomaton Run Watch / watch | `api repos/:repo/commits/ccfb3ca57adb38bd521fa35e0417d0d29bcc8946/check-runs` | 1 |  |
| 51063834913 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51063834913 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51063834913 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51063834913 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51063834913 | Atomaton Run Watch / watch | `pr view` | 1 |  |
