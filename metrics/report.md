# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-17.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,273 | 1.5% | 88 | 4,391 | 10 | 9.6 |
| Last 30 days | 2,777 | 4.5% | 153 | 5,108 | 12 | 11.3 |
| Last year | 3,558 | 5.2% | 188 | 10,246 | 13 | 12.7 |
| All time | 3,558 | 5.2% | 188 | 10,246 | 13 | 12.7 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 3,374 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 6 |

## Last 7 days

548 sessions.

**Ran to an end without a report:** 139 of 542 sessions whose last run the core recorded as `completed` — 25.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**907,182,254 tokens** over 606 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 603 of 606 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 647,954 | 3,346,763 | 11,424,370 | 30,306,423 | 907,182,254 |
| messages per session | 92 | 235 | 331 | 523 | 60,128 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 197 | 35.9% |
| `reviewer` | 191 | 34.9% |
| `atomaton` | 134 | 24.5% |
| `architect` | 19 | 3.5% |
| `designer` | 7 | 1.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 12,336 | 309 | 168 | 2.5% |
| `read` | 6,254 | 62 | 6 | 1% |
| `grep` | 3,185 | 59 | 2 | 1.9% |
| `edit` | 1,785 | 38 | 1 | 2.1% |
| `fetch` | 506 | 52 | 1 | 10.3% |
| `load_skill` | 429 | 1 | 2 | 0.2% |
| `get_check_runs` | 411 | 15 | 0 | 3.6% |
| `check_merge_readiness` | 408 | 6 | 0 | 1.5% |
| `get_pr` | 408 | 5 | 1 | 1.2% |
| `get_issue_comments` | 391 | 0 | 1 | 0% |
| `commit_and_push` | 381 | 33 | 1 | 8.7% |
| `write` | 320 | 4 | 0 | 1.3% |
| `get_issue` | 302 | 0 | 0 | 0% |
| `create_pr` | 275 | 43 | 1 | 15.6% |
| `get_pr_diff` | 232 | 1 | 0 | 0.4% |
| `get_branch` | 208 | 4 | 0 | 1.9% |
| `request_close_issue` | 182 | 1 | 0 | 0.5% |
| `get_pr_reviews` | 161 | 1 | 0 | 0.6% |
| `glob` | 160 | 0 | 1 | 0% |
| `merge_pr` | 151 | 2 | 0 | 1.3% |
| `update_pr` | 135 | 11 | 0 | 8.1% |
| `list` | 112 | 1 | 0 | 0.9% |
| `render` | 112 | 1 | 0 | 0.9% |
| `create_sub_issue` | 99 | 3 | 1 | 3% |
| `search_code` | 99 | 0 | 0 | 0% |
| `search_issues` | 90 | 1 | 0 | 1.1% |
| `list_pr_review_comments` | 85 | 0 | 0 | 0% |
| `launch_sub_agent` | 63 | 2 | 0 | 3.2% |
| `merge_base_into_branch` | 42 | 9 | 0 | 21.4% |
| `list_prs` | 38 | 0 | 0 | 0% |
| `delegate` | 35 | 1 | 0 | 2.9% |
| `search_remote_code` | 26 | 8 | 0 | 30.8% |
| `delegate_readonly_large` | 20 | 0 | 0 | 0% |
| `sync_branch` | 20 | 12 | 0 | 60% |
| `publish_draft` | 18 | 0 | 0 | 0% |
| `delegate_readonly` | 17 | 0 | 0 | 0% |
| `delegate_large` | 15 | 2 | 0 | 13.3% |
| `create_root_issue` | 14 | 0 | 0 | 0% |
| `get_job_log` | 11 | 2 | 0 | 18.2% |
| `get_workflow_run` | 11 | 0 | 0 | 0% |
| `list_issues` | 9 | 0 | 0 | 0% |
| `reload_environment` | 7 | 0 | 0 | 0% |
| `list_workflow_runs` | 6 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 9,033 | 73.2% |
| `edit` | 1,497 | 12.1% |
| `search` | 924 | 7.5% |
| `open` | 525 | 4.3% |
| `verify` | 357 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 237 | 55.2% |
| `japanese` | 169 | 39.4% |
| `invariant-shape` | 9 | 2.1% |
| `web-search` | 4 | 0.9% |
| `vector-design` | 3 | 0.7% |
| `environment` | 2 | 0.5% |
| `reference-repos` | 2 | 0.5% |
| `visual-design` | 2 | 0.5% |
| `atomaton-surface` | 1 | 0.2% |

## Last 30 days

1,235 sessions.

**Ran to an end without a report:** 342 of 1,196 sessions whose last run the core recorded as `completed` — 28.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,305,171,210 tokens** over 1,246 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 1,243 of 1,246 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 986,789 | 4,072,147 | 11,772,980 | 35,882,108 | 2,305,171,210 |
| messages per session | 104 | 241 | 346 | 598 | 150,998 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 452 | 36.6% |
| `engineer` | 417 | 33.8% |
| `atomaton` | 334 | 27% |
| `architect` | 24 | 1.9% |
| `designer` | 8 | 0.6% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 29,379 | 673 | 437 | 2.3% |
| `read` | 18,166 | 157 | 17 | 0.9% |
| `grep` | 9,011 | 122 | 19 | 1.4% |
| `edit` | 5,241 | 128 | 1 | 2.4% |
| `fetch` | 1,347 | 97 | 1 | 7.2% |
| `load_skill` | 1,296 | 1 | 2 | 0.1% |
| `get_check_runs` | 1,049 | 39 | 0 | 3.7% |
| `get_issue_comments` | 1,031 | 1 | 2 | 0.1% |
| `get_pr` | 1,024 | 6 | 3 | 0.6% |
| `check_merge_readiness` | 904 | 10 | 0 | 1.1% |
| `get_issue` | 860 | 1 | 2 | 0.1% |
| `commit_and_push` | 823 | 59 | 1 | 7.2% |
| `write` | 691 | 10 | 0 | 1.4% |
| `create_pr` | 602 | 79 | 1 | 13.1% |
| `list` | 602 | 4 | 0 | 0.7% |
| `get_branch` | 586 | 4 | 0 | 0.7% |
| `glob` | 537 | 0 | 1 | 0% |
| `get_pr_diff` | 524 | 1 | 0 | 0.2% |
| `get_pr_reviews` | 459 | 1 | 0 | 0.2% |
| `request_close_issue` | 412 | 4 | 0 | 1% |
| `merge_pr` | 364 | 2 | 0 | 0.5% |
| `search_issues` | 289 | 1 | 0 | 0.3% |
| `search_code` | 287 | 0 | 2 | 0% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `update_pr` | 228 | 20 | 0 | 8.8% |
| `create_sub_issue` | 187 | 6 | 1 | 3.2% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 122 | 0 | 4 | 0% |
| `launch_sub_agent` | 113 | 2 | 0 | 1.8% |
| `search_remote_code` | 113 | 34 | 0 | 30.1% |
| `merge_base_into_branch` | 96 | 12 | 0 | 12.5% |
| `delegate` | 67 | 2 | 0 | 3% |
| `delegate_readonly` | 65 | 0 | 0 | 0% |
| `create_root_issue` | 50 | 1 | 0 | 2% |
| `sync_branch` | 44 | 19 | 0 | 43.2% |
| `delegate_large` | 38 | 3 | 0 | 7.9% |
| `delegate_readonly_large` | 34 | 0 | 0 | 0% |
| `list_issues` | 31 | 2 | 0 | 6.5% |
| `publish_draft` | 26 | 5 | 0 | 19.2% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `get_job_log` | 11 | 2 | 0 | 18.2% |
| `get_workflow_run` | 11 | 0 | 0 | 0% |
| `reload_environment` | 7 | 0 | 0 | 0% |
| `list_workflow_runs` | 6 | 0 | 0 | 0% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `read_public_thread` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 21,422 | 72.9% |
| `edit` | 3,110 | 10.6% |
| `search` | 2,591 | 8.8% |
| `open` | 1,225 | 4.2% |
| `verify` | 1,031 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 691 | 53.3% |
| `japanese` | 538 | 41.5% |
| `invariant-shape` | 16 | 1.2% |
| `project/conventions` | 15 | 1.2% |
| `web-search` | 15 | 1.2% |
| `environment` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `reference-repos` | 2 | 0.2% |
| `research/web-search` | 2 | 0.2% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |
| `writing/japanese` | 1 | 0.1% |

## Last year

1,536 sessions.

**Ran to an end without a report:** 397 of 1,484 sessions whose last run the core recorded as `completed` — 26.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,416,106,227 tokens** over 1,636 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,631 of 1,636 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,076,412 | 4,633,477 | 17,628,752 | 73,718,100 | 3,416,106,227 |
| messages per session | 109 | 261 | 445 | 731 | 202,499 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 576 | 37.5% |
| `engineer` | 514 | 33.5% |
| `atomaton` | 413 | 26.9% |
| `architect` | 25 | 1.6% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,653 | 841 | 558 | 2.2% |
| `read` | 24,311 | 189 | 17 | 0.8% |
| `grep` | 13,787 | 234 | 39 | 1.7% |
| `edit` | 7,401 | 163 | 1 | 2.2% |
| `fetch` | 2,389 | 195 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,388 | 52 | 0 | 3.7% |
| `get_issue_comments` | 1,385 | 1 | 12 | 0.1% |
| `load_skill` | 1,379 | 10 | 2 | 0.7% |
| `get_pr` | 1,374 | 15 | 3 | 1.1% |
| `get_issue` | 1,222 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,111 | 10 | 0 | 0.9% |
| `commit_and_push` | 1,019 | 68 | 1 | 6.7% |
| `list` | 964 | 9 | 0 | 0.9% |
| `write` | 890 | 12 | 0 | 1.3% |
| `glob` | 856 | 1 | 2 | 0.1% |
| `get_branch` | 791 | 4 | 0 | 0.5% |
| `create_pr` | 772 | 134 | 1 | 17.4% |
| `get_pr_diff` | 663 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `request_close_issue` | 515 | 5 | 0 | 1% |
| `merge_pr` | 429 | 2 | 0 | 0.5% |
| `search_issues` | 420 | 1 | 3 | 0.2% |
| `search_code` | 339 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 228 | 20 | 0 | 8.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 209 | 6 | 1 | 2.9% |
| `list_prs` | 189 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 139 | 4 | 0 | 2.9% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 100 | 12 | 0 | 12% |
| `delegate` | 96 | 2 | 0 | 2.1% |
| `delegate_readonly` | 94 | 0 | 0 | 0% |
| `create_root_issue` | 83 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 60 | 26 | 0 | 43.3% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `delegate_large` | 46 | 3 | 0 | 6.5% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_readonly_large` | 41 | 0 | 3 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `get_job_log` | 11 | 2 | 0 | 18.2% |
| `get_workflow_run` | 11 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `reload_environment` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `list_workflow_runs` | 6 | 0 | 0 | 0% |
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
| `other` | 28,033 | 74.5% |
| `edit` | 3,742 | 9.9% |
| `search` | 3,118 | 8.3% |
| `open` | 1,488 | 4% |
| `verify` | 1,272 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 691 | 43.5% |
| `japanese` | 538 | 33.9% |
| `project/conventions` | 241 | 15.2% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `environment` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `docs/customer-doc` | 3 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `reference-repos` | 2 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `docs/design-doc` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## All time

1,652 sessions.

**Ran to an end without a report:** 397 of 1,484 sessions whose last run the core recorded as `completed` — 26.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 116 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,416,106,227 tokens** over 1,636 runs that reported them, **98.6% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.9% of that prompt was served from cache**, over the 1,631 of 1,636 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,076,412 | 4,633,477 | 17,628,752 | 73,718,100 | 3,416,106,227 |
| messages per session | 102 | 256 | 439 | 731 | 202,984 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 596 | 36.1% |
| `reviewer` | 585 | 35.4% |
| `atomaton` | 437 | 26.5% |
| `architect` | 25 | 1.5% |
| `designer` | 8 | 0.5% |
| `atoma` | 1 | 0.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 37,653 | 841 | 558 | 2.2% |
| `read` | 24,311 | 189 | 17 | 0.8% |
| `grep` | 13,787 | 234 | 39 | 1.7% |
| `edit` | 7,401 | 163 | 1 | 2.2% |
| `fetch` | 2,389 | 195 | 1 | 8.2% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,388 | 52 | 0 | 3.7% |
| `get_issue_comments` | 1,385 | 1 | 12 | 0.1% |
| `load_skill` | 1,379 | 10 | 2 | 0.7% |
| `get_pr` | 1,374 | 15 | 3 | 1.1% |
| `get_issue` | 1,222 | 15 | 7 | 1.2% |
| `check_merge_readiness` | 1,111 | 10 | 0 | 0.9% |
| `commit_and_push` | 1,019 | 68 | 1 | 6.7% |
| `list` | 964 | 9 | 0 | 0.9% |
| `write` | 890 | 12 | 0 | 1.3% |
| `glob` | 856 | 1 | 2 | 0.1% |
| `get_branch` | 791 | 4 | 0 | 0.5% |
| `create_pr` | 772 | 134 | 1 | 17.4% |
| `get_pr_diff` | 663 | 4 | 0 | 0.6% |
| `get_pr_reviews` | 541 | 1 | 0 | 0.2% |
| `request_close_issue` | 515 | 5 | 0 | 1% |
| `merge_pr` | 429 | 2 | 0 | 0.5% |
| `search_issues` | 420 | 1 | 3 | 0.2% |
| `search_code` | 339 | 0 | 2 | 0% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 228 | 20 | 0 | 8.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_sub_issue` | 209 | 6 | 1 | 2.9% |
| `list_prs` | 189 | 0 | 4 | 0% |
| `search_remote_code` | 156 | 48 | 0 | 30.8% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `launch_sub_agent` | 139 | 4 | 0 | 2.9% |
| `render` | 133 | 1 | 0 | 0.8% |
| `merge_base_into_branch` | 100 | 12 | 0 | 12% |
| `delegate` | 96 | 2 | 0 | 2.1% |
| `delegate_readonly` | 94 | 0 | 0 | 0% |
| `create_root_issue` | 83 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `sync_branch` | 60 | 26 | 0 | 43.3% |
| `list_issues` | 48 | 2 | 0 | 4.2% |
| `delegate_large` | 46 | 3 | 0 | 6.5% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate_readonly_large` | 41 | 0 | 3 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `publish_draft` | 35 | 5 | 0 | 14.3% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `get_job_log` | 11 | 2 | 0 | 18.2% |
| `get_workflow_run` | 11 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `reload_environment` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `list_workflow_runs` | 6 | 0 | 0 | 0% |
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
| `other` | 28,033 | 74.5% |
| `edit` | 3,742 | 9.9% |
| `search` | 3,118 | 8.3% |
| `open` | 1,488 | 4% |
| `verify` | 1,272 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 691 | 43.5% |
| `japanese` | 538 | 33.9% |
| `project/conventions` | 241 | 15.2% |
| `writing/japanese` | 33 | 2.1% |
| `invariant-shape` | 16 | 1% |
| `web-search` | 15 | 0.9% |
| `delivery/pipeline-setup` | 10 | 0.6% |
| `research/web-search` | 10 | 0.6% |
| `engineering/environment` | 7 | 0.4% |
| `engineering/secrets-in-a-check` | 6 | 0.4% |
| `environment` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `docs/customer-doc` | 3 | 0.2% |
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
| 2026-12-17 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-17 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-17 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `customer-doc`
- `gh-actions-surface`
- `secrets-in-a-check`
