# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-31.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,600 | 2% | 147 | 8,304 | 16 | 9.0 |
| Last 30 days | 6,567 | 3.9% | 107 | 8,304 | 10 | 9.8 |
| Last year | 7,828 | 4.6% | 122 | 10,246 | 11 | 10.7 |
| All time | 7,828 | 4.6% | 122 | 10,246 | 11 | 10.7 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 7,465 |
| `failed` | 213 |
| `context_limit` | 105 |
| `stopped` | 45 |

## Last 7 days

515 sessions.

**Ran to an end without a report:** 133 of 508 sessions whose last run the core recorded as `completed` — 26.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**593,644,158 tokens** over 444 runs that reported them, **99% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**86.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 743,819 | 2,565,669 | 13,079,386 | 16,843,382 | 593,644,158 |
| messages per session | 91 | 115 | 145 | 592 | 46,283 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 258 | 50.1% |
| `engineer` | 185 | 35.9% |
| `atomaton` | 59 | 11.5% |
| `architect` | 13 | 2.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,351 | 189 | 62 | 3.5% |
| `read` | 5,299 | 45 | 0 | 0.8% |
| `grep` | 1,940 | 106 | 0 | 5.5% |
| `load_skill` | 1,065 | 2 | 1 | 0.2% |
| `get_job_log` | 1,043 | 8 | 0 | 0.8% |
| `check_merge_readiness` | 488 | 1 | 0 | 0.2% |
| `get_issue_comments` | 474 | 4 | 0 | 0.8% |
| `get_pr` | 339 | 0 | 0 | 0% |
| `commit_and_push` | 315 | 2 | 0 | 0.6% |
| `get_issue` | 268 | 3 | 0 | 1.1% |
| `edit` | 238 | 0 | 0 | 0% |
| `get_pr_diff` | 176 | 0 | 0 | 0% |
| `get_workflow_run` | 163 | 0 | 0 | 0% |
| `create_pr` | 160 | 3 | 0 | 1.9% |
| `update_pr` | 158 | 4 | 0 | 2.5% |
| `get_check_runs` | 144 | 6 | 0 | 4.2% |
| `list_workflow_runs` | 126 | 1 | 0 | 0.8% |
| `read_public_thread` | 115 | 0 | 0 | 0% |
| `fetch` | 110 | 5 | 0 | 4.5% |
| `get_pr_reviews` | 110 | 0 | 0 | 0% |
| `search_issues` | 100 | 0 | 0 | 0% |
| `merge_base_into_branch` | 97 | 8 | 0 | 8.2% |
| `get_branch` | 89 | 0 | 0 | 0% |
| `create_sub_issue` | 82 | 3 | 0 | 3.7% |
| `merge_pr` | 82 | 2 | 0 | 2.4% |
| `request_close_issue` | 76 | 1 | 0 | 1.3% |
| `get_issue_family` | 69 | 1 | 0 | 1.4% |
| `delegate_large` | 59 | 0 | 0 | 0% |
| `glob` | 59 | 0 | 0 | 0% |
| `search_code` | 48 | 0 | 0 | 0% |
| `launch_sub_agent` | 47 | 2 | 0 | 4.3% |
| `delegate_readonly_large` | 46 | 0 | 0 | 0% |
| `write` | 44 | 0 | 0 | 0% |
| `search_public_issues` | 38 | 0 | 0 | 0% |
| `list_pr_review_comments` | 37 | 0 | 0 | 0% |
| `list_prs` | 30 | 0 | 0 | 0% |
| `delegate` | 21 | 0 | 0 | 0% |
| `delegate_readonly` | 17 | 0 | 0 | 0% |
| `list_issues` | 14 | 0 | 0 | 0% |
| `close_sub_issue` | 9 | 1 | 0 | 11.1% |
| `edit_sub_issue_body` | 9 | 0 | 0 | 0% |
| `list` | 9 | 0 | 0 | 0% |
| `publish_draft` | 5 | 0 | 0 | 0% |
| `search_remote_code` | 5 | 1 | 0 | 20% |
| `sync_branch` | 5 | 0 | 0 | 0% |
| `create_root_issue` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 3,447 | 64.4% |
| `edit` | 1,227 | 22.9% |
| `open` | 360 | 6.7% |
| `search` | 170 | 3.2% |
| `verify` | 147 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 353 | 33.1% |
| `conventions` | 256 | 24% |
| `testing` | 219 | 20.6% |
| `object-design` | 168 | 15.8% |
| `invariant-shape` | 64 | 6% |
| `reference-repos` | 3 | 0.3% |
| `atomaton-surface` | 1 | 0.1% |
| `diagram` | 1 | 0.1% |

## Last 30 days

2,364 sessions.

**Ran to an end without a report:** 616 of 2,304 sessions whose last run the core recorded as `completed` — 26.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,384,365,599 tokens** over 2,767 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.6% of that prompt was served from cache**, over the 2,742 of 2,767 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 578,094 | 2,729,799 | 9,909,951 | 35,882,108 | 3,384,365,599 |
| messages per session | 85 | 206 | 336 | 598 | 233,610 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 908 | 38.4% |
| `engineer` | 819 | 34.6% |
| `atomaton` | 531 | 22.5% |
| `architect` | 99 | 4.2% |
| `designer` | 7 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,250 | 1,106 | 555 | 2.9% |
| `read` | 25,009 | 277 | 20 | 1.1% |
| `grep` | 12,034 | 430 | 21 | 3.6% |
| `edit` | 5,099 | 113 | 1 | 2.2% |
| `load_skill` | 2,675 | 16 | 4 | 0.6% |
| `check_merge_readiness` | 2,228 | 52 | 2 | 2.3% |
| `get_issue_comments` | 1,953 | 21 | 4 | 1.1% |
| `commit_and_push` | 1,591 | 114 | 5 | 7.2% |
| `get_pr` | 1,555 | 14 | 4 | 0.9% |
| `get_issue` | 1,368 | 7 | 2 | 0.5% |
| `fetch` | 1,335 | 100 | 1 | 7.5% |
| `get_job_log` | 1,295 | 17 | 1 | 1.3% |
| `get_check_runs` | 1,203 | 51 | 0 | 4.2% |
| `create_pr` | 1,096 | 180 | 3 | 16.4% |
| `get_pr_diff` | 992 | 3 | 0 | 0.3% |
| `get_branch` | 753 | 9 | 1 | 1.2% |
| `write` | 740 | 9 | 0 | 1.2% |
| `request_close_issue` | 655 | 9 | 0 | 1.4% |
| `merge_base_into_branch` | 639 | 79 | 9 | 12.4% |
| `search_issues` | 610 | 1 | 0 | 0.2% |
| `merge_pr` | 564 | 6 | 0 | 1.1% |
| `glob` | 556 | 3 | 1 | 0.5% |
| `update_pr` | 549 | 30 | 0 | 5.5% |
| `list_workflow_runs` | 538 | 21 | 1 | 3.9% |
| `get_pr_reviews` | 524 | 1 | 0 | 0.2% |
| `list` | 460 | 3 | 0 | 0.7% |
| `get_workflow_run` | 444 | 9 | 3 | 2% |
| `search_code` | 388 | 0 | 2 | 0% |
| `create_sub_issue` | 366 | 15 | 2 | 4.1% |
| `delegate` | 315 | 3 | 0 | 1% |
| `list_pr_review_comments` | 237 | 0 | 1 | 0% |
| `launch_sub_agent` | 231 | 17 | 1 | 7.4% |
| `list_prs` | 192 | 0 | 5 | 0% |
| `delegate_large` | 183 | 3 | 0 | 1.6% |
| `delegate_readonly_large` | 142 | 0 | 0 | 0% |
| `read_public_thread` | 125 | 0 | 0 | 0% |
| `create_root_issue` | 122 | 1 | 0 | 0.8% |
| `render` | 112 | 1 | 0 | 0.9% |
| `delegate_readonly` | 96 | 0 | 0 | 0% |
| `get_issue_family` | 85 | 1 | 0 | 1.2% |
| `search_remote_code` | 78 | 19 | 0 | 24.4% |
| `sync_branch` | 71 | 21 | 0 | 29.6% |
| `list_issues` | 60 | 1 | 0 | 1.7% |
| `search_public_issues` | 39 | 0 | 0 | 0% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `publish_draft` | 33 | 6 | 0 | 18.2% |
| `edit_sub_issue_body` | 19 | 0 | 1 | 0% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `open_base_edit_pr` | 5 | 2 | 0 | 40% |
| `report_to_owner` | 3 | 0 | 0 | 0% |
| `attach_file` | 2 | 2 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 26,989 | 70.6% |
| `edit` | 5,172 | 13.5% |
| `search` | 2,806 | 7.3% |
| `open` | 2,047 | 5.4% |
| `verify` | 1,236 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,146 | 42.8% |
| `conventions` | 998 | 37.3% |
| `testing` | 219 | 8.2% |
| `object-design` | 168 | 6.3% |
| `invariant-shape` | 103 | 3.9% |
| `web-search` | 15 | 0.6% |
| `reference-repos` | 8 | 0.3% |
| `environment` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `vector-design` | 3 | 0.1% |
| `atomaton-surface` | 2 | 0.1% |
| `pipeline-setup` | 2 | 0.1% |
| `visual-design` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `diagram` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Last year

2,866 sessions.

**Ran to an end without a report:** 734 of 2,790 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,799,753,167 tokens** over 3,356 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.4% of that prompt was served from cache**, over the 3,329 of 3,356 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 646,518 | 3,142,793 | 11,546,188 | 73,718,100 | 4,799,753,167 |
| messages per session | 90 | 223 | 394 | 731 | 309,361 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 1,116 | 38.9% |
| `engineer` | 983 | 34.3% |
| `atomaton` | 659 | 23% |
| `architect` | 100 | 3.5% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 50,886 | 1,378 | 747 | 2.7% |
| `read` | 34,097 | 329 | 20 | 1% |
| `grep` | 18,524 | 564 | 46 | 3% |
| `edit` | 8,323 | 179 | 1 | 2.2% |
| `load_skill` | 3,027 | 25 | 4 | 0.8% |
| `fetch` | 2,665 | 209 | 1 | 7.8% |
| `check_merge_readiness` | 2,585 | 52 | 2 | 2% |
| `get_issue_comments` | 2,484 | 21 | 14 | 0.8% |
| `get_pr` | 2,101 | 24 | 4 | 1.1% |
| `commit_and_push` | 1,928 | 134 | 5 | 7% |
| `get_issue` | 1,902 | 22 | 7 | 1.2% |
| `get_check_runs` | 1,739 | 71 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,384 | 258 | 3 | 18.6% |
| `get_job_log` | 1,295 | 17 | 1 | 1.3% |
| `get_pr_diff` | 1,203 | 6 | 0 | 0.5% |
| `write` | 1,067 | 15 | 0 | 1.4% |
| `get_branch` | 1,061 | 9 | 1 | 0.8% |
| `list` | 1,029 | 11 | 0 | 1.1% |
| `glob` | 1,021 | 4 | 2 | 0.4% |
| `request_close_issue` | 838 | 10 | 0 | 1.2% |
| `search_issues` | 785 | 1 | 3 | 0.1% |
| `get_pr_reviews` | 702 | 1 | 0 | 0.1% |
| `merge_pr` | 697 | 6 | 0 | 0.9% |
| `merge_base_into_branch` | 654 | 81 | 9 | 12.4% |
| `update_pr` | 549 | 30 | 0 | 5.5% |
| `list_workflow_runs` | 538 | 21 | 1 | 3.9% |
| `search_code` | 517 | 0 | 2 | 0% |
| `get_workflow_run` | 444 | 9 | 3 | 2% |
| `create_sub_issue` | 413 | 15 | 2 | 3.6% |
| `list_pr_review_comments` | 355 | 0 | 1 | 0% |
| `delegate` | 352 | 3 | 0 | 0.9% |
| `list_prs` | 290 | 0 | 5 | 0% |
| `launch_sub_agent` | 272 | 19 | 1 | 7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `delegate_large` | 196 | 3 | 0 | 1.5% |
| `create_root_issue` | 173 | 2 | 0 | 1.2% |
| `search_remote_code` | 172 | 52 | 0 | 30.2% |
| `delegate_readonly_large` | 160 | 0 | 3 | 0% |
| `delegate_readonly` | 153 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `read_public_thread` | 125 | 0 | 0 | 0% |
| `sync_branch` | 94 | 30 | 0 | 31.9% |
| `get_issue_family` | 85 | 1 | 0 | 1.2% |
| `list_issues` | 83 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `publish_draft` | 43 | 6 | 0 | 14% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `search_public_issues` | 39 | 0 | 0 | 0% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 19 | 0 | 1 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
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
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 36,848 | 72.4% |
| `edit` | 6,303 | 12.4% |
| `search` | 3,665 | 7.2% |
| `open` | 2,444 | 4.8% |
| `verify` | 1,626 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,260 | 38.9% |
| `conventions` | 1,130 | 34.9% |
| `project/conventions` | 241 | 7.4% |
| `testing` | 219 | 6.8% |
| `object-design` | 168 | 5.2% |
| `invariant-shape` | 103 | 3.2% |
| `writing/japanese` | 33 | 1% |
| `web-search` | 16 | 0.5% |
| `delivery/pipeline-setup` | 10 | 0.3% |
| `research/web-search` | 10 | 0.3% |
| `reference-repos` | 8 | 0.2% |
| `engineering/environment` | 7 | 0.2% |
| `engineering/secrets-in-a-check` | 6 | 0.2% |
| `environment` | 4 | 0.1% |
| `vector-design` | 4 | 0.1% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `atomaton-surface` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `diagram` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## All time

3,109 sessions.

**Ran to an end without a report:** 734 of 2,790 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 243 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,799,753,167 tokens** over 3,356 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.4% of that prompt was served from cache**, over the 3,329 of 3,356 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 646,518 | 3,142,793 | 11,546,188 | 73,718,100 | 4,799,753,167 |
| messages per session | 83 | 216 | 376 | 731 | 310,614 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 1,171 | 37.7% |
| `engineer` | 1,140 | 36.7% |
| `atomaton` | 684 | 22% |
| `architect` | 105 | 3.4% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 50,886 | 1,378 | 747 | 2.7% |
| `read` | 34,097 | 329 | 20 | 1% |
| `grep` | 18,524 | 564 | 46 | 3% |
| `edit` | 8,323 | 179 | 1 | 2.2% |
| `load_skill` | 3,027 | 25 | 4 | 0.8% |
| `fetch` | 2,665 | 209 | 1 | 7.8% |
| `check_merge_readiness` | 2,585 | 52 | 2 | 2% |
| `get_issue_comments` | 2,484 | 21 | 14 | 0.8% |
| `get_pr` | 2,101 | 24 | 4 | 1.1% |
| `commit_and_push` | 1,928 | 134 | 5 | 7% |
| `get_issue` | 1,902 | 22 | 7 | 1.2% |
| `get_check_runs` | 1,739 | 71 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,384 | 258 | 3 | 18.6% |
| `get_job_log` | 1,295 | 17 | 1 | 1.3% |
| `get_pr_diff` | 1,203 | 6 | 0 | 0.5% |
| `write` | 1,067 | 15 | 0 | 1.4% |
| `get_branch` | 1,061 | 9 | 1 | 0.8% |
| `list` | 1,029 | 11 | 0 | 1.1% |
| `glob` | 1,021 | 4 | 2 | 0.4% |
| `request_close_issue` | 838 | 10 | 0 | 1.2% |
| `search_issues` | 785 | 1 | 3 | 0.1% |
| `get_pr_reviews` | 702 | 1 | 0 | 0.1% |
| `merge_pr` | 697 | 6 | 0 | 0.9% |
| `merge_base_into_branch` | 654 | 81 | 9 | 12.4% |
| `update_pr` | 549 | 30 | 0 | 5.5% |
| `list_workflow_runs` | 538 | 21 | 1 | 3.9% |
| `search_code` | 517 | 0 | 2 | 0% |
| `get_workflow_run` | 444 | 9 | 3 | 2% |
| `create_sub_issue` | 413 | 15 | 2 | 3.6% |
| `list_pr_review_comments` | 355 | 0 | 1 | 0% |
| `delegate` | 352 | 3 | 0 | 0.9% |
| `list_prs` | 290 | 0 | 5 | 0% |
| `launch_sub_agent` | 272 | 19 | 1 | 7% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `delegate_large` | 196 | 3 | 0 | 1.5% |
| `create_root_issue` | 173 | 2 | 0 | 1.2% |
| `search_remote_code` | 172 | 52 | 0 | 30.2% |
| `delegate_readonly_large` | 160 | 0 | 3 | 0% |
| `delegate_readonly` | 153 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `read_public_thread` | 125 | 0 | 0 | 0% |
| `sync_branch` | 94 | 30 | 0 | 31.9% |
| `get_issue_family` | 85 | 1 | 0 | 1.2% |
| `list_issues` | 83 | 2 | 0 | 2.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `publish_draft` | 43 | 6 | 0 | 14% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `search_public_issues` | 39 | 0 | 0 | 0% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `edit_sub_issue_body` | 19 | 0 | 1 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `attach_file` | 5 | 5 | 0 | 100% |
| `close_issue` | 5 | 0 | 0 | 0% |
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
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 36,848 | 72.4% |
| `edit` | 6,303 | 12.4% |
| `search` | 3,665 | 7.2% |
| `open` | 2,444 | 4.8% |
| `verify` | 1,626 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,260 | 38.9% |
| `conventions` | 1,130 | 34.9% |
| `project/conventions` | 241 | 7.4% |
| `testing` | 219 | 6.8% |
| `object-design` | 168 | 5.2% |
| `invariant-shape` | 103 | 3.2% |
| `writing/japanese` | 33 | 1% |
| `web-search` | 16 | 0.5% |
| `delivery/pipeline-setup` | 10 | 0.3% |
| `research/web-search` | 10 | 0.3% |
| `reference-repos` | 8 | 0.2% |
| `engineering/environment` | 7 | 0.2% |
| `engineering/secrets-in-a-check` | 6 | 0.2% |
| `environment` | 4 | 0.1% |
| `vector-design` | 4 | 0.1% |
| `docs/customer-doc` | 3 | 0.1% |
| `pipeline-setup` | 3 | 0.1% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `atomaton-surface` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `diagram` | 1 | 0% |
| `docs/design-doc` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-12-31 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-31 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-31 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-31 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-31 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-31 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-31 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `customer-doc`
- `explainer-video`
- `gh-actions-surface`
- `project-bootstrap`
- `secrets-in-a-check`

## GitHub API calls

### By MCP tool, all records

A `@untrusted` row is counted from a file the run's shell commands can write.

| tool | times called | API calls | per call | by endpoint |
| --- | --- | --- | --- | --- |
| `atomaton-github-mcp/check_merge_readiness` | 313 | 3137 | 10.0 | `api graphql` 563, `pr view` 349, `api repos/:repo/pulls/:n/files` 315, `api repos/:repo/issues/:n/comments` 314, `api repos/:repo/actions/runs` 313, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 313, `api repos/:repo/rules/branches/main` 75, `api repos/:repo/rules/branches/atomaton/issue-2350` 69, `api repos/:repo/rules/branches/atomaton/issue-2148` 34, `api repos/:repo/rules/branches/atomaton/issue-2146` 33, `api repos/:repo/collaborators/yuma-seno/permission` 29, `api repos/:repo/rules/branches/atomaton/issue-2475` 25, `api repos/:repo/rules/branches/atomaton/issue-2286` 17, `api repos/:repo/rules/branches/atomaton/issue-2374` 14, `api repos/:repo/rules/branches/atomaton/issue-1974` 11, `api repos/:repo/rules/branches/atomaton/issue-2381` 11, `api repos/:repo/rules/branches/atomaton/issue-2217` 10, `api repos/:repo/rules/branches/atomaton/issue-1915` 8, `api repos/:repo/commits/ace620b425254e6bcbaeb7fbc1d15e5a345fef77/check-runs` 7, `api repos/:repo/compare/atomaton/issue-2350...ace620b425254e6bcbaeb7fbc1d15e5a345fef77` 7, `api repos/:repo/commits/635e8c49966a6e794854de8297534ff255baedbd/check-runs` 6, `api repos/:repo/commits/fb80769d1fe91bfa1e796a33606f0e0e0ee0d970/check-runs` 6, `api repos/:repo/compare/atomaton/issue-2146...fb80769d1fe91bfa1e796a33606f0e0e0ee0d970` 6, `api repos/:repo/compare/atomaton/issue-2148...635e8c49966a6e794854de8297534ff255baedbd` 6, `api repos/:repo/rules/branches/atomaton/issue-2380` 6, `api repos/:repo/commits/2e3dc21268b582e6278d00d88d947b59605e7cde/check-runs` 5, `api repos/:repo/commits/99cd4d366f92c4250110aabffef4445a3725dd56/check-runs` 5, `api repos/:repo/commits/da2bd591c7d89747fbec01efe6537015060eb41b/check-runs` 5, `api repos/:repo/compare/atomaton/issue-1974...99cd4d366f92c4250110aabffef4445a3725dd56` 5, `api repos/:repo/compare/atomaton/issue-2475...2e3dc21268b582e6278d00d88d947b59605e7cde` 5, `api repos/:repo/compare/atomaton/issue-2475...da2bd591c7d89747fbec01efe6537015060eb41b` 5, `api repos/:repo/commits/1d7360cc7b80c1347c5c98bb9f941efd960630e9/check-runs` 4, `api repos/:repo/commits/33a0353dbf28f9f0072a4da63d33d7d10728ac15/check-runs` 4, `api repos/:repo/commits/416e9a175a8b8e8edb40c4d4e26e73befdbef6fb/check-runs` 4, `api repos/:repo/commits/549d02f9960f69b8decfa61eeb7d18e67e8f7704/check-runs` 4, `api repos/:repo/commits/6188e1fe3139bf1a2e96c65ad8fc38231ea250f0/check-runs` 4, `api repos/:repo/commits/6870209cd6ba0420b437da05668345423f21ca2b/check-runs` 4, `api repos/:repo/commits/943d576c3cb5c4ee67da1eef23271a130db99826/check-runs` 4, `api repos/:repo/commits/9befb04efb0fcabfc03b688e1577aa7ec14e7ca5/check-runs` 4, `api repos/:repo/commits/ae026562aed33e64f6cfbdf9a9275de51471fea4/check-runs` 4, `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` 4, `api repos/:repo/commits/c0046e1cdb4f3cb3fbe0479b70b2979bfda46478/check-runs` 4, `api repos/:repo/commits/d91aacbffb7ccd490378521ad318f5f50a6539a1/check-runs` 4, `api repos/:repo/commits/f6dac289c1845840bc2fd54f31a1b8d34e154151/check-runs` 4, `api repos/:repo/compare/atomaton/issue-2146...1d7360cc7b80c1347c5c98bb9f941efd960630e9` 4, `api repos/:repo/compare/atomaton/issue-2146...549d02f9960f69b8decfa61eeb7d18e67e8f7704` 4, `api repos/:repo/compare/atomaton/issue-2146...943d576c3cb5c4ee67da1eef23271a130db99826` 4, `api repos/:repo/compare/atomaton/issue-2148...416e9a175a8b8e8edb40c4d4e26e73befdbef6fb` 4, `api repos/:repo/compare/atomaton/issue-2148...9befb04efb0fcabfc03b688e1577aa7ec14e7ca5` 4, `api repos/:repo/compare/atomaton/issue-2148...c0046e1cdb4f3cb3fbe0479b70b2979bfda46478` 4, `api repos/:repo/compare/atomaton/issue-2286...6870209cd6ba0420b437da05668345423f21ca2b` 4, `api repos/:repo/compare/atomaton/issue-2350...6188e1fe3139bf1a2e96c65ad8fc38231ea250f0` 4, `api repos/:repo/compare/atomaton/issue-2350...ae026562aed33e64f6cfbdf9a9275de51471fea4` 4, `api repos/:repo/compare/atomaton/issue-2374...b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1` 4, `api repos/:repo/compare/atomaton/issue-2381...d91aacbffb7ccd490378521ad318f5f50a6539a1` 4, `api repos/:repo/compare/atomaton/issue-2475...33a0353dbf28f9f0072a4da63d33d7d10728ac15` 4, `api repos/:repo/compare/main...f6dac289c1845840bc2fd54f31a1b8d34e154151` 4, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 3, `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` 3, `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` 3, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 3, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 3, `api repos/:repo/commits/451438c24296970c5c977ee1180bc4b0898e6d0e/check-runs` 3, `api repos/:repo/commits/49726cff5fc8b5700062805b1f805687be150451/check-runs` 3, `api repos/:repo/commits/4addeb3f321277b9e91a604c869df4b6406f071b/check-runs` 3, `api repos/:repo/commits/59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a/check-runs` 3, `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` 3, `api repos/:repo/commits/617d15b6fe148462efe38c54529dab48a279d975/check-runs` 3, `api repos/:repo/commits/65aba0830b4232494936720c105184787fb79e05/check-runs` 3, `api repos/:repo/commits/65f27bc8e4cdccc10822858843573292c62a50b3/check-runs` 3, `api repos/:repo/commits/6ca2788eca12dcd34d3006887827aaaa3e7fed28/check-runs` 3, `api repos/:repo/commits/740f21b8e0a35ef5bd48818265d684f6bfef0868/check-runs` 3, `api repos/:repo/commits/7f0075409aba9c19797ed1297b08877b3b899765/check-runs` 3, `api repos/:repo/commits/7f5dd517ee835293cb557b10b21433a9b848267e/check-runs` 3, `api repos/:repo/commits/82280c0f063841e9c98929bc13deda2bfbf7e2a3/check-runs` 3, `api repos/:repo/commits/8344526bc099dbd4fdbe2d1a048a8a63d40e969e/check-runs` 3, `api repos/:repo/commits/9251522a10367e3782d3cd427af8958ae06e208b/check-runs` 3, `api repos/:repo/commits/a2ce0ec49083e515c363ef9f95d61c35985f826c/check-runs` 3, `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` 3, `api repos/:repo/commits/c66e2cd854152bde1569d7603d5e27909794787b/check-runs` 3, `api repos/:repo/commits/c7f29709b54de0b44616e0602a276826c7951e3f/check-runs` 3, `api repos/:repo/commits/dd15af2d1dfa3e43866b49a0e270ee30f15d5576/check-runs` 3, `api repos/:repo/commits/e645fca0aac22e5204e75ac55510bf8973601c1a/check-runs` 3, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 3, `api repos/:repo/commits/f48fc626409e5d2bb184875ab7f25a7d1bfa78af/check-runs` 3, `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` 3, `api repos/:repo/compare/atomaton/issue-1915...f48fc626409e5d2bb184875ab7f25a7d1bfa78af` 3, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 3, `api repos/:repo/compare/atomaton/issue-2146...740f21b8e0a35ef5bd48818265d684f6bfef0868` 3, `api repos/:repo/compare/atomaton/issue-2146...c66e2cd854152bde1569d7603d5e27909794787b` 3, `api repos/:repo/compare/atomaton/issue-2148...49726cff5fc8b5700062805b1f805687be150451` 3, `api repos/:repo/compare/atomaton/issue-2148...617d15b6fe148462efe38c54529dab48a279d975` 3, `api repos/:repo/compare/atomaton/issue-2148...6ca2788eca12dcd34d3006887827aaaa3e7fed28` 3, `api repos/:repo/compare/atomaton/issue-2217...7f0075409aba9c19797ed1297b08877b3b899765` 3, `api repos/:repo/compare/atomaton/issue-2286...451438c24296970c5c977ee1180bc4b0898e6d0e` 3, `api repos/:repo/compare/atomaton/issue-2286...7f5dd517ee835293cb557b10b21433a9b848267e` 3, `api repos/:repo/compare/atomaton/issue-2286...e645fca0aac22e5204e75ac55510bf8973601c1a` 3, `api repos/:repo/compare/atomaton/issue-2350...1852c54fbb3acee5df27ba79e37d25f8412367f3` 3, `api repos/:repo/compare/atomaton/issue-2350...391b0d7331661ce0a08c1c7c3ca3817342169359` 3, `api repos/:repo/compare/atomaton/issue-2350...4addeb3f321277b9e91a604c869df4b6406f071b` 3, `api repos/:repo/compare/atomaton/issue-2350...59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a` 3, `api repos/:repo/compare/atomaton/issue-2350...5b95492c1e494a74cbc3d2dca2b02824bfbb210b` 3, `api repos/:repo/compare/atomaton/issue-2350...65f27bc8e4cdccc10822858843573292c62a50b3` 3, `api repos/:repo/compare/atomaton/issue-2350...82280c0f063841e9c98929bc13deda2bfbf7e2a3` 3, `api repos/:repo/compare/atomaton/issue-2350...a2ce0ec49083e515c363ef9f95d61c35985f826c` 3, `api repos/:repo/compare/atomaton/issue-2350...c7f29709b54de0b44616e0602a276826c7951e3f` 3, `api repos/:repo/compare/atomaton/issue-2350...dd15af2d1dfa3e43866b49a0e270ee30f15d5576` 3, `api repos/:repo/compare/atomaton/issue-2374...9251522a10367e3782d3cd427af8958ae06e208b` 3, `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` 3, `api repos/:repo/compare/atomaton/issue-2380...65aba0830b4232494936720c105184787fb79e05` 3, `api repos/:repo/compare/atomaton/issue-2475...8344526bc099dbd4fdbe2d1a048a8a63d40e969e` 3, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 3, `api repos/:repo/compare/main...08983a4eddc77f81a941755850dfd0b51e9018bb` 3, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 3, `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` 3, `api repos/:repo/commits/0404447a70644bdf2d5021a82bd6ec080009ff7e/check-runs` 2, `api repos/:repo/commits/0bad95b69aab698be1add1ff0ebe49166a99b61a/check-runs` 2, `api repos/:repo/commits/0d62e4d136de2b5ec122567f27a058a85c62d449/check-runs` 2, `api repos/:repo/commits/18355397a94009c175d480d4b43cc09c3d345215/check-runs` 2, `api repos/:repo/commits/2b4ba1cb1e7d208bc9e34936b0e2478c6ca3b43b/check-runs` 2, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 2, `api repos/:repo/commits/31fc65612ead2f5b6247a24ec0a19230bcae4d00/check-runs` 2, `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` 2, `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` 2, `api repos/:repo/commits/3fa8f42bd3498fa563a6031d12f6e85bc4cf6e71/check-runs` 2, `api repos/:repo/commits/45a49b647c6d905e3e289f79f79d45093b5c3187/check-runs` 2, `api repos/:repo/commits/4a6247270632503dab230bac80cac7de8b7ee9ac/check-runs` 2, `api repos/:repo/commits/4b86029206b9074a85896dd7929f45ea35385a9f/check-runs` 2, `api repos/:repo/commits/4d8c50c9a0f7431778be17ecf1ae49efc8bc675b/check-runs` 2, `api repos/:repo/commits/6186c8a92a9a76444aab4d8fd48616260edc23de/check-runs` 2, `api repos/:repo/commits/895d4c055817c1788348b75b687d7a72869c04c8/check-runs` 2, `api repos/:repo/commits/8a171d812477d1edbe05faba88d94c103c8964ec/check-runs` 2, `api repos/:repo/commits/99334aa4ad9284f9d8f6a546e31df5264060d946/check-runs` 2, `api repos/:repo/commits/996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89/check-runs` 2, `api repos/:repo/commits/ac57294d5eab436b520cba66e4fceeffee0d9c9d/check-runs` 2, `api repos/:repo/commits/aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69/check-runs` 2, `api repos/:repo/commits/b0b65a0ab3a15616658ec4f94ff0b556ad6f1090/check-runs` 2, `api repos/:repo/commits/bab9a524463fa6a451feceed94a2ce0f35beacb0/check-runs` 2, `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` 2, `api repos/:repo/commits/c1229a5ec6dd0622cd4437ce514447d200ca9fad/check-runs` 2, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 2, `api repos/:repo/commits/ccda33044ccb2910a2457c6caf3e68fa72a51a5f/check-runs` 2, `api repos/:repo/commits/dd6f15297165f86017e568b1654262e6ff7b2392/check-runs` 2, `api repos/:repo/commits/e53d9dad01a690ee4b87f3c59dcf332e15593178/check-runs` 2, `api repos/:repo/commits/e64667b860639edf3c192fb5dd0a58ae1e1089f4/check-runs` 2, `api repos/:repo/commits/f1064336fae0de8549b755046777ba48c5c3ffc5/check-runs` 2, `api repos/:repo/commits/f3f531982a8ef09020e1d2dff9b011d5f0467e70/check-runs` 2, `api repos/:repo/commits/f6501b369a1be4158bc4fa3c114fe19b3de909b3/check-runs` 2, `api repos/:repo/commits/f6e7b40de1f361c51df00f7d9f24dbb58700b0fc/check-runs` 2, `api repos/:repo/commits/fa97ec6929313c52662270628341fcd27afbcba2/check-runs` 2, `api repos/:repo/commits/fc56e5f1baef9fd56d468397b14b9857f3e67691/check-runs` 2, `api repos/:repo/compare/atomaton/issue-1915...99334aa4ad9284f9d8f6a546e31df5264060d946` 2, `api repos/:repo/compare/atomaton/issue-1915...f1064336fae0de8549b755046777ba48c5c3ffc5` 2, `api repos/:repo/compare/atomaton/issue-1974...fa97ec6929313c52662270628341fcd27afbcba2` 2, `api repos/:repo/compare/atomaton/issue-2146...895d4c055817c1788348b75b687d7a72869c04c8` 2, `api repos/:repo/compare/atomaton/issue-2146...ac57294d5eab436b520cba66e4fceeffee0d9c9d` 2, `api repos/:repo/compare/atomaton/issue-2146...ccda33044ccb2910a2457c6caf3e68fa72a51a5f` 2, `api repos/:repo/compare/atomaton/issue-2148...f3f531982a8ef09020e1d2dff9b011d5f0467e70` 2, `api repos/:repo/compare/atomaton/issue-2217...31fc65612ead2f5b6247a24ec0a19230bcae4d00` 2, `api repos/:repo/compare/atomaton/issue-2286...4a6247270632503dab230bac80cac7de8b7ee9ac` 2, `api repos/:repo/compare/atomaton/issue-2350...18355397a94009c175d480d4b43cc09c3d345215` 2, `api repos/:repo/compare/atomaton/issue-2350...2b4ba1cb1e7d208bc9e34936b0e2478c6ca3b43b` 2, `api repos/:repo/compare/atomaton/issue-2350...3fa8f42bd3498fa563a6031d12f6e85bc4cf6e71` 2, `api repos/:repo/compare/atomaton/issue-2350...4b86029206b9074a85896dd7929f45ea35385a9f` 2, `api repos/:repo/compare/atomaton/issue-2350...4d8c50c9a0f7431778be17ecf1ae49efc8bc675b` 2, `api repos/:repo/compare/atomaton/issue-2350...c1229a5ec6dd0622cd4437ce514447d200ca9fad` 2, `api repos/:repo/compare/atomaton/issue-2350...e53d9dad01a690ee4b87f3c59dcf332e15593178` 2, `api repos/:repo/compare/atomaton/issue-2350...fc56e5f1baef9fd56d468397b14b9857f3e67691` 2, `api repos/:repo/compare/atomaton/issue-2374...dd6f15297165f86017e568b1654262e6ff7b2392` 2, `api repos/:repo/compare/atomaton/issue-2380...996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89` 2, `api repos/:repo/compare/atomaton/issue-2381...0bad95b69aab698be1add1ff0ebe49166a99b61a` 2, `api repos/:repo/compare/atomaton/issue-2381...8a171d812477d1edbe05faba88d94c103c8964ec` 2, `api repos/:repo/compare/atomaton/issue-2381...bab9a524463fa6a451feceed94a2ce0f35beacb0` 2, `api repos/:repo/compare/atomaton/issue-2475...45a49b647c6d905e3e289f79f79d45093b5c3187` 2, `api repos/:repo/compare/atomaton/issue-2475...f6501b369a1be4158bc4fa3c114fe19b3de909b3` 2, `api repos/:repo/compare/atomaton/issue-2475...f6e7b40de1f361c51df00f7d9f24dbb58700b0fc` 2, `api repos/:repo/compare/main...0404447a70644bdf2d5021a82bd6ec080009ff7e` 2, `api repos/:repo/compare/main...0d62e4d136de2b5ec122567f27a058a85c62d449` 2, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 2, `api repos/:repo/compare/main...3846ecf828f5f2eb79566e835b4c4882035b051c` 2, `api repos/:repo/compare/main...38a49189dfaf8319abd04633cc9d68e2841b982c` 2, `api repos/:repo/compare/main...6186c8a92a9a76444aab4d8fd48616260edc23de` 2, `api repos/:repo/compare/main...aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69` 2, `api repos/:repo/compare/main...b0b65a0ab3a15616658ec4f94ff0b556ad6f1090` 2, `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` 2, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 2, `api repos/:repo/compare/main...e64667b860639edf3c192fb5dd0a58ae1e1089f4` 2, `run list` 2, `api repos/:repo/commits/0131c9ab6cad46ff46bfa7d008db79d38a16db4d/check-runs` 1, `api repos/:repo/commits/0560b2e9aa7f63a6806a5325e360ec828c2f453a/check-runs` 1, `api repos/:repo/commits/061f8cbd9d7f560ec9812a5c73700db2b8ed7079/check-runs` 1, `api repos/:repo/commits/06c746ecefa8a1d471cd68a5c905d4344fc93745/check-runs` 1, `api repos/:repo/commits/09c13e6e726f013d397f65bed66ae1123ee55472/check-runs` 1, `api repos/:repo/commits/0d39f765a65daa8396d53fa9daa2a2ab049e2cbb/check-runs` 1, `api repos/:repo/commits/0f69b4ff76f26985b17169402cb58441d8b92931/check-runs` 1, `api repos/:repo/commits/13b98c5e9796a214a4878bb253f4c8c217527a0a/check-runs` 1, `api repos/:repo/commits/16005d0e09bf5749ab1d63a767d0b16db897555c/check-runs` 1, `api repos/:repo/commits/1adf26a8d2d65be253bfe804aa50144b6a4681be/check-runs` 1, `api repos/:repo/commits/26dc5b711a1c564476c81d30cef566131c17d256/check-runs` 1, `api repos/:repo/commits/2a1b08273fb386c76c45641c1a92ab979baac5ea/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2c744521231e47f7ed1cab15aa0f58675d84d513/check-runs` 1, `api repos/:repo/commits/2cdbde6a5858c4fc9cdddfcd6d7571fcd357c7d0/check-runs` 1, `api repos/:repo/commits/32a8d2d826731d53fa110320bae6b8963c31f270/check-runs` 1, `api repos/:repo/commits/33573058edec3e23a6152536e4829f24edb8a061/check-runs` 1, `api repos/:repo/commits/3aef8386971b8876ac46a72c2e05297899e57710/check-runs` 1, `api repos/:repo/commits/3cfa0355feef751093c7da13aaa930c889483513/check-runs` 1, `api repos/:repo/commits/3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6/check-runs` 1, `api repos/:repo/commits/45cb6c82bb47f1e52775bb98350f35ef05d111b8/check-runs` 1, `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` 1, `api repos/:repo/commits/494ab34f12c5ee01d4977b595c0668946290e881/check-runs` 1, `api repos/:repo/commits/4d693c1a154d971b7e6cd0383917405129d50c21/check-runs` 1, `api repos/:repo/commits/4dc655565d929931ccaeab55269c870ff786384a/check-runs` 1, `api repos/:repo/commits/4fb13ddf38a74e77a9ed05b435411f432779301c/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/5b9b25d060132aeb6c61a4dc01bf34df3ac1382c/check-runs` 1, `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` 1, `api repos/:repo/commits/60be4b059dfaa0acaac1ba38494e2e681e1be5fe/check-runs` 1, `api repos/:repo/commits/60d4e2d971c25a79c6f4387bc2c328008a380e91/check-runs` 1, `api repos/:repo/commits/687afb6eb95a890b9c8a98075af24b048f3eb8cc/check-runs` 1, `api repos/:repo/commits/69e5a3e942034ead1c8ffde02ccda3329311ba06/check-runs` 1, `api repos/:repo/commits/6c02a7616751393d885bf32afd352c1fe57d75cb/check-runs` 1, `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` 1, `api repos/:repo/commits/7c5937971679eb8cba8a369c8efd34f1d791d9e7/check-runs` 1, `api repos/:repo/commits/7d43b2facbc6b0ff563a2cdd143801ae0fac9524/check-runs` 1, `api repos/:repo/commits/82143bd5f0a555c7caec433d35b7a39f5238d3f5/check-runs` 1, `api repos/:repo/commits/8459e8f20fa4a0132c8fb342c49db989892cf014/check-runs` 1, `api repos/:repo/commits/8e5d74dbc918c45018b97a1695d65812c5e04b86/check-runs` 1, `api repos/:repo/commits/9209f920297efc6cf47269684ddbe92b362054e7/check-runs` 1, `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` 1, `api repos/:repo/commits/97f3ff9e7a74277420a05fc74b096025f5e7e45b/check-runs` 1, `api repos/:repo/commits/9bc7dd2f4a0c5ac0867bb95bdf5f919189c5ef0b/check-runs` 1, `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/a8176daba1cbfdebc4758d6f18a5b8ce4a6d8ce4/check-runs` 1, `api repos/:repo/commits/aa87d91c0b32ae90d0442218b88a153ae9ffc254/check-runs` 1, `api repos/:repo/commits/b94fee3c4dbf64cde62ccd4de52052528ba6b67d/check-runs` 1, `api repos/:repo/commits/bad521ac1a68028322ef2c943485ef21ad809dbc/check-runs` 1, `api repos/:repo/commits/bb648b28d18f5cbc00e31badc2bd49db133bd3fa/check-runs` 1, `api repos/:repo/commits/c29d5489ac84385b4f5219e47bdc99927eb883aa/check-runs` 1, `api repos/:repo/commits/ca8a9163f5a99109f6606d33148354a3e2cb9aac/check-runs` 1, `api repos/:repo/commits/cda18413c94bdbbef4952103787c84ab0c3b782f/check-runs` 1, `api repos/:repo/commits/d6d0b9dceda25f60a30f914924284ffdf8dcd9df/check-runs` 1, `api repos/:repo/commits/d861dfc89dfc7176ed7f93f03ad26ef405da034d/check-runs` 1, `api repos/:repo/commits/da53486df8e4136094a406b9c892b268ea062276/check-runs` 1, `api repos/:repo/commits/dfeab2d671adef920a1146d1646f1a3e194a0f90/check-runs` 1, `api repos/:repo/commits/e0b6b1d19f1060a427485d1c072ffb03cf773841/check-runs` 1, `api repos/:repo/commits/ebab5c4f949f60f3c93ecc59e3a2281130fe37cf/check-runs` 1, `api repos/:repo/commits/ebbc888fd2a3d5030d7294e6d219f750833dd308/check-runs` 1, `api repos/:repo/commits/f03aea9c56feb399e8b8621ff6d7a60fa139591b/check-runs` 1, `api repos/:repo/commits/f3d72e83d391eace6c1b38c386fc9ac6a43dfe04/check-runs` 1, `api repos/:repo/commits/f3ee65c57632955f76819c323a1982ffc5f8efec/check-runs` 1, `api repos/:repo/commits/f3f00909a3ae76f83da802b8d198b1b3f862bb33/check-runs` 1, `api repos/:repo/commits/f9f8f94dce328df49b51e94b2854ad4725dcf0d3/check-runs` 1, `api repos/:repo/commits/fdda9bb4cedc3656cfdedc490d1517ac047bcd92/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1915...0d39f765a65daa8396d53fa9daa2a2ab049e2cbb` 1, `api repos/:repo/compare/atomaton/issue-1974...bad521ac1a68028322ef2c943485ef21ad809dbc` 1, `api repos/:repo/compare/atomaton/issue-2146...60d4e2d971c25a79c6f4387bc2c328008a380e91` 1, `api repos/:repo/compare/atomaton/issue-2146...9bc7dd2f4a0c5ac0867bb95bdf5f919189c5ef0b` 1, `api repos/:repo/compare/atomaton/issue-2146...f9f8f94dce328df49b51e94b2854ad4725dcf0d3` 1, `api repos/:repo/compare/atomaton/issue-2148...16005d0e09bf5749ab1d63a767d0b16db897555c` 1, `api repos/:repo/compare/atomaton/issue-2148...2a1b08273fb386c76c45641c1a92ab979baac5ea` 1, `api repos/:repo/compare/atomaton/issue-2148...8e5d74dbc918c45018b97a1695d65812c5e04b86` 1, `api repos/:repo/compare/atomaton/issue-2148...ebab5c4f949f60f3c93ecc59e3a2281130fe37cf` 1, `api repos/:repo/compare/atomaton/issue-2148...ebbc888fd2a3d5030d7294e6d219f750833dd308` 1, `api repos/:repo/compare/atomaton/issue-2217...0131c9ab6cad46ff46bfa7d008db79d38a16db4d` 1, `api repos/:repo/compare/atomaton/issue-2217...32a8d2d826731d53fa110320bae6b8963c31f270` 1, `api repos/:repo/compare/atomaton/issue-2217...4d693c1a154d971b7e6cd0383917405129d50c21` 1, `api repos/:repo/compare/atomaton/issue-2217...687afb6eb95a890b9c8a98075af24b048f3eb8cc` 1, `api repos/:repo/compare/atomaton/issue-2217...a8176daba1cbfdebc4758d6f18a5b8ce4a6d8ce4` 1, `api repos/:repo/compare/atomaton/issue-2286...60be4b059dfaa0acaac1ba38494e2e681e1be5fe` 1, `api repos/:repo/compare/atomaton/issue-2286...da53486df8e4136094a406b9c892b268ea062276` 1, `api repos/:repo/compare/atomaton/issue-2350...0560b2e9aa7f63a6806a5325e360ec828c2f453a` 1, `api repos/:repo/compare/atomaton/issue-2350...13b98c5e9796a214a4878bb253f4c8c217527a0a` 1, `api repos/:repo/compare/atomaton/issue-2350...26dc5b711a1c564476c81d30cef566131c17d256` 1, `api repos/:repo/compare/atomaton/issue-2350...494ab34f12c5ee01d4977b595c0668946290e881` 1, `api repos/:repo/compare/atomaton/issue-2350...69e5a3e942034ead1c8ffde02ccda3329311ba06` 1, `api repos/:repo/compare/atomaton/issue-2350...97f3ff9e7a74277420a05fc74b096025f5e7e45b` 1, `api repos/:repo/compare/atomaton/issue-2350...d861dfc89dfc7176ed7f93f03ad26ef405da034d` 1, `api repos/:repo/compare/atomaton/issue-2350...e0b6b1d19f1060a427485d1c072ffb03cf773841` 1, `api repos/:repo/compare/atomaton/issue-2374...3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6` 1, `api repos/:repo/compare/atomaton/issue-2374...fdda9bb4cedc3656cfdedc490d1517ac047bcd92` 1, `api repos/:repo/compare/atomaton/issue-2380...3cfa0355feef751093c7da13aaa930c889483513` 1, `api repos/:repo/compare/atomaton/issue-2381...4dc655565d929931ccaeab55269c870ff786384a` 1, `api repos/:repo/compare/atomaton/issue-2475...1adf26a8d2d65be253bfe804aa50144b6a4681be` 1, `api repos/:repo/compare/atomaton/issue-2475...b94fee3c4dbf64cde62ccd4de52052528ba6b67d` 1, `api repos/:repo/compare/main...061f8cbd9d7f560ec9812a5c73700db2b8ed7079` 1, `api repos/:repo/compare/main...06c746ecefa8a1d471cd68a5c905d4344fc93745` 1, `api repos/:repo/compare/main...09c13e6e726f013d397f65bed66ae1123ee55472` 1, `api repos/:repo/compare/main...0f69b4ff76f26985b17169402cb58441d8b92931` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2c744521231e47f7ed1cab15aa0f58675d84d513` 1, `api repos/:repo/compare/main...2cdbde6a5858c4fc9cdddfcd6d7571fcd357c7d0` 1, `api repos/:repo/compare/main...33573058edec3e23a6152536e4829f24edb8a061` 1, `api repos/:repo/compare/main...3aef8386971b8876ac46a72c2e05297899e57710` 1, `api repos/:repo/compare/main...45cb6c82bb47f1e52775bb98350f35ef05d111b8` 1, `api repos/:repo/compare/main...463388edb1cfe35929c337a3bac23d755715ba47` 1, `api repos/:repo/compare/main...4fb13ddf38a74e77a9ed05b435411f432779301c` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...5b9b25d060132aeb6c61a4dc01bf34df3ac1382c` 1, `api repos/:repo/compare/main...5f47c4fea2e757c4c09fa81e111be2245be1c5eb` 1, `api repos/:repo/compare/main...6c02a7616751393d885bf32afd352c1fe57d75cb` 1, `api repos/:repo/compare/main...70c7022cf4eac1eeca450403a3fda5417f2c304e` 1, `api repos/:repo/compare/main...7c5937971679eb8cba8a369c8efd34f1d791d9e7` 1, `api repos/:repo/compare/main...7d43b2facbc6b0ff563a2cdd143801ae0fac9524` 1, `api repos/:repo/compare/main...82143bd5f0a555c7caec433d35b7a39f5238d3f5` 1, `api repos/:repo/compare/main...8459e8f20fa4a0132c8fb342c49db989892cf014` 1, `api repos/:repo/compare/main...9209f920297efc6cf47269684ddbe92b362054e7` 1, `api repos/:repo/compare/main...950f3dc2a9771519550abc32c763aa6651bab0b2` 1, `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...aa87d91c0b32ae90d0442218b88a153ae9ffc254` 1, `api repos/:repo/compare/main...bb648b28d18f5cbc00e31badc2bd49db133bd3fa` 1, `api repos/:repo/compare/main...c29d5489ac84385b4f5219e47bdc99927eb883aa` 1, `api repos/:repo/compare/main...ca8a9163f5a99109f6606d33148354a3e2cb9aac` 1, `api repos/:repo/compare/main...cda18413c94bdbbef4952103787c84ab0c3b782f` 1, `api repos/:repo/compare/main...d6d0b9dceda25f60a30f914924284ffdf8dcd9df` 1, `api repos/:repo/compare/main...dfeab2d671adef920a1146d1646f1a3e194a0f90` 1, `api repos/:repo/compare/main...f03aea9c56feb399e8b8621ff6d7a60fa139591b` 1, `api repos/:repo/compare/main...f3d72e83d391eace6c1b38c386fc9ac6a43dfe04` 1, `api repos/:repo/compare/main...f3ee65c57632955f76819c323a1982ffc5f8efec` 1, `api repos/:repo/compare/main...f3f00909a3ae76f83da802b8d198b1b3f862bb33` 1 |
| `atomaton-github-mcp/get_issue_comments` | 443 | 1952 | 4.4 | `api graphql` 1509, `issue view` 443 |
| `atomaton-github-mcp/request_close_issue` | 58 | 1888 | 32.6 | `api graphql` 928, `api repos/:repo/issues/:n/comments` 458, `api repos/:repo/issues/:n` 133, `issue comment` 96, `issue view` 58, `run list` 56, `issue close` 40, `api repos/:repo/collaborators/yuma-seno/permission` 33, `workflow run` 28, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1603` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2146` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2148` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2319` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2376` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2384` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2395` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2396` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2398` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2401` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2402` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2410` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2414` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2416` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2422` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2423` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2424` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2434` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2435` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2436` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2437` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2438` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2439` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2440` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2441` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2444` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2445` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2446` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2447` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2448` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2449` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2453` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2466` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2477` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2478` 1 |
| `atomaton-github-mcp/merge_pr` | 66 | 1698 | 25.7 | `api graphql` 476, `api repos/:repo/issues/:n/comments` 352, `api repos/:repo/issues/:n` 136, `pr view` 73, `workflow run` 71, `api repos/:repo/pulls/:n/files` 67, `api repos/:repo/actions/runs` 65, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 65, `api repos/:repo/pulls` 45, `pr merge` 45, `api repos/:repo/collaborators/yuma-seno/permission` 37, `api repos/:repo/rules/branches/main` 21, `issue comment` 20, `api repos/:repo/rules/branches/atomaton/issue-2350` 9, `api repos/:repo/rules/branches/atomaton/issue-2217` 7, `workflow view` 7, `api repos/:repo/rules/branches/atomaton/issue-2148` 6, `api repos/:repo/rules/branches/atomaton/issue-2146` 5, `api repos/:repo/rules/branches/atomaton/issue-2286` 3, `api repos/:repo/rules/branches/atomaton/issue-2374` 3, `api repos/:repo/rules/branches/atomaton/issue-2475` 3, `api repos/:repo/commits/31fc65612ead2f5b6247a24ec0a19230bcae4d00/check-runs` 2, `api repos/:repo/compare/atomaton/issue-2217...31fc65612ead2f5b6247a24ec0a19230bcae4d00` 2, `api repos/:repo/git/refs/heads/atomaton/issue-2148` 2, `api repos/:repo/git/refs/heads/atomaton/issue-2286` 2, `api repos/:repo/git/refs/heads/atomaton/issue-2397` 2, `api repos/:repo/git/refs/heads/atomaton/issue-2397-2` 2, `api repos/:repo/git/refs/heads/atomaton/issue-2438` 2, `api repos/:repo/git/refs/heads/atomaton/issue-2441` 2, `api repos/:repo/git/refs/heads/atomaton/issue-2478` 2, `api repos/:repo/rules/branches/atomaton/issue-1915` 2, `api repos/:repo/rules/branches/atomaton/issue-1974` 2, `api repos/:repo/rules/branches/atomaton/issue-2380` 2, `api repos/:repo/rules/branches/atomaton/issue-2381` 2, `api repos/:repo/commits/0131c9ab6cad46ff46bfa7d008db79d38a16db4d/check-runs` 1, `api repos/:repo/commits/0560b2e9aa7f63a6806a5325e360ec828c2f453a/check-runs` 1, `api repos/:repo/commits/061f8cbd9d7f560ec9812a5c73700db2b8ed7079/check-runs` 1, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 1, `api repos/:repo/commits/09c13e6e726f013d397f65bed66ae1123ee55472/check-runs` 1, `api repos/:repo/commits/0bad95b69aab698be1add1ff0ebe49166a99b61a/check-runs` 1, `api repos/:repo/commits/1d7360cc7b80c1347c5c98bb9f941efd960630e9/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2b4ba1cb1e7d208bc9e34936b0e2478c6ca3b43b/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 1, `api repos/:repo/commits/2e3dc21268b582e6278d00d88d947b59605e7cde/check-runs` 1, `api repos/:repo/commits/32a8d2d826731d53fa110320bae6b8963c31f270/check-runs` 1, `api repos/:repo/commits/33573058edec3e23a6152536e4829f24edb8a061/check-runs` 1, `api repos/:repo/commits/451438c24296970c5c977ee1180bc4b0898e6d0e/check-runs` 1, `api repos/:repo/commits/45a49b647c6d905e3e289f79f79d45093b5c3187/check-runs` 1, `api repos/:repo/commits/49726cff5fc8b5700062805b1f805687be150451/check-runs` 1, `api repos/:repo/commits/4d693c1a154d971b7e6cd0383917405129d50c21/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a/check-runs` 1, `api repos/:repo/commits/5b9b25d060132aeb6c61a4dc01bf34df3ac1382c/check-runs` 1, `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` 1, `api repos/:repo/commits/617d15b6fe148462efe38c54529dab48a279d975/check-runs` 1, `api repos/:repo/commits/6186c8a92a9a76444aab4d8fd48616260edc23de/check-runs` 1, `api repos/:repo/commits/65aba0830b4232494936720c105184787fb79e05/check-runs` 1, `api repos/:repo/commits/65f27bc8e4cdccc10822858843573292c62a50b3/check-runs` 1, `api repos/:repo/commits/6870209cd6ba0420b437da05668345423f21ca2b/check-runs` 1, `api repos/:repo/commits/687afb6eb95a890b9c8a98075af24b048f3eb8cc/check-runs` 1, `api repos/:repo/commits/6ca2788eca12dcd34d3006887827aaaa3e7fed28/check-runs` 1, `api repos/:repo/commits/7c5937971679eb8cba8a369c8efd34f1d791d9e7/check-runs` 1, `api repos/:repo/commits/7f0075409aba9c19797ed1297b08877b3b899765/check-runs` 1, `api repos/:repo/commits/8459e8f20fa4a0132c8fb342c49db989892cf014/check-runs` 1, `api repos/:repo/commits/9251522a10367e3782d3cd427af8958ae06e208b/check-runs` 1, `api repos/:repo/commits/943d576c3cb5c4ee67da1eef23271a130db99826/check-runs` 1, `api repos/:repo/commits/996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89/check-runs` 1, `api repos/:repo/commits/99cd4d366f92c4250110aabffef4445a3725dd56/check-runs` 1, `api repos/:repo/commits/9befb04efb0fcabfc03b688e1577aa7ec14e7ca5/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/aa87d91c0b32ae90d0442218b88a153ae9ffc254/check-runs` 1, `api repos/:repo/commits/ac57294d5eab436b520cba66e4fceeffee0d9c9d/check-runs` 1, `api repos/:repo/commits/ace620b425254e6bcbaeb7fbc1d15e5a345fef77/check-runs` 1, `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` 1, `api repos/:repo/commits/ae026562aed33e64f6cfbdf9a9275de51471fea4/check-runs` 1, `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` 1, `api repos/:repo/commits/b94fee3c4dbf64cde62ccd4de52052528ba6b67d/check-runs` 1, `api repos/:repo/commits/bb648b28d18f5cbc00e31badc2bd49db133bd3fa/check-runs` 1, `api repos/:repo/commits/c1229a5ec6dd0622cd4437ce514447d200ca9fad/check-runs` 1, `api repos/:repo/commits/c66e2cd854152bde1569d7603d5e27909794787b/check-runs` 1, `api repos/:repo/commits/c7f29709b54de0b44616e0602a276826c7951e3f/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/ca8a9163f5a99109f6606d33148354a3e2cb9aac/check-runs` 1, `api repos/:repo/commits/d861dfc89dfc7176ed7f93f03ad26ef405da034d/check-runs` 1, `api repos/:repo/commits/d91aacbffb7ccd490378521ad318f5f50a6539a1/check-runs` 1, `api repos/:repo/commits/e645fca0aac22e5204e75ac55510bf8973601c1a/check-runs` 1, `api repos/:repo/commits/ebab5c4f949f60f3c93ecc59e3a2281130fe37cf/check-runs` 1, `api repos/:repo/commits/ebbc888fd2a3d5030d7294e6d219f750833dd308/check-runs` 1, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 1, `api repos/:repo/commits/f03aea9c56feb399e8b8621ff6d7a60fa139591b/check-runs` 1, `api repos/:repo/commits/f1064336fae0de8549b755046777ba48c5c3ffc5/check-runs` 1, `api repos/:repo/commits/f3ee65c57632955f76819c323a1982ffc5f8efec/check-runs` 1, `api repos/:repo/commits/f48fc626409e5d2bb184875ab7f25a7d1bfa78af/check-runs` 1, `api repos/:repo/commits/fb80769d1fe91bfa1e796a33606f0e0e0ee0d970/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1915...f1064336fae0de8549b755046777ba48c5c3ffc5` 1, `api repos/:repo/compare/atomaton/issue-1915...f48fc626409e5d2bb184875ab7f25a7d1bfa78af` 1, `api repos/:repo/compare/atomaton/issue-1974...99cd4d366f92c4250110aabffef4445a3725dd56` 1, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 1, `api repos/:repo/compare/atomaton/issue-2146...1d7360cc7b80c1347c5c98bb9f941efd960630e9` 1, `api repos/:repo/compare/atomaton/issue-2146...943d576c3cb5c4ee67da1eef23271a130db99826` 1, `api repos/:repo/compare/atomaton/issue-2146...ac57294d5eab436b520cba66e4fceeffee0d9c9d` 1, `api repos/:repo/compare/atomaton/issue-2146...c66e2cd854152bde1569d7603d5e27909794787b` 1, `api repos/:repo/compare/atomaton/issue-2146...fb80769d1fe91bfa1e796a33606f0e0e0ee0d970` 1, `api repos/:repo/compare/atomaton/issue-2148...49726cff5fc8b5700062805b1f805687be150451` 1, `api repos/:repo/compare/atomaton/issue-2148...617d15b6fe148462efe38c54529dab48a279d975` 1, `api repos/:repo/compare/atomaton/issue-2148...6ca2788eca12dcd34d3006887827aaaa3e7fed28` 1, `api repos/:repo/compare/atomaton/issue-2148...9befb04efb0fcabfc03b688e1577aa7ec14e7ca5` 1, `api repos/:repo/compare/atomaton/issue-2148...ebab5c4f949f60f3c93ecc59e3a2281130fe37cf` 1, `api repos/:repo/compare/atomaton/issue-2148...ebbc888fd2a3d5030d7294e6d219f750833dd308` 1, `api repos/:repo/compare/atomaton/issue-2217...0131c9ab6cad46ff46bfa7d008db79d38a16db4d` 1, `api repos/:repo/compare/atomaton/issue-2217...32a8d2d826731d53fa110320bae6b8963c31f270` 1, `api repos/:repo/compare/atomaton/issue-2217...4d693c1a154d971b7e6cd0383917405129d50c21` 1, `api repos/:repo/compare/atomaton/issue-2217...687afb6eb95a890b9c8a98075af24b048f3eb8cc` 1, `api repos/:repo/compare/atomaton/issue-2217...7f0075409aba9c19797ed1297b08877b3b899765` 1, `api repos/:repo/compare/atomaton/issue-2286...451438c24296970c5c977ee1180bc4b0898e6d0e` 1, `api repos/:repo/compare/atomaton/issue-2286...6870209cd6ba0420b437da05668345423f21ca2b` 1, `api repos/:repo/compare/atomaton/issue-2286...e645fca0aac22e5204e75ac55510bf8973601c1a` 1, `api repos/:repo/compare/atomaton/issue-2350...0560b2e9aa7f63a6806a5325e360ec828c2f453a` 1, `api repos/:repo/compare/atomaton/issue-2350...2b4ba1cb1e7d208bc9e34936b0e2478c6ca3b43b` 1, `api repos/:repo/compare/atomaton/issue-2350...59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a` 1, `api repos/:repo/compare/atomaton/issue-2350...65f27bc8e4cdccc10822858843573292c62a50b3` 1, `api repos/:repo/compare/atomaton/issue-2350...ace620b425254e6bcbaeb7fbc1d15e5a345fef77` 1, `api repos/:repo/compare/atomaton/issue-2350...ae026562aed33e64f6cfbdf9a9275de51471fea4` 1, `api repos/:repo/compare/atomaton/issue-2350...c1229a5ec6dd0622cd4437ce514447d200ca9fad` 1, `api repos/:repo/compare/atomaton/issue-2350...c7f29709b54de0b44616e0602a276826c7951e3f` 1, `api repos/:repo/compare/atomaton/issue-2350...d861dfc89dfc7176ed7f93f03ad26ef405da034d` 1, `api repos/:repo/compare/atomaton/issue-2374...9251522a10367e3782d3cd427af8958ae06e208b` 1, `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` 1, `api repos/:repo/compare/atomaton/issue-2374...b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1` 1, `api repos/:repo/compare/atomaton/issue-2380...65aba0830b4232494936720c105184787fb79e05` 1, `api repos/:repo/compare/atomaton/issue-2380...996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89` 1, `api repos/:repo/compare/atomaton/issue-2381...0bad95b69aab698be1add1ff0ebe49166a99b61a` 1, `api repos/:repo/compare/atomaton/issue-2381...d91aacbffb7ccd490378521ad318f5f50a6539a1` 1, `api repos/:repo/compare/atomaton/issue-2475...2e3dc21268b582e6278d00d88d947b59605e7cde` 1, `api repos/:repo/compare/atomaton/issue-2475...45a49b647c6d905e3e289f79f79d45093b5c3187` 1, `api repos/:repo/compare/atomaton/issue-2475...b94fee3c4dbf64cde62ccd4de52052528ba6b67d` 1, `api repos/:repo/compare/main...061f8cbd9d7f560ec9812a5c73700db2b8ed7079` 1, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 1, `api repos/:repo/compare/main...09c13e6e726f013d397f65bed66ae1123ee55472` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 1, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 1, `api repos/:repo/compare/main...33573058edec3e23a6152536e4829f24edb8a061` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...5b9b25d060132aeb6c61a4dc01bf34df3ac1382c` 1, `api repos/:repo/compare/main...5f47c4fea2e757c4c09fa81e111be2245be1c5eb` 1, `api repos/:repo/compare/main...6186c8a92a9a76444aab4d8fd48616260edc23de` 1, `api repos/:repo/compare/main...7c5937971679eb8cba8a369c8efd34f1d791d9e7` 1, `api repos/:repo/compare/main...8459e8f20fa4a0132c8fb342c49db989892cf014` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...aa87d91c0b32ae90d0442218b88a153ae9ffc254` 1, `api repos/:repo/compare/main...bb648b28d18f5cbc00e31badc2bd49db133bd3fa` 1, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 1, `api repos/:repo/compare/main...ca8a9163f5a99109f6606d33148354a3e2cb9aac` 1, `api repos/:repo/compare/main...f03aea9c56feb399e8b8621ff6d7a60fa139591b` 1, `api repos/:repo/compare/main...f3ee65c57632955f76819c323a1982ffc5f8efec` 1, `api repos/:repo/git/refs/heads/atomaton/issue-1915` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2350` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2370` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2401` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2414` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2422` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2423` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2424` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2434` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2436` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2437` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2439` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2440` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2444` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2445` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2446` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2447` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2448` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2449` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2453` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2477` 1 |
| `atomaton-github-mcp/get_issue` | 237 | 1167 | 4.9 | `api graphql` 930, `issue view` 237 |
| `atomaton-github-mcp/create_pr` | 76 | 1131 | 14.9 | `api repos/:repo/issues/:n/comments` 237, `api graphql` 162, `api repos/:repo/issues/:n` 90, `api repos/:repo/pulls/:n/files` 77, `api repos/:repo/issues/comments/:n` 76, `api repos/:repo/collaborators` 75, `issue comment` 75, `pr create` 75, `run list` 75, `workflow run` 75, `api repos/:repo/pulls` 48, `api repos/:repo/actions/runs/:n/jobs` 18, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 10, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2148` 6, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2217` 6, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2146` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2475` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2262` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2479` 1 |
| `atomaton-github-mcp/get_job_log` | 830 | 830 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 830 |
| `atomaton-github-mcp/commit_and_push` | 150 | 780 | 5.2 | `pr list` 150, `api graphql` 128, `api repos/:repo/issues/:n/comments` 80, `api repos/:repo/pulls/:n/files` 76, `run list` 76, `workflow run` 76, `api repos/:repo/pulls` 47, `api repos/:repo/actions/runs/:n/jobs` 18, `api repos/:repo/git/refs` 13, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2148` 7, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2217` 7, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 7, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2146` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2475` 4, `api repos/:repo/issues/:n` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 3, `api repos/:repo/collaborators/yuma-seno/permission` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2438` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2441` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2478` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2262` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2319` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2352` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2370` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2376` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2384` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2395` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2396` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2398` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2401` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2410` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2414` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2416` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2422` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2423` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2424` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2434` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2435` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2436` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2437` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2439` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2440` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2444` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2445` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2446` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2447` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2448` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2449` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2453` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2466` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2477` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2479` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2492` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2498` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2499` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 34 | 773 | 22.7 | `api graphql` 241, `api repos/:repo/issues/:n/comments` 176, `api repos/:repo/issues/:n` 90, `issue comment` 52, `workflow run` 41, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 38, `api repos/:repo/collaborators/yuma-seno/permission` 32, `issue edit` 22, `label create` 22, `workflow view` 19, `run list` 7, `api repos/:repo/git/ref/heads/atomaton/issue-2217` 6, `api repos/:repo/git/ref/heads/atomaton/issue-2148` 4, `api repos/:repo/git/ref/heads/atomaton/issue-1974` 3, `api repos/:repo/git/ref/heads/atomaton/issue-2146` 3, `api repos/:repo/git/ref/heads/atomaton/issue-2350` 3, `api repos/:repo/git/ref/heads/atomaton/issue-2475` 3, `api repos/:repo/git/ref/heads/atomaton/issue-1915` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2286` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2374` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2055` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2262` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2380` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2381` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2479` 1 |
| `atomaton-search-mcp/search_issues` | 80 | 605 | 7.6 | `api repos/:repo/issues/:n/comments` 390, `api repos/:repo/issues` 203, `api rate_limit` 5, `api graphql` 3, `api repos/:repo/issues/:n` 3, `api repos/:repo/collaborators/yuma-seno/permission` 1 |
| `atomaton-github-mcp/create_sub_issue` | 59 | 549 | 9.3 | `api graphql` 181, `api repos/:repo/issues/:n` 66, `api repos/:repo/issues/:n/comments` 66, `api repos/:repo/collaborators` 59, `issue create` 59, `issue list` 59, `label create` 59 |
| `atomaton-github-mcp/update_pr` | 71 | 350 | 4.9 | `api repos/:repo/collaborators` 70, `api repos/:repo/issues/:n` 70, `api repos/:repo/issues/:n/comments` 70, `pr edit` 70, `pr view` 70 |
| `atomaton-github-public-mcp/read_public_thread` | 138 | 327 | 2.4 | `api repos/:repo/issues/:n` 138, `api repos/:repo/issues/:n/comments` 138, `api repos/:repo/pulls/:n/reviews` 51 |
| `atomaton-github-mcp/get_pr` | 227 | 227 | 1.0 | `pr view` 227 |
| `atomaton-github-mcp/merge_base_into_branch` | 41 | 222 | 5.4 | `api graphql` 70, `pr list` 27, `api repos/:repo/pulls` 24, `pr view` 17, `api repos/:repo/issues/:n/comments` 14, `api repos/:repo/pulls/:n/files` 13, `run list` 13, `workflow run` 13, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 12, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 6, `api repos/:repo/actions/runs/:n/jobs` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2 |
| `atomaton-github-mcp/get_workflow_run` | 89 | 178 | 2.0 | `api repos/:repo/actions/runs/:n` 89, `api repos/:repo/actions/runs/:n/jobs` 89 |
| `atomaton-github-mcp/get_pr_diff` | 148 | 148 | 1.0 | `api repos/:repo/pulls/:n` 148 |
| `atomaton-github-mcp/get_pr_reviews` | 111 | 111 | 1.0 | `pr view` 111 |
| `atomaton-github-mcp/get_check_runs` | 90 | 90 | 1.0 | `api repos/:repo/commits/atomaton/issue-2352/check-runs` 4, `api repos/:repo/commits/atomaton/issue-2350/check-runs` 3, `api repos/:repo/commits/atomaton/issue-2370/check-runs` 3, `api repos/:repo/commits/atomaton/issue-2434/check-runs` 3, `api repos/:repo/commits/atomaton/issue-2435/check-runs` 3, `api repos/:repo/commits/atomaton/issue-2377/check-runs` 2, `api repos/:repo/commits/atomaton/issue-2381/check-runs` 2, `api repos/:repo/commits/atomaton/issue-2397-2/check-runs` 2, `api repos/:repo/commits/d861dfc89dfc7176ed7f93f03ad26ef405da034d/check-runs` 2, `api repos/:repo/commits/:n/check-runs` 1, `api repos/:repo/commits/0131c9ab6/check-runs` 1, `api repos/:repo/commits/110e97272/check-runs` 1, `api repos/:repo/commits/13b98c5/check-runs` 1, `api repos/:repo/commits/1696ef4f96d8c0160d11e5273c2ca692b0633e26/check-runs` 1, `api repos/:repo/commits/1a857c4d2d9beac12d623f28d543935727d63a53/check-runs` 1, `api repos/:repo/commits/1d7360cc7/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/31fc65612/check-runs` 1, `api repos/:repo/commits/32a8d2d82/check-runs` 1, `api repos/:repo/commits/32dc7fb27/check-runs` 1, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 1, `api repos/:repo/commits/45a49b6479/check-runs` 1, `api repos/:repo/commits/45a49b647c6d905e3e289f79f79d45093b5c3187/check-runs` 1, `api repos/:repo/commits/463a803581d5be6ef6ed9ec64b15b7d3d391a034/check-runs` 1, `api repos/:repo/commits/4d693c1a1/check-runs` 1, `api repos/:repo/commits/59f5d430d/check-runs` 1, `api repos/:repo/commits/5b95492/check-runs` 1, `api repos/:repo/commits/6188e1fe/check-runs` 1, `api repos/:repo/commits/65f27bc8e/check-runs` 1, `api repos/:repo/commits/68544b7a1/check-runs` 1, `api repos/:repo/commits/687afb6e/check-runs` 1, `api repos/:repo/commits/7f0075409/check-runs` 1, `api repos/:repo/commits/924287adb/check-runs` 1, `api repos/:repo/commits/99cd4d366/check-runs` 1, `api repos/:repo/commits/99cd4d366f92c4250110aabffef4445a3725dd56/check-runs` 1, `api repos/:repo/commits/9befb04efb0fcabfc03b688e1577aa7ec14e7ca5/check-runs` 1, `api repos/:repo/commits/9ff75e906d735ae5722336c5f16c6eef6b03fa52/check-runs` 1, `api repos/:repo/commits/aa87d91c0b32ae90d0442218b88a153ae9ffc254/check-runs` 1, `api repos/:repo/commits/af5cb668329237a66393c581151ac5bd7215be71/check-runs` 1, `api repos/:repo/commits/atomaton/issue-1974/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2217/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2320/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2345/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2375/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2382/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2383/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2396/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2397/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2401/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2410/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2422/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2436/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2437/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2438/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2439/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2440/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2441/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2444/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2453/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2475/check-runs` 1, `api repos/:repo/commits/atomaton/update-v0.45.53/check-runs` 1, `api repos/:repo/commits/c66e2cd850/check-runs` 1, `api repos/:repo/commits/c66e2cd854152bde1569d7603d5e27909794787b/check-runs` 1, `api repos/:repo/commits/c77eb54fd/check-runs` 1, `api repos/:repo/commits/c7f29709b/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/da2bd591c7d89747fbec01efe6537015060eb41b/check-runs` 1, `api repos/:repo/commits/df5e9f2df51815fa12ec14d2b24186e07e4324ff/check-runs` 1, `api repos/:repo/commits/e382388d0095796dad5ee0c46b43e867b376d7fe/check-runs` 1, `api repos/:repo/commits/e44aa3cab71e1cb31b2b26d580c906168d4cbb87/check-runs` 1, `api repos/:repo/commits/e645fca0a/check-runs` 1, `api repos/:repo/commits/ebe3e343/check-runs` 1, `api repos/:repo/commits/ee514c09ac4ab723deddefa636085742d0211251/check-runs` 1, `api repos/:repo/commits/HEAD/check-runs` 1, `api repos/:repo/commits/refs/pull/:n/head/check-runs` 1 |
| `atomaton-github-public-mcp/search_public_issues` | 45 | 90 | 2.0 | `api rate_limit` 45, `api search/issues` 45 |
| `atomaton-github-mcp/list_workflow_runs` | 67 | 67 | 1.0 | `api repos/:repo/actions/runs` 41, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 19, `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` 4, `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` 3 |
| `atomaton-github-mcp/edit_sub_issue_body` | 8 | 64 | 8.0 | `api graphql` 16, `api repos/:repo/issues/:n` 16, `api repos/:repo/issues/:n/comments` 16, `api repos/:repo/collaborators` 8, `issue edit` 8 |
| `atomaton-github-mcp/get_branch` | 61 | 61 | 1.0 | `api repos/:repo/branches/atomaton/issue-2350` 6, `api repos/:repo/branches/atomaton/issue-2478` 6, `api repos/:repo/branches/atomaton/issue-1974` 3, `api repos/:repo/branches/atomaton/issue-2055` 3, `api repos/:repo/branches/atomaton/issue-2146` 3, `api repos/:repo/branches/atomaton/issue-2435` 3, `api repos/:repo/branches/atomaton/issue-2477` 3, `api repos/:repo/branches/atomaton/issue-2148` 2, `api repos/:repo/branches/atomaton/issue-2286` 2, `api repos/:repo/branches/atomaton/issue-2320` 2, `api repos/:repo/branches/atomaton/issue-2372` 2, `api repos/:repo/branches/atomaton/issue-2380` 2, `api repos/:repo/branches/atomaton/issue-2397` 2, `api repos/:repo/branches/atomaton/issue-2410` 2, `api repos/:repo/branches/atomaton/issue-2475` 2, `api repos/:repo/branches/main` 2, `api repos/:repo/branches/atomaton/issue-1915` 1, `api repos/:repo/branches/atomaton/issue-2217` 1, `api repos/:repo/branches/atomaton/issue-2332` 1, `api repos/:repo/branches/atomaton/issue-2374` 1, `api repos/:repo/branches/atomaton/issue-2375` 1, `api repos/:repo/branches/atomaton/issue-2422` 1, `api repos/:repo/branches/atomaton/issue-2424` 1, `api repos/:repo/branches/atomaton/issue-2434` 1, `api repos/:repo/branches/atomaton/issue-2436` 1, `api repos/:repo/branches/atomaton/issue-2438` 1, `api repos/:repo/branches/atomaton/issue-2439` 1, `api repos/:repo/branches/atomaton/issue-2440` 1, `api repos/:repo/branches/atomaton/issue-2441` 1, `api repos/:repo/branches/atomaton/issue-2453` 1, `api repos/:repo/branches/atomaton/update-v0.45.53` 1, `api repos/:repo/branches/feat/shipped-models-antigravity` 1 |
| `atomaton-github-mcp/create_root_issue` | 2 | 35 | 17.5 | `api repos/:repo/issues/:n/comments` 11, `api graphql` 9, `api repos/:repo/issues/:n` 5, `issue list` 3, `api repos/:repo/collaborators` 2, `issue create` 2, `workflow run` 2, `api repos/:repo/collaborators/yuma-seno/permission` 1 |
| `atomaton-github-mcp/close_sub_issue` | 4 | 32 | 8.0 | `api graphql` 8, `api repos/:repo/issues/:n` 8, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/collaborators` 4, `issue close` 4 |
| `atomaton-github-mcp/list_prs` | 13 | 20 | 1.5 | `pr list` 13, `api graphql` 7 |
| `atomaton-github-mcp/list_pr_review_comments` | 16 | 16 | 1.0 | `api repos/:repo/pulls/:n/comments` 16 |
| `atomaton-github-mcp/search_remote_code` | 1 | 9 | 9.0 | `api rate_limit` 5, `search code` 4 |
| `atomaton-github-mcp/open_base_edit_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/pulls/:n/files` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_issues` | 3 | 4 | 1.3 | `issue list` 3, `api graphql` 1 |
| `atomaton-files-mcp/read` | 4610 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 4552 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 1507 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 1207 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 1162 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 128 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit@untrusted` | 94 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 86 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 77 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 64 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 39 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 39 | 0 | 0.0 |  |
| `atomaton-files-mcp/list@untrusted` | 38 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 35 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly_large` | 30 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 24 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 16 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 14 | 0 | 0.0 |  |
| `atomaton-files-mcp/write@untrusted` | 6 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 5 | 0 | 0.0 |  |
| `atomaton-github-mcp/sync_branch` | 5 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 4 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Manual Comment** | (all) | 666 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 174 |
| Atomaton Manual Comment | `api graphql` | 152 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 93 |
| Atomaton Manual Comment | `run list` | 72 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 36 |
| Atomaton Manual Comment | `api repos/:repo/issues` | 26 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 16 |
| Atomaton Manual Comment | `label create` | 13 |
| Atomaton Manual Comment | `api repos/:repo/collaborators` | 12 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n` | 11 |
| Atomaton Manual Comment | `issue create` | 8 |
| Atomaton Manual Comment | `issue list` | 8 |
| Atomaton Manual Comment | `api rate_limit` | 7 |
| Atomaton Manual Comment | `workflow run` | 5 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels` | 4 |
| Atomaton Manual Comment | `pr list` | 4 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 3 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2217` | 2 |
| Atomaton Manual Comment | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2262` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n` | 2 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Manual Comment | `issue comment` | 2 |
| Atomaton Manual Comment | `issue edit` | 2 |
| Atomaton Manual Comment | `issue view` | 2 |
| Atomaton Manual Comment | `api https://raw.githubusercontent.com/yuma-seno/atomaton/business-docs/diagrams/:n/plan.png` | 1 |
| Atomaton Manual Comment | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Manual Comment | `api repos/:repo/git/ref/heads/atomaton/issue-2262` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/comments` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/reviews` | 1 |
| Atomaton Manual Comment | `pr create` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| **Atomaton Runner** | (all) | 470 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 153 |
| Atomaton Runner | `api graphql` | 143 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 58 |
| Atomaton Runner | `run list` | 27 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 13 |
| Atomaton Runner | `api repos/:repo/pulls` | 8 |
| Atomaton Runner | `api rate_limit` | 7 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 6 |
| Atomaton Runner | `api repos/:repo/collaborators` | 6 |
| Atomaton Runner | `issue view` | 6 |
| Atomaton Runner | `pr list` | 6 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2262` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2479` | 3 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Runner | `issue comment` | 3 |
| Atomaton Runner | `pr create` | 3 |
| Atomaton Runner | `workflow run` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2475` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2492` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2498` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2499` | 2 |
| Atomaton Runner | `api repos/:repo/git/refs` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Runner | `label create` | 2 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Runner | `api search/issues` | 1 |
| **Atomaton Patrol** | (all) | 401 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 152 |
| Atomaton Patrol | `api graphql` | 118 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 39 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 26 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 25 |
| Atomaton Patrol | `api rate_limit` | 9 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 4 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `pr view` | 3 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/2fce42d1d8c9a66be0cd8ca4f4508f64be689d23/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/539bf24ad3c2568da69862ecac7f8198dde3178a/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2479` | 1 |
| Atomaton Patrol | `label create` | 1 |
| **Atomaton Entry** | (all) | 247 |
| Atomaton Entry | `api graphql` | 73 |
| Atomaton Entry | `api repos/:repo/issues/:n/comments` | 64 |
| Atomaton Entry | `api repos/:repo/issues/:n` | 42 |
| Atomaton Entry | `run list` | 24 |
| Atomaton Entry | `api rate_limit` | 9 |
| Atomaton Entry | `issue view` | 8 |
| Atomaton Entry | `api repos/:repo/issues/comments/:n` | 4 |
| Atomaton Entry | `search code` | 4 |
| Atomaton Entry | `api repos/:repo/actions/runs/:n` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators` | 2 |
| Atomaton Entry | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Entry | `api repos/:repo/issues` | 2 |
| Atomaton Entry | `api repos/:repo/issues/:n/labels` | 2 |
| Atomaton Entry | `label create` | 2 |
| Atomaton Entry | `pr list` | 2 |
| Atomaton Entry | `workflow run` | 2 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2496` | 1 |
| Atomaton Entry | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2508` | 1 |
| Atomaton Entry | `pr view` | 1 |
| **Atomaton Validate PR** | (all) | 211 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 32 |
| Atomaton Validate PR | `api graphql` | 24 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 23 |
| Atomaton Validate PR | `pr view` | 22 |
| Atomaton Validate PR | `run list` | 16 |
| Atomaton Validate PR | `api repos/:repo/commits/2fce42d1d8c9a66be0cd8ca4f4508f64be689d23/check-runs` | 9 |
| Atomaton Validate PR | `api repos/:repo/compare/47d2007510a5ad08031d502a055300140d560be9...2fce42d1d8c9a66be0cd8ca4f4508f64be689d23` | 8 |
| Atomaton Validate PR | `workflow run` | 8 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 7 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/6d1f183686bc1c702fb310a76a575e90c1b67fe8/check-runs` | 6 |
| Atomaton Validate PR | `workflow view` | 6 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 5 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2479` | 5 |
| Atomaton Validate PR | `issue comment` | 5 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/main` | 4 |
| Atomaton Validate PR | `release download` | 4 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 3 |
| Atomaton Validate PR | `api repos/:repo/commits/dcd39bb5055e0da66f8ce67fb2e92d593f853842/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/f19179524bc7705109372748ec0e0b405c7ae031/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/comments/:n` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2262` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| **Atomaton Sub-Issue Closed** | (all) | 92 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/comments` | 38 |
| Atomaton Sub-Issue Closed | `api graphql` | 32 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n` | 8 |
| Atomaton Sub-Issue Closed | `pr list` | 8 |
| Atomaton Sub-Issue Closed | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Sub-Issue Closed | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` | 1 |
| Atomaton Sub-Issue Closed | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |
| Atomaton Sub-Issue Closed | `issue comment` | 1 |
| **Atomaton Check** | (all) | 67 |
| Atomaton Check | `api graphql` | 15 |
| Atomaton Check | `api repos/:repo/issues/:n` | 15 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 15 |
| Atomaton Check | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 3 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 3 |
| Atomaton Check | `pr view` | 3 |
| Atomaton Check | `run list` | 3 |
| Atomaton Check | `workflow run` | 3 |
| Atomaton Check | `api repos/:repo/commits/2fce42d1d8c9a66be0cd8ca4f4508f64be689d23/check-runs` | 2 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Check | `api repos/:repo/commits/6d1f183686bc1c702fb310a76a575e90c1b67fe8/check-runs` | 1 |

Total: 2154 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-31 03:00 | 11 | 1557 | 393 | Atomaton Deploy: 3, Atomaton Runner: 813, Atomaton Patrol: 699, Atomaton Validate PR: 32, Atomaton Check: 8, Atomaton New Release: 2 |
| 2026-12-31 04:00 | 11 | 1446 | 349 | Atomaton Patrol: 690, Atomaton New Release: 2, Atomaton Validate PR: 33, Atomaton Check: 0, Atomaton Runner: 721 |
| 2026-12-31 05:00 | 21 | 1507 | 358 | Atomaton Validate PR: 203, Atomaton Patrol: 676, Atomaton Check: 27, Atomaton Runner: 589, Atomaton Deploy: 10, Atomaton New Release: 2 |
| 2026-12-31 06:00 | 18 | 1580 | 352 | Atomaton Runner: 783, Atomaton Check: 46, Atomaton Patrol: 649, Atomaton Validate PR: 58, Atomaton PR Closed: 13, Atomaton Manual Comment: 3, Atomaton Deploy: 4, Atomaton Deploy Entry: 1, Atomaton Update: 19, Atomaton New Release: 4 |
| 2026-12-31 07:00 | 17 | 2011 | 491 | Atomaton Patrol: 754, Atomaton Validate PR: 103, Atomaton Manual Comment: 666, Atomaton Sub-Issue Closed: 92, Atomaton Runner: 218, Atomaton Check: 26, Atomaton New Release: 2, Atomaton Entry: 150 |
| 2026-12-31 08:00 | 13 | 540 | 81 | Atomaton Validate PR: 108, Atomaton Entry: 97, Atomaton Patrol: 42, Atomaton Check: 41, Atomaton Runner: 252 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-31 03:00 | 4817 / 5000 | 4842 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-31 04:00 | 4913 / 5000 | 4903 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-31 05:00 | 4782 / 5000 | 4806 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-31 06:00 | 4746 / 5000 | 4770 / 5000 | 30 / 30 | 10 / 10 | 4980 / 5000 | 4905 / 5000 |
| 2026-12-31 07:00 | 4841 / 5000 | 4766 / 5000 | 30 / 30 | 9 / 10 | unknown | unknown |
| 2026-12-31 08:00 | 4655 / 5000 | 4713 / 5000 | 29 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **52924950282#1** |  |  | 164 | 32 | 85 | 52 |
| 52924950282 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 52924950282 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 52924950282 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 52924950282 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52924950282 | Atomaton Manual Comment / parse | `api graphql` | 1 |  |  |  |
| 52924950282 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 52924950282 | Atomaton Manual Comment / run | `api graphql` | 46 |  |  |  |
| 52924950282 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 32 |  |  |  |
| 52924950282 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 52924950282 | Atomaton Manual Comment / run | `run list` | 17 |  |  |  |
| 52924950282 | Atomaton Manual Comment / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 52924950282 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 5 |  |  |  |
| 52924950282 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 4 |  |  |  |
| 52924950282 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 52924950282 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 52924950282 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2217` | 2 |  |  |  |
| 52924950282 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 52924950282 | Atomaton Manual Comment / run | `pr list` | 2 |  |  |  |
| 52924950282 | Atomaton Manual Comment / run | `api https://raw.githubusercontent.com/yuma-seno/atomaton/business-docs/diagrams/:n/plan.png` | 1 |  |  |  |
| 52924950282 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 52924950282 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 52924950282 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 52924950282 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 52924950282 | Atomaton Manual Comment / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 52924950282 | Atomaton Manual Comment / run | `issue comment` | 1 |  |  |  |
| 52924950282 | Atomaton Manual Comment / run | `label create` | 1 |  |  |  |
| 52924950282 | Atomaton Manual Comment / run | `pr create` | 1 |  |  |  |
| 52924950282 | Atomaton Manual Comment / run | `workflow run` | 1 |  |  |  |
| **52925115781#1** |  |  | 68 | 8 |  |  |
| 52925115781 | Atomaton Validate PR / machinery | `api repos/:repo/compare/47d2007510a5ad08031d502a055300140d560be9...2fce42d1d8c9a66be0cd8ca4f4508f64be689d23` | 1 |  |  |  |
| 52925115781 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 52925115781 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 12 |  |  |  |
| 52925115781 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 12 |  |  |  |
| 52925115781 | Atomaton Validate PR / validate | `api graphql` | 9 |  |  |  |
| 52925115781 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 52925115781 | Atomaton Validate PR / validate | `pr view` | 5 |  |  |  |
| 52925115781 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 3 |  |  |  |
| 52925115781 | Atomaton Validate PR / validate | `api repos/:repo/commits/2fce42d1d8c9a66be0cd8ca4f4508f64be689d23/check-runs` | 3 |  |  |  |
| 52925115781 | Atomaton Validate PR / validate | `issue comment` | 3 |  |  |  |
| 52925115781 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2479` | 2 |  |  |  |
| 52925115781 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52925115781 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52925115781 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52925115781 | Atomaton Validate PR / validate | `api repos/:repo/compare/47d2007510a5ad08031d502a055300140d560be9...2fce42d1d8c9a66be0cd8ca4f4508f64be689d23` | 1 |  |  |  |
| 52925115781 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 52925115781 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 52925115781 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 52925115781 | Atomaton Validate PR / validate | `label create` | 1 |  |  |  |
| 52925115781 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **52925562260#1** |  |  | 150 | 26 | 61 | 40 |
| 52925562260 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52925562260 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52925562260 | Atomaton Entry / run | `api graphql` | 47 |  |  |  |
| 52925562260 | Atomaton Entry / run | `api repos/:repo/issues/:n/comments` | 38 |  |  |  |
| 52925562260 | Atomaton Entry / run | `api repos/:repo/issues/:n` | 20 |  |  |  |
| 52925562260 | Atomaton Entry / run | `run list` | 12 |  |  |  |
| 52925562260 | Atomaton Entry / run | `api rate_limit` | 7 |  |  |  |
| 52925562260 | Atomaton Entry / run | `issue view` | 7 |  |  |  |
| 52925562260 | Atomaton Entry / run | `search code` | 4 |  |  |  |
| 52925562260 | Atomaton Entry / run | `api repos/:repo/issues` | 2 |  |  |  |
| 52925562260 | Atomaton Entry / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 52925562260 | Atomaton Entry / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52925562260 | Atomaton Entry / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52925562260 | Atomaton Entry / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2496` | 1 |  |  |  |
| 52925562260 | Atomaton Entry / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 52925562260 | Atomaton Entry / run | `label create` | 1 |  |  |  |
| 52925562260 | Atomaton Entry / run | `pr list` | 1 |  |  |  |
| 52925562260 | Atomaton Entry / run | `pr view` | 1 |  |  |  |
| 52925562260 | Atomaton Entry / run | `workflow run` | 1 |  |  |  |
| **52925494237#1** |  |  | 53 | 17 |  |  |
| 52925494237 | Atomaton Manual Comment / parse | `api graphql` | 14 |  |  |  |
| 52925494237 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 13 |  |  |  |
| 52925494237 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 12 |  |  |  |
| 52925494237 | Atomaton Manual Comment / parse | `run list` | 5 |  |  |  |
| 52925494237 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 4 |  |  |  |
| 52925494237 | Atomaton Manual Comment / parse | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52925494237 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 52925494237 | Atomaton Manual Comment / parse | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 52925494237 | Atomaton Manual Comment / parse | `pr view` | 1 |  |  |  |
| 52925494237 | Atomaton Manual Comment / parse | `workflow run` | 1 |  |  |  |
| **52925577531#1** |  |  | 14 | 1 |  |  |
| 52925577531 | Atomaton Validate PR / machinery | `api repos/:repo/compare/47d2007510a5ad08031d502a055300140d560be9...2fce42d1d8c9a66be0cd8ca4f4508f64be689d23` | 1 |  |  |  |
| 52925577531 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 52925577531 | Atomaton Validate PR / validate | `api repos/:repo/commits/2fce42d1d8c9a66be0cd8ca4f4508f64be689d23/check-runs` | 2 |  |  |  |
| 52925577531 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 52925577531 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52925577531 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52925577531 | Atomaton Validate PR / validate | `api repos/:repo/compare/47d2007510a5ad08031d502a055300140d560be9...2fce42d1d8c9a66be0cd8ca4f4508f64be689d23` | 1 |  |  |  |
| 52925577531 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2479` | 1 |  |  |  |
| 52925577531 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 52925577531 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 52925577531 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 52925577531 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **52925820060#1** |  |  | 26 | 0 |  |  |
| 52925820060 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 52925820060 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 52925820060 | Atomaton Check / signal-validation | `api graphql` | 7 |  |  |  |
| 52925820060 | Atomaton Check / signal-validation | `api repos/:repo/issues/:n` | 6 |  |  |  |
| 52925820060 | Atomaton Check / signal-validation | `api repos/:repo/issues/:n/comments` | 5 |  |  |  |
| 52925820060 | Atomaton Check / signal-validation | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52925820060 | Atomaton Check / signal-validation | `api repos/:repo/commits/2fce42d1d8c9a66be0cd8ca4f4508f64be689d23/check-runs` | 1 |  |  |  |
| 52925820060 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 52925820060 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 52925820060 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 52925820060 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **52925988296#1** |  |  | 258 | 32 | 76 | 71 |
| 52925988296 | Atomaton Manual Comment / parse | `run list` | 4 |  |  |  |
| 52925988296 | Atomaton Manual Comment / parse | `api repos/:repo/collaborators/yuma-seno/permission` | 3 |  |  |  |
| 52925988296 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n/comments` | 3 |  |  |  |
| 52925988296 | Atomaton Manual Comment / parse | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52925988296 | Atomaton Manual Comment / parse | `api graphql` | 1 |  |  |  |
| 52925988296 | Atomaton Manual Comment / parse | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 52925988296 | Atomaton Manual Comment / run | `api graphql` | 65 |  |  |  |
| 52925988296 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/comments` | 58 |  |  |  |
| 52925988296 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n` | 38 |  |  |  |
| 52925988296 | Atomaton Manual Comment / run | `run list` | 18 |  |  |  |
| 52925988296 | Atomaton Manual Comment / run | `label create` | 10 |  |  |  |
| 52925988296 | Atomaton Manual Comment / run | `api repos/:repo/collaborators` | 9 |  |  |  |
| 52925988296 | Atomaton Manual Comment / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 52925988296 | Atomaton Manual Comment / run | `issue create` | 8 |  |  |  |
| 52925988296 | Atomaton Manual Comment / run | `issue list` | 8 |  |  |  |
| 52925988296 | Atomaton Manual Comment / run | `api repos/:repo/actions/runs/:n` | 4 |  |  |  |
| 52925988296 | Atomaton Manual Comment / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 52925988296 | Atomaton Manual Comment / run | `workflow run` | 3 |  |  |  |
| 52925988296 | Atomaton Manual Comment / run | `api rate_limit` | 2 |  |  |  |
| 52925988296 | Atomaton Manual Comment / run | `issue edit` | 2 |  |  |  |
| 52925988296 | Atomaton Manual Comment / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2262` | 1 |  |  |  |
| 52925988296 | Atomaton Manual Comment / run | `api repos/:repo/git/ref/heads/atomaton/issue-2262` | 1 |  |  |  |
| 52925988296 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 52925988296 | Atomaton Manual Comment / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 52925988296 | Atomaton Manual Comment / run | `issue comment` | 1 |  |  |  |
| 52925988296 | Atomaton Manual Comment / run | `issue view` | 1 |  |  |  |
| 52925988296 | Atomaton Manual Comment / run | `pr list` | 1 |  |  |  |
| **52926085505#1** |  |  | 8 | 1 |  |  |
| 52926085505 | Atomaton Validate PR / validate | `api repos/:repo/commits/6d1f183686bc1c702fb310a76a575e90c1b67fe8/check-runs` | 2 |  |  |  |
| 52926085505 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52926085505 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 52926085505 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52926085505 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 52926085505 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 52926085505 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **52926314689#1** |  |  | 15 | 0 |  |  |
| 52926314689 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 52926314689 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 52926314689 | Atomaton Check / signal-validation | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 52926314689 | Atomaton Check / signal-validation | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 52926314689 | Atomaton Check / signal-validation | `api graphql` | 1 |  |  |  |
| 52926314689 | Atomaton Check / signal-validation | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52926314689 | Atomaton Check / signal-validation | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52926314689 | Atomaton Check / signal-validation | `api repos/:repo/commits/6d1f183686bc1c702fb310a76a575e90c1b67fe8/check-runs` | 1 |  |  |  |
| 52926314689 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 52926314689 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 52926314689 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 52926314689 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **52927545466#1** |  |  | 8 | 1 |  |  |
| 52927545466 | Atomaton Validate PR / validate | `api repos/:repo/commits/f19179524bc7705109372748ec0e0b405c7ae031/check-runs` | 2 |  |  |  |
| 52927545466 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52927545466 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 52927545466 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52927545466 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 52927545466 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 52927545466 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **52926797785#1** |  |  | 97 | 18 | 78 | 84 |
| 52926797785 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 25 |  |  |  |
| 52926797785 | Atomaton Runner / run | `api graphql` | 24 |  |  |  |
| 52926797785 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 52926797785 | Atomaton Runner / run | `run list` | 9 |  |  |  |
| 52926797785 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 52926797785 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52926797785 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 52926797785 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 52926797785 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2498` | 2 |  |  |  |
| 52926797785 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 52926797785 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 52926797785 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 52926797785 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 52926797785 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 52926797785 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 52926797785 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **52927748523#1** |  |  | 0 | 0 |  |  |
| **52927751413#1** |  |  | 42 | 6 |  |  |
| 52927751413 | Atomaton Validate PR / machinery | `api repos/:repo/compare/47d2007510a5ad08031d502a055300140d560be9...2fce42d1d8c9a66be0cd8ca4f4508f64be689d23` | 1 |  |  |  |
| 52927751413 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 52927751413 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52927751413 | Atomaton Validate PR / validate | `api graphql` | 7 |  |  |  |
| 52927751413 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 7 |  |  |  |
| 52927751413 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 52927751413 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 52927751413 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 52927751413 | Atomaton Validate PR / validate | `api repos/:repo/commits/2fce42d1d8c9a66be0cd8ca4f4508f64be689d23/check-runs` | 2 |  |  |  |
| 52927751413 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52927751413 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52927751413 | Atomaton Validate PR / validate | `api repos/:repo/compare/47d2007510a5ad08031d502a055300140d560be9...2fce42d1d8c9a66be0cd8ca4f4508f64be689d23` | 1 |  |  |  |
| 52927751413 | Atomaton Validate PR / validate | `api repos/:repo/issues/comments/:n` | 1 |  |  |  |
| 52927751413 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2479` | 1 |  |  |  |
| 52927751413 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 52927751413 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **52927945574#1** |  |  | 8 | 1 |  |  |
| 52927945574 | Atomaton Validate PR / validate | `api repos/:repo/commits/dcd39bb5055e0da66f8ce67fb2e92d593f853842/check-runs` | 2 |  |  |  |
| 52927945574 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52927945574 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 52927945574 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2262` | 1 |  |  |  |
| 52927945574 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 52927945574 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 52927945574 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **52927042105#1** |  |  | 155 | 20 | 88 | 62 |
| 52927042105 | Atomaton Runner / run | `api graphql` | 57 |  |  |  |
| 52927042105 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 32 |  |  |  |
| 52927042105 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 24 |  |  |  |
| 52927042105 | Atomaton Runner / run | `run list` | 9 |  |  |  |
| 52927042105 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 52927042105 | Atomaton Runner / run | `api rate_limit` | 3 |  |  |  |
| 52927042105 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2262` | 3 |  |  |  |
| 52927042105 | Atomaton Runner / run | `api repos/:repo/pulls` | 3 |  |  |  |
| 52927042105 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 52927042105 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 52927042105 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 52927042105 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2499` | 2 |  |  |  |
| 52927042105 | Atomaton Runner / run | `issue view` | 2 |  |  |  |
| 52927042105 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 52927042105 | Atomaton Runner / run | `api repos/:repo/git/refs` | 1 |  |  |  |
| 52927042105 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 52927042105 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 52927042105 | Atomaton Runner / run | `api search/issues` | 1 |  |  |  |
| 52927042105 | Atomaton Runner / run | `issue comment` | 1 |  |  |  |
| 52927042105 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 52927042105 | Atomaton Runner / run | `pr create` | 1 |  |  |  |
| 52927042105 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **52928126746#1** |  |  | 0 | 0 |  |  |
| **52928184208#1** |  |  | 97 | 26 | 55 | -279 |
| 52928184208 | Atomaton Entry / route | `api repos/:repo/issues/:n` | 2 |  |  |  |
| 52928184208 | Atomaton Entry / route | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52928184208 | Atomaton Entry / run | `api graphql` | 26 |  |  |  |
| 52928184208 | Atomaton Entry / run | `api repos/:repo/issues/:n/comments` | 26 |  |  |  |
| 52928184208 | Atomaton Entry / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 52928184208 | Atomaton Entry / run | `run list` | 12 |  |  |  |
| 52928184208 | Atomaton Entry / run | `api rate_limit` | 2 |  |  |  |
| 52928184208 | Atomaton Entry / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 52928184208 | Atomaton Entry / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52928184208 | Atomaton Entry / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52928184208 | Atomaton Entry / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2508` | 1 |  |  |  |
| 52928184208 | Atomaton Entry / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 52928184208 | Atomaton Entry / run | `issue view` | 1 |  |  |  |
| 52928184208 | Atomaton Entry / run | `label create` | 1 |  |  |  |
| 52928184208 | Atomaton Entry / run | `pr list` | 1 |  |  |  |
| 52928184208 | Atomaton Entry / run | `workflow run` | 1 |  |  |  |
| **52928296323#1** |  |  | 42 | 8 |  |  |
| 52928296323 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52928296323 | Atomaton Validate PR / validate | `api graphql` | 8 |  |  |  |
| 52928296323 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 52928296323 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 4 |  |  |  |
| 52928296323 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 52928296323 | Atomaton Validate PR / validate | `api repos/:repo/commits/6d1f183686bc1c702fb310a76a575e90c1b67fe8/check-runs` | 2 |  |  |  |
| 52928296323 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 52928296323 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52928296323 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52928296323 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52928296323 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52928296323 | Atomaton Validate PR / validate | `issue comment` | 1 |  |  |  |
| 52928296323 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **52929016452#1** |  |  | 8 | 1 |  |  |
| 52929016452 | Atomaton Validate PR / validate | `api repos/:repo/commits/6d1f183686bc1c702fb310a76a575e90c1b67fe8/check-runs` | 2 |  |  |  |
| 52929016452 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52929016452 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52929016452 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/main` | 1 |  |  |  |
| 52929016452 | Atomaton Validate PR / validate | `pr view` | 1 |  |  |  |
| 52929016452 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 52929016452 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **52929221333#1** |  |  | 42 | 0 | 40 | 6 |
| 52929221333 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 3 |  |  |  |
| 52929221333 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52929221333 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 33 |  |  |  |
| 52929221333 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52929221333 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 2 |  |  |  |
| 52929221333 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
