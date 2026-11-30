# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-11-30.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 269 | 15.2% | 117 | 3,219 | 9 | 8.4 |
| Last 30 days | 640 | 12.7% | 225 | 6,099 | 10 | 17.3 |
| Last year | 1,080 | 9.9% | 238 | 10,246 | 12 | 17.5 |
| All time | 1,080 | 9.9% | 238 | 10,246 | 12 | 17.5 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 973 |
| `failed` | 96 |
| `stopped` | 11 |

## Last 7 days

114 sessions.

**Ran to an end without a report:** 36 of 112 sessions whose last run the core recorded as `completed` — 32.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**152,277,449 tokens** over 108 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.7% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 884,958 | 3,293,604 | 6,301,416 | 8,244,501 | 152,277,449 |
| messages per session | 93 | 235 | 293 | 315 | 13,199 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 43 | 37.7% |
| `engineer` | 39 | 34.2% |
| `atomaton` | 32 | 28.1% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,391 | 47 | 37 | 2% |
| `read` | 1,526 | 8 | 0 | 0.5% |
| `grep` | 965 | 19 | 4 | 2% |
| `edit` | 587 | 17 | 0 | 2.9% |
| `load_skill` | 149 | 0 | 0 | 0% |
| `fetch` | 137 | 4 | 0 | 2.9% |
| `get_issue` | 104 | 0 | 0 | 0% |
| `get_issue_comments` | 104 | 0 | 0 | 0% |
| `get_check_runs` | 96 | 4 | 0 | 4.2% |
| `get_pr` | 96 | 1 | 0 | 1% |
| `list` | 89 | 1 | 0 | 1.1% |
| `commit_and_push` | 72 | 4 | 0 | 5.6% |
| `search_code` | 70 | 0 | 0 | 0% |
| `check_merge_readiness` | 68 | 0 | 0 | 0% |
| `create_pr` | 61 | 12 | 0 | 19.7% |
| `glob` | 59 | 0 | 0 | 0% |
| `write` | 55 | 1 | 0 | 1.8% |
| `get_pr_reviews` | 47 | 0 | 0 | 0% |
| `request_close_issue` | 47 | 0 | 0 | 0% |
| `get_branch` | 46 | 0 | 0 | 0% |
| `get_pr_diff` | 38 | 0 | 0 | 0% |
| `merge_pr` | 38 | 0 | 0 | 0% |
| `search_issues` | 35 | 0 | 0 | 0% |
| `list_pr_review_comments` | 29 | 0 | 0 | 0% |
| `delegate_readonly` | 18 | 0 | 0 | 0% |
| `list_prs` | 15 | 0 | 0 | 0% |
| `create_sub_issue` | 11 | 0 | 0 | 0% |
| `create_root_issue` | 9 | 0 | 0 | 0% |
| `launch_sub_agent` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `merge_base_into_branch` | 7 | 2 | 0 | 28.6% |
| `search_remote_code` | 6 | 3 | 0 | 50% |
| `sync_branch` | 5 | 2 | 0 | 40% |
| `list_issues` | 3 | 0 | 0 | 0% |
| `delegate` | 2 | 0 | 0 | 0% |
| `delegate_large` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,815 | 75.9% |
| `edit` | 289 | 12.1% |
| `search` | 177 | 7.4% |
| `open` | 60 | 2.5% |
| `verify` | 50 | 2.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 73 | 49% |
| `japanese` | 65 | 43.6% |
| `project/conventions` | 8 | 5.4% |
| `on-demand-audit` | 1 | 0.7% |
| `pipeline-setup` | 1 | 0.7% |
| `web-search` | 1 | 0.7% |

## Last 30 days

236 sessions.

**Ran to an end without a report:** 51 of 227 sessions whose last run the core recorded as `completed` — 22.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**626,765,428 tokens** over 270 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.2% of that prompt was served from cache**, over the 268 of 270 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,149,579 | 6,119,077 | 20,308,488 | 29,805,044 | 626,765,428 |
| messages per session | 121 | 289 | 408 | 439 | 34,629 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 92 | 39% |
| `engineer` | 86 | 36.4% |
| `atomaton` | 57 | 24.2% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,526 | 145 | 95 | 2.2% |
| `read` | 3,911 | 20 | 0 | 0.5% |
| `grep` | 3,085 | 62 | 17 | 2% |
| `edit` | 1,288 | 31 | 0 | 2.4% |
| `fetch` | 746 | 62 | 0 | 8.3% |
| `load_skill` | 240 | 7 | 0 | 2.9% |
| `get_pr` | 237 | 1 | 0 | 0.4% |
| `list` | 237 | 3 | 0 | 1.3% |
| `get_check_runs` | 232 | 7 | 0 | 3% |
| `get_issue_comments` | 214 | 0 | 0 | 0% |
| `glob` | 203 | 0 | 0 | 0% |
| `get_issue` | 198 | 1 | 0 | 0.5% |
| `commit_and_push` | 163 | 6 | 0 | 3.7% |
| `check_merge_readiness` | 153 | 0 | 0 | 0% |
| `write` | 143 | 2 | 0 | 1.4% |
| `create_pr` | 135 | 36 | 0 | 26.7% |
| `get_branch` | 115 | 0 | 0 | 0% |
| `search_code` | 98 | 0 | 0 | 0% |
| `get_pr_reviews` | 97 | 0 | 0 | 0% |
| `request_close_issue` | 91 | 0 | 0 | 0% |
| `get_pr_diff` | 88 | 0 | 0 | 0% |
| `merge_pr` | 69 | 0 | 0 | 0% |
| `list_pr_review_comments` | 65 | 0 | 0 | 0% |
| `search_issues` | 59 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `list_prs` | 38 | 0 | 0 | 0% |
| `search_remote_code` | 30 | 14 | 0 | 46.7% |
| `create_sub_issue` | 29 | 0 | 0 | 0% |
| `delegate_readonly` | 26 | 0 | 0 | 0% |
| `launch_sub_agent` | 21 | 0 | 0 | 0% |
| `create_root_issue` | 20 | 0 | 0 | 0% |
| `delegate` | 11 | 0 | 0 | 0% |
| `sync_branch` | 10 | 6 | 0 | 60% |
| `merge_base_into_branch` | 9 | 2 | 0 | 22.2% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `list_issues` | 7 | 0 | 0 | 0% |
| `publish_draft` | 7 | 0 | 0 | 0% |
| `delegate_large` | 6 | 0 | 0 | 0% |
| `attach_file` | 2 | 2 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,339 | 81.8% |
| `edit` | 629 | 9.6% |
| `search` | 312 | 4.8% |
| `open` | 175 | 2.7% |
| `verify` | 71 | 1.1% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 88 | 31.5% |
| `conventions` | 73 | 26.2% |
| `japanese` | 65 | 23.3% |
| `writing/japanese` | 33 | 11.8% |
| `research/web-search` | 7 | 2.5% |
| `delivery/pipeline-setup` | 3 | 1.1% |
| `docs/customer-doc` | 3 | 1.1% |
| `engineering/secrets-in-a-check` | 3 | 1.1% |
| `engineering/environment` | 1 | 0.4% |
| `on-demand-audit` | 1 | 0.4% |
| `pipeline-setup` | 1 | 0.4% |
| `web-search` | 1 | 0.4% |

## Last year

427 sessions.

**Ran to an end without a report:** 93 of 412 sessions whose last run the core recorded as `completed` — 22.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,284,757,091 tokens** over 510 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.7% of that prompt was served from cache**, over the 508 of 510 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,221,174 | 5,781,615 | 21,812,397 | 73,718,100 | 1,284,757,091 |
| messages per session | 120 | 306 | 571 | 731 | 65,981 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 173 | 40.5% |
| `engineer` | 141 | 33% |
| `atomaton` | 112 | 26.2% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,826 | 218 | 164 | 2% |
| `read` | 7,918 | 42 | 8 | 0.5% |
| `grep` | 5,900 | 131 | 25 | 2.2% |
| `edit` | 2,794 | 55 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,191 | 102 | 0 | 8.6% |
| `list` | 476 | 6 | 0 | 1.3% |
| `get_issue` | 469 | 14 | 5 | 3% |
| `get_issue_comments` | 464 | 0 | 10 | 0% |
| `get_pr` | 455 | 10 | 3 | 2.2% |
| `get_check_runs` | 446 | 17 | 0 | 3.8% |
| `glob` | 384 | 1 | 1 | 0.3% |
| `check_merge_readiness` | 282 | 0 | 0 | 0% |
| `commit_and_push` | 274 | 14 | 0 | 5.1% |
| `get_branch` | 258 | 0 | 0 | 0% |
| `write` | 255 | 3 | 0 | 1.2% |
| `load_skill` | 242 | 9 | 0 | 3.7% |
| `create_pr` | 236 | 68 | 0 | 28.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 179 | 3 | 0 | 1.7% |
| `search_issues` | 167 | 0 | 3 | 0% |
| `request_close_issue` | 154 | 1 | 0 | 0.6% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_pr_reviews` | 134 | 0 | 0 | 0% |
| `search_code` | 122 | 0 | 0 | 0% |
| `merge_pr` | 106 | 0 | 0 | 0% |
| `list_pr_review_comments` | 94 | 0 | 0 | 0% |
| `list_prs` | 82 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 53 | 20 | 0 | 37.7% |
| `delegate_readonly` | 47 | 0 | 0 | 0% |
| `create_root_issue` | 43 | 1 | 0 | 2.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `launch_sub_agent` | 34 | 2 | 0 | 5.9% |
| `create_sub_issue` | 33 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `delegate` | 31 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `list_issues` | 20 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_readonly_large` | 14 | 0 | 3 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 2 | 0 | 18.2% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `delegate_large` | 9 | 0 | 0 | 0% |
| `publish_draft` | 9 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `attach_file` | 2 | 2 | 0 | 100% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 8,541 | 78.9% |
| `edit` | 952 | 8.8% |
| `search` | 710 | 6.6% |
| `open` | 328 | 3% |
| `verify` | 295 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 53.3% |
| `conventions` | 73 | 16.2% |
| `japanese` | 65 | 14.4% |
| `writing/japanese` | 33 | 7.3% |
| `delivery/pipeline-setup` | 10 | 2.2% |
| `research/web-search` | 10 | 2.2% |
| `engineering/environment` | 7 | 1.5% |
| `engineering/secrets-in-a-check` | 6 | 1.3% |
| `docs/customer-doc` | 3 | 0.7% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## All time

450 sessions.

**Ran to an end without a report:** 93 of 412 sessions whose last run the core recorded as `completed` — 22.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 23 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,284,757,091 tokens** over 510 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.7% of that prompt was served from cache**, over the 508 of 510 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,221,174 | 5,781,615 | 21,812,397 | 73,718,100 | 1,284,757,091 |
| messages per session | 111 | 301 | 571 | 731 | 66,120 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 179 | 39.8% |
| `engineer` | 154 | 34.2% |
| `atomaton` | 116 | 25.8% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 10,826 | 218 | 164 | 2% |
| `read` | 7,918 | 42 | 8 | 0.5% |
| `grep` | 5,900 | 131 | 25 | 2.2% |
| `edit` | 2,794 | 55 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,191 | 102 | 0 | 8.6% |
| `list` | 476 | 6 | 0 | 1.3% |
| `get_issue` | 469 | 14 | 5 | 3% |
| `get_issue_comments` | 464 | 0 | 10 | 0% |
| `get_pr` | 455 | 10 | 3 | 2.2% |
| `get_check_runs` | 446 | 17 | 0 | 3.8% |
| `glob` | 384 | 1 | 1 | 0.3% |
| `check_merge_readiness` | 282 | 0 | 0 | 0% |
| `commit_and_push` | 274 | 14 | 0 | 5.1% |
| `get_branch` | 258 | 0 | 0 | 0% |
| `write` | 255 | 3 | 0 | 1.2% |
| `load_skill` | 242 | 9 | 0 | 3.7% |
| `create_pr` | 236 | 68 | 0 | 28.8% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 179 | 3 | 0 | 1.7% |
| `search_issues` | 167 | 0 | 3 | 0% |
| `request_close_issue` | 154 | 1 | 0 | 0.6% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_pr_reviews` | 134 | 0 | 0 | 0% |
| `search_code` | 122 | 0 | 0 | 0% |
| `merge_pr` | 106 | 0 | 0 | 0% |
| `list_pr_review_comments` | 94 | 0 | 0 | 0% |
| `list_prs` | 82 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 53 | 20 | 0 | 37.7% |
| `delegate_readonly` | 47 | 0 | 0 | 0% |
| `create_root_issue` | 43 | 1 | 0 | 2.3% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `launch_sub_agent` | 34 | 2 | 0 | 5.9% |
| `create_sub_issue` | 33 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `delegate` | 31 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `list_issues` | 20 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_readonly_large` | 14 | 0 | 3 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 2 | 0 | 18.2% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `delegate_large` | 9 | 0 | 0 | 0% |
| `publish_draft` | 9 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `attach_file` | 2 | 2 | 0 | 100% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 8,541 | 78.9% |
| `edit` | 952 | 8.8% |
| `search` | 710 | 6.6% |
| `open` | 328 | 3% |
| `verify` | 295 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 53.3% |
| `conventions` | 73 | 16.2% |
| `japanese` | 65 | 14.4% |
| `writing/japanese` | 33 | 7.3% |
| `delivery/pipeline-setup` | 10 | 2.2% |
| `research/web-search` | 10 | 2.2% |
| `engineering/environment` | 7 | 1.5% |
| `engineering/secrets-in-a-check` | 6 | 1.3% |
| `docs/customer-doc` | 3 | 0.7% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## Degraded answers

A tool can answer and report that it answered badly — a search that came back unranked, a log that went nowhere. The call succeeded, so it is neither a failure nor a refusal, and it is easy for one of these to run for months with nobody reading it. **Read `last seen` before `reports`**: an old count is a fixed fault. That date is when the session file was last written, which is the run that touched it last and not necessarily the run that reported the problem — so it errs recent.

| last seen | server | reports | sessions | problem |
| --- | --- | ---: | ---: | --- |
| 2026-11-30 | `search` | 1 | 1 | could not preload the reranker (EACCES), results are first-stage ordered |

## Never used

Over all time, because something used once a year is still used. Each of these sits in the prompt of every run and returns nothing.

Every declared server has been called at least once.

Skills never loaded:

- `agent-prompt-surface`
- `atomaton-surface`
- `customer-doc`
- `environment`
- `gh-actions-surface`
- `secrets-in-a-check`
