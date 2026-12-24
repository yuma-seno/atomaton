# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-24.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,383 | 2.3% | 47 | 4,724 | 7 | 8.0 |
| Last 30 days | 4,980 | 3.4% | 94 | 5,108 | 9 | 10.0 |
| Last year | 5,814 | 4.1% | 114 | 10,246 | 9 | 11.0 |
| All time | 5,814 | 4.1% | 114 | 10,246 | 9 | 11.0 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 5,574 |
| `failed` | 180 |
| `stopped` | 38 |
| `context_limit` | 22 |

## Last 7 days

853 sessions.

**Ran to an end without a report:** 202 of 842 sessions whose last run the core recorded as `completed` — 24%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**779,118,801 tokens** over 1,292 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**90.6% of that prompt was served from cache**, over the 1,269 of 1,292 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 363,863 | 1,338,740 | 3,600,761 | 9,592,390 | 779,118,801 |
| messages per session | 53 | 146 | 283 | 345 | 60,327 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 290 | 34% |
| `engineer` | 289 | 33.9% |
| `atomaton` | 205 | 24% |
| `architect` | 69 | 8.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 7,901 | 356 | 128 | 4.5% |
| `read` | 4,418 | 99 | 3 | 2.2% |
| `grep` | 2,847 | 232 | 7 | 8.1% |
| `check_merge_readiness` | 951 | 41 | 2 | 4.3% |
| `edit` | 724 | 16 | 0 | 2.2% |
| `get_issue_comments` | 613 | 17 | 2 | 2.8% |
| `commit_and_push` | 596 | 64 | 4 | 10.7% |
| `load_skill` | 575 | 14 | 1 | 2.4% |
| `create_pr` | 477 | 133 | 2 | 27.9% |
| `get_issue` | 425 | 4 | 0 | 0.9% |
| `merge_base_into_branch` | 420 | 63 | 9 | 15% |
| `list_workflow_runs` | 389 | 19 | 0 | 4.9% |
| `get_pr` | 362 | 8 | 1 | 2.2% |
| `get_pr_diff` | 347 | 2 | 0 | 0.6% |
| `search_issues` | 279 | 0 | 0 | 0% |
| `get_workflow_run` | 260 | 9 | 3 | 3.5% |
| `request_close_issue` | 253 | 4 | 0 | 1.6% |
| `get_job_log` | 243 | 8 | 1 | 3.3% |
| `delegate` | 239 | 1 | 0 | 0.4% |
| `get_check_runs` | 203 | 12 | 0 | 5.9% |
| `merge_pr` | 197 | 2 | 0 | 1% |
| `fetch` | 182 | 9 | 0 | 4.9% |
| `get_branch` | 179 | 5 | 1 | 2.8% |
| `update_pr` | 158 | 6 | 0 | 3.8% |
| `write` | 153 | 3 | 0 | 2% |
| `search_code` | 149 | 0 | 0 | 0% |
| `create_sub_issue` | 147 | 7 | 1 | 4.8% |
| `glob` | 116 | 3 | 0 | 2.6% |
| `launch_sub_agent` | 101 | 15 | 1 | 14.9% |
| `create_root_issue` | 87 | 0 | 0 | 0% |
| `delegate_large` | 83 | 0 | 0 | 0% |
| `delegate_readonly_large` | 77 | 0 | 0 | 0% |
| `list` | 66 | 2 | 0 | 3% |
| `list_prs` | 64 | 1 | 0 | 1.6% |
| `get_pr_reviews` | 50 | 0 | 0 | 0% |
| `delegate_readonly` | 46 | 0 | 0 | 0% |
| `reload_environment` | 30 | 7 | 0 | 23.3% |
| `sync_branch` | 25 | 4 | 0 | 16% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 4 | 0 | 33.3% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `get_issue_family` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 6 | 0 | 0 | 0% |
| `list_pr_review_comments` | 5 | 0 | 1 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `publish_draft` | 3 | 1 | 0 | 33.3% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,343 | 67.6% |
| `edit` | 1,318 | 16.7% |
| `open` | 627 | 7.9% |
| `search` | 408 | 5.2% |
| `verify` | 205 | 2.6% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 365 | 63.5% |
| `conventions` | 178 | 31% |
| `invariant-shape` | 23 | 4% |
| `reference-repos` | 4 | 0.7% |
| `screenshot` | 2 | 0.3% |
| `agent-prompt-surface` | 1 | 0.2% |
| `environment` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Last 30 days

2,002 sessions.

**Ran to an end without a report:** 530 of 1,952 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,034,149,724 tokens** over 2,440 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.6% of that prompt was served from cache**, over the 2,415 of 2,440 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,522 | 2,824,648 | 9,293,897 | 35,882,108 | 3,034,149,724 |
| messages per session | 82 | 222 | 338 | 598 | 206,306 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 711 | 35.5% |
| `engineer` | 675 | 33.7% |
| `atomaton` | 522 | 26.1% |
| `architect` | 86 | 4.3% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 36,527 | 1,006 | 560 | 2.8% |
| `read` | 22,040 | 248 | 20 | 1.1% |
| `grep` | 11,502 | 340 | 26 | 3% |
| `edit` | 5,847 | 140 | 1 | 2.4% |
| `load_skill` | 1,835 | 15 | 3 | 0.8% |
| `check_merge_readiness` | 1,809 | 51 | 2 | 2.8% |
| `get_issue_comments` | 1,630 | 18 | 4 | 1.1% |
| `fetch` | 1,497 | 105 | 1 | 7% |
| `commit_and_push` | 1,379 | 121 | 5 | 8.8% |
| `get_pr` | 1,365 | 14 | 4 | 1% |
| `get_issue` | 1,268 | 5 | 2 | 0.4% |
| `get_check_runs` | 1,231 | 51 | 0 | 4.1% |
| `create_pr` | 1,030 | 197 | 3 | 19.1% |
| `get_pr_diff` | 861 | 3 | 0 | 0.3% |
| `write` | 817 | 13 | 0 | 1.6% |
| `get_branch` | 753 | 9 | 1 | 1.2% |
| `request_close_issue` | 640 | 8 | 0 | 1.3% |
| `glob` | 629 | 3 | 1 | 0.5% |
| `list` | 628 | 6 | 0 | 1% |
| `search_issues` | 549 | 1 | 0 | 0.2% |
| `merge_pr` | 540 | 4 | 0 | 0.7% |
| `merge_base_into_branch` | 513 | 75 | 9 | 14.6% |
| `get_pr_reviews` | 499 | 1 | 0 | 0.2% |
| `search_code` | 417 | 0 | 2 | 0% |
| `list_workflow_runs` | 389 | 19 | 0 | 4.9% |
| `update_pr` | 384 | 26 | 0 | 6.8% |
| `create_sub_issue` | 320 | 12 | 2 | 3.8% |
| `delegate` | 302 | 3 | 0 | 1% |
| `get_workflow_run` | 262 | 9 | 3 | 3.4% |
| `list_pr_review_comments` | 249 | 0 | 1 | 0% |
| `get_job_log` | 245 | 10 | 1 | 4.1% |
| `launch_sub_agent` | 205 | 17 | 1 | 8.3% |
| `list_prs` | 183 | 1 | 4 | 0.5% |
| `create_root_issue` | 134 | 1 | 0 | 0.7% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 119 | 34 | 0 | 28.6% |
| `delegate_large` | 117 | 3 | 0 | 2.6% |
| `delegate_readonly` | 107 | 0 | 0 | 0% |
| `delegate_readonly_large` | 106 | 0 | 0 | 0% |
| `sync_branch` | 69 | 23 | 0 | 33.3% |
| `list_issues` | 52 | 2 | 0 | 3.8% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 29 | 6 | 0 | 20.7% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `get_issue_family` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 9 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 26,243 | 71.8% |
| `edit` | 4,311 | 11.8% |
| `search` | 2,952 | 8.1% |
| `open` | 1,801 | 4.9% |
| `verify` | 1,220 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 894 | 48.7% |
| `conventions` | 861 | 46.9% |
| `invariant-shape` | 39 | 2.1% |
| `web-search` | 16 | 0.9% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `screenshot` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,325 sessions.

**Ran to an end without a report:** 592 of 2,262 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,168,594,816 tokens** over 2,849 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,822 of 2,849 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 636,598 | 3,243,705 | 11,486,057 | 73,718,100 | 4,168,594,816 |
| messages per session | 88 | 235 | 398 | 731 | 259,867 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 846 | 36.4% |
| `engineer` | 782 | 33.6% |
| `atomaton` | 602 | 25.9% |
| `architect` | 87 | 3.7% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,104 | 1,178 | 683 | 2.6% |
| `read` | 28,532 | 282 | 20 | 1% |
| `grep` | 16,483 | 452 | 46 | 2.7% |
| `edit` | 8,080 | 178 | 1 | 2.2% |
| `fetch` | 2,558 | 203 | 1 | 7.9% |
| `check_merge_readiness` | 2,031 | 51 | 2 | 2.5% |
| `get_issue_comments` | 1,992 | 18 | 14 | 0.9% |
| `load_skill` | 1,936 | 24 | 3 | 1.2% |
| `get_pr` | 1,730 | 23 | 4 | 1.3% |
| `get_issue` | 1,635 | 19 | 7 | 1.2% |
| `commit_and_push` | 1,587 | 131 | 5 | 8.3% |
| `get_check_runs` | 1,586 | 64 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,212 | 255 | 3 | 21% |
| `write` | 1,022 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_pr_diff` | 1,004 | 6 | 0 | 0.6% |
| `get_branch` | 966 | 9 | 1 | 0.9% |
| `glob` | 961 | 4 | 2 | 0.4% |
| `request_close_issue` | 752 | 9 | 0 | 1.2% |
| `search_issues` | 683 | 1 | 3 | 0.1% |
| `merge_pr` | 611 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 518 | 75 | 9 | 14.5% |
| `search_code` | 469 | 0 | 2 | 0% |
| `list_workflow_runs` | 389 | 19 | 0 | 4.9% |
| `update_pr` | 384 | 26 | 0 | 6.8% |
| `create_sub_issue` | 342 | 12 | 2 | 3.5% |
| `delegate` | 331 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 262 | 9 | 3 | 3.4% |
| `list_prs` | 251 | 1 | 4 | 0.4% |
| `get_job_log` | 245 | 10 | 1 | 4.1% |
| `launch_sub_agent` | 231 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 125 | 3 | 0 | 2.4% |
| `delegate_readonly_large` | 113 | 0 | 3 | 0% |
| `sync_branch` | 85 | 30 | 0 | 35.3% |
| `list_issues` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `get_issue_family` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 9 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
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
| `other` | 33,090 | 73.4% |
| `edit` | 4,984 | 11.1% |
| `search` | 3,489 | 7.7% |
| `open` | 2,074 | 4.6% |
| `verify` | 1,467 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 894 | 41.7% |
| `conventions` | 861 | 40.1% |
| `project/conventions` | 241 | 11.2% |
| `invariant-shape` | 39 | 1.8% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `screenshot` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

2,454 sessions.

**Ran to an end without a report:** 592 of 2,262 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 129 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,168,594,816 tokens** over 2,849 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.3% of that prompt was served from cache**, over the 2,822 of 2,849 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 636,598 | 3,243,705 | 11,486,057 | 73,718,100 | 4,168,594,816 |
| messages per session | 83 | 232 | 397 | 731 | 260,434 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 875 | 35.7% |
| `reviewer` | 857 | 34.9% |
| `atomaton` | 626 | 25.5% |
| `architect` | 87 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 45,104 | 1,178 | 683 | 2.6% |
| `read` | 28,532 | 282 | 20 | 1% |
| `grep` | 16,483 | 452 | 46 | 2.7% |
| `edit` | 8,080 | 178 | 1 | 2.2% |
| `fetch` | 2,558 | 203 | 1 | 7.9% |
| `check_merge_readiness` | 2,031 | 51 | 2 | 2.5% |
| `get_issue_comments` | 1,992 | 18 | 14 | 0.9% |
| `load_skill` | 1,936 | 24 | 3 | 1.2% |
| `get_pr` | 1,730 | 23 | 4 | 1.3% |
| `get_issue` | 1,635 | 19 | 7 | 1.2% |
| `commit_and_push` | 1,587 | 131 | 5 | 8.3% |
| `get_check_runs` | 1,586 | 64 | 0 | 4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,212 | 255 | 3 | 21% |
| `write` | 1,022 | 15 | 0 | 1.5% |
| `list` | 1,020 | 11 | 0 | 1.1% |
| `get_pr_diff` | 1,004 | 6 | 0 | 0.6% |
| `get_branch` | 966 | 9 | 1 | 0.9% |
| `glob` | 961 | 4 | 2 | 0.4% |
| `request_close_issue` | 752 | 9 | 0 | 1.2% |
| `search_issues` | 683 | 1 | 3 | 0.1% |
| `merge_pr` | 611 | 4 | 0 | 0.7% |
| `get_pr_reviews` | 591 | 1 | 0 | 0.2% |
| `merge_base_into_branch` | 518 | 75 | 9 | 14.5% |
| `search_code` | 469 | 0 | 2 | 0% |
| `list_workflow_runs` | 389 | 19 | 0 | 4.9% |
| `update_pr` | 384 | 26 | 0 | 6.8% |
| `create_sub_issue` | 342 | 12 | 2 | 3.5% |
| `delegate` | 331 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 318 | 0 | 1 | 0% |
| `get_workflow_run` | 262 | 9 | 3 | 3.4% |
| `list_prs` | 251 | 1 | 4 | 0.4% |
| `get_job_log` | 245 | 10 | 1 | 4.1% |
| `launch_sub_agent` | 231 | 19 | 1 | 8.2% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `create_root_issue` | 169 | 2 | 0 | 1.2% |
| `search_remote_code` | 167 | 51 | 0 | 30.5% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `delegate_readonly` | 136 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_large` | 125 | 3 | 0 | 2.4% |
| `delegate_readonly_large` | 113 | 0 | 3 | 0% |
| `sync_branch` | 85 | 30 | 0 | 35.3% |
| `list_issues` | 69 | 2 | 0 | 2.9% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 38 | 6 | 0 | 15.8% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 18 | 14 | 0 | 77.8% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 10 | 0 | 1 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `get_issue_family` | 9 | 0 | 0 | 0% |
| `read_public_thread` | 9 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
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
| `other` | 33,090 | 73.4% |
| `edit` | 4,984 | 11.1% |
| `search` | 3,489 | 7.7% |
| `open` | 2,074 | 4.6% |
| `verify` | 1,467 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 894 | 41.7% |
| `conventions` | 861 | 40.1% |
| `project/conventions` | 241 | 11.2% |
| `invariant-shape` | 39 | 1.8% |
| `writing/japanese` | 33 | 1.5% |
| `web-search` | 16 | 0.7% |
| `delivery/pipeline-setup` | 10 | 0.5% |
| `research/web-search` | 10 | 0.5% |
| `engineering/environment` | 7 | 0.3% |
| `engineering/secrets-in-a-check` | 6 | 0.3% |
| `reference-repos` | 6 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `screenshot` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `atomaton-surface` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-24 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-24 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-24 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-24 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-24 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-24 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-24 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `customer-doc`
- `diagram`
- `explainer-video`
- `gh-actions-surface`
- `secrets-in-a-check`

## GitHub API calls

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Check** | (all) | 4032 |
| Atomaton Check | `run list` | 1474 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 1000 |
| Atomaton Check | `api graphql` | 345 |
| Atomaton Check | `api repos/:repo/issues/:n` | 244 |
| Atomaton Check | `api repos/:repo/actions/runs/:n` | 215 |
| Atomaton Check | `issue list` | 210 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 80 |
| Atomaton Check | `pr list` | 80 |
| Atomaton Check | `api repos/:repo/collaborators` | 70 |
| Atomaton Check | `issue create` | 70 |
| Atomaton Check | `workflow run` | 30 |
| Atomaton Check | `api repos/:repo/rules/branches/main` | 24 |
| Atomaton Check | `api repos/:repo/collaborators/alice/permission` | 20 |
| Atomaton Check | `api repos/:repo/collaborators/denied/permission` | 20 |
| Atomaton Check | `pr view` | 18 |
| Atomaton Check | `api repos/:repo/collaborators/bob/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/broken/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/gone/permission` | 10 |
| Atomaton Check | `api repos/:repo/collaborators/outsider/permission` | 10 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 10 |
| Atomaton Check | `api repos/:repo/issues/comments/:n` | 10 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 10 |
| Atomaton Check | `issue close` | 10 |
| Atomaton Check | `issue comment` | 10 |
| Atomaton Check | `api rate_limit` | 8 |
| Atomaton Check | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 8 |
| Atomaton Check | `release download` | 8 |
| Atomaton Check | `api user` | 7 |
| Atomaton Check | `api repos/:repo/commits/24074f420e1136bbe3d725d223cb0b4b27777964/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/4df50baae334038f5d9649dfba5c246a92762db5/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/5dc55f9c824a810a5109884695d754c03b286e2b/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/7cc8f406f8b6e79808e36b53f641188b5ce2509c/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/9144146b27f2a59cbdaf0452fe81bf700dec226f/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/adc05be1e7d8800bc67e62df8e758685b52be1f7/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/c58a8b04c7fe7fcaed794595eda762d5df28da4e/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/releases/latest` | 1 |
| **Atomaton Runner** | (all) | 3334 |
| Atomaton Runner | `api graphql` | 810 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 667 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 401 |
| Atomaton Runner | `run list` | 358 |
| Atomaton Runner | `pr view` | 205 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 86 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 72 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 66 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 54 |
| Atomaton Runner | `api repos/:repo/rules/branches/main` | 54 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 51 |
| Atomaton Runner | `api rate_limit` | 50 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 45 |
| Atomaton Runner | `pr list` | 33 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 32 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 32 |
| Atomaton Runner | `api repos/:repo/collaborators` | 27 |
| Atomaton Runner | `workflow run` | 26 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2183` | 21 |
| Atomaton Runner | `api repos/:repo/commits/24074f420e1136bbe3d725d223cb0b4b27777964/check-runs` | 15 |
| Atomaton Runner | `api repos/:repo/commits/adc05be1e7d8800bc67e62df8e758685b52be1f7/check-runs` | 11 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 11 |
| Atomaton Runner | `label create` | 11 |
| Atomaton Runner | `issue comment` | 10 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...24074f420e1136bbe3d725d223cb0b4b27777964` | 9 |
| Atomaton Runner | `issue view` | 9 |
| Atomaton Runner | `api repos/:repo/commits/c58a8b04c7fe7fcaed794595eda762d5df28da4e/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 8 |
| Atomaton Runner | `api repos/:repo/commits/44280eccf7d4e1693d326c997d18f3850e3b0476/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/commits/e02f6544f58561ff640dcedfde2b7cfc018de4f6/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-1872` | 7 |
| Atomaton Runner | `api repos/:repo/commits/76b4c74b7c3c9e1cf4b38176f4f6240bf3daf3e2/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/81e695ccb21625905d06802a54dddf0d8d7a584b/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/commits/fb611d546265783f663865e75b80757c0aa286c8/check-runs` | 6 |
| Atomaton Runner | `api repos/:repo/compare/main...adc05be1e7d8800bc67e62df8e758685b52be1f7` | 6 |
| Atomaton Runner | `api repos/:repo/commits/4df50baae334038f5d9649dfba5c246a92762db5/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/5dc55f9c824a810a5109884695d754c03b286e2b/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 5 |
| Atomaton Runner | `api repos/:repo/compare/main...c58a8b04c7fe7fcaed794595eda762d5df28da4e` | 5 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 5 |
| Atomaton Runner | `api repos/:repo/pulls` | 5 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2076` | 5 |
| Atomaton Runner | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 4 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1872...44280eccf7d4e1693d326c997d18f3850e3b0476` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...5dc55f9c824a810a5109884695d754c03b286e2b` | 4 |
| Atomaton Runner | `api repos/:repo/compare/main...e02f6544f58561ff640dcedfde2b7cfc018de4f6` | 4 |
| Atomaton Runner | `api repos/:repo/commits/7cc8f406f8b6e79808e36b53f641188b5ce2509c/check-runs` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2076...dc87fea52640f19f4de15360909d24808ff949f3` | 3 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2183...76b4c74b7c3c9e1cf4b38176f4f6240bf3daf3e2` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...4df50baae334038f5d9649dfba5c246a92762db5` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...81e695ccb21625905d06802a54dddf0d8d7a584b` | 3 |
| Atomaton Runner | `api repos/:repo/compare/main...fb611d546265783f663865e75b80757c0aa286c8` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 3 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/rescue/:n/engineer` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...7cc8f406f8b6e79808e36b53f641188b5ce2509c` | 2 |
| Atomaton Runner | `api repos/:repo/compare/main...84f6c6eb53ee689a9d7b3023546208e01bf802f9` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1898` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1999` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2056` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2202` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2259` | 2 |
| Atomaton Runner | `issue close` | 2 |
| Atomaton Runner | `pr merge` | 2 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` | 1 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-1872` | 1 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-1991` | 1 |
| Atomaton Runner | `api repos/:repo/branches/atomaton/issue-2255` | 1 |
| Atomaton Runner | `api repos/:repo/commits/8f705791/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/adc05be/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2183` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2190` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-1898` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2190` | 1 |
| Atomaton Runner | `pr create` | 1 |
| Atomaton Runner | `pr edit` | 1 |
| **Atomaton Patrol** | (all) | 1830 |
| Atomaton Patrol | `api graphql` | 626 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 588 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 133 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 132 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 119 |
| Atomaton Patrol | `pr view` | 36 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 21 |
| Atomaton Patrol | `label create` | 21 |
| Atomaton Patrol | `run list` | 16 |
| Atomaton Patrol | `api rate_limit` | 14 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 13 |
| Atomaton Patrol | `api repos/:repo/pulls/:n/files` | 10 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 8 |
| Atomaton Patrol | `api repos/:repo/issues` | 8 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 7 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 7 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 6 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 5 |
| Atomaton Patrol | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Patrol | `api repos/:repo/commits/44280eccf7d4e1693d326c997d18f3850e3b0476/check-runs` | 4 |
| Atomaton Patrol | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 4 |
| Atomaton Patrol | `api repos/:repo/commits/e54a07260461e95d83dc7d1f0ebec33ce30dcf3a/check-runs` | 4 |
| Atomaton Patrol | `issue list` | 4 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/76b4c74b7c3c9e1cf4b38176f4f6240bf3daf3e2/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/81cdbe3c1b651b4743a47cc528901a6d24982200/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/81e695ccb21625905d06802a54dddf0d8d7a584b/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/adc05be1e7d8800bc67e62df8e758685b52be1f7/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/c58a8b04c7fe7fcaed794595eda762d5df28da4e/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/e02f6544f58561ff640dcedfde2b7cfc018de4f6/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/fb611d546265783f663865e75b80757c0aa286c8/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1937...e54a07260461e95d83dc7d1f0ebec33ce30dcf3a` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1872` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-1937` | 2 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2076` | 2 |
| Atomaton Patrol | `workflow run` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-pr-entry.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/24074f420e1136bbe3d725d223cb0b4b27777964/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/5dc55f9c824a810a5109884695d754c03b286e2b/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-1872...44280eccf7d4e1693d326c997d18f3850e3b0476` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/atomaton/issue-2076...dc87fea52640f19f4de15360909d24808ff949f3` | 1 |
| Atomaton Patrol | `api repos/:repo/compare/main...81e695ccb21625905d06802a54dddf0d8d7a584b` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2183` | 1 |
| Atomaton Patrol | `issue comment` | 1 |
| **Atomaton Validate PR** | (all) | 578 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 73 |
| Atomaton Validate PR | `pr view` | 72 |
| Atomaton Validate PR | `api graphql` | 58 |
| Atomaton Validate PR | `run list` | 52 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 51 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 25 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 23 |
| Atomaton Validate PR | `workflow run` | 21 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 20 |
| Atomaton Validate PR | `release download` | 19 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 15 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 15 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 11 |
| Atomaton Validate PR | `workflow view` | 11 |
| Atomaton Validate PR | `api repos/:repo/commits/adc05be1e7d8800bc67e62df8e758685b52be1f7/check-runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/commits/5dc55f9c824a810a5109884695d754c03b286e2b/check-runs` | 7 |
| Atomaton Validate PR | `api repos/:repo/commits/24074f420e1136bbe3d725d223cb0b4b27777964/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/7cc8f406f8b6e79808e36b53f641188b5ce2509c/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/c58a8b04c7fe7fcaed794595eda762d5df28da4e/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/f8103acae497644a25514552ade947053d424347...24074f420e1136bbe3d725d223cb0b4b27777964` | 6 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/compare/c31136cf770ebee216c1f6228b4a121662af1390...dc87fea52640f19f4de15360909d24808ff949f3` | 5 |
| Atomaton Validate PR | `api repos/:repo/commits/4df50baae334038f5d9649dfba5c246a92762db5/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/9144146b27f2a59cbdaf0452fe81bf700dec226f/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/cfc827d856fba2c758d8702badec7cb8aa5bf7e8...adc05be1e7d8800bc67e62df8e758685b52be1f7` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/d651686535df894fe5416a984036792705877091...84f6c6eb53ee689a9d7b3023546208e01bf802f9` | 4 |
| Atomaton Validate PR | `issue comment` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/cfc827d856fba2c758d8702badec7cb8aa5bf7e8...c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f` | 3 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2183` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/44280eccf7d4e1693d326c997d18f3850e3b0476/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/81e695ccb21625905d06802a54dddf0d8d7a584b/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/cac599aa269d00f57f5fd138aa1b7859ce42dd40/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/cfc827d856fba2c758d8702badec7cb8aa5bf7e8...c58a8b04c7fe7fcaed794595eda762d5df28da4e` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/d260d9fbc2821add3bd940560025ba5dd633f921...44280eccf7d4e1693d326c997d18f3850e3b0476` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2076` | 2 |
| Atomaton Validate PR | `issue list` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f/statuses` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/main...c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Validate PR | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1872` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| Atomaton Validate PR | `pr merge` | 1 |
| **Atomaton Manual Comment** | (all) | 408 |
| Atomaton Manual Comment | `api graphql` | 134 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 62 |
| Atomaton Manual Comment | `run list` | 60 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 44 |
| Atomaton Manual Comment | `issue view` | 26 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 18 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 10 |
| Atomaton Manual Comment | `pr list` | 5 |
| Atomaton Manual Comment | `workflow run` | 5 |
| Atomaton Manual Comment | `api rate_limit` | 4 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 4 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 4 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 4 |
| Atomaton Manual Comment | `pr view` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Manual Comment | `issue comment` | 3 |
| Atomaton Manual Comment | `label create` | 3 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2060` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 2 |
| Atomaton Manual Comment | `api repos/:repo/actions/jobs/:n/logs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/actions/workflows/atomaton-patrol.yml/runs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2259` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Manual Comment | `issue list` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 86 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 63 |
| Atomaton Sub-Issue Closed | `api graphql` | 11 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 7 |
| Atomaton Sub-Issue Closed | `pr list` | 2 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2060` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Sub-Issue Closed | `issue comment` | 1 |
| **Atomaton PR Closed** | (all) | 59 |
| Atomaton PR Closed | `api graphql` | 17 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 15 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 10 |
| Atomaton PR Closed | `pr view` | 6 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton PR Closed | `workflow run` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/5dc55f9c824a810a5109884695d754c03b286e2b/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/9144146b27f2a59cbdaf0452fe81bf700dec226f/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/c7f55e89754a89b34e4fa2a3ca0115556ccb1d7f/check-runs` | 1 |
| Atomaton PR Closed | `issue comment` | 1 |
| **Atomaton Deploy** | (all) | 12 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 6 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 3 |
| Atomaton Deploy | `api repos/:repo/compare/8f705791c5439adfa848f03207bbb14e9ccde3ca...8f13394c0ce381720ec92f62a67bfde58ab2c27f` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/b0ce1026df54bb7f29f53d1fed53cc53ee013178...8f705791c5439adfa848f03207bbb14e9ccde3ca` | 1 |
| Atomaton Deploy | `api repos/:repo/compare/cfc827d856fba2c758d8702badec7cb8aa5bf7e8...b0ce1026df54bb7f29f53d1fed53cc53ee013178` | 1 |
| **Atomaton PR Entry** | (all) | 4 |
| Atomaton PR Entry | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton PR Entry | `pr view` | 1 |
| Atomaton PR Entry | `run list` | 1 |
| Atomaton PR Entry | `workflow run` | 1 |
| **Atomaton Deploy Entry** | (all) | 3 |
| Atomaton Deploy Entry | `workflow run` | 3 |
| **Atomaton Entry** | (all) | 2 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 2 |

Total: 10348 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-23 23:00 | 157 | 16871 | 1874 | Atomaton Validate PR: 955, Atomaton PR Closed: 140, Atomaton Manual Comment: 529, Atomaton Check: 7565, Atomaton Deploy: 45, Atomaton Runner: 5231, Atomaton Deploy Entry: 9, Atomaton Patrol: 2376, Atomaton New Release: 3, Atomaton Update: 18 |
| 2026-12-24 00:00 | 118 | 13954 | 4231 | Atomaton Manual Comment: 404, Atomaton Sub-Issue Closed: 3720, Atomaton PR Closed: 73, Atomaton Validate PR: 469, Atomaton Check: 4994, Atomaton Runner: 2151, Atomaton Deploy: 16, Atomaton PR Entry: 5, Atomaton Deploy Entry: 4, Atomaton Patrol: 2099, Atomaton New Release: 3, Atomaton Update: 16 |
| 2026-12-24 01:00 | 69 | 9697 | 1141 | Atomaton Validate PR: 402, Atomaton PR Closed: 112, Atomaton Check: 4459, Atomaton Deploy: 12, Atomaton Runner: 2619, Atomaton Deploy Entry: 3, Atomaton Patrol: 1910, Atomaton Manual Comment: 178, Atomaton New Release: 2 |
| 2026-12-24 02:00 | 79 | 8509 | 1103 | Atomaton Validate PR: 481, Atomaton Manual Comment: 26, Atomaton PR Closed: 53, Atomaton Deploy: 16, Atomaton Runner: 2295, Atomaton New Release: 2, Atomaton Check: 3671, Atomaton Deploy Entry: 3, Atomaton Patrol: 1947, Atomaton PR Entry: 15 |
| 2026-12-24 03:00 | 95 | 10618 | 1158 | Atomaton Validate PR: 622, Atomaton Manual Comment: 191, Atomaton PR Closed: 59, Atomaton Check: 5269, Atomaton Deploy: 12, Atomaton Deploy Entry: 3, Atomaton Runner: 2631, Atomaton Patrol: 1806, Atomaton Entry: 1, Atomaton New Release: 3, Atomaton Update: 17, Atomaton PR Entry: 4 |
| 2026-12-24 04:00 | 28 | 1783 | 232 | Atomaton Validate PR: 121, Atomaton Manual Comment: 246, Atomaton PR Closed: 22, Atomaton Sub-Issue Closed: 86, Atomaton Entry: 1, Atomaton Check: 425, Atomaton Runner: 781, Atomaton Deploy: 4, Atomaton Deploy Entry: 1, Atomaton Patrol: 96 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **51505260789#1** |  |  | 21 | 5 |  |  |
| 51505260789 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 51505260789 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 4 |  |  |  |
| 51505260789 | Atomaton Validate PR / validate | `api graphql` | 3 |  |  |  |
| 51505260789 | Atomaton Validate PR / validate | `api repos/:repo/commits/4df50baae334038f5d9649dfba5c246a92762db5/check-runs` | 2 |  |  |  |
| 51505260789 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51505260789 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51505260789 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51505260789 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51505260789 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51505260789 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51505679978#1** |  |  | 22 | 2 |  |  |
| 51505679978 | Atomaton PR Closed / stop-run | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51505679978 | Atomaton PR Closed / reinvoke-origin-agent | `api graphql` | 5 |  |  |  |
| 51505679978 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 51505679978 | Atomaton PR Closed / reinvoke-origin-agent | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51505679978 | Atomaton PR Closed / reinvoke-origin-agent | `pr view` | 1 |  |  |  |
| 51505679978 | Atomaton PR Closed / reinvoke-origin-agent | `workflow run` | 1 |  |  |  |
| 51505679978 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51505679978 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/commits/9144146b27f2a59cbdaf0452fe81bf700dec226f/check-runs` | 1 |  |  |  |
| 51505679978 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51505679978 | Atomaton PR Closed / strip-turn-labels | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51505679978 | Atomaton PR Closed / strip-turn-labels | `pr view` | 1 |  |  |  |
| 51505679978 | Atomaton PR Closed / resolve-parent | `api graphql` | 1 |  |  |  |
| **51505679623#1** |  |  | 1 | 0 |  |  |
| 51505679623 | Atomaton Deploy Entry / hand-off | `workflow run` | 1 |  |  |  |
| **51505751205#1** |  |  | 4 | 0 |  |  |
| 51505751205 | Atomaton Deploy / plan-deploy | `api repos/:repo/compare/8f705791c5439adfa848f03207bbb14e9ccde3ca...8f13394c0ce381720ec92f62a67bfde58ab2c27f` | 1 |  |  |  |
| 51505751205 | Atomaton Deploy / plan-deploy | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| 51505751205 | Atomaton Deploy / plan-deploy | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51505751205 | Atomaton Deploy / dispatch-new-tags | `api repos/:repo/git/matching-refs/tags` | 1 |  |  |  |
| **51505693297#1** |  |  | 36 | 7 |  |  |
| 51505693297 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 51505693297 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 51505693297 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |  |  |
| 51505693297 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51505693297 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 51505693297 | Atomaton Validate PR / validate | `api repos/:repo/commits/7cc8f406f8b6e79808e36b53f641188b5ce2509c/check-runs` | 2 |  |  |  |
| 51505693297 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 51505693297 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 51505693297 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 51505693297 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51505693297 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **51504820963#1** |  |  | 159 | 34 | 122 | 123 |
| 51504820963 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 32 |  |  |  |
| 51504820963 | Atomaton Runner / run | `api graphql` | 30 |  |  |  |
| 51504820963 | Atomaton Runner / run | `run list` | 24 |  |  |  |
| 51504820963 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 51504820963 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51504820963 | Atomaton Runner / run | `api repos/:repo/commits/dc87fea52640f19f4de15360909d24808ff949f3/check-runs` | 5 |  |  |  |
| 51504820963 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 51504820963 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2076` | 5 |  |  |  |
| 51504820963 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 4 |  |  |  |
| 51504820963 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51504820963 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51504820963 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2076...dc87fea52640f19f4de15360909d24808ff949f3` | 3 |  |  |  |
| 51504820963 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51504820963 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51504820963 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51504820963 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 51504820963 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51504820963 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51504820963 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51504820963 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51504820963 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51503693356#1** |  |  | 123 | 14 | 221 | 197 |
| 51503693356 | Atomaton Runner / run | `api graphql` | 36 |  |  |  |
| 51503693356 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 36 |  |  |  |
| 51503693356 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 51503693356 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51503693356 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 51503693356 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 51503693356 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51503693356 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1999` | 2 |  |  |  |
| 51503693356 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 51503693356 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51503693356 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51503693356 | Atomaton Runner / run | `api repos/:repo/commits/8f705791/check-runs` | 1 |  |  |  |
| 51503693356 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1991` | 1 |  |  |  |
| 51503693356 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51503693356 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51503693356 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51503693356 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51503693356 | Atomaton Runner / run | `issue close` | 1 |  |  |  |
| 51503693356 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51503693356 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51503693356 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| **51504652821#1** |  |  | 163 | 22 | 132 | 133 |
| 51504652821 | Atomaton Runner / run | `api graphql` | 102 |  |  |  |
| 51504652821 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 23 |  |  |  |
| 51504652821 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 51504652821 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51504652821 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51504652821 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51504652821 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51504652821 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51504652821 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-1872` | 1 |  |  |  |
| 51504652821 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 51504652821 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51504652821 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51506077645#1** |  |  | 86 | 51 |  |  |
| 51506077645 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2060` | 1 |  |  |  |
| 51506077645 | Atomaton Sub-Issue Closed / check | `api graphql` | 1 |  |  |  |
| 51506077645 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51506077645 | Atomaton Sub-Issue Closed / resume-waiting | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51506077645 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51506077645 | Atomaton Sub-Issue Closed / strip-turn-labels | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51506077645 | Atomaton Sub-Issue Closed / stop-run | `api graphql` | 7 |  |  |  |
| 51506077645 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n/comments` | 7 |  |  |  |
| 51506077645 | Atomaton Sub-Issue Closed / stop-run | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 51506077645 | Atomaton Sub-Issue Closed / stop-run | `pr list` | 2 |  |  |  |
| 51506077645 | Atomaton Sub-Issue Closed / stop-run | `issue comment` | 1 |  |  |  |
| 51506077645 | Atomaton Sub-Issue Closed / dashboard | `api graphql` | 2 |  |  |  |
| 51506077645 | Atomaton Sub-Issue Closed / prune | `api repos/:repo/issues/:n/comments` | 55 |  |  |  |
| 51506077645 | Atomaton Sub-Issue Closed / prune | `api graphql` | 1 |  |  |  |
| **51506077768#1** |  |  | 2 | 0 |  |  |
| 51506077768 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 51506077768 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51506189163#1** |  |  | 1 | 0 |  |  |
| 51506189163 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 1 |  |  |  |
| **51506186899#1** |  |  | 9 | 1 |  |  |
| 51506186899 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 51506186899 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51506186899 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51506186899 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 51506186899 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| **51506159847#1** |  |  | 9 | 1 |  |  |
| 51506159847 | Atomaton Validate PR / validate | `api repos/:repo/commits/cac599aa269d00f57f5fd138aa1b7859ce42dd40/check-runs` | 2 |  |  |  |
| 51506159847 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 51506159847 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 51506159847 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 51506159847 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 51506159847 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 51506159847 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 51506159847 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **51505725110#1** |  |  | 74 | 13 | 124 | 97 |
| 51505725110 | Atomaton Runner / run | `api graphql` | 19 |  |  |  |
| 51505725110 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 51505725110 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 13 |  |  |  |
| 51505725110 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 51505725110 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 51505725110 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51505725110 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2202` | 2 |  |  |  |
| 51505725110 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51505725110 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51505725110 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51505725110 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 51505725110 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51505725110 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51505725110 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 51505725110 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 51505725110 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51505725110 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51505725110 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| **51505590759#1** |  |  | 143 | 31 | 141 | 133 |
| 51505590759 | Atomaton Runner / run | `run list` | 28 |  |  |  |
| 51505590759 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |  |  |
| 51505590759 | Atomaton Runner / run | `api graphql` | 21 |  |  |  |
| 51505590759 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51505590759 | Atomaton Runner / run | `pr view` | 9 |  |  |  |
| 51505590759 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 6 |  |  |  |
| 51505590759 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 5 |  |  |  |
| 51505590759 | Atomaton Runner / run | `api repos/:repo/commits/84f6c6eb53ee689a9d7b3023546208e01bf802f9/check-runs` | 4 |  |  |  |
| 51505590759 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 4 |  |  |  |
| 51505590759 | Atomaton Runner / run | `issue comment` | 3 |  |  |  |
| 51505590759 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51505590759 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 51505590759 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 51505590759 | Atomaton Runner / run | `api repos/:repo/compare/main...84f6c6eb53ee689a9d7b3023546208e01bf802f9` | 2 |  |  |  |
| 51505590759 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51505590759 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 51505590759 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51505590759 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51505590759 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 51505590759 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51505590759 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51505590759 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51505590759 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51505590759 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51506529423#1** |  |  | 0 | 0 |  |  |
| **51506546428#1** |  |  | 12 | 1 |  |  |
| 51506546428 | Atomaton Manual Comment / parse | `api graphql` | 4 |  |  |  |
| 51506546428 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51506546428 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51506546428 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51506546428 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51506546428 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |  |
| 51506546428 | Atomaton Manual Comment / parse | `pr list` | 1 |  |  |  |
| **51506543028#1** |  |  | 11 | 1 |  |  |
| 51506543028 | Atomaton Manual Comment / parse | `api graphql` | 3 |  |  |  |
| 51506543028 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 51506543028 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 51506543028 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 51506543028 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 51506543028 | Atomaton Manual Comment / parse | `issue comment` | 1 |  |  |  |
| 51506543028 | Atomaton Manual Comment / parse | `pr list` | 1 |  |  |  |
| **51505587881#1** |  |  | 119 | 25 | 179 | 162 |
| 51505587881 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |  |  |
| 51505587881 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 51505587881 | Atomaton Runner / run | `api graphql` | 15 |  |  |  |
| 51505587881 | Atomaton Runner / run | `pr view` | 12 |  |  |  |
| 51505587881 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 51505587881 | Atomaton Runner / run | `api repos/:repo/commits/4df50baae334038f5d9649dfba5c246a92762db5/check-runs` | 5 |  |  |  |
| 51505587881 | Atomaton Runner / run | `api repos/:repo/rules/branches/main` | 5 |  |  |  |
| 51505587881 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 51505587881 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 51505587881 | Atomaton Runner / run | `api repos/:repo/compare/main...4df50baae334038f5d9649dfba5c246a92762db5` | 3 |  |  |  |
| 51505587881 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 51505587881 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 51505587881 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 51505587881 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 51505587881 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 51505587881 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 51505587881 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 51505587881 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 51505587881 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 51505587881 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 51505587881 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 51505587881 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **51506751528#1** |  |  | 96 | 0 | 104 | 6 |
| 51506751528 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 89 |  |  |  |
| 51506751528 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 4 |  |  |  |
| 51506751528 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 51506751528 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
