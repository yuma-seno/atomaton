# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-23.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,716 | 0.8% | 36 | 4,724 | 6 | 7.0 |
| Last 30 days | 4,180 | 3.1% | 91 | 5,108 | 9 | 10.0 |
| Last year | 5,005 | 4% | 118 | 10,246 | 10 | 11.1 |
| All time | 5,005 | 4% | 118 | 10,246 | 10 | 11.1 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,807 |
| `failed` | 147 |
| `stopped` | 37 |
| `context_limit` | 14 |

## Last 7 days

747 sessions.

**Ran to an end without a report:** 167 of 744 sessions whose last run the core recorded as `completed` — 22.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**515,817,447 tokens** over 966 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the 944 of 966 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 287,416 | 1,190,057 | 3,909,043 | 9,592,390 | 515,817,447 |
| messages per session | 44 | 123 | 237 | 345 | 43,243 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 249 | 33.3% |
| `reviewer` | 243 | 32.5% |
| `atomaton` | 190 | 25.4% |
| `architect` | 65 | 8.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,093 | 267 | 114 | 4.4% |
| `read` | 2,943 | 97 | 4 | 3.3% |
| `grep` | 1,954 | 179 | 7 | 9.2% |
| `edit` | 728 | 17 | 0 | 2.3% |
| `check_merge_readiness` | 515 | 24 | 1 | 4.7% |
| `commit_and_push` | 447 | 39 | 1 | 8.7% |
| `create_pr` | 443 | 137 | 2 | 30.9% |
| `load_skill` | 331 | 11 | 2 | 3.3% |
| `get_issue_comments` | 269 | 11 | 1 | 4.1% |
| `get_issue` | 243 | 2 | 0 | 0.8% |
| `request_close_issue` | 228 | 2 | 0 | 0.9% |
| `get_pr` | 209 | 8 | 2 | 3.8% |
| `merge_base_into_branch` | 192 | 56 | 9 | 29.2% |
| `merge_pr` | 188 | 1 | 0 | 0.5% |
| `delegate` | 183 | 1 | 0 | 0.5% |
| `list_workflow_runs` | 178 | 6 | 0 | 3.4% |
| `get_job_log` | 172 | 10 | 1 | 5.8% |
| `get_workflow_run` | 167 | 6 | 3 | 3.6% |
| `search_issues` | 166 | 1 | 0 | 0.6% |
| `create_sub_issue` | 161 | 7 | 2 | 4.3% |
| `get_pr_diff` | 155 | 4 | 0 | 2.6% |
| `search_code` | 148 | 0 | 0 | 0% |
| `fetch` | 146 | 5 | 0 | 3.4% |
| `write` | 145 | 3 | 0 | 2.1% |
| `get_branch` | 139 | 5 | 0 | 3.6% |
| `get_check_runs` | 119 | 9 | 0 | 7.6% |
| `launch_sub_agent` | 110 | 15 | 1 | 13.6% |
| `glob` | 92 | 3 | 0 | 3.3% |
| `update_pr` | 84 | 2 | 0 | 2.4% |
| `list` | 61 | 2 | 0 | 3.3% |
| `delegate_large` | 60 | 0 | 0 | 0% |
| `delegate_readonly_large` | 56 | 0 | 0 | 0% |
| `create_root_issue` | 47 | 0 | 0 | 0% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `list_prs` | 31 | 0 | 0 | 0% |
| `reload_environment` | 27 | 5 | 0 | 18.5% |
| `sync_branch` | 22 | 7 | 0 | 31.8% |
| `get_pr_reviews` | 20 | 1 | 0 | 5% |
| `search_remote_code` | 13 | 5 | 0 | 38.5% |
| `edit_sub_issue_body` | 8 | 0 | 1 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `list_pr_review_comments` | 2 | 0 | 1 | 0% |
| `publish_draft` | 2 | 1 | 0 | 50% |
| `report_to_owner` | 1 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,218 | 69.2% |
| `edit` | 955 | 15.7% |
| `open` | 441 | 7.2% |
| `search` | 335 | 5.5% |
| `verify` | 144 | 2.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 181 | 54.7% |
| `conventions` | 131 | 39.6% |
| `invariant-shape` | 13 | 3.9% |
| `reference-repos` | 2 | 0.6% |
| `web-search` | 2 | 0.6% |
| `agent-prompt-surface` | 1 | 0.3% |
| `environment` | 1 | 0.3% |

## Last 30 days

1,839 sessions.

**Ran to an end without a report:** 488 of 1,797 sessions whose last run the core recorded as `completed` — 27.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,734,530,521 tokens** over 2,039 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 2,016 of 2,039 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 578,212 | 3,148,072 | 9,765,436 | 35,882,108 | 2,734,530,521 |
| messages per session | 78 | 222 | 340 | 598 | 186,404 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 644 | 35% |
| `engineer` | 618 | 33.6% |
| `atomaton` | 491 | 26.7% |
| `architect` | 78 | 4.2% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 34,326 | 885 | 529 | 2.6% |
| `read` | 20,438 | 237 | 19 | 1.2% |
| `grep` | 10,554 | 279 | 26 | 2.6% |
| `edit` | 5,808 | 138 | 1 | 2.4% |
| `load_skill` | 1,576 | 12 | 3 | 0.8% |
| `fetch` | 1,432 | 101 | 1 | 7.1% |
| `check_merge_readiness` | 1,338 | 34 | 1 | 2.5% |
| `get_issue_comments` | 1,271 | 12 | 3 | 0.9% |
| `get_pr` | 1,194 | 13 | 4 | 1.1% |
| `commit_and_push` | 1,193 | 93 | 2 | 7.8% |
| `get_check_runs` | 1,128 | 46 | 0 | 4.1% |
| `get_issue` | 1,078 | 3 | 2 | 0.3% |
| `create_pr` | 960 | 192 | 3 | 20% |
| `write` | 778 | 13 | 0 | 1.7% |
| `get_branch` | 686 | 9 | 0 | 1.3% |
| `get_pr_diff` | 657 | 5 | 0 | 0.8% |
| `list` | 621 | 6 | 0 | 1% |
| `glob` | 602 | 3 | 1 | 0.5% |
| `request_close_issue` | 593 | 6 | 0 | 1% |
| `merge_pr` | 516 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 470 | 1 | 0 | 0.2% |
| `search_issues` | 432 | 1 | 0 | 0.2% |
| `search_code` | 406 | 0 | 2 | 0% |
| `create_sub_issue` | 313 | 12 | 2 | 3.8% |
| `update_pr` | 303 | 22 | 0 | 7.3% |
| `merge_base_into_branch` | 276 | 64 | 9 | 23.2% |
| `list_pr_review_comments` | 248 | 0 | 1 | 0% |
| `delegate` | 243 | 3 | 0 | 1.2% |
| `launch_sub_agent` | 197 | 17 | 1 | 8.6% |
| `list_workflow_runs` | 178 | 6 | 0 | 3.4% |
| `get_job_log` | 172 | 10 | 1 | 5.8% |
| `get_workflow_run` | 167 | 6 | 3 | 3.6% |
| `list_prs` | 145 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 117 | 34 | 0 | 29.1% |
| `delegate_readonly` | 101 | 0 | 0 | 0% |
| `create_root_issue` | 94 | 1 | 0 | 1.1% |
| `delegate_large` | 94 | 3 | 0 | 3.2% |
| `delegate_readonly_large` | 81 | 0 | 0 | 0% |
| `sync_branch` | 61 | 22 | 0 | 36.1% |
| `list_issues` | 38 | 2 | 0 | 5.3% |
| `reload_environment` | 30 | 5 | 0 | 16.7% |
| `publish_draft` | 28 | 6 | 0 | 21.4% |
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
| `other` | 24,939 | 72.7% |
| `edit` | 3,873 | 11.3% |
| `search` | 2,822 | 8.2% |
| `open` | 1,550 | 4.5% |
| `verify` | 1,142 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 804 | 51% |
| `japanese` | 705 | 44.7% |
| `invariant-shape` | 28 | 1.8% |
| `web-search` | 16 | 1% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `project/conventions` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

2,158 sessions.

**Ran to an end without a report:** 548 of 2,103 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,868,624,563 tokens** over 2,446 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,421 of 2,446 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,615,800 | 11,979,849 | 73,718,100 | 3,868,624,563 |
| messages per session | 85 | 237 | 401 | 731 | 239,570 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 777 | 36% |
| `engineer` | 723 | 33.5% |
| `atomaton` | 571 | 26.5% |
| `architect` | 79 | 3.7% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,799 | 1,056 | 651 | 2.5% |
| `read` | 26,895 | 271 | 19 | 1% |
| `grep` | 15,518 | 391 | 46 | 2.5% |
| `edit` | 8,022 | 176 | 1 | 2.2% |
| `fetch` | 2,486 | 199 | 1 | 8% |
| `load_skill` | 1,675 | 21 | 3 | 1.3% |
| `get_issue_comments` | 1,632 | 12 | 13 | 0.7% |
| `check_merge_readiness` | 1,558 | 34 | 1 | 2.2% |
| `get_pr` | 1,556 | 22 | 4 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,482 | 59 | 0 | 4% |
| `get_issue` | 1,443 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,399 | 103 | 2 | 7.4% |
| `create_pr` | 1,139 | 249 | 3 | 21.9% |
| `list` | 1,011 | 11 | 0 | 1.1% |
| `write` | 981 | 15 | 0 | 1.5% |
| `glob` | 930 | 4 | 2 | 0.4% |
| `get_branch` | 899 | 9 | 0 | 1% |
| `get_pr_diff` | 799 | 8 | 0 | 1% |
| `request_close_issue` | 703 | 7 | 0 | 1% |
| `merge_pr` | 587 | 3 | 0 | 0.5% |
| `search_issues` | 564 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 560 | 1 | 0 | 0.2% |
| `search_code` | 458 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 303 | 22 | 0 | 7.3% |
| `merge_base_into_branch` | 281 | 64 | 9 | 22.8% |
| `delegate` | 272 | 3 | 0 | 1.1% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_prs` | 213 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_workflow_runs` | 178 | 6 | 0 | 3.4% |
| `get_job_log` | 172 | 10 | 1 | 5.8% |
| `get_workflow_run` | 167 | 6 | 3 | 3.6% |
| `search_remote_code` | 165 | 51 | 0 | 30.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 130 | 0 | 0 | 0% |
| `create_root_issue` | 128 | 2 | 0 | 1.6% |
| `delegate_large` | 102 | 3 | 0 | 2.9% |
| `delegate_readonly_large` | 88 | 0 | 3 | 0% |
| `sync_branch` | 77 | 29 | 0 | 37.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `reload_environment` | 31 | 5 | 0 | 16.1% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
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
| `other` | 31,691 | 74% |
| `edit` | 4,539 | 10.6% |
| `search` | 3,358 | 7.8% |
| `open` | 1,822 | 4.3% |
| `verify` | 1,389 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 804 | 42.7% |
| `japanese` | 705 | 37.4% |
| `project/conventions` | 241 | 12.8% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 28 | 1.5% |
| `web-search` | 16 | 0.8% |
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

2,281 sessions.

**Ran to an end without a report:** 548 of 2,103 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 123 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,868,624,563 tokens** over 2,446 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.6% of that prompt was served from cache**, over the 2,421 of 2,446 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 659,415 | 3,615,800 | 11,979,849 | 73,718,100 | 3,868,624,563 |
| messages per session | 79 | 234 | 400 | 731 | 240,082 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 812 | 35.6% |
| `reviewer` | 786 | 34.5% |
| `atomaton` | 595 | 26.1% |
| `architect` | 79 | 3.5% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 42,799 | 1,056 | 651 | 2.5% |
| `read` | 26,895 | 271 | 19 | 1% |
| `grep` | 15,518 | 391 | 46 | 2.5% |
| `edit` | 8,022 | 176 | 1 | 2.2% |
| `fetch` | 2,486 | 199 | 1 | 8% |
| `load_skill` | 1,675 | 21 | 3 | 1.3% |
| `get_issue_comments` | 1,632 | 12 | 13 | 0.7% |
| `check_merge_readiness` | 1,558 | 34 | 1 | 2.2% |
| `get_pr` | 1,556 | 22 | 4 | 1.4% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_check_runs` | 1,482 | 59 | 0 | 4% |
| `get_issue` | 1,443 | 17 | 7 | 1.2% |
| `commit_and_push` | 1,399 | 103 | 2 | 7.4% |
| `create_pr` | 1,139 | 249 | 3 | 21.9% |
| `list` | 1,011 | 11 | 0 | 1.1% |
| `write` | 981 | 15 | 0 | 1.5% |
| `glob` | 930 | 4 | 2 | 0.4% |
| `get_branch` | 899 | 9 | 0 | 1% |
| `get_pr_diff` | 799 | 8 | 0 | 1% |
| `request_close_issue` | 703 | 7 | 0 | 1% |
| `merge_pr` | 587 | 3 | 0 | 0.5% |
| `search_issues` | 564 | 1 | 3 | 0.2% |
| `get_pr_reviews` | 560 | 1 | 0 | 0.2% |
| `search_code` | 458 | 0 | 2 | 0% |
| `create_sub_issue` | 335 | 12 | 2 | 3.6% |
| `list_pr_review_comments` | 315 | 0 | 1 | 0% |
| `update_pr` | 303 | 22 | 0 | 7.3% |
| `merge_base_into_branch` | 281 | 64 | 9 | 22.8% |
| `delegate` | 272 | 3 | 0 | 1.1% |
| `launch_sub_agent` | 223 | 19 | 1 | 8.5% |
| `list_prs` | 213 | 0 | 4 | 0% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `list_workflow_runs` | 178 | 6 | 0 | 3.4% |
| `get_job_log` | 172 | 10 | 1 | 5.8% |
| `get_workflow_run` | 167 | 6 | 3 | 3.6% |
| `search_remote_code` | 165 | 51 | 0 | 30.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 130 | 0 | 0 | 0% |
| `create_root_issue` | 128 | 2 | 0 | 1.6% |
| `delegate_large` | 102 | 3 | 0 | 2.9% |
| `delegate_readonly_large` | 88 | 0 | 3 | 0% |
| `sync_branch` | 77 | 29 | 0 | 37.7% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `list_issues` | 55 | 2 | 0 | 3.6% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `publish_draft` | 37 | 6 | 0 | 16.2% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `reload_environment` | 31 | 5 | 0 | 16.1% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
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
| `other` | 31,691 | 74% |
| `edit` | 4,539 | 10.6% |
| `search` | 3,358 | 7.8% |
| `open` | 1,822 | 4.3% |
| `verify` | 1,389 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 804 | 42.7% |
| `japanese` | 705 | 37.4% |
| `project/conventions` | 241 | 12.8% |
| `writing/japanese` | 33 | 1.8% |
| `invariant-shape` | 28 | 1.5% |
| `web-search` | 16 | 0.8% |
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
| 2026-12-23 | `github` | 11 | 5 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-23 | `github` | 5 | 3 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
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
| **Atomaton Validate PR** | (all) | 300 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 191 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 32 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 21 |
| Atomaton Validate PR | `pr view` | 15 |
| Atomaton Validate PR | `api graphql` | 9 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 5 |
| Atomaton Validate PR | `release download` | 5 |
| Atomaton Validate PR | `workflow run` | 5 |
| Atomaton Validate PR | `run list` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/ebebb66fa90d50217804b61b1d4fa7559eb57b95/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...d5adc09b6a319701a8c4feb144de6c7b3936ff61` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...ebebb66fa90d50217804b61b1d4fa7559eb57b95` | 2 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 1 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/d5adc09b6a319701a8c4feb144de6c7b3936ff61/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/commits/f3631e89f80b4173322ce466744887ff293c62ab/check-runs` | 1 |
| Atomaton Validate PR | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...7aa093603daea54004382dcb017376a434b2d0b7` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 1 |
| **Atomaton Run Watch** | (all) | 283 |
| Atomaton Run Watch | `run list` | 85 |
| Atomaton Run Watch | `api repos/:repo/issues/:n` | 52 |
| Atomaton Run Watch | `api graphql` | 36 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/comments` | 35 |
| Atomaton Run Watch | `api rate_limit` | 26 |
| Atomaton Run Watch | `api repos/:repo/rules/branches/main` | 9 |
| Atomaton Run Watch | `pr view` | 9 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels` | 8 |
| Atomaton Run Watch | `label create` | 8 |
| Atomaton Run Watch | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/ebebb66fa90d50217804b61b1d4fa7559eb57b95/check-runs` | 2 |
| Atomaton Run Watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Run Watch | `api repos/:repo/commits/0f4c20d823f6e72cd476f7c716cdf917e693b163/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/1c4fd1242cb188ade27b6747c0382adda8ca5812/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/2390413074bc7f0978dc40e6ffa3c9c028d65c1b/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/5c95acb05cc851f734cbc3b0c3c91cdebb40a7ff/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/89ceeb2683eb4b53c93efbc1cc767b57817da0b0/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/commits/d5adc09b6a319701a8c4feb144de6c7b3936ff61/check-runs` | 1 |
| Atomaton Run Watch | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Run Watch | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 233 |
| Atomaton Manual Comment | `run list` | 71 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 63 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 36 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 20 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 9 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 7 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 7 |
| Atomaton Manual Comment | `pr view` | 7 |
| Atomaton Manual Comment | `workflow run` | 7 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Manual Comment | `issue comment` | 3 |
| **Atomaton Patrol** | (all) | 86 |
| Atomaton Patrol | `api graphql` | 66 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 9 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 6 |
| Atomaton Patrol | `api rate_limit` | 4 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 71 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 29 |
| Atomaton Sub-Issue Closed | `api graphql` | 16 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 10 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues` | 4 |
| Atomaton Sub-Issue Closed | `pr list` | 3 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2087` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2133` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2134` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2136` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2137` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2138` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2144` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2160` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2161` | 1 |
| **Atomaton PR Closed** | (all) | 16 |
| Atomaton PR Closed | `api repos/:repo/issues/:n` | 4 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/comments` | 3 |
| Atomaton PR Closed | `pr view` | 3 |
| Atomaton PR Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton PR Closed | `api repos/:repo/rules/branches/main` | 2 |
| Atomaton PR Closed | `api repos/:repo/commits/89ceeb2683eb4b53c93efbc1cc767b57817da0b0/check-runs` | 1 |
| Atomaton PR Closed | `api repos/:repo/commits/926302748da107171f76a67978ad4f3318dedb4d/check-runs` | 1 |
| **Atomaton Deploy** | (all) | 4 |
| Atomaton Deploy | `api repos/:repo/git/matching-refs/tags` | 2 |
| Atomaton Deploy | `api repos/:repo/compare/e545d69393d059e127428b1a913920b20f408174...b7d2cbf80722251220481ba99505dd2e025f12b9` | 1 |
| Atomaton Deploy | `api repos/:repo/rules/branches/main` | 1 |
| **Atomaton Deploy Entry** | (all) | 1 |
| Atomaton Deploy Entry | `workflow run` | 1 |

Total: 994 calls.

### By hour

| hour (UTC) | runs | calls | by workflow |
| --- | --- | --- | --- |
| 2026-12-23 03:00 | 74 | 8999 | Atomaton Check: 3048, Atomaton Patrol: 2, Atomaton Validate PR: 1553, Atomaton Run Watch: 254, Atomaton Entry: 2, Atomaton Runner: 3870, Atomaton Manual Comment: 239, Atomaton New Release: 2, Atomaton PR Closed: 26, Atomaton Deploy: 3, Atomaton Deploy Entry: 0 |
| 2026-12-23 04:00 | 8 | 583 | Atomaton Deploy: 3, Atomaton Validate PR: 348, Atomaton Sub-Issue Closed: 13, Atomaton Runner: 196, Atomaton New Release: 2, Atomaton Run Watch: 16, Atomaton Manual Comment: 5 |
| 2026-12-23 06:00 | 1 | 0 | Atomaton Deploy Entry: 0 |
| 2026-12-23 07:00 | 1 | 0 | Atomaton Deploy Entry: 0 |
| 2026-12-23 08:00 | 56 | 994 | Atomaton PR Closed: 16, Atomaton Deploy: 4, Atomaton Deploy Entry: 1, Atomaton Manual Comment: 233, Atomaton Patrol: 86, Atomaton Run Watch: 283, Atomaton Validate PR: 300, Atomaton Sub-Issue Closed: 71 |

### By run (latest 20)

| run | workflow / job | endpoint | calls | core.used Δ |
| --- | --- | --- | --- | --- |
| **51283328317#1** |  |  | 106 |  |
| 51283328317 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 82 |  |
| 51283328317 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 6 |  |
| 51283328317 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51283328317 | Atomaton Validate PR / validate | `run list` | 4 |  |
| 51283328317 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51283328317 | Atomaton Validate PR / validate | `pr view` | 2 |  |
| 51283328317 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51283328317 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |
| 51283328317 | Atomaton Validate PR / validate | `api repos/:repo/commits/f3631e89f80b4173322ce466744887ff293c62ab/check-runs` | 1 |  |
| 51283328317 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51283328317 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51284635418#1** |  |  | 16 |  |
| 51284635418 | Atomaton Manual Comment / parse | `run list` | 5 |  |
| 51284635418 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51284635418 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51284635418 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |
| 51284635418 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51284635418 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 1 |  |
| 51284635418 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| 51284635418 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |
| 51284635418 | Atomaton Manual Comment / parse | `pr view` | 1 |  |
| 51284635418 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |
| **51284685142#1** |  |  | 5 |  |
| 51284685142 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51284685142 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51284685142 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51284691375#1** |  |  | 5 |  |
| 51284691375 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51284691375 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51284691375 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51284998217#1** |  |  | 24 |  |
| 51284998217 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51284998217 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |
| 51284998217 | Atomaton Validate PR / validate | `api graphql` | 3 |  |
| 51284998217 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51284998217 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |
| 51284998217 | Atomaton Validate PR / validate | `api repos/:repo/commits/7aa093603daea54004382dcb017376a434b2d0b7/check-runs` | 1 |  |
| 51284998217 | Atomaton Validate PR / validate | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...7aa093603daea54004382dcb017376a434b2d0b7` | 1 |  |
| 51284998217 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51284998217 | Atomaton Validate PR / validate | `release download` | 1 |  |
| 51284998217 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51284707037#1** |  |  | 5 |  |
| 51284707037 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51284707037 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51284707037 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51284702450#1** |  |  | 5 |  |
| 51284702450 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51284702450 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51284702450 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51284685569#1** |  |  | 1 |  |
| 51284685569 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2136` | 1 |  |
| **51284695063#1** |  |  | 1 |  |
| 51284695063 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2137` | 1 |  |
| **51284700483#1** |  |  | 1 |  |
| 51284700483 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2138` | 1 |  |
| **51284705918#1** |  |  | 1 |  |
| 51284705918 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2133` | 1 |  |
| **51284712623#1** |  |  | 10 |  |
| 51284712623 | Atomaton Manual Comment / parse | `run list` | 4 |  |
| 51284712623 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51284712623 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51284712623 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51284712623 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51285258284#1** |  |  | 25 | 12 |
| 51285258284 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51285258284 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51285258284 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51285258284 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51285258284 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51285258284 | Atomaton Run Watch / watch | `api repos/:repo/commits/2390413074bc7f0978dc40e6ffa3c9c028d65c1b/check-runs` | 1 |  |
| 51285258284 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51285258284 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |
| 51285258284 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51285258284 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51285258284 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51282910291#1** |  |  | 127 |  |
| 51282910291 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 106 |  |
| 51282910291 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 7 |  |
| 51282910291 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |
| 51282910291 | Atomaton Validate PR / validate | `pr view` | 3 |  |
| 51282910291 | Atomaton Validate PR / validate | `api graphql` | 1 |  |
| 51282910291 | Atomaton Validate PR / validate | `api repos/:repo/commits/d5adc09b6a319701a8c4feb144de6c7b3936ff61/check-runs` | 1 |  |
| 51282910291 | Atomaton Validate PR / validate | `api repos/:repo/compare/b62fe4b452a5d9e1f5c3480270f44f5d987f2b6d...d5adc09b6a319701a8c4feb144de6c7b3936ff61` | 1 |  |
| 51282910291 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |
| 51282910291 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |
| 51282910291 | Atomaton Validate PR / validate | `release download` | 1 |  |
| 51282910291 | Atomaton Validate PR / validate | `workflow run` | 1 |  |
| **51286568174#1** |  |  | 25 | 5 |
| 51286568174 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51286568174 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51286568174 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51286568174 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51286568174 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51286568174 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51286568174 | Atomaton Run Watch / watch | `api repos/:repo/commits/0f4c20d823f6e72cd476f7c716cdf917e693b163/check-runs` | 1 |  |
| 51286568174 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51286568174 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51286568174 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51286568174 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51284713922#1** |  |  | 1 |  |
| 51284713922 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2087` | 1 |  |
| **51284720913#1** |  |  | 1 |  |
| 51284720913 | Atomaton Sub-Issue Closed / branch-guard | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2134` | 1 |  |
| **51286660134#1** |  |  | 25 | 17 |
| 51286660134 | Atomaton Run Watch / watch | `run list` | 8 |  |
| 51286660134 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51286660134 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 3 |  |
| 51286660134 | Atomaton Run Watch / watch | `api graphql` | 2 |  |
| 51286660134 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51286660134 | Atomaton Run Watch / watch | `api repos/:repo/actions/runs/:n` | 1 |  |
| 51286660134 | Atomaton Run Watch / watch | `api repos/:repo/commits/1c4fd1242cb188ade27b6747c0382adda8ca5812/check-runs` | 1 |  |
| 51286660134 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/labels` | 1 |  |
| 51286660134 | Atomaton Run Watch / watch | `api repos/:repo/rules/branches/main` | 1 |  |
| 51286660134 | Atomaton Run Watch / watch | `label create` | 1 |  |
| 51286660134 | Atomaton Run Watch / watch | `pr view` | 1 |  |
| **51284720280#1** |  |  | 5 |  |
| 51284720280 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 3 |  |
| 51284720280 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |
| 51284720280 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 1 |  |
| **51286752844#1** |  |  | 18 | 19 |
| 51286752844 | Atomaton Run Watch / watch | `api graphql` | 6 |  |
| 51286752844 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n` | 4 |  |
| 51286752844 | Atomaton Run Watch / watch | `run list` | 4 |  |
| 51286752844 | Atomaton Run Watch / watch | `api rate_limit` | 2 |  |
| 51286752844 | Atomaton Run Watch / watch | `api repos/:repo/issues/:n/comments` | 2 |  |
