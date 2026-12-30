# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-30.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 2,134 | 7.2% | 124 | 7,497 | 13 | 8.9 |
| Last 30 days | 6,451 | 4% | 105 | 7,497 | 10 | 9.7 |
| Last year | 7,627 | 4.8% | 121 | 10,246 | 11 | 10.6 |
| All time | 7,627 | 4.8% | 121 | 10,246 | 11 | 10.6 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 7,264 |
| `failed` | 213 |
| `context_limit` | 105 |
| `stopped` | 45 |

## Last 7 days

612 sessions.

**Ran to an end without a report:** 152 of 592 sessions whose last run the core recorded as `completed` — 25.7%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**698,169,309 tokens** over 684 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**87.5% of that prompt was served from cache**, over the 683 of 684 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 623,253 | 1,899,149 | 9,909,951 | 14,418,214 | 698,169,309 |
| messages per session | 95 | 133 | 278 | 592 | 60,337 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 297 | 48.5% |
| `engineer` | 221 | 36.1% |
| `atomaton` | 79 | 12.9% |
| `architect` | 15 | 2.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,686 | 246 | 98 | 3.7% |
| `read` | 6,386 | 60 | 1 | 0.9% |
| `grep` | 2,635 | 154 | 0 | 5.8% |
| `load_skill` | 1,082 | 3 | 1 | 0.3% |
| `get_job_log` | 933 | 7 | 0 | 0.8% |
| `check_merge_readiness` | 884 | 14 | 1 | 1.6% |
| `get_issue_comments` | 732 | 8 | 1 | 1.1% |
| `get_pr` | 467 | 1 | 0 | 0.2% |
| `commit_and_push` | 458 | 32 | 3 | 7% |
| `get_issue` | 414 | 3 | 0 | 0.7% |
| `get_pr_diff` | 362 | 0 | 0 | 0% |
| `merge_base_into_branch` | 336 | 12 | 0 | 3.6% |
| `list_workflow_runs` | 310 | 13 | 1 | 4.2% |
| `edit` | 299 | 2 | 0 | 0.7% |
| `get_workflow_run` | 264 | 3 | 0 | 1.1% |
| `get_check_runs` | 226 | 12 | 0 | 5.3% |
| `create_pr` | 217 | 13 | 0 | 6% |
| `update_pr` | 208 | 2 | 0 | 1% |
| `search_issues` | 162 | 0 | 0 | 0% |
| `fetch` | 146 | 9 | 0 | 6.2% |
| `get_branch` | 129 | 0 | 1 | 0% |
| `get_pr_reviews` | 127 | 0 | 0 | 0% |
| `read_public_thread` | 118 | 0 | 0 | 0% |
| `request_close_issue` | 115 | 1 | 0 | 0.9% |
| `merge_pr` | 91 | 1 | 0 | 1.1% |
| `create_sub_issue` | 86 | 2 | 0 | 2.3% |
| `write` | 83 | 0 | 0 | 0% |
| `delegate` | 78 | 0 | 0 | 0% |
| `glob` | 77 | 0 | 0 | 0% |
| `delegate_large` | 75 | 0 | 0 | 0% |
| `get_issue_family` | 73 | 1 | 0 | 1.4% |
| `list_prs` | 73 | 0 | 1 | 0% |
| `delegate_readonly_large` | 59 | 0 | 0 | 0% |
| `launch_sub_agent` | 54 | 2 | 0 | 3.7% |
| `search_code` | 53 | 0 | 0 | 0% |
| `list_pr_review_comments` | 40 | 0 | 0 | 0% |
| `create_root_issue` | 39 | 0 | 0 | 0% |
| `search_public_issues` | 36 | 0 | 0 | 0% |
| `list_issues` | 26 | 0 | 0 | 0% |
| `list` | 23 | 1 | 0 | 4.3% |
| `delegate_readonly` | 19 | 0 | 0 | 0% |
| `sync_branch` | 14 | 2 | 0 | 14.3% |
| `edit_sub_issue_body` | 11 | 0 | 0 | 0% |
| `close_sub_issue` | 9 | 1 | 0 | 11.1% |
| `publish_draft` | 6 | 0 | 0 | 0% |
| `reload_environment` | 6 | 5 | 0 | 83.3% |
| `search_remote_code` | 6 | 2 | 0 | 33.3% |
| `open_base_edit_pr` | 1 | 0 | 0 | 0% |
| `report_to_owner` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,225 | 63.2% |
| `edit` | 1,514 | 22.6% |
| `open` | 486 | 7.3% |
| `search` | 240 | 3.6% |
| `verify` | 221 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 467 | 43.2% |
| `conventions` | 253 | 23.4% |
| `testing` | 166 | 15.3% |
| `object-design` | 128 | 11.8% |
| `invariant-shape` | 59 | 5.5% |
| `reference-repos` | 4 | 0.4% |
| `screenshot` | 3 | 0.3% |
| `atomaton-surface` | 1 | 0.1% |
| `diagram` | 1 | 0.1% |

## Last 30 days

2,312 sessions.

**Ran to an end without a report:** 597 of 2,251 sessions whose last run the core recorded as `completed` — 26.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,366,760,373 tokens** over 2,750 runs that reported them, **99.2% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.8% of that prompt was served from cache**, over the 2,725 of 2,750 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 579,564 | 2,748,529 | 9,765,436 | 35,882,108 | 3,366,760,373 |
| messages per session | 87 | 210 | 337 | 598 | 232,278 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 886 | 38.3% |
| `engineer` | 791 | 34.2% |
| `atomaton` | 528 | 22.8% |
| `architect` | 99 | 4.3% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 38,205 | 1,097 | 571 | 2.9% |
| `read` | 25,044 | 284 | 20 | 1.1% |
| `grep` | 12,114 | 422 | 22 | 3.5% |
| `edit` | 5,325 | 121 | 1 | 2.3% |
| `load_skill` | 2,489 | 16 | 4 | 0.6% |
| `check_merge_readiness` | 2,196 | 52 | 2 | 2.4% |
| `get_issue_comments` | 1,924 | 21 | 4 | 1.1% |
| `commit_and_push` | 1,573 | 118 | 5 | 7.5% |
| `get_pr` | 1,547 | 14 | 4 | 0.9% |
| `fetch` | 1,392 | 104 | 1 | 7.5% |
| `get_issue` | 1,352 | 7 | 2 | 0.5% |
| `get_check_runs` | 1,216 | 50 | 0 | 4.1% |
| `get_job_log` | 1,142 | 15 | 1 | 1.3% |
| `create_pr` | 1,091 | 183 | 3 | 16.8% |
| `get_pr_diff` | 994 | 3 | 0 | 0.3% |
| `write` | 793 | 12 | 0 | 1.5% |
| `get_branch` | 751 | 9 | 1 | 1.2% |
| `request_close_issue` | 656 | 9 | 0 | 1.4% |
| `merge_base_into_branch` | 633 | 78 | 9 | 12.3% |
| `search_issues` | 612 | 1 | 0 | 0.2% |
| `glob` | 592 | 3 | 1 | 0.5% |
| `merge_pr` | 557 | 5 | 0 | 0.9% |
| `get_pr_reviews` | 535 | 1 | 0 | 0.2% |
| `list_workflow_runs` | 523 | 21 | 1 | 4% |
| `update_pr` | 521 | 27 | 0 | 5.2% |
| `list` | 505 | 3 | 0 | 0.6% |
| `get_workflow_run` | 428 | 9 | 3 | 2.1% |
| `search_code` | 389 | 0 | 2 | 0% |
| `create_sub_issue` | 363 | 14 | 2 | 3.9% |
| `delegate` | 317 | 3 | 0 | 0.9% |
| `list_pr_review_comments` | 246 | 0 | 1 | 0% |
| `launch_sub_agent` | 228 | 17 | 1 | 7.5% |
| `list_prs` | 202 | 0 | 5 | 0% |
| `delegate_large` | 168 | 3 | 0 | 1.8% |
| `delegate_readonly_large` | 145 | 0 | 0 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `read_public_thread` | 125 | 0 | 0 | 0% |
| `create_root_issue` | 124 | 1 | 0 | 0.8% |
| `search_remote_code` | 112 | 29 | 0 | 25.9% |
| `delegate_readonly` | 102 | 0 | 0 | 0% |
| `get_issue_family` | 73 | 1 | 0 | 1.4% |
| `sync_branch` | 70 | 21 | 0 | 30% |
| `list_issues` | 62 | 2 | 0 | 3.2% |
| `reload_environment` | 37 | 7 | 0 | 18.9% |
| `search_public_issues` | 37 | 0 | 0 | 0% |
| `publish_draft` | 34 | 6 | 0 | 17.6% |
| `edit_sub_issue_body` | 16 | 0 | 1 | 0% |
| `open_base_edit_pr` | 16 | 13 | 0 | 81.3% |
| `close_sub_issue` | 12 | 1 | 0 | 8.3% |
| `attach_file` | 3 | 3 | 0 | 100% |
| `generate` | 3 | 3 | 0 | 100% |
| `report_to_owner` | 3 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 27,003 | 70.7% |
| `edit` | 5,031 | 13.2% |
| `search` | 2,877 | 7.5% |
| `open` | 2,010 | 5.3% |
| `verify` | 1,284 | 3.4% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,106 | 44.4% |
| `conventions` | 954 | 38.3% |
| `testing` | 166 | 6.7% |
| `object-design` | 128 | 5.1% |
| `invariant-shape` | 91 | 3.7% |
| `web-search` | 15 | 0.6% |
| `reference-repos` | 8 | 0.3% |
| `environment` | 4 | 0.2% |
| `vector-design` | 4 | 0.2% |
| `screenshot` | 3 | 0.1% |
| `visual-design` | 3 | 0.1% |
| `atomaton-surface` | 2 | 0.1% |
| `pipeline-setup` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0% |
| `diagram` | 1 | 0% |
| `on-demand-audit` | 1 | 0% |

## Last year

2,782 sessions.

**Ran to an end without a report:** 704 of 2,706 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**4,696,928,308 tokens** over 3,301 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.6% of that prompt was served from cache**, over the 3,274 of 3,301 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 640,573 | 3,131,825 | 11,486,057 | 73,718,100 | 4,696,928,308 |
| messages per session | 90 | 225 | 396 | 731 | 302,450 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 1,080 | 38.8% |
| `engineer` | 946 | 34% |
| `atomaton` | 648 | 23.3% |
| `architect` | 100 | 3.6% |
| `designer` | 8 | 0.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 49,723 | 1,336 | 744 | 2.7% |
| `read` | 33,516 | 329 | 20 | 1% |
| `grep` | 18,299 | 555 | 46 | 3% |
| `edit` | 8,321 | 179 | 1 | 2.2% |
| `load_skill` | 2,790 | 25 | 4 | 0.9% |
| `fetch` | 2,644 | 207 | 1 | 7.8% |
| `check_merge_readiness` | 2,514 | 52 | 2 | 2.1% |
| `get_issue_comments` | 2,414 | 21 | 14 | 0.9% |
| `get_pr` | 2,052 | 24 | 4 | 1.2% |
| `commit_and_push` | 1,873 | 132 | 5 | 7% |
| `get_issue` | 1,844 | 21 | 7 | 1.1% |
| `get_check_runs` | 1,721 | 70 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,355 | 258 | 3 | 19% |
| `get_pr_diff` | 1,191 | 6 | 0 | 0.5% |
| `get_job_log` | 1,142 | 15 | 1 | 1.3% |
| `write` | 1,066 | 15 | 0 | 1.4% |
| `get_branch` | 1,032 | 9 | 1 | 0.9% |
| `list` | 1,029 | 11 | 0 | 1.1% |
| `glob` | 1,017 | 4 | 2 | 0.4% |
| `request_close_issue` | 828 | 10 | 0 | 1.2% |
| `search_issues` | 778 | 1 | 3 | 0.1% |
| `get_pr_reviews` | 693 | 1 | 0 | 0.1% |
| `merge_pr` | 681 | 5 | 0 | 0.7% |
| `merge_base_into_branch` | 644 | 80 | 9 | 12.4% |
| `list_workflow_runs` | 523 | 21 | 1 | 4% |
| `update_pr` | 521 | 27 | 0 | 5.2% |
| `search_code` | 516 | 0 | 2 | 0% |
| `get_workflow_run` | 428 | 9 | 3 | 2.1% |
| `create_sub_issue` | 396 | 14 | 2 | 3.5% |
| `list_pr_review_comments` | 355 | 0 | 1 | 0% |
| `delegate` | 350 | 3 | 0 | 0.9% |
| `list_prs` | 290 | 0 | 5 | 0% |
| `launch_sub_agent` | 262 | 19 | 1 | 7.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `delegate_large` | 178 | 3 | 0 | 1.7% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_readonly_large` | 160 | 0 | 3 | 0% |
| `delegate_readonly` | 153 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `read_public_thread` | 125 | 0 | 0 | 0% |
| `sync_branch` | 91 | 30 | 0 | 33% |
| `list_issues` | 83 | 2 | 0 | 2.4% |
| `get_issue_family` | 73 | 1 | 0 | 1.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `publish_draft` | 43 | 6 | 0 | 14% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `search_public_issues` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `edit_sub_issue_body` | 16 | 0 | 1 | 0% |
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
| `other` | 36,058 | 72.5% |
| `edit` | 6,073 | 12.2% |
| `search` | 3,628 | 7.3% |
| `open` | 2,349 | 4.7% |
| `verify` | 1,615 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,195 | 39.8% |
| `conventions` | 1,063 | 35.4% |
| `project/conventions` | 241 | 8% |
| `testing` | 166 | 5.5% |
| `object-design` | 128 | 4.3% |
| `invariant-shape` | 91 | 3% |
| `writing/japanese` | 33 | 1.1% |
| `web-search` | 16 | 0.5% |
| `delivery/pipeline-setup` | 10 | 0.3% |
| `research/web-search` | 10 | 0.3% |
| `reference-repos` | 8 | 0.3% |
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

2,998 sessions.

**Ran to an end without a report:** 704 of 2,706 sessions whose last run the core recorded as `completed` — 26%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 216 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**4,696,928,308 tokens** over 3,301 runs that reported them, **98.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.6% of that prompt was served from cache**, over the 3,274 of 3,301 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 640,573 | 3,131,825 | 11,486,057 | 73,718,100 | 4,696,928,308 |
| messages per session | 84 | 219 | 388 | 731 | 303,513 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 1,122 | 37.4% |
| `engineer` | 1,089 | 36.3% |
| `atomaton` | 673 | 22.4% |
| `architect` | 105 | 3.5% |
| `designer` | 8 | 0.3% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 49,723 | 1,336 | 744 | 2.7% |
| `read` | 33,516 | 329 | 20 | 1% |
| `grep` | 18,299 | 555 | 46 | 3% |
| `edit` | 8,321 | 179 | 1 | 2.2% |
| `load_skill` | 2,790 | 25 | 4 | 0.9% |
| `fetch` | 2,644 | 207 | 1 | 7.8% |
| `check_merge_readiness` | 2,514 | 52 | 2 | 2.1% |
| `get_issue_comments` | 2,414 | 21 | 14 | 0.9% |
| `get_pr` | 2,052 | 24 | 4 | 1.2% |
| `commit_and_push` | 1,873 | 132 | 5 | 7% |
| `get_issue` | 1,844 | 21 | 7 | 1.1% |
| `get_check_runs` | 1,721 | 70 | 0 | 4.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `create_pr` | 1,355 | 258 | 3 | 19% |
| `get_pr_diff` | 1,191 | 6 | 0 | 0.5% |
| `get_job_log` | 1,142 | 15 | 1 | 1.3% |
| `write` | 1,066 | 15 | 0 | 1.4% |
| `get_branch` | 1,032 | 9 | 1 | 0.9% |
| `list` | 1,029 | 11 | 0 | 1.1% |
| `glob` | 1,017 | 4 | 2 | 0.4% |
| `request_close_issue` | 828 | 10 | 0 | 1.2% |
| `search_issues` | 778 | 1 | 3 | 0.1% |
| `get_pr_reviews` | 693 | 1 | 0 | 0.1% |
| `merge_pr` | 681 | 5 | 0 | 0.7% |
| `merge_base_into_branch` | 644 | 80 | 9 | 12.4% |
| `list_workflow_runs` | 523 | 21 | 1 | 4% |
| `update_pr` | 521 | 27 | 0 | 5.2% |
| `search_code` | 516 | 0 | 2 | 0% |
| `get_workflow_run` | 428 | 9 | 3 | 2.1% |
| `create_sub_issue` | 396 | 14 | 2 | 3.5% |
| `list_pr_review_comments` | 355 | 0 | 1 | 0% |
| `delegate` | 350 | 3 | 0 | 0.9% |
| `list_prs` | 290 | 0 | 5 | 0% |
| `launch_sub_agent` | 262 | 19 | 1 | 7.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `delegate_large` | 178 | 3 | 0 | 1.7% |
| `create_root_issue` | 172 | 2 | 0 | 1.2% |
| `search_remote_code` | 171 | 52 | 0 | 30.4% |
| `delegate_readonly_large` | 160 | 0 | 3 | 0% |
| `delegate_readonly` | 153 | 0 | 0 | 0% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `read_public_thread` | 125 | 0 | 0 | 0% |
| `sync_branch` | 91 | 30 | 0 | 33% |
| `list_issues` | 83 | 2 | 0 | 2.4% |
| `get_issue_family` | 73 | 1 | 0 | 1.4% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `publish_draft` | 43 | 6 | 0 | 14% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `reload_environment` | 38 | 7 | 0 | 18.4% |
| `search_public_issues` | 37 | 0 | 0 | 0% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `open_base_edit_pr` | 19 | 14 | 0 | 73.7% |
| `edit_sub_issue_body` | 16 | 0 | 1 | 0% |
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
| `other` | 36,058 | 72.5% |
| `edit` | 6,073 | 12.2% |
| `search` | 3,628 | 7.3% |
| `open` | 2,349 | 4.7% |
| `verify` | 1,615 | 3.2% |

| skill | loads | share |
| --- | ---: | ---: |
| `japanese` | 1,195 | 39.8% |
| `conventions` | 1,063 | 35.4% |
| `project/conventions` | 241 | 8% |
| `testing` | 166 | 5.5% |
| `object-design` | 128 | 4.3% |
| `invariant-shape` | 91 | 3% |
| `writing/japanese` | 33 | 1.1% |
| `web-search` | 16 | 0.5% |
| `delivery/pipeline-setup` | 10 | 0.3% |
| `research/web-search` | 10 | 0.3% |
| `reference-repos` | 8 | 0.3% |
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
| 2026-12-30 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-30 | `github` | 11 | 4 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
| 2026-12-30 | `github` | 4 | 2 | could not post the push comment (gh: API rate limit exceeded for installation. If you reach out to GitHub Support for he |
| 2026-12-30 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |
| 2026-12-30 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-30 | `search` | 1 | 1 | could not save the search index; every search from here rebuilds it (could not push daaNdb0f to refs/heads/atomaton-inde |
| 2026-12-30 | `search` | 1 | 1 | failed to push some refs to 'https://github.com/yuma-seno/atomaton') |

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
| `atomaton-github-mcp/check_merge_readiness` | 250 | 2514 | 10.1 | `api graphql` 449, `pr view` 286, `api repos/:repo/issues/:n/comments` 251, `api repos/:repo/actions/runs` 250, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 250, `api repos/:repo/pulls/:n/files` 250, `api repos/:repo/rules/branches/atomaton/issue-2350` 69, `api repos/:repo/rules/branches/main` 67, `api repos/:repo/rules/branches/atomaton/issue-2146` 32, `api repos/:repo/collaborators/yuma-seno/permission` 27, `api repos/:repo/rules/branches/atomaton/issue-2286` 17, `api repos/:repo/rules/branches/atomaton/issue-2374` 14, `api repos/:repo/rules/branches/atomaton/issue-2148` 12, `api repos/:repo/rules/branches/atomaton/issue-2381` 11, `api repos/:repo/rules/branches/atomaton/issue-1915` 8, `api repos/:repo/rules/branches/atomaton/issue-2217` 8, `api repos/:repo/commits/ace620b425254e6bcbaeb7fbc1d15e5a345fef77/check-runs` 7, `api repos/:repo/compare/atomaton/issue-2350...ace620b425254e6bcbaeb7fbc1d15e5a345fef77` 7, `api repos/:repo/commits/635e8c49966a6e794854de8297534ff255baedbd/check-runs` 6, `api repos/:repo/commits/fb80769d1fe91bfa1e796a33606f0e0e0ee0d970/check-runs` 6, `api repos/:repo/compare/atomaton/issue-2146...fb80769d1fe91bfa1e796a33606f0e0e0ee0d970` 6, `api repos/:repo/compare/atomaton/issue-2148...635e8c49966a6e794854de8297534ff255baedbd` 6, `api repos/:repo/rules/branches/atomaton/issue-1974` 6, `api repos/:repo/rules/branches/atomaton/issue-2380` 6, `api repos/:repo/commits/1d7360cc7b80c1347c5c98bb9f941efd960630e9/check-runs` 4, `api repos/:repo/commits/549d02f9960f69b8decfa61eeb7d18e67e8f7704/check-runs` 4, `api repos/:repo/commits/6188e1fe3139bf1a2e96c65ad8fc38231ea250f0/check-runs` 4, `api repos/:repo/commits/6870209cd6ba0420b437da05668345423f21ca2b/check-runs` 4, `api repos/:repo/commits/943d576c3cb5c4ee67da1eef23271a130db99826/check-runs` 4, `api repos/:repo/commits/ae026562aed33e64f6cfbdf9a9275de51471fea4/check-runs` 4, `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` 4, `api repos/:repo/commits/d91aacbffb7ccd490378521ad318f5f50a6539a1/check-runs` 4, `api repos/:repo/compare/atomaton/issue-2146...1d7360cc7b80c1347c5c98bb9f941efd960630e9` 4, `api repos/:repo/compare/atomaton/issue-2146...549d02f9960f69b8decfa61eeb7d18e67e8f7704` 4, `api repos/:repo/compare/atomaton/issue-2146...943d576c3cb5c4ee67da1eef23271a130db99826` 4, `api repos/:repo/compare/atomaton/issue-2286...6870209cd6ba0420b437da05668345423f21ca2b` 4, `api repos/:repo/compare/atomaton/issue-2350...6188e1fe3139bf1a2e96c65ad8fc38231ea250f0` 4, `api repos/:repo/compare/atomaton/issue-2350...ae026562aed33e64f6cfbdf9a9275de51471fea4` 4, `api repos/:repo/compare/atomaton/issue-2374...b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1` 4, `api repos/:repo/compare/atomaton/issue-2381...d91aacbffb7ccd490378521ad318f5f50a6539a1` 4, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 3, `api repos/:repo/commits/08983a4eddc77f81a941755850dfd0b51e9018bb/check-runs` 3, `api repos/:repo/commits/1852c54fbb3acee5df27ba79e37d25f8412367f3/check-runs` 3, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 3, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 3, `api repos/:repo/commits/451438c24296970c5c977ee1180bc4b0898e6d0e/check-runs` 3, `api repos/:repo/commits/4addeb3f321277b9e91a604c869df4b6406f071b/check-runs` 3, `api repos/:repo/commits/59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a/check-runs` 3, `api repos/:repo/commits/5b95492c1e494a74cbc3d2dca2b02824bfbb210b/check-runs` 3, `api repos/:repo/commits/617d15b6fe148462efe38c54529dab48a279d975/check-runs` 3, `api repos/:repo/commits/65aba0830b4232494936720c105184787fb79e05/check-runs` 3, `api repos/:repo/commits/65f27bc8e4cdccc10822858843573292c62a50b3/check-runs` 3, `api repos/:repo/commits/740f21b8e0a35ef5bd48818265d684f6bfef0868/check-runs` 3, `api repos/:repo/commits/7f0075409aba9c19797ed1297b08877b3b899765/check-runs` 3, `api repos/:repo/commits/7f5dd517ee835293cb557b10b21433a9b848267e/check-runs` 3, `api repos/:repo/commits/82280c0f063841e9c98929bc13deda2bfbf7e2a3/check-runs` 3, `api repos/:repo/commits/9251522a10367e3782d3cd427af8958ae06e208b/check-runs` 3, `api repos/:repo/commits/a2ce0ec49083e515c363ef9f95d61c35985f826c/check-runs` 3, `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` 3, `api repos/:repo/commits/c66e2cd854152bde1569d7603d5e27909794787b/check-runs` 3, `api repos/:repo/commits/c7f29709b54de0b44616e0602a276826c7951e3f/check-runs` 3, `api repos/:repo/commits/dd15af2d1dfa3e43866b49a0e270ee30f15d5576/check-runs` 3, `api repos/:repo/commits/e645fca0aac22e5204e75ac55510bf8973601c1a/check-runs` 3, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 3, `api repos/:repo/commits/f48fc626409e5d2bb184875ab7f25a7d1bfa78af/check-runs` 3, `api repos/:repo/commits/f650544591f0733d8542e1432c5dd808a4ecd2ef/check-runs` 3, `api repos/:repo/compare/atomaton/issue-1915...f48fc626409e5d2bb184875ab7f25a7d1bfa78af` 3, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 3, `api repos/:repo/compare/atomaton/issue-2146...740f21b8e0a35ef5bd48818265d684f6bfef0868` 3, `api repos/:repo/compare/atomaton/issue-2146...c66e2cd854152bde1569d7603d5e27909794787b` 3, `api repos/:repo/compare/atomaton/issue-2148...617d15b6fe148462efe38c54529dab48a279d975` 3, `api repos/:repo/compare/atomaton/issue-2217...7f0075409aba9c19797ed1297b08877b3b899765` 3, `api repos/:repo/compare/atomaton/issue-2286...451438c24296970c5c977ee1180bc4b0898e6d0e` 3, `api repos/:repo/compare/atomaton/issue-2286...7f5dd517ee835293cb557b10b21433a9b848267e` 3, `api repos/:repo/compare/atomaton/issue-2286...e645fca0aac22e5204e75ac55510bf8973601c1a` 3, `api repos/:repo/compare/atomaton/issue-2350...1852c54fbb3acee5df27ba79e37d25f8412367f3` 3, `api repos/:repo/compare/atomaton/issue-2350...391b0d7331661ce0a08c1c7c3ca3817342169359` 3, `api repos/:repo/compare/atomaton/issue-2350...4addeb3f321277b9e91a604c869df4b6406f071b` 3, `api repos/:repo/compare/atomaton/issue-2350...59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a` 3, `api repos/:repo/compare/atomaton/issue-2350...5b95492c1e494a74cbc3d2dca2b02824bfbb210b` 3, `api repos/:repo/compare/atomaton/issue-2350...65f27bc8e4cdccc10822858843573292c62a50b3` 3, `api repos/:repo/compare/atomaton/issue-2350...82280c0f063841e9c98929bc13deda2bfbf7e2a3` 3, `api repos/:repo/compare/atomaton/issue-2350...a2ce0ec49083e515c363ef9f95d61c35985f826c` 3, `api repos/:repo/compare/atomaton/issue-2350...c7f29709b54de0b44616e0602a276826c7951e3f` 3, `api repos/:repo/compare/atomaton/issue-2350...dd15af2d1dfa3e43866b49a0e270ee30f15d5576` 3, `api repos/:repo/compare/atomaton/issue-2374...9251522a10367e3782d3cd427af8958ae06e208b` 3, `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` 3, `api repos/:repo/compare/atomaton/issue-2380...65aba0830b4232494936720c105184787fb79e05` 3, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 3, `api repos/:repo/compare/main...08983a4eddc77f81a941755850dfd0b51e9018bb` 3, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 3, `api repos/:repo/compare/main...f650544591f0733d8542e1432c5dd808a4ecd2ef` 3, `api repos/:repo/commits/0404447a70644bdf2d5021a82bd6ec080009ff7e/check-runs` 2, `api repos/:repo/commits/0bad95b69aab698be1add1ff0ebe49166a99b61a/check-runs` 2, `api repos/:repo/commits/0d62e4d136de2b5ec122567f27a058a85c62d449/check-runs` 2, `api repos/:repo/commits/18355397a94009c175d480d4b43cc09c3d345215/check-runs` 2, `api repos/:repo/commits/2b4ba1cb1e7d208bc9e34936b0e2478c6ca3b43b/check-runs` 2, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 2, `api repos/:repo/commits/3846ecf828f5f2eb79566e835b4c4882035b051c/check-runs` 2, `api repos/:repo/commits/38a49189dfaf8319abd04633cc9d68e2841b982c/check-runs` 2, `api repos/:repo/commits/3fa8f42bd3498fa563a6031d12f6e85bc4cf6e71/check-runs` 2, `api repos/:repo/commits/4a6247270632503dab230bac80cac7de8b7ee9ac/check-runs` 2, `api repos/:repo/commits/4b86029206b9074a85896dd7929f45ea35385a9f/check-runs` 2, `api repos/:repo/commits/4d8c50c9a0f7431778be17ecf1ae49efc8bc675b/check-runs` 2, `api repos/:repo/commits/6186c8a92a9a76444aab4d8fd48616260edc23de/check-runs` 2, `api repos/:repo/commits/895d4c055817c1788348b75b687d7a72869c04c8/check-runs` 2, `api repos/:repo/commits/8a171d812477d1edbe05faba88d94c103c8964ec/check-runs` 2, `api repos/:repo/commits/99334aa4ad9284f9d8f6a546e31df5264060d946/check-runs` 2, `api repos/:repo/commits/996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89/check-runs` 2, `api repos/:repo/commits/aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69/check-runs` 2, `api repos/:repo/commits/b0b65a0ab3a15616658ec4f94ff0b556ad6f1090/check-runs` 2, `api repos/:repo/commits/bab9a524463fa6a451feceed94a2ce0f35beacb0/check-runs` 2, `api repos/:repo/commits/bbe06846e071db1e90b0b1598a3a2411fcaae46b/check-runs` 2, `api repos/:repo/commits/c1229a5ec6dd0622cd4437ce514447d200ca9fad/check-runs` 2, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 2, `api repos/:repo/commits/ccda33044ccb2910a2457c6caf3e68fa72a51a5f/check-runs` 2, `api repos/:repo/commits/dd6f15297165f86017e568b1654262e6ff7b2392/check-runs` 2, `api repos/:repo/commits/e53d9dad01a690ee4b87f3c59dcf332e15593178/check-runs` 2, `api repos/:repo/commits/e64667b860639edf3c192fb5dd0a58ae1e1089f4/check-runs` 2, `api repos/:repo/commits/f1064336fae0de8549b755046777ba48c5c3ffc5/check-runs` 2, `api repos/:repo/commits/fa97ec6929313c52662270628341fcd27afbcba2/check-runs` 2, `api repos/:repo/commits/fc56e5f1baef9fd56d468397b14b9857f3e67691/check-runs` 2, `api repos/:repo/compare/atomaton/issue-1915...99334aa4ad9284f9d8f6a546e31df5264060d946` 2, `api repos/:repo/compare/atomaton/issue-1915...f1064336fae0de8549b755046777ba48c5c3ffc5` 2, `api repos/:repo/compare/atomaton/issue-1974...fa97ec6929313c52662270628341fcd27afbcba2` 2, `api repos/:repo/compare/atomaton/issue-2146...895d4c055817c1788348b75b687d7a72869c04c8` 2, `api repos/:repo/compare/atomaton/issue-2146...ccda33044ccb2910a2457c6caf3e68fa72a51a5f` 2, `api repos/:repo/compare/atomaton/issue-2286...4a6247270632503dab230bac80cac7de8b7ee9ac` 2, `api repos/:repo/compare/atomaton/issue-2350...18355397a94009c175d480d4b43cc09c3d345215` 2, `api repos/:repo/compare/atomaton/issue-2350...2b4ba1cb1e7d208bc9e34936b0e2478c6ca3b43b` 2, `api repos/:repo/compare/atomaton/issue-2350...3fa8f42bd3498fa563a6031d12f6e85bc4cf6e71` 2, `api repos/:repo/compare/atomaton/issue-2350...4b86029206b9074a85896dd7929f45ea35385a9f` 2, `api repos/:repo/compare/atomaton/issue-2350...4d8c50c9a0f7431778be17ecf1ae49efc8bc675b` 2, `api repos/:repo/compare/atomaton/issue-2350...c1229a5ec6dd0622cd4437ce514447d200ca9fad` 2, `api repos/:repo/compare/atomaton/issue-2350...e53d9dad01a690ee4b87f3c59dcf332e15593178` 2, `api repos/:repo/compare/atomaton/issue-2350...fc56e5f1baef9fd56d468397b14b9857f3e67691` 2, `api repos/:repo/compare/atomaton/issue-2374...dd6f15297165f86017e568b1654262e6ff7b2392` 2, `api repos/:repo/compare/atomaton/issue-2380...996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89` 2, `api repos/:repo/compare/atomaton/issue-2381...0bad95b69aab698be1add1ff0ebe49166a99b61a` 2, `api repos/:repo/compare/atomaton/issue-2381...8a171d812477d1edbe05faba88d94c103c8964ec` 2, `api repos/:repo/compare/atomaton/issue-2381...bab9a524463fa6a451feceed94a2ce0f35beacb0` 2, `api repos/:repo/compare/main...0404447a70644bdf2d5021a82bd6ec080009ff7e` 2, `api repos/:repo/compare/main...0d62e4d136de2b5ec122567f27a058a85c62d449` 2, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 2, `api repos/:repo/compare/main...3846ecf828f5f2eb79566e835b4c4882035b051c` 2, `api repos/:repo/compare/main...38a49189dfaf8319abd04633cc9d68e2841b982c` 2, `api repos/:repo/compare/main...6186c8a92a9a76444aab4d8fd48616260edc23de` 2, `api repos/:repo/compare/main...aca1b3f7f558ecce1aed4d9fe2a510150f7d8c69` 2, `api repos/:repo/compare/main...b0b65a0ab3a15616658ec4f94ff0b556ad6f1090` 2, `api repos/:repo/compare/main...bbe06846e071db1e90b0b1598a3a2411fcaae46b` 2, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 2, `api repos/:repo/compare/main...e64667b860639edf3c192fb5dd0a58ae1e1089f4` 2, `api repos/:repo/commits/0131c9ab6cad46ff46bfa7d008db79d38a16db4d/check-runs` 1, `api repos/:repo/commits/0560b2e9aa7f63a6806a5325e360ec828c2f453a/check-runs` 1, `api repos/:repo/commits/06c746ecefa8a1d471cd68a5c905d4344fc93745/check-runs` 1, `api repos/:repo/commits/09c13e6e726f013d397f65bed66ae1123ee55472/check-runs` 1, `api repos/:repo/commits/0d39f765a65daa8396d53fa9daa2a2ab049e2cbb/check-runs` 1, `api repos/:repo/commits/0f69b4ff76f26985b17169402cb58441d8b92931/check-runs` 1, `api repos/:repo/commits/13b98c5e9796a214a4878bb253f4c8c217527a0a/check-runs` 1, `api repos/:repo/commits/16005d0e09bf5749ab1d63a767d0b16db897555c/check-runs` 1, `api repos/:repo/commits/26dc5b711a1c564476c81d30cef566131c17d256/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2c744521231e47f7ed1cab15aa0f58675d84d513/check-runs` 1, `api repos/:repo/commits/2cdbde6a5858c4fc9cdddfcd6d7571fcd357c7d0/check-runs` 1, `api repos/:repo/commits/32a8d2d826731d53fa110320bae6b8963c31f270/check-runs` 1, `api repos/:repo/commits/33573058edec3e23a6152536e4829f24edb8a061/check-runs` 1, `api repos/:repo/commits/3aef8386971b8876ac46a72c2e05297899e57710/check-runs` 1, `api repos/:repo/commits/3cfa0355feef751093c7da13aaa930c889483513/check-runs` 1, `api repos/:repo/commits/3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6/check-runs` 1, `api repos/:repo/commits/45cb6c82bb47f1e52775bb98350f35ef05d111b8/check-runs` 1, `api repos/:repo/commits/463388edb1cfe35929c337a3bac23d755715ba47/check-runs` 1, `api repos/:repo/commits/494ab34f12c5ee01d4977b595c0668946290e881/check-runs` 1, `api repos/:repo/commits/4d693c1a154d971b7e6cd0383917405129d50c21/check-runs` 1, `api repos/:repo/commits/4dc655565d929931ccaeab55269c870ff786384a/check-runs` 1, `api repos/:repo/commits/4fb13ddf38a74e77a9ed05b435411f432779301c/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` 1, `api repos/:repo/commits/60be4b059dfaa0acaac1ba38494e2e681e1be5fe/check-runs` 1, `api repos/:repo/commits/60d4e2d971c25a79c6f4387bc2c328008a380e91/check-runs` 1, `api repos/:repo/commits/687afb6eb95a890b9c8a98075af24b048f3eb8cc/check-runs` 1, `api repos/:repo/commits/69e5a3e942034ead1c8ffde02ccda3329311ba06/check-runs` 1, `api repos/:repo/commits/6c02a7616751393d885bf32afd352c1fe57d75cb/check-runs` 1, `api repos/:repo/commits/70c7022cf4eac1eeca450403a3fda5417f2c304e/check-runs` 1, `api repos/:repo/commits/7c5937971679eb8cba8a369c8efd34f1d791d9e7/check-runs` 1, `api repos/:repo/commits/7d43b2facbc6b0ff563a2cdd143801ae0fac9524/check-runs` 1, `api repos/:repo/commits/82143bd5f0a555c7caec433d35b7a39f5238d3f5/check-runs` 1, `api repos/:repo/commits/8459e8f20fa4a0132c8fb342c49db989892cf014/check-runs` 1, `api repos/:repo/commits/8e5d74dbc918c45018b97a1695d65812c5e04b86/check-runs` 1, `api repos/:repo/commits/9209f920297efc6cf47269684ddbe92b362054e7/check-runs` 1, `api repos/:repo/commits/950f3dc2a9771519550abc32c763aa6651bab0b2/check-runs` 1, `api repos/:repo/commits/97f3ff9e7a74277420a05fc74b096025f5e7e45b/check-runs` 1, `api repos/:repo/commits/9bc7dd2f4a0c5ac0867bb95bdf5f919189c5ef0b/check-runs` 1, `api repos/:repo/commits/9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/a8176daba1cbfdebc4758d6f18a5b8ce4a6d8ce4/check-runs` 1, `api repos/:repo/commits/ac57294d5eab436b520cba66e4fceeffee0d9c9d/check-runs` 1, `api repos/:repo/commits/bad521ac1a68028322ef2c943485ef21ad809dbc/check-runs` 1, `api repos/:repo/commits/bb648b28d18f5cbc00e31badc2bd49db133bd3fa/check-runs` 1, `api repos/:repo/commits/c29d5489ac84385b4f5219e47bdc99927eb883aa/check-runs` 1, `api repos/:repo/commits/cda18413c94bdbbef4952103787c84ab0c3b782f/check-runs` 1, `api repos/:repo/commits/d6d0b9dceda25f60a30f914924284ffdf8dcd9df/check-runs` 1, `api repos/:repo/commits/d861dfc89dfc7176ed7f93f03ad26ef405da034d/check-runs` 1, `api repos/:repo/commits/da53486df8e4136094a406b9c892b268ea062276/check-runs` 1, `api repos/:repo/commits/dfeab2d671adef920a1146d1646f1a3e194a0f90/check-runs` 1, `api repos/:repo/commits/e0b6b1d19f1060a427485d1c072ffb03cf773841/check-runs` 1, `api repos/:repo/commits/ebbc888fd2a3d5030d7294e6d219f750833dd308/check-runs` 1, `api repos/:repo/commits/f03aea9c56feb399e8b8621ff6d7a60fa139591b/check-runs` 1, `api repos/:repo/commits/f3d72e83d391eace6c1b38c386fc9ac6a43dfe04/check-runs` 1, `api repos/:repo/commits/f3ee65c57632955f76819c323a1982ffc5f8efec/check-runs` 1, `api repos/:repo/commits/f3f00909a3ae76f83da802b8d198b1b3f862bb33/check-runs` 1, `api repos/:repo/commits/f9f8f94dce328df49b51e94b2854ad4725dcf0d3/check-runs` 1, `api repos/:repo/commits/fdda9bb4cedc3656cfdedc490d1517ac047bcd92/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1915...0d39f765a65daa8396d53fa9daa2a2ab049e2cbb` 1, `api repos/:repo/compare/atomaton/issue-1974...bad521ac1a68028322ef2c943485ef21ad809dbc` 1, `api repos/:repo/compare/atomaton/issue-2146...60d4e2d971c25a79c6f4387bc2c328008a380e91` 1, `api repos/:repo/compare/atomaton/issue-2146...9bc7dd2f4a0c5ac0867bb95bdf5f919189c5ef0b` 1, `api repos/:repo/compare/atomaton/issue-2146...ac57294d5eab436b520cba66e4fceeffee0d9c9d` 1, `api repos/:repo/compare/atomaton/issue-2146...f9f8f94dce328df49b51e94b2854ad4725dcf0d3` 1, `api repos/:repo/compare/atomaton/issue-2148...16005d0e09bf5749ab1d63a767d0b16db897555c` 1, `api repos/:repo/compare/atomaton/issue-2148...8e5d74dbc918c45018b97a1695d65812c5e04b86` 1, `api repos/:repo/compare/atomaton/issue-2148...ebbc888fd2a3d5030d7294e6d219f750833dd308` 1, `api repos/:repo/compare/atomaton/issue-2217...0131c9ab6cad46ff46bfa7d008db79d38a16db4d` 1, `api repos/:repo/compare/atomaton/issue-2217...32a8d2d826731d53fa110320bae6b8963c31f270` 1, `api repos/:repo/compare/atomaton/issue-2217...4d693c1a154d971b7e6cd0383917405129d50c21` 1, `api repos/:repo/compare/atomaton/issue-2217...687afb6eb95a890b9c8a98075af24b048f3eb8cc` 1, `api repos/:repo/compare/atomaton/issue-2217...a8176daba1cbfdebc4758d6f18a5b8ce4a6d8ce4` 1, `api repos/:repo/compare/atomaton/issue-2286...60be4b059dfaa0acaac1ba38494e2e681e1be5fe` 1, `api repos/:repo/compare/atomaton/issue-2286...da53486df8e4136094a406b9c892b268ea062276` 1, `api repos/:repo/compare/atomaton/issue-2350...0560b2e9aa7f63a6806a5325e360ec828c2f453a` 1, `api repos/:repo/compare/atomaton/issue-2350...13b98c5e9796a214a4878bb253f4c8c217527a0a` 1, `api repos/:repo/compare/atomaton/issue-2350...26dc5b711a1c564476c81d30cef566131c17d256` 1, `api repos/:repo/compare/atomaton/issue-2350...494ab34f12c5ee01d4977b595c0668946290e881` 1, `api repos/:repo/compare/atomaton/issue-2350...69e5a3e942034ead1c8ffde02ccda3329311ba06` 1, `api repos/:repo/compare/atomaton/issue-2350...97f3ff9e7a74277420a05fc74b096025f5e7e45b` 1, `api repos/:repo/compare/atomaton/issue-2350...d861dfc89dfc7176ed7f93f03ad26ef405da034d` 1, `api repos/:repo/compare/atomaton/issue-2350...e0b6b1d19f1060a427485d1c072ffb03cf773841` 1, `api repos/:repo/compare/atomaton/issue-2374...3e3eb8d5ddd3c89d7af53335191c3e08aa86ccf6` 1, `api repos/:repo/compare/atomaton/issue-2374...fdda9bb4cedc3656cfdedc490d1517ac047bcd92` 1, `api repos/:repo/compare/atomaton/issue-2380...3cfa0355feef751093c7da13aaa930c889483513` 1, `api repos/:repo/compare/atomaton/issue-2381...4dc655565d929931ccaeab55269c870ff786384a` 1, `api repos/:repo/compare/main...06c746ecefa8a1d471cd68a5c905d4344fc93745` 1, `api repos/:repo/compare/main...09c13e6e726f013d397f65bed66ae1123ee55472` 1, `api repos/:repo/compare/main...0f69b4ff76f26985b17169402cb58441d8b92931` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2c744521231e47f7ed1cab15aa0f58675d84d513` 1, `api repos/:repo/compare/main...2cdbde6a5858c4fc9cdddfcd6d7571fcd357c7d0` 1, `api repos/:repo/compare/main...33573058edec3e23a6152536e4829f24edb8a061` 1, `api repos/:repo/compare/main...3aef8386971b8876ac46a72c2e05297899e57710` 1, `api repos/:repo/compare/main...45cb6c82bb47f1e52775bb98350f35ef05d111b8` 1, `api repos/:repo/compare/main...463388edb1cfe35929c337a3bac23d755715ba47` 1, `api repos/:repo/compare/main...4fb13ddf38a74e77a9ed05b435411f432779301c` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...5f47c4fea2e757c4c09fa81e111be2245be1c5eb` 1, `api repos/:repo/compare/main...6c02a7616751393d885bf32afd352c1fe57d75cb` 1, `api repos/:repo/compare/main...70c7022cf4eac1eeca450403a3fda5417f2c304e` 1, `api repos/:repo/compare/main...7c5937971679eb8cba8a369c8efd34f1d791d9e7` 1, `api repos/:repo/compare/main...7d43b2facbc6b0ff563a2cdd143801ae0fac9524` 1, `api repos/:repo/compare/main...82143bd5f0a555c7caec433d35b7a39f5238d3f5` 1, `api repos/:repo/compare/main...8459e8f20fa4a0132c8fb342c49db989892cf014` 1, `api repos/:repo/compare/main...9209f920297efc6cf47269684ddbe92b362054e7` 1, `api repos/:repo/compare/main...950f3dc2a9771519550abc32c763aa6651bab0b2` 1, `api repos/:repo/compare/main...9e43c12ea9a6e78c3d14d01d56e30b7dcbe37031` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...bb648b28d18f5cbc00e31badc2bd49db133bd3fa` 1, `api repos/:repo/compare/main...c29d5489ac84385b4f5219e47bdc99927eb883aa` 1, `api repos/:repo/compare/main...cda18413c94bdbbef4952103787c84ab0c3b782f` 1, `api repos/:repo/compare/main...d6d0b9dceda25f60a30f914924284ffdf8dcd9df` 1, `api repos/:repo/compare/main...dfeab2d671adef920a1146d1646f1a3e194a0f90` 1, `api repos/:repo/compare/main...f03aea9c56feb399e8b8621ff6d7a60fa139591b` 1, `api repos/:repo/compare/main...f3d72e83d391eace6c1b38c386fc9ac6a43dfe04` 1, `api repos/:repo/compare/main...f3ee65c57632955f76819c323a1982ffc5f8efec` 1, `api repos/:repo/compare/main...f3f00909a3ae76f83da802b8d198b1b3f862bb33` 1, `run list` 1 |
| `atomaton-github-mcp/get_issue_comments` | 378 | 1672 | 4.4 | `api graphql` 1294, `issue view` 378 |
| `atomaton-github-mcp/request_close_issue` | 48 | 1426 | 29.7 | `api graphql` 684, `api repos/:repo/issues/:n/comments` 348, `api repos/:repo/issues/:n` 103, `issue comment` 78, `issue view` 48, `run list` 40, `issue close` 32, `api repos/:repo/collaborators/yuma-seno/permission` 25, `workflow run` 20, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1603` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1958` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2319` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2376` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2384` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2395` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2396` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2398` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2401` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2402` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2410` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2414` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2416` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2422` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2423` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2424` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2434` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2435` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2436` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2437` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2438` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2444` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2445` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2446` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2447` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2448` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2453` 1 |
| `atomaton-github-mcp/merge_pr` | 51 | 1252 | 24.5 | `api graphql` 321, `api repos/:repo/issues/:n/comments` 268, `api repos/:repo/issues/:n` 102, `pr view` 58, `workflow run` 55, `api repos/:repo/actions/runs` 50, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 50, `api repos/:repo/pulls/:n/files` 50, `api repos/:repo/pulls` 33, `pr merge` 33, `api repos/:repo/collaborators/yuma-seno/permission` 27, `api repos/:repo/rules/branches/main` 17, `issue comment` 17, `api repos/:repo/rules/branches/atomaton/issue-2350` 9, `api repos/:repo/rules/branches/atomaton/issue-2217` 5, `workflow view` 5, `api repos/:repo/rules/branches/atomaton/issue-2146` 4, `api repos/:repo/rules/branches/atomaton/issue-2286` 3, `api repos/:repo/rules/branches/atomaton/issue-2374` 3, `api repos/:repo/git/refs/heads/atomaton/issue-2286` 2, `api repos/:repo/git/refs/heads/atomaton/issue-2397` 2, `api repos/:repo/git/refs/heads/atomaton/issue-2397-2` 2, `api repos/:repo/git/refs/heads/atomaton/issue-2438` 2, `api repos/:repo/rules/branches/atomaton/issue-1915` 2, `api repos/:repo/rules/branches/atomaton/issue-2148` 2, `api repos/:repo/rules/branches/atomaton/issue-2380` 2, `api repos/:repo/rules/branches/atomaton/issue-2381` 2, `api repos/:repo/commits/0131c9ab6cad46ff46bfa7d008db79d38a16db4d/check-runs` 1, `api repos/:repo/commits/0560b2e9aa7f63a6806a5325e360ec828c2f453a/check-runs` 1, `api repos/:repo/commits/06fa96e33ea4a22bbb4cb437419a08cad69ef543/check-runs` 1, `api repos/:repo/commits/09c13e6e726f013d397f65bed66ae1123ee55472/check-runs` 1, `api repos/:repo/commits/0bad95b69aab698be1add1ff0ebe49166a99b61a/check-runs` 1, `api repos/:repo/commits/1d7360cc7b80c1347c5c98bb9f941efd960630e9/check-runs` 1, `api repos/:repo/commits/2b346b060d3ef0aae135b07551190ea6b360d1b4/check-runs` 1, `api repos/:repo/commits/2b4ba1cb1e7d208bc9e34936b0e2478c6ca3b43b/check-runs` 1, `api repos/:repo/commits/2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/2dd076c8f1e399c0ce68d3c13f412f77a0a3e828/check-runs` 1, `api repos/:repo/commits/32a8d2d826731d53fa110320bae6b8963c31f270/check-runs` 1, `api repos/:repo/commits/33573058edec3e23a6152536e4829f24edb8a061/check-runs` 1, `api repos/:repo/commits/451438c24296970c5c977ee1180bc4b0898e6d0e/check-runs` 1, `api repos/:repo/commits/4d693c1a154d971b7e6cd0383917405129d50c21/check-runs` 1, `api repos/:repo/commits/5558b9caa60d27f584aae008f8b6c3d294e28de0/check-runs` 1, `api repos/:repo/commits/59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a/check-runs` 1, `api repos/:repo/commits/5f47c4fea2e757c4c09fa81e111be2245be1c5eb/check-runs` 1, `api repos/:repo/commits/617d15b6fe148462efe38c54529dab48a279d975/check-runs` 1, `api repos/:repo/commits/6186c8a92a9a76444aab4d8fd48616260edc23de/check-runs` 1, `api repos/:repo/commits/65aba0830b4232494936720c105184787fb79e05/check-runs` 1, `api repos/:repo/commits/65f27bc8e4cdccc10822858843573292c62a50b3/check-runs` 1, `api repos/:repo/commits/6870209cd6ba0420b437da05668345423f21ca2b/check-runs` 1, `api repos/:repo/commits/687afb6eb95a890b9c8a98075af24b048f3eb8cc/check-runs` 1, `api repos/:repo/commits/7c5937971679eb8cba8a369c8efd34f1d791d9e7/check-runs` 1, `api repos/:repo/commits/7f0075409aba9c19797ed1297b08877b3b899765/check-runs` 1, `api repos/:repo/commits/8459e8f20fa4a0132c8fb342c49db989892cf014/check-runs` 1, `api repos/:repo/commits/9251522a10367e3782d3cd427af8958ae06e208b/check-runs` 1, `api repos/:repo/commits/943d576c3cb5c4ee67da1eef23271a130db99826/check-runs` 1, `api repos/:repo/commits/996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89/check-runs` 1, `api repos/:repo/commits/9fcca314294e3d8ba1d61547921e39a6c6d07206/check-runs` 1, `api repos/:repo/commits/ace620b425254e6bcbaeb7fbc1d15e5a345fef77/check-runs` 1, `api repos/:repo/commits/ad159e3a49b3184faf95632dfb322ce58cfb004a/check-runs` 1, `api repos/:repo/commits/ae026562aed33e64f6cfbdf9a9275de51471fea4/check-runs` 1, `api repos/:repo/commits/b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1/check-runs` 1, `api repos/:repo/commits/bb648b28d18f5cbc00e31badc2bd49db133bd3fa/check-runs` 1, `api repos/:repo/commits/c1229a5ec6dd0622cd4437ce514447d200ca9fad/check-runs` 1, `api repos/:repo/commits/c66e2cd854152bde1569d7603d5e27909794787b/check-runs` 1, `api repos/:repo/commits/c7f29709b54de0b44616e0602a276826c7951e3f/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/d861dfc89dfc7176ed7f93f03ad26ef405da034d/check-runs` 1, `api repos/:repo/commits/d91aacbffb7ccd490378521ad318f5f50a6539a1/check-runs` 1, `api repos/:repo/commits/e645fca0aac22e5204e75ac55510bf8973601c1a/check-runs` 1, `api repos/:repo/commits/ebbc888fd2a3d5030d7294e6d219f750833dd308/check-runs` 1, `api repos/:repo/commits/ebe3e343746ac007ed3526061f0bd1fef904b386/check-runs` 1, `api repos/:repo/commits/f03aea9c56feb399e8b8621ff6d7a60fa139591b/check-runs` 1, `api repos/:repo/commits/f1064336fae0de8549b755046777ba48c5c3ffc5/check-runs` 1, `api repos/:repo/commits/f3ee65c57632955f76819c323a1982ffc5f8efec/check-runs` 1, `api repos/:repo/commits/f48fc626409e5d2bb184875ab7f25a7d1bfa78af/check-runs` 1, `api repos/:repo/commits/fb80769d1fe91bfa1e796a33606f0e0e0ee0d970/check-runs` 1, `api repos/:repo/compare/atomaton/issue-1915...f1064336fae0de8549b755046777ba48c5c3ffc5` 1, `api repos/:repo/compare/atomaton/issue-1915...f48fc626409e5d2bb184875ab7f25a7d1bfa78af` 1, `api repos/:repo/compare/atomaton/issue-1974...ebe3e343746ac007ed3526061f0bd1fef904b386` 1, `api repos/:repo/compare/atomaton/issue-2146...1d7360cc7b80c1347c5c98bb9f941efd960630e9` 1, `api repos/:repo/compare/atomaton/issue-2146...943d576c3cb5c4ee67da1eef23271a130db99826` 1, `api repos/:repo/compare/atomaton/issue-2146...c66e2cd854152bde1569d7603d5e27909794787b` 1, `api repos/:repo/compare/atomaton/issue-2146...fb80769d1fe91bfa1e796a33606f0e0e0ee0d970` 1, `api repos/:repo/compare/atomaton/issue-2148...617d15b6fe148462efe38c54529dab48a279d975` 1, `api repos/:repo/compare/atomaton/issue-2148...ebbc888fd2a3d5030d7294e6d219f750833dd308` 1, `api repos/:repo/compare/atomaton/issue-2217...0131c9ab6cad46ff46bfa7d008db79d38a16db4d` 1, `api repos/:repo/compare/atomaton/issue-2217...32a8d2d826731d53fa110320bae6b8963c31f270` 1, `api repos/:repo/compare/atomaton/issue-2217...4d693c1a154d971b7e6cd0383917405129d50c21` 1, `api repos/:repo/compare/atomaton/issue-2217...687afb6eb95a890b9c8a98075af24b048f3eb8cc` 1, `api repos/:repo/compare/atomaton/issue-2217...7f0075409aba9c19797ed1297b08877b3b899765` 1, `api repos/:repo/compare/atomaton/issue-2286...451438c24296970c5c977ee1180bc4b0898e6d0e` 1, `api repos/:repo/compare/atomaton/issue-2286...6870209cd6ba0420b437da05668345423f21ca2b` 1, `api repos/:repo/compare/atomaton/issue-2286...e645fca0aac22e5204e75ac55510bf8973601c1a` 1, `api repos/:repo/compare/atomaton/issue-2350...0560b2e9aa7f63a6806a5325e360ec828c2f453a` 1, `api repos/:repo/compare/atomaton/issue-2350...2b4ba1cb1e7d208bc9e34936b0e2478c6ca3b43b` 1, `api repos/:repo/compare/atomaton/issue-2350...59f5d430d29e2ee456ca96b71dbd70ebe2f4c73a` 1, `api repos/:repo/compare/atomaton/issue-2350...65f27bc8e4cdccc10822858843573292c62a50b3` 1, `api repos/:repo/compare/atomaton/issue-2350...ace620b425254e6bcbaeb7fbc1d15e5a345fef77` 1, `api repos/:repo/compare/atomaton/issue-2350...ae026562aed33e64f6cfbdf9a9275de51471fea4` 1, `api repos/:repo/compare/atomaton/issue-2350...c1229a5ec6dd0622cd4437ce514447d200ca9fad` 1, `api repos/:repo/compare/atomaton/issue-2350...c7f29709b54de0b44616e0602a276826c7951e3f` 1, `api repos/:repo/compare/atomaton/issue-2350...d861dfc89dfc7176ed7f93f03ad26ef405da034d` 1, `api repos/:repo/compare/atomaton/issue-2374...9251522a10367e3782d3cd427af8958ae06e208b` 1, `api repos/:repo/compare/atomaton/issue-2374...ad159e3a49b3184faf95632dfb322ce58cfb004a` 1, `api repos/:repo/compare/atomaton/issue-2374...b1c8aaecdcd9b2d06dfe129c5d6d2fb39bc026a1` 1, `api repos/:repo/compare/atomaton/issue-2380...65aba0830b4232494936720c105184787fb79e05` 1, `api repos/:repo/compare/atomaton/issue-2380...996c2ad0c01d210dfbf6a0176a2d27f9c4b45c89` 1, `api repos/:repo/compare/atomaton/issue-2381...0bad95b69aab698be1add1ff0ebe49166a99b61a` 1, `api repos/:repo/compare/atomaton/issue-2381...d91aacbffb7ccd490378521ad318f5f50a6539a1` 1, `api repos/:repo/compare/main...06fa96e33ea4a22bbb4cb437419a08cad69ef543` 1, `api repos/:repo/compare/main...09c13e6e726f013d397f65bed66ae1123ee55472` 1, `api repos/:repo/compare/main...2b346b060d3ef0aae135b07551190ea6b360d1b4` 1, `api repos/:repo/compare/main...2bb0c6a8f9b457b8b57d4ac13a1301c3ec993814` 1, `api repos/:repo/compare/main...2bd62103f8e0f311947f37691ef9458c5e24218f` 1, `api repos/:repo/compare/main...2dd076c8f1e399c0ce68d3c13f412f77a0a3e828` 1, `api repos/:repo/compare/main...33573058edec3e23a6152536e4829f24edb8a061` 1, `api repos/:repo/compare/main...5558b9caa60d27f584aae008f8b6c3d294e28de0` 1, `api repos/:repo/compare/main...5f47c4fea2e757c4c09fa81e111be2245be1c5eb` 1, `api repos/:repo/compare/main...6186c8a92a9a76444aab4d8fd48616260edc23de` 1, `api repos/:repo/compare/main...7c5937971679eb8cba8a369c8efd34f1d791d9e7` 1, `api repos/:repo/compare/main...8459e8f20fa4a0132c8fb342c49db989892cf014` 1, `api repos/:repo/compare/main...9fcca314294e3d8ba1d61547921e39a6c6d07206` 1, `api repos/:repo/compare/main...bb648b28d18f5cbc00e31badc2bd49db133bd3fa` 1, `api repos/:repo/compare/main...ca7120f9cd79acd6ed7a7cd162301924b388e23e` 1, `api repos/:repo/compare/main...f03aea9c56feb399e8b8621ff6d7a60fa139591b` 1, `api repos/:repo/compare/main...f3ee65c57632955f76819c323a1982ffc5f8efec` 1, `api repos/:repo/git/refs/heads/atomaton/issue-1915` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2301` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2370` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2401` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2414` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2422` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2423` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2424` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2434` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2436` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2437` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2444` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2445` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2446` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2447` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2448` 1, `api repos/:repo/git/refs/heads/atomaton/issue-2453` 1, `api repos/:repo/rules/branches/atomaton/issue-1974` 1 |
| `atomaton-github-mcp/get_issue` | 191 | 956 | 5.0 | `api graphql` 765, `issue view` 191 |
| `atomaton-github-mcp/create_pr` | 61 | 856 | 14.0 | `api repos/:repo/issues/:n/comments` 181, `api graphql` 99, `api repos/:repo/issues/:n` 61, `api repos/:repo/issues/comments/:n` 61, `api repos/:repo/collaborators` 60, `api repos/:repo/pulls/:n/files` 60, `issue comment` 60, `pr create` 60, `run list` 60, `workflow run` 60, `api repos/:repo/pulls` 39, `api repos/:repo/actions/runs/:n/jobs` 16, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 10, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2146` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2217` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2148` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` 2 |
| `atomaton-github-mcp/get_job_log` | 728 | 728 | 1.0 | `api repos/:repo/actions/jobs/:n/logs` 728 |
| `atomaton-github-mcp/commit_and_push` | 121 | 615 | 5.1 | `pr list` 121, `api graphql` 97, `api repos/:repo/issues/:n/comments` 62, `api repos/:repo/pulls/:n/files` 62, `run list` 62, `workflow run` 62, `api repos/:repo/pulls` 36, `api repos/:repo/actions/runs/:n/jobs` 16, `api repos/:repo/git/refs` 10, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 7, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2146` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2217` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2381` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2148` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2374` 3, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1915` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2055` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2438` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2319` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2320` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2322` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2324` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2330` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2332` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2333` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2334` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2336` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2345` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2347` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2351` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2352` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2370` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2372` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2375` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2376` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2377` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2382` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2383` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2384` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2385` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2395` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2396` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2398` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2401` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2410` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2414` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2416` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2422` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2423` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2424` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2434` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2435` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2436` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2437` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2439` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2444` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2445` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2446` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2447` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2448` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2453` 1, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2466` 1 |
| `atomaton-mcp-server/launch_sub_agent` | 26 | 594 | 22.8 | `api graphql` 192, `api repos/:repo/issues/:n/comments` 135, `api repos/:repo/issues/:n` 64, `issue comment` 39, `workflow run` 32, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 28, `api repos/:repo/collaborators/yuma-seno/permission` 26, `issue edit` 18, `label create` 18, `workflow view` 14, `api repos/:repo/git/ref/heads/atomaton/issue-2217` 6, `api repos/:repo/git/ref/heads/atomaton/issue-2146` 3, `api repos/:repo/git/ref/heads/atomaton/issue-2350` 3, `run list` 3, `api repos/:repo/git/ref/heads/atomaton/issue-1915` 2, `api repos/:repo/git/ref/heads/atomaton/issue-1974` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2148` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2286` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2374` 2, `api repos/:repo/git/ref/heads/atomaton/issue-2055` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2380` 1, `api repos/:repo/git/ref/heads/atomaton/issue-2381` 1 |
| `atomaton-search-mcp/search_issues` | 75 | 514 | 6.9 | `api repos/:repo/issues/:n/comments` 337, `api repos/:repo/issues` 173, `api rate_limit` 4 |
| `atomaton-github-mcp/create_sub_issue` | 44 | 396 | 9.0 | `api graphql` 132, `api repos/:repo/collaborators` 44, `api repos/:repo/issues/:n` 44, `api repos/:repo/issues/:n/comments` 44, `issue create` 44, `issue list` 44, `label create` 44 |
| `atomaton-github-public-mcp/read_public_thread` | 138 | 327 | 2.4 | `api repos/:repo/issues/:n` 138, `api repos/:repo/issues/:n/comments` 138, `api repos/:repo/pulls/:n/reviews` 51 |
| `atomaton-github-mcp/update_pr` | 57 | 285 | 5.0 | `api repos/:repo/collaborators` 57, `api repos/:repo/issues/:n` 57, `api repos/:repo/issues/:n/comments` 57, `pr edit` 57, `pr view` 57 |
| `atomaton-github-mcp/get_pr` | 187 | 187 | 1.0 | `pr view` 187 |
| `atomaton-github-mcp/merge_base_into_branch` | 31 | 187 | 6.0 | `api graphql` 46, `pr list` 24, `api repos/:repo/pulls` 20, `pr view` 17, `api repos/:repo/issues/:n/comments` 14, `api repos/:repo/pulls/:n/files` 13, `run list` 13, `workflow run` 13, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2350` 12, `api repos/:repo/actions/runs/:n/jobs` 5, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2397` 4, `api repos/:repo/git/matching-refs/heads/atomaton/issue-1974` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2286` 2, `api repos/:repo/git/matching-refs/heads/atomaton/issue-2380` 2 |
| `atomaton-github-mcp/get_workflow_run` | 76 | 152 | 2.0 | `api repos/:repo/actions/runs/:n` 76, `api repos/:repo/actions/runs/:n/jobs` 76 |
| `atomaton-github-mcp/get_pr_diff` | 125 | 125 | 1.0 | `api repos/:repo/pulls/:n` 125 |
| `atomaton-github-mcp/get_pr_reviews` | 98 | 98 | 1.0 | `pr view` 98 |
| `atomaton-github-public-mcp/search_public_issues` | 43 | 86 | 2.0 | `api rate_limit` 43, `api search/issues` 43 |
| `atomaton-github-mcp/get_check_runs` | 74 | 74 | 1.0 | `api repos/:repo/commits/atomaton/issue-2352/check-runs` 4, `api repos/:repo/commits/atomaton/issue-2370/check-runs` 3, `api repos/:repo/commits/atomaton/issue-2434/check-runs` 3, `api repos/:repo/commits/atomaton/issue-2435/check-runs` 3, `api repos/:repo/commits/atomaton/issue-2350/check-runs` 2, `api repos/:repo/commits/atomaton/issue-2377/check-runs` 2, `api repos/:repo/commits/atomaton/issue-2381/check-runs` 2, `api repos/:repo/commits/atomaton/issue-2397-2/check-runs` 2, `api repos/:repo/commits/d861dfc89dfc7176ed7f93f03ad26ef405da034d/check-runs` 2, `api repos/:repo/commits/:n/check-runs` 1, `api repos/:repo/commits/0131c9ab6/check-runs` 1, `api repos/:repo/commits/13b98c5/check-runs` 1, `api repos/:repo/commits/1696ef4f96d8c0160d11e5273c2ca692b0633e26/check-runs` 1, `api repos/:repo/commits/1d7360cc7/check-runs` 1, `api repos/:repo/commits/2bd62103f8e0f311947f37691ef9458c5e24218f/check-runs` 1, `api repos/:repo/commits/32a8d2d82/check-runs` 1, `api repos/:repo/commits/32dc7fb27/check-runs` 1, `api repos/:repo/commits/391b0d7331661ce0a08c1c7c3ca3817342169359/check-runs` 1, `api repos/:repo/commits/463a803581d5be6ef6ed9ec64b15b7d3d391a034/check-runs` 1, `api repos/:repo/commits/4d693c1a1/check-runs` 1, `api repos/:repo/commits/59f5d430d/check-runs` 1, `api repos/:repo/commits/5b95492/check-runs` 1, `api repos/:repo/commits/6188e1fe/check-runs` 1, `api repos/:repo/commits/65f27bc8e/check-runs` 1, `api repos/:repo/commits/68544b7a1/check-runs` 1, `api repos/:repo/commits/687afb6e/check-runs` 1, `api repos/:repo/commits/7f0075409/check-runs` 1, `api repos/:repo/commits/924287adb/check-runs` 1, `api repos/:repo/commits/9ff75e906d735ae5722336c5f16c6eef6b03fa52/check-runs` 1, `api repos/:repo/commits/af5cb668329237a66393c581151ac5bd7215be71/check-runs` 1, `api repos/:repo/commits/atomaton/issue-1974/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2217/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2320/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2345/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2375/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2382/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2383/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2396/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2397/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2401/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2410/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2422/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2436/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2437/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2438/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2444/check-runs` 1, `api repos/:repo/commits/atomaton/issue-2453/check-runs` 1, `api repos/:repo/commits/c66e2cd850/check-runs` 1, `api repos/:repo/commits/c66e2cd854152bde1569d7603d5e27909794787b/check-runs` 1, `api repos/:repo/commits/c77eb54fd/check-runs` 1, `api repos/:repo/commits/c7f29709b/check-runs` 1, `api repos/:repo/commits/ca7120f9cd79acd6ed7a7cd162301924b388e23e/check-runs` 1, `api repos/:repo/commits/df5e9f2df51815fa12ec14d2b24186e07e4324ff/check-runs` 1, `api repos/:repo/commits/e382388d0095796dad5ee0c46b43e867b376d7fe/check-runs` 1, `api repos/:repo/commits/e44aa3cab71e1cb31b2b26d580c906168d4cbb87/check-runs` 1, `api repos/:repo/commits/e645fca0a/check-runs` 1, `api repos/:repo/commits/ebe3e343/check-runs` 1, `api repos/:repo/commits/ee514c09ac4ab723deddefa636085742d0211251/check-runs` 1, `api repos/:repo/commits/HEAD/check-runs` 1, `api repos/:repo/commits/refs/pull/:n/head/check-runs` 1 |
| `atomaton-github-mcp/list_workflow_runs` | 55 | 55 | 1.0 | `api repos/:repo/actions/runs` 31, `api repos/:repo/actions/workflows/atomaton-check.yml/runs` 17, `api repos/:repo/actions/workflows/atomaton-validate-pr.yml/runs` 4, `api repos/:repo/actions/workflows/atomaton-runner.yml/runs` 3 |
| `atomaton-github-mcp/get_branch` | 41 | 41 | 1.0 | `api repos/:repo/branches/atomaton/issue-2350` 4, `api repos/:repo/branches/atomaton/issue-2055` 3, `api repos/:repo/branches/atomaton/issue-2435` 3, `api repos/:repo/branches/atomaton/issue-1974` 2, `api repos/:repo/branches/atomaton/issue-2146` 2, `api repos/:repo/branches/atomaton/issue-2286` 2, `api repos/:repo/branches/atomaton/issue-2320` 2, `api repos/:repo/branches/atomaton/issue-2372` 2, `api repos/:repo/branches/atomaton/issue-2380` 2, `api repos/:repo/branches/atomaton/issue-2397` 2, `api repos/:repo/branches/atomaton/issue-2410` 2, `api repos/:repo/branches/main` 2, `api repos/:repo/branches/atomaton/issue-1915` 1, `api repos/:repo/branches/atomaton/issue-2148` 1, `api repos/:repo/branches/atomaton/issue-2217` 1, `api repos/:repo/branches/atomaton/issue-2332` 1, `api repos/:repo/branches/atomaton/issue-2374` 1, `api repos/:repo/branches/atomaton/issue-2375` 1, `api repos/:repo/branches/atomaton/issue-2422` 1, `api repos/:repo/branches/atomaton/issue-2424` 1, `api repos/:repo/branches/atomaton/issue-2434` 1, `api repos/:repo/branches/atomaton/issue-2436` 1, `api repos/:repo/branches/atomaton/issue-2438` 1, `api repos/:repo/branches/atomaton/issue-2453` 1, `api repos/:repo/branches/feat/shipped-models-antigravity` 1 |
| `atomaton-github-mcp/edit_sub_issue_body` | 5 | 40 | 8.0 | `api graphql` 10, `api repos/:repo/issues/:n` 10, `api repos/:repo/issues/:n/comments` 10, `api repos/:repo/collaborators` 5, `issue edit` 5 |
| `atomaton-github-mcp/close_sub_issue` | 4 | 32 | 8.0 | `api graphql` 8, `api repos/:repo/issues/:n` 8, `api repos/:repo/issues/:n/comments` 8, `api repos/:repo/collaborators` 4, `issue close` 4 |
| `atomaton-github-mcp/list_prs` | 13 | 20 | 1.5 | `pr list` 13, `api graphql` 7 |
| `atomaton-github-mcp/create_root_issue` | 1 | 17 | 17.0 | `api graphql` 5, `api repos/:repo/issues/:n/comments` 5, `api repos/:repo/issues/:n` 2, `issue list` 2, `api repos/:repo/collaborators` 1, `issue create` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_pr_review_comments` | 16 | 16 | 1.0 | `api repos/:repo/pulls/:n/comments` 16 |
| `atomaton-github-mcp/open_base_edit_pr` | 1 | 8 | 8.0 | `api repos/:repo/issues/:n/comments` 2, `api repos/:repo/collaborators` 1, `api repos/:repo/issues/:n` 1, `api repos/:repo/pulls/:n/files` 1, `pr create` 1, `run list` 1, `workflow run` 1 |
| `atomaton-github-mcp/list_issues` | 3 | 4 | 1.3 | `issue list` 3, `api graphql` 1 |
| `atomaton-files-mcp/read` | 3839 | 0 | 0.0 |  |
| `atomaton-shell-mcp/bash@untrusted` | 3308 | 0 | 0.0 |  |
| `atomaton-files-mcp/read@untrusted` | 1255 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep` | 1026 | 0 | 0.0 |  |
| `atomaton-files-mcp/grep@untrusted` | 980 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit` | 126 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob@untrusted` | 68 | 0 | 0.0 |  |
| `atomaton-web-mcp/fetch` | 68 | 0 | 0.0 |  |
| `atomaton-files-mcp/edit@untrusted` | 57 | 0 | 0.0 |  |
| `atomaton-github-mcp/get_issue_family` | 53 | 0 | 0.0 |  |
| `atomaton-files-mcp/glob` | 36 | 0 | 0.0 |  |
| `atomaton-files-mcp/write` | 31 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly_large` | 30 | 0 | 0.0 |  |
| `atomaton-files-mcp/list@untrusted` | 27 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_large` | 26 | 0 | 0.0 |  |
| `atomaton-search-mcp/search_code` | 23 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate_readonly` | 16 | 0 | 0.0 |  |
| `atomaton-delegate-mcp/delegate` | 13 | 0 | 0.0 |  |
| `atomaton-files-mcp/list` | 5 | 0 | 0.0 |  |
| `atomaton-attachments-mcp/publish_draft` | 4 | 0 | 0.0 |  |
| `atomaton-files-mcp/write@untrusted` | 3 | 0 | 0.0 |  |
| `atomaton-github-mcp/sync_branch` | 2 | 0 | 0.0 |  |

### Last hour, all runs

| workflow | endpoint | calls |
| --- | --- | --- |
| **Atomaton Runner** | (all) | 2259 |
| Atomaton Runner | `api graphql` | 511 |
| Atomaton Runner | `api repos/:repo/issues/:n/comments` | 493 |
| Atomaton Runner | `api repos/:repo/issues/:n` | 272 |
| Atomaton Runner | `run list` | 204 |
| Atomaton Runner | `pr view` | 120 |
| Atomaton Runner | `api repos/:repo/pulls/:n/files` | 49 |
| Atomaton Runner | `api repos/:repo/issues/comments/:n` | 48 |
| Atomaton Runner | `api repos/:repo/collaborators/yuma-seno/permission` | 46 |
| Atomaton Runner | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 45 |
| Atomaton Runner | `api repos/:repo/actions/runs` | 44 |
| Atomaton Runner | `api repos/:repo/pulls/:n` | 36 |
| Atomaton Runner | `api rate_limit` | 32 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2146` | 32 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n` | 23 |
| Atomaton Runner | `api repos/:repo/collaborators` | 19 |
| Atomaton Runner | `pr list` | 19 |
| Atomaton Runner | `workflow run` | 18 |
| Atomaton Runner | `api repos/:repo/commits/c66e2cd854152bde1569d7603d5e27909794787b/check-runs` | 17 |
| Atomaton Runner | `api repos/:repo/pulls/:n/comments` | 14 |
| Atomaton Runner | `api repos/:repo/pulls/:n/reviews` | 14 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2148` | 14 |
| Atomaton Runner | `api repos/:repo/commits/635e8c49966a6e794854de8297534ff255baedbd/check-runs` | 13 |
| Atomaton Runner | `api repos/:repo/commits/7f0075409aba9c19797ed1297b08877b3b899765/check-runs` | 13 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-2217` | 13 |
| Atomaton Runner | `issue view` | 13 |
| Atomaton Runner | `api repos/:repo/commits/fa97ec6929313c52662270628341fcd27afbcba2/check-runs` | 10 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2146...c66e2cd854152bde1569d7603d5e27909794787b` | 10 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2148...635e8c49966a6e794854de8297534ff255baedbd` | 10 |
| Atomaton Runner | `api repos/:repo/rules/branches/atomaton/issue-1974` | 10 |
| Atomaton Runner | `api repos/:repo/actions/jobs/:n/logs` | 9 |
| Atomaton Runner | `api repos/:repo/commits/ac57294d5eab436b520cba66e4fceeffee0d9c9d/check-runs` | 8 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2217...7f0075409aba9c19797ed1297b08877b3b899765` | 8 |
| Atomaton Runner | `api repos/:repo/commits/895d4c055817c1788348b75b687d7a72869c04c8/check-runs` | 7 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-1974...fa97ec6929313c52662270628341fcd27afbcba2` | 6 |
| Atomaton Runner | `api repos/:repo/pulls` | 6 |
| Atomaton Runner | `issue comment` | 6 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2146...ac57294d5eab436b520cba66e4fceeffee0d9c9d` | 5 |
| Atomaton Runner | `api repos/:repo/compare/atomaton/issue-2146...895d4c055817c1788348b75b687d7a72869c04c8` | 4 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2217` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels` | 3 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 3 |
| Atomaton Runner | `label create` | 3 |
| Atomaton Runner | `pr edit` | 3 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2437` | 2 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2448` | 2 |
| Atomaton Runner | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 2 |
| Atomaton Runner | `issue close` | 2 |
| Atomaton Runner | `pr merge` | 2 |
| Atomaton Runner | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/7f0075409/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/8e5d74dbc918c45018b97a1695d65812c5e04b86/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/atomaton/issue-2437/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/c66e2cd850/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/commits/f9f8f94dce328df49b51e94b2854ad4725dcf0d3/check-runs` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2146` | 1 |
| Atomaton Runner | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2449` | 1 |
| Atomaton Runner | `api repos/:repo/git/ref/heads/atomaton/issue-2217` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2437` | 1 |
| Atomaton Runner | `api repos/:repo/git/refs/heads/atomaton/issue-2448` | 1 |
| Atomaton Runner | `api repos/:repo/issues` | 1 |
| Atomaton Runner | `workflow view` | 1 |
| **Atomaton Patrol** | (all) | 636 |
| Atomaton Patrol | `api graphql` | 240 |
| Atomaton Patrol | `api repos/:repo/issues/:n/comments` | 215 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts/:n/zip` | 71 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n` | 37 |
| Atomaton Patrol | `api repos/:repo/issues/:n` | 23 |
| Atomaton Patrol | `api rate_limit` | 9 |
| Atomaton Patrol | `api repos/:repo/actions/artifacts` | 6 |
| Atomaton Patrol | `pr view` | 6 |
| Atomaton Patrol | `api repos/:repo/issues` | 4 |
| Atomaton Patrol | `run list` | 4 |
| Atomaton Patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |
| Atomaton Patrol | `api repos/:repo/commits/c66e2cd854152bde1569d7603d5e27909794787b/check-runs` | 2 |
| Atomaton Patrol | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |
| Atomaton Patrol | `api repos/:repo/issues/comments` | 2 |
| Atomaton Patrol | `issue list` | 2 |
| Atomaton Patrol | `api repos/:repo/actions/runs` | 1 |
| Atomaton Patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/539bf24ad3c2568da69862ecac7f8198dde3178a/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/635e8c49966a6e794854de8297534ff255baedbd/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/895d4c055817c1788348b75b687d7a72869c04c8/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/commits/fa97ec6929313c52662270628341fcd27afbcba2/check-runs` | 1 |
| Atomaton Patrol | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Patrol | `api repos/:repo/rules/branches/atomaton/issue-2146` | 1 |
| Atomaton Patrol | `label create` | 1 |
| **Atomaton Validate PR** | (all) | 368 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/comments` | 59 |
| Atomaton Validate PR | `pr view` | 50 |
| Atomaton Validate PR | `api graphql` | 44 |
| Atomaton Validate PR | `run list` | 32 |
| Atomaton Validate PR | `api repos/:repo/issues/:n` | 31 |
| Atomaton Validate PR | `release download` | 14 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n` | 12 |
| Atomaton Validate PR | `api repos/:repo/actions/runs/:n/jobs` | 10 |
| Atomaton Validate PR | `api repos/:repo/check-runs/:n` | 9 |
| Atomaton Validate PR | `workflow run` | 9 |
| Atomaton Validate PR | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 8 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2146` | 7 |
| Atomaton Validate PR | `api repos/:repo/collaborators/yuma-seno/permission` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/ac57294d5eab436b520cba66e4fceeffee0d9c9d/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/c66e2cd854152bde1569d7603d5e27909794787b/check-runs` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/df5e9f2df51815fa12ec14d2b24186e07e4324ff...ac57294d5eab436b520cba66e4fceeffee0d9c9d` | 6 |
| Atomaton Validate PR | `api repos/:repo/compare/df5e9f2df51815fa12ec14d2b24186e07e4324ff...c66e2cd854152bde1569d7603d5e27909794787b` | 6 |
| Atomaton Validate PR | `api repos/:repo/commits/fa97ec6929313c52662270628341fcd27afbcba2/check-runs` | 5 |
| Atomaton Validate PR | `api repos/:repo/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/635e8c49966a6e794854de8297534ff255baedbd/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/7f0075409aba9c19797ed1297b08877b3b899765/check-runs` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/6914815651671636a9caf9059494b1cf66584a8e...635e8c49966a6e794854de8297534ff255baedbd` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/a55386a93aede66549d0339ac7638c7efdf8e998...7f0075409aba9c19797ed1297b08877b3b899765` | 4 |
| Atomaton Validate PR | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...fa97ec6929313c52662270628341fcd27afbcba2` | 4 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-1974` | 4 |
| Atomaton Validate PR | `workflow view` | 4 |
| Atomaton Validate PR | `api repos/:repo/commits/895d4c055817c1788348b75b687d7a72869c04c8/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/commits/99cd4d366f92c4250110aabffef4445a3725dd56/check-runs` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...99cd4d366f92c4250110aabffef4445a3725dd56` | 2 |
| Atomaton Validate PR | `api repos/:repo/compare/df5e9f2df51815fa12ec14d2b24186e07e4324ff...895d4c055817c1788348b75b687d7a72869c04c8` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2148` | 2 |
| Atomaton Validate PR | `api repos/:repo/rules/branches/atomaton/issue-2217` | 2 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels` | 1 |
| Atomaton Validate PR | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |
| Atomaton Validate PR | `issue comment` | 1 |
| Atomaton Validate PR | `label create` | 1 |
| **Atomaton Check** | (all) | 76 |
| Atomaton Check | `api repos/:repo/issues/:n/comments` | 16 |
| Atomaton Check | `api graphql` | 9 |
| Atomaton Check | `api repos/:repo/commits/:sha/branches-where-head` | 7 |
| Atomaton Check | `run list` | 7 |
| Atomaton Check | `workflow run` | 7 |
| Atomaton Check | `api repos/:repo/pulls/:n/files` | 6 |
| Atomaton Check | `pr view` | 6 |
| Atomaton Check | `api repos/:repo/issues/:n` | 5 |
| Atomaton Check | `api repos/:repo/actions/runs/:n/jobs` | 1 |
| Atomaton Check | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |
| Atomaton Check | `api repos/:repo/commits/635e8c49966a6e794854de8297534ff255baedbd/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/7f0075409aba9c19797ed1297b08877b3b899765/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/895d4c055817c1788348b75b687d7a72869c04c8/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/ac57294d5eab436b520cba66e4fceeffee0d9c9d/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/c66e2cd854152bde1569d7603d5e27909794787b/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/d9ab86db2845bea946988ec7520a6b855d132dcd/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/commits/fa97ec6929313c52662270628341fcd27afbcba2/check-runs` | 1 |
| Atomaton Check | `api repos/:repo/git/ref/heads/atomaton/issue-2217` | 1 |
| Atomaton Check | `issue comment` | 1 |
| Atomaton Check | `issue edit` | 1 |
| Atomaton Check | `label create` | 1 |
| **Atomaton Merge Queue** | (all) | 19 |
| Atomaton Merge Queue | `api graphql` | 2 |
| Atomaton Merge Queue | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Merge Queue | `api repos/:repo/pulls/:n/files` | 2 |
| Atomaton Merge Queue | `issue comment` | 2 |
| Atomaton Merge Queue | `pr view` | 2 |
| Atomaton Merge Queue | `api repos/:repo/actions/runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/commits/ac57294d5eab436b520cba66e4fceeffee0d9c9d/check-runs` | 1 |
| Atomaton Merge Queue | `api repos/:repo/compare/atomaton/issue-2146...ac57294d5eab436b520cba66e4fceeffee0d9c9d` | 1 |
| Atomaton Merge Queue | `api repos/:repo/merges` | 1 |
| Atomaton Merge Queue | `api repos/:repo/pulls` | 1 |
| Atomaton Merge Queue | `api repos/:repo/rules/branches/atomaton/issue-2146` | 1 |
| Atomaton Merge Queue | `run list` | 1 |
| Atomaton Merge Queue | `workflow run` | 1 |
| **Atomaton Manual Comment** | (all) | 14 |
| Atomaton Manual Comment | `run list` | 5 |
| Atomaton Manual Comment | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n/comments` | 2 |
| Atomaton Manual Comment | `api repos/:repo/issues/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/issues/comments/:n` | 1 |
| Atomaton Manual Comment | `api repos/:repo/pulls/:n/files` | 1 |
| Atomaton Manual Comment | `pr view` | 1 |
| Atomaton Manual Comment | `workflow run` | 1 |
| **Atomaton New Release** | (all) | 2 |
| Atomaton New Release | `api repos/:repo/releases/latest` | 1 |
| Atomaton New Release | `issue list` | 1 |

Total: 3374 calls.

### By hour

| hour (UTC) | runs | calls | 304 | by workflow |
| --- | --- | --- | --- | --- |
| 2026-12-30 10:00 | 32 | 3261 | 832 | Atomaton Validate PR: 209, Atomaton Check: 118, Atomaton Runner: 1808, Atomaton Patrol: 1121, Atomaton New Release: 2, Atomaton Deploy: 3 |
| 2026-12-30 11:00 | 59 | 5125 | 1111 | Atomaton Validate PR: 417, Atomaton Manual Comment: 138, Atomaton Runner: 3101, Atomaton Check: 57, Atomaton Patrol: 1338, Atomaton Merge Queue: 62, Atomaton Deploy: 10, Atomaton New Release: 2 |
| 2026-12-30 12:00 | 49 | 3739 | 933 | Atomaton Validate PR: 339, Atomaton Runner: 1845, Atomaton Check: 107, Atomaton Manual Comment: 122, Atomaton Patrol: 1246, Atomaton Merge Queue: 43, Atomaton Deploy: 7, Atomaton New Release: 4, Atomaton Deploy Entry: 1, Atomaton Update: 16, Atomaton PR Closed: 9 |
| 2026-12-30 13:00 | 24 | 2261 | 596 | Atomaton Merge Queue: 54, Atomaton Validate PR: 116, Atomaton Check: 111, Atomaton Runner: 939, Atomaton Patrol: 1037, Atomaton Manual Comment: 2, Atomaton New Release: 2 |
| 2026-12-30 14:00 | 45 | 4275 | 990 | Atomaton Validate PR: 456, Atomaton Manual Comment: 28, Atomaton Check: 44, Atomaton Runner: 2562, Atomaton Patrol: 1183, Atomaton New Release: 2 |
| 2026-12-30 15:00 | 25 | 2423 | 566 | Atomaton Validate PR: 157, Atomaton Patrol: 636, Atomaton Runner: 1555, Atomaton Check: 54, Atomaton New Release: 2, Atomaton Merge Queue: 19 |

### Quotas by hour

Lowest `remaining` / `limit` GitHub returned in the hour. Jobs read it now and then, not after every call, so the real low can be lower. `unknown`: not read in that hour. A quota is shared by everything that uses its token, so figures of two repositories are not to be added.

| hour (UTC) | github.token core | github.token graphql | github.token search | github.token code_search | ATOMATON_UPDATE_TOKEN core | ATOMATON_UPDATE_TOKEN graphql |
| --- | --- | --- | --- | --- | --- | --- |
| 2026-12-30 10:00 | 4456 / 5000 | 4536 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-30 11:00 | 4410 / 5000 | 4627 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-30 12:00 | 4359 / 5000 | 4523 / 5000 | 30 / 30 | 10 / 10 | 4978 / 5000 | 4984 / 5000 |
| 2026-12-30 13:00 | 4642 / 5000 | 4653 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-30 14:00 | 4394 / 5000 | 4695 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |
| 2026-12-30 15:00 | 4491 / 5000 | 4491 / 5000 | 30 / 30 | 10 / 10 | unknown | unknown |

### By run (latest 20)

| run | workflow / job | endpoint | calls | 304 | core.used Δ | graphql.used Δ |
| --- | --- | --- | --- | --- | --- | --- |
| **52776395630#1** |  |  | 50 | 10 |  |  |
| 52776395630 | Atomaton Validate PR / machinery | `api repos/:repo/compare/df5e9f2df51815fa12ec14d2b24186e07e4324ff...c66e2cd854152bde1569d7603d5e27909794787b` | 1 |  |  |  |
| 52776395630 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 52776395630 | Atomaton Validate PR / validate | `api graphql` | 10 |  |  |  |
| 52776395630 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52776395630 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 52776395630 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 52776395630 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 52776395630 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 52776395630 | Atomaton Validate PR / validate | `api repos/:repo/commits/c66e2cd854152bde1569d7603d5e27909794787b/check-runs` | 2 |  |  |  |
| 52776395630 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52776395630 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52776395630 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52776395630 | Atomaton Validate PR / validate | `api repos/:repo/compare/df5e9f2df51815fa12ec14d2b24186e07e4324ff...c66e2cd854152bde1569d7603d5e27909794787b` | 1 |  |  |  |
| 52776395630 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2146` | 1 |  |  |  |
| 52776395630 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 52776395630 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **52774273158#1** |  |  | 186 | 40 | -396 | 122 |
| 52774273158 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 48 |  |  |  |
| 52774273158 | Atomaton Runner / run | `api graphql` | 37 |  |  |  |
| 52774273158 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 20 |  |  |  |
| 52774273158 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 52774273158 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 52774273158 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 9 |  |  |  |
| 52774273158 | Atomaton Runner / run | `api repos/:repo/commits/fa97ec6929313c52662270628341fcd27afbcba2/check-runs` | 6 |  |  |  |
| 52774273158 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-1974` | 6 |  |  |  |
| 52774273158 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 52774273158 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 52774273158 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-1974...fa97ec6929313c52662270628341fcd27afbcba2` | 4 |  |  |  |
| 52774273158 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 52774273158 | Atomaton Runner / run | `issue view` | 4 |  |  |  |
| 52774273158 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 52774273158 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52774273158 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 52774273158 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52774273158 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52774273158 | Atomaton Runner / run | `api repos/:repo/issues` | 1 |  |  |  |
| 52774273158 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 52774273158 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 52774273158 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 52774273158 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 52774273158 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 52774273158 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 52774273158 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **52775859016#1** |  |  | 142 | 15 | 75 | 52 |
| 52775859016 | Atomaton Runner / run | `api graphql` | 57 |  |  |  |
| 52775859016 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 31 |  |  |  |
| 52775859016 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 16 |  |  |  |
| 52775859016 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 52775859016 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 52775859016 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52775859016 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 52775859016 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2448` | 2 |  |  |  |
| 52775859016 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 52775859016 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 52775859016 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52775859016 | Atomaton Runner / run | `api repos/:repo/commits/7f0075409/check-runs` | 1 |  |  |  |
| 52775859016 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2217` | 1 |  |  |  |
| 52775859016 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 52775859016 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 52775859016 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 52775859016 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 52775859016 | Atomaton Runner / run | `issue close` | 1 |  |  |  |
| 52775859016 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 52775859016 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 52775859016 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| 52775859016 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **52777262443#1** |  |  | 604 | 220 | 221 | 132 |
| 52777262443 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52777262443 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 52777262443 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 47 |  |  |  |
| 52777262443 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 52777262443 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52777262443 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| 52777262443 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/comments` | 215 |  |  |  |
| 52777262443 | Atomaton Patrol / patrol | `api graphql` | 136 |  |  |  |
| 52777262443 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n` | 37 |  |  |  |
| 52777262443 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n` | 21 |  |  |  |
| 52777262443 | Atomaton Patrol / patrol | `pr view` | 6 |  |  |  |
| 52777262443 | Atomaton Patrol / patrol | `api repos/:repo/issues` | 4 |  |  |  |
| 52777262443 | Atomaton Patrol / patrol | `run list` | 4 |  |  |  |
| 52777262443 | Atomaton Patrol / patrol | `api rate_limit` | 3 |  |  |  |
| 52777262443 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs/:n/jobs` | 2 |  |  |  |
| 52777262443 | Atomaton Patrol / patrol | `api repos/:repo/commits/c66e2cd854152bde1569d7603d5e27909794787b/check-runs` | 2 |  |  |  |
| 52777262443 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 2 |  |  |  |
| 52777262443 | Atomaton Patrol / patrol | `issue list` | 2 |  |  |  |
| 52777262443 | Atomaton Patrol / patrol | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52777262443 | Atomaton Patrol / patrol | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52777262443 | Atomaton Patrol / patrol | `api repos/:repo/commits/539bf24ad3c2568da69862ecac7f8198dde3178a/check-runs` | 1 |  |  |  |
| 52777262443 | Atomaton Patrol / patrol | `api repos/:repo/commits/635e8c49966a6e794854de8297534ff255baedbd/check-runs` | 1 |  |  |  |
| 52777262443 | Atomaton Patrol / patrol | `api repos/:repo/commits/895d4c055817c1788348b75b687d7a72869c04c8/check-runs` | 1 |  |  |  |
| 52777262443 | Atomaton Patrol / patrol | `api repos/:repo/commits/fa97ec6929313c52662270628341fcd27afbcba2/check-runs` | 1 |  |  |  |
| 52777262443 | Atomaton Patrol / patrol | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 52777262443 | Atomaton Patrol / patrol | `api repos/:repo/rules/branches/atomaton/issue-2146` | 1 |  |  |  |
| 52777262443 | Atomaton Patrol / patrol | `label create` | 1 |  |  |  |
| 52777262443 | Atomaton Patrol / dashboard | `api graphql` | 104 |  |  |  |
| 52777262443 | Atomaton Patrol / dashboard | `api rate_limit` | 2 |  |  |  |
| **52777310525#1** |  |  | 2 | 0 |  |  |
| 52777310525 | Atomaton New Release / notify | `api repos/:repo/releases/latest` | 1 |  |  |  |
| 52777310525 | Atomaton New Release / notify | `issue list` | 1 |  |  |  |
| **52777724027#1** |  |  | 33 | 6 |  |  |
| 52777724027 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 52777724027 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 52777724027 | Atomaton Check / signal-validation | `api repos/:repo/commits/d9ab86db2845bea946988ec7520a6b855d132dcd/check-runs` | 1 |  |  |  |
| 52777724027 | Atomaton Check / launch-gate | `api graphql` | 9 |  |  |  |
| 52777724027 | Atomaton Check / launch-gate | `api repos/:repo/issues/:n/comments` | 9 |  |  |  |
| 52777724027 | Atomaton Check / launch-gate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 52777724027 | Atomaton Check / launch-gate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52777724027 | Atomaton Check / launch-gate | `api repos/:repo/git/ref/heads/atomaton/issue-2217` | 1 |  |  |  |
| 52777724027 | Atomaton Check / launch-gate | `issue comment` | 1 |  |  |  |
| 52777724027 | Atomaton Check / launch-gate | `issue edit` | 1 |  |  |  |
| 52777724027 | Atomaton Check / launch-gate | `label create` | 1 |  |  |  |
| 52777724027 | Atomaton Check / launch-gate | `run list` | 1 |  |  |  |
| 52777724027 | Atomaton Check / launch-gate | `workflow run` | 1 |  |  |  |
| **52776717479#1** |  |  | 145 | 27 | 135 | 80 |
| 52776717479 | Atomaton Runner / run | `api graphql` | 28 |  |  |  |
| 52776717479 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 28 |  |  |  |
| 52776717479 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 52776717479 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 52776717479 | Atomaton Runner / run | `pr view` | 11 |  |  |  |
| 52776717479 | Atomaton Runner / run | `api repos/:repo/commits/c66e2cd854152bde1569d7603d5e27909794787b/check-runs` | 7 |  |  |  |
| 52776717479 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2146` | 7 |  |  |  |
| 52776717479 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 4 |  |  |  |
| 52776717479 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 4 |  |  |  |
| 52776717479 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2146...c66e2cd854152bde1569d7603d5e27909794787b` | 4 |  |  |  |
| 52776717479 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 52776717479 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 52776717479 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52776717479 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 52776717479 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 2 |  |  |  |
| 52776717479 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52776717479 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52776717479 | Atomaton Runner / run | `api repos/:repo/git/refs/heads/atomaton/issue-2437` | 1 |  |  |  |
| 52776717479 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 52776717479 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 52776717479 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 52776717479 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 52776717479 | Atomaton Runner / run | `pr merge` | 1 |  |  |  |
| 52776717479 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **52776806762#1** |  |  | 108 | 24 | 127 | 75 |
| 52776806762 | Atomaton Runner / run | `api graphql` | 38 |  |  |  |
| 52776806762 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 20 |  |  |  |
| 52776806762 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 12 |  |  |  |
| 52776806762 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 52776806762 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 7 |  |  |  |
| 52776806762 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 52776806762 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52776806762 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 52776806762 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 52776806762 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 52776806762 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52776806762 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2217` | 1 |  |  |  |
| 52776806762 | Atomaton Runner / run | `api repos/:repo/git/ref/heads/atomaton/issue-2217` | 1 |  |  |  |
| 52776806762 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 52776806762 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 52776806762 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| 52776806762 | Atomaton Runner / run | `workflow view` | 1 |  |  |  |
| **52776878235#1** |  |  | 129 | 42 | 148 | 89 |
| 52776878235 | Atomaton Runner / run | `api graphql` | 25 |  |  |  |
| 52776878235 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 52776878235 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 52776878235 | Atomaton Runner / run | `run list` | 16 |  |  |  |
| 52776878235 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 8 |  |  |  |
| 52776878235 | Atomaton Runner / run | `pr view` | 7 |  |  |  |
| 52776878235 | Atomaton Runner / run | `api repos/:repo/commits/fa97ec6929313c52662270628341fcd27afbcba2/check-runs` | 4 |  |  |  |
| 52776878235 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 52776878235 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-1974` | 4 |  |  |  |
| 52776878235 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52776878235 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 52776878235 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 2 |  |  |  |
| 52776878235 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 52776878235 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-1974...fa97ec6929313c52662270628341fcd27afbcba2` | 2 |  |  |  |
| 52776878235 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 52776878235 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 52776878235 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52776878235 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 52776878235 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 52776878235 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 52776878235 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **52778143738#1** |  |  | 13 | 1 |  |  |
| 52778143738 | Atomaton Validate PR / machinery | `api repos/:repo/compare/df5e9f2df51815fa12ec14d2b24186e07e4324ff...ac57294d5eab436b520cba66e4fceeffee0d9c9d` | 1 |  |  |  |
| 52778143738 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 52778143738 | Atomaton Validate PR / validate | `api repos/:repo/commits/ac57294d5eab436b520cba66e4fceeffee0d9c9d/check-runs` | 2 |  |  |  |
| 52778143738 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 52778143738 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52778143738 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 52778143738 | Atomaton Validate PR / validate | `api repos/:repo/compare/df5e9f2df51815fa12ec14d2b24186e07e4324ff...ac57294d5eab436b520cba66e4fceeffee0d9c9d` | 1 |  |  |  |
| 52778143738 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2146` | 1 |  |  |  |
| 52778143738 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 52778143738 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 52778143738 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **52778431467#1** |  |  | 7 | 0 |  |  |
| 52778431467 | Atomaton Check / atomaton-check | `api repos/:repo/commits/:sha/branches-where-head` | 1 |  |  |  |
| 52778431467 | Atomaton Check / atomaton-check | `api repos/:repo/issues/:n/comments` | 1 |  |  |  |
| 52778431467 | Atomaton Check / signal-validation | `api repos/:repo/commits/ac57294d5eab436b520cba66e4fceeffee0d9c9d/check-runs` | 1 |  |  |  |
| 52778431467 | Atomaton Check / signal-validation | `api repos/:repo/pulls/:n/files` | 1 |  |  |  |
| 52778431467 | Atomaton Check / signal-validation | `pr view` | 1 |  |  |  |
| 52778431467 | Atomaton Check / signal-validation | `run list` | 1 |  |  |  |
| 52778431467 | Atomaton Check / signal-validation | `workflow run` | 1 |  |  |  |
| **52774765440#1** |  |  | 156 | 33 | 342 | 228 |
| 52774765440 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 54 |  |  |  |
| 52774765440 | Atomaton Runner / run | `api graphql` | 24 |  |  |  |
| 52774765440 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 19 |  |  |  |
| 52774765440 | Atomaton Runner / run | `run list` | 15 |  |  |  |
| 52774765440 | Atomaton Runner / run | `pr view` | 8 |  |  |  |
| 52774765440 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2146` | 4 |  |  |  |
| 52774765440 | Atomaton Runner / run | `api repos/:repo/commits/ac57294d5eab436b520cba66e4fceeffee0d9c9d/check-runs` | 3 |  |  |  |
| 52774765440 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 52774765440 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 3 |  |  |  |
| 52774765440 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52774765440 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 2 |  |  |  |
| 52774765440 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 2 |  |  |  |
| 52774765440 | Atomaton Runner / run | `api repos/:repo/collaborators` | 2 |  |  |  |
| 52774765440 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 52774765440 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2146...ac57294d5eab436b520cba66e4fceeffee0d9c9d` | 2 |  |  |  |
| 52774765440 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 52774765440 | Atomaton Runner / run | `pr list` | 2 |  |  |  |
| 52774765440 | Atomaton Runner / run | `workflow run` | 2 |  |  |  |
| 52774765440 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52774765440 | Atomaton Runner / run | `api repos/:repo/commits/895d4c055817c1788348b75b687d7a72869c04c8/check-runs` | 1 |  |  |  |
| 52774765440 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 52774765440 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 52774765440 | Atomaton Runner / run | `pr edit` | 1 |  |  |  |
| **52777586024#1** |  |  | 110 | 14 | 91 | -425 |
| 52777586024 | Atomaton Runner / run | `api graphql` | 37 |  |  |  |
| 52777586024 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 21 |  |  |  |
| 52777586024 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 15 |  |  |  |
| 52777586024 | Atomaton Runner / run | `run list` | 8 |  |  |  |
| 52777586024 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 4 |  |  |  |
| 52777586024 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52777586024 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2437` | 2 |  |  |  |
| 52777586024 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 2 |  |  |  |
| 52777586024 | Atomaton Runner / run | `issue comment` | 2 |  |  |  |
| 52777586024 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52777586024 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52777586024 | Atomaton Runner / run | `api repos/:repo/commits/atomaton/issue-2437/check-runs` | 1 |  |  |  |
| 52777586024 | Atomaton Runner / run | `api repos/:repo/commits/c66e2cd850/check-runs` | 1 |  |  |  |
| 52777586024 | Atomaton Runner / run | `api repos/:repo/commits/c66e2cd854152bde1569d7603d5e27909794787b/check-runs` | 1 |  |  |  |
| 52777586024 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2146` | 1 |  |  |  |
| 52777586024 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 52777586024 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fin-progress` | 1 |  |  |  |
| 52777586024 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels/atomaton%2Fwaiting-for-person` | 1 |  |  |  |
| 52777586024 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 52777586024 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 52777586024 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 52777586024 | Atomaton Runner / run | `issue close` | 1 |  |  |  |
| 52777586024 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 52777586024 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 52777586024 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 52777586024 | Atomaton Runner / run | `pr view` | 1 |  |  |  |
| **52778417522#1** |  |  | 118 | 28 | 25 | -502 |
| 52778417522 | Atomaton Runner / run | `api graphql` | 22 |  |  |  |
| 52778417522 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 18 |  |  |  |
| 52778417522 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 14 |  |  |  |
| 52778417522 | Atomaton Runner / run | `run list` | 13 |  |  |  |
| 52778417522 | Atomaton Runner / run | `pr view` | 10 |  |  |  |
| 52778417522 | Atomaton Runner / run | `api repos/:repo/commits/ac57294d5eab436b520cba66e4fceeffee0d9c9d/check-runs` | 5 |  |  |  |
| 52778417522 | Atomaton Runner / run | `api repos/:repo/rules/branches/atomaton/issue-2146` | 5 |  |  |  |
| 52778417522 | Atomaton Runner / run | `api repos/:repo/pulls/:n/files` | 4 |  |  |  |
| 52778417522 | Atomaton Runner / run | `api repos/:repo/actions/runs` | 3 |  |  |  |
| 52778417522 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 52778417522 | Atomaton Runner / run | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 3 |  |  |  |
| 52778417522 | Atomaton Runner / run | `api repos/:repo/compare/atomaton/issue-2146...ac57294d5eab436b520cba66e4fceeffee0d9c9d` | 3 |  |  |  |
| 52778417522 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 52778417522 | Atomaton Runner / run | `api repos/:repo/pulls/:n` | 3 |  |  |  |
| 52778417522 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52778417522 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52778417522 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52778417522 | Atomaton Runner / run | `api repos/:repo/pulls/:n/comments` | 1 |  |  |  |
| 52778417522 | Atomaton Runner / run | `api repos/:repo/pulls/:n/reviews` | 1 |  |  |  |
| 52778417522 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 52778417522 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 52778417522 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **52779663453#1** |  |  | 12 | 1 |  |  |
| 52779663453 | Atomaton Validate PR / machinery | `api repos/:repo/compare/df5e9f2df51815fa12ec14d2b24186e07e4324ff...ac57294d5eab436b520cba66e4fceeffee0d9c9d` | 1 |  |  |  |
| 52779663453 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 52779663453 | Atomaton Validate PR / validate | `api repos/:repo/commits/ac57294d5eab436b520cba66e4fceeffee0d9c9d/check-runs` | 2 |  |  |  |
| 52779663453 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 52779663453 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52779663453 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52779663453 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52779663453 | Atomaton Validate PR / validate | `api repos/:repo/compare/df5e9f2df51815fa12ec14d2b24186e07e4324ff...ac57294d5eab436b520cba66e4fceeffee0d9c9d` | 1 |  |  |  |
| 52779663453 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2146` | 1 |  |  |  |
| 52779663453 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| **52780001196#1** |  |  | 114 | 28 | 20 | 14 |
| 52780001196 | Atomaton Runner / run | `api graphql` | 43 |  |  |  |
| 52780001196 | Atomaton Runner / run | `api repos/:repo/issues/:n/comments` | 24 |  |  |  |
| 52780001196 | Atomaton Runner / run | `api repos/:repo/issues/:n` | 18 |  |  |  |
| 52780001196 | Atomaton Runner / run | `run list` | 12 |  |  |  |
| 52780001196 | Atomaton Runner / run | `api repos/:repo/issues/comments/:n` | 3 |  |  |  |
| 52780001196 | Atomaton Runner / run | `api rate_limit` | 2 |  |  |  |
| 52780001196 | Atomaton Runner / run | `api repos/:repo/collaborators/yuma-seno/permission` | 2 |  |  |  |
| 52780001196 | Atomaton Runner / run | `api repos/:repo/actions/runs/:n` | 1 |  |  |  |
| 52780001196 | Atomaton Runner / run | `api repos/:repo/collaborators` | 1 |  |  |  |
| 52780001196 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2217` | 1 |  |  |  |
| 52780001196 | Atomaton Runner / run | `api repos/:repo/git/matching-refs/heads/atomaton/issue-2449` | 1 |  |  |  |
| 52780001196 | Atomaton Runner / run | `api repos/:repo/issues/:n/labels` | 1 |  |  |  |
| 52780001196 | Atomaton Runner / run | `api repos/:repo/pulls` | 1 |  |  |  |
| 52780001196 | Atomaton Runner / run | `issue view` | 1 |  |  |  |
| 52780001196 | Atomaton Runner / run | `label create` | 1 |  |  |  |
| 52780001196 | Atomaton Runner / run | `pr list` | 1 |  |  |  |
| 52780001196 | Atomaton Runner / run | `workflow run` | 1 |  |  |  |
| **52781380781#1** |  |  | 50 | 10 |  |  |
| 52781380781 | Atomaton Validate PR / machinery | `api repos/:repo/compare/df5e9f2df51815fa12ec14d2b24186e07e4324ff...ac57294d5eab436b520cba66e4fceeffee0d9c9d` | 1 |  |  |  |
| 52781380781 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 52781380781 | Atomaton Validate PR / validate | `api graphql` | 10 |  |  |  |
| 52781380781 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n/comments` | 10 |  |  |  |
| 52781380781 | Atomaton Validate PR / validate | `run list` | 8 |  |  |  |
| 52781380781 | Atomaton Validate PR / validate | `api repos/:repo/issues/:n` | 5 |  |  |  |
| 52781380781 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n` | 3 |  |  |  |
| 52781380781 | Atomaton Validate PR / validate | `pr view` | 3 |  |  |  |
| 52781380781 | Atomaton Validate PR / validate | `api repos/:repo/commits/ac57294d5eab436b520cba66e4fceeffee0d9c9d/check-runs` | 2 |  |  |  |
| 52781380781 | Atomaton Validate PR / validate | `api repos/:repo/actions/runs/:n/jobs` | 1 |  |  |  |
| 52781380781 | Atomaton Validate PR / validate | `api repos/:repo/check-runs/:n` | 1 |  |  |  |
| 52781380781 | Atomaton Validate PR / validate | `api repos/:repo/collaborators/yuma-seno/permission` | 1 |  |  |  |
| 52781380781 | Atomaton Validate PR / validate | `api repos/:repo/compare/df5e9f2df51815fa12ec14d2b24186e07e4324ff...ac57294d5eab436b520cba66e4fceeffee0d9c9d` | 1 |  |  |  |
| 52781380781 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-2146` | 1 |  |  |  |
| 52781380781 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 52781380781 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| **52781886521#1** |  |  | 13 | 1 |  |  |
| 52781886521 | Atomaton Validate PR / machinery | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...99cd4d366f92c4250110aabffef4445a3725dd56` | 1 |  |  |  |
| 52781886521 | Atomaton Validate PR / machinery | `pr view` | 1 |  |  |  |
| 52781886521 | Atomaton Validate PR / validate | `api repos/:repo/commits/99cd4d366f92c4250110aabffef4445a3725dd56/check-runs` | 2 |  |  |  |
| 52781886521 | Atomaton Validate PR / validate | `pr view` | 2 |  |  |  |
| 52781886521 | Atomaton Validate PR / validate | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52781886521 | Atomaton Validate PR / validate | `api repos/:repo/check-runs` | 1 |  |  |  |
| 52781886521 | Atomaton Validate PR / validate | `api repos/:repo/compare/beb180744adcdd1c456899fd3c4db74d1f73240b...99cd4d366f92c4250110aabffef4445a3725dd56` | 1 |  |  |  |
| 52781886521 | Atomaton Validate PR / validate | `api repos/:repo/rules/branches/atomaton/issue-1974` | 1 |  |  |  |
| 52781886521 | Atomaton Validate PR / validate | `release download` | 1 |  |  |  |
| 52781886521 | Atomaton Validate PR / validate | `workflow run` | 1 |  |  |  |
| 52781886521 | Atomaton Validate PR / validate | `workflow view` | 1 |  |  |  |
| **52782175128#1** |  |  | 32 | 0 | 28 | 0 |
| 52782175128 | Atomaton Patrol / prune-rescue | `api repos/:repo/git/matching-refs/heads/atomaton/rescue/` | 1 |  |  |  |
| 52782175128 | Atomaton Patrol / prune-rescue | `api repos/:repo/issues/:n` | 1 |  |  |  |
| 52782175128 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts/:n/zip` | 24 |  |  |  |
| 52782175128 | Atomaton Patrol / collect | `api repos/:repo/actions/artifacts` | 3 |  |  |  |
| 52782175128 | Atomaton Patrol / collect | `api rate_limit` | 2 |  |  |  |
| 52782175128 | Atomaton Patrol / collect | `api repos/:repo/issues/comments` | 1 |  |  |  |
| **52782644435#1** |  |  | 19 | 1 |  |  |
| 52782644435 | Atomaton Merge Queue / advance | `api graphql` | 2 |  |  |  |
| 52782644435 | Atomaton Merge Queue / advance | `api repos/:repo/issues/:n/comments` | 2 |  |  |  |
| 52782644435 | Atomaton Merge Queue / advance | `api repos/:repo/pulls/:n/files` | 2 |  |  |  |
| 52782644435 | Atomaton Merge Queue / advance | `issue comment` | 2 |  |  |  |
| 52782644435 | Atomaton Merge Queue / advance | `pr view` | 2 |  |  |  |
| 52782644435 | Atomaton Merge Queue / advance | `api repos/:repo/actions/runs` | 1 |  |  |  |
| 52782644435 | Atomaton Merge Queue / advance | `api repos/:repo/actions/workflows/atomaton-check.yml/runs` | 1 |  |  |  |
| 52782644435 | Atomaton Merge Queue / advance | `api repos/:repo/commits/ac57294d5eab436b520cba66e4fceeffee0d9c9d/check-runs` | 1 |  |  |  |
| 52782644435 | Atomaton Merge Queue / advance | `api repos/:repo/compare/atomaton/issue-2146...ac57294d5eab436b520cba66e4fceeffee0d9c9d` | 1 |  |  |  |
| 52782644435 | Atomaton Merge Queue / advance | `api repos/:repo/merges` | 1 |  |  |  |
| 52782644435 | Atomaton Merge Queue / advance | `api repos/:repo/pulls` | 1 |  |  |  |
| 52782644435 | Atomaton Merge Queue / advance | `api repos/:repo/rules/branches/atomaton/issue-2146` | 1 |  |  |  |
| 52782644435 | Atomaton Merge Queue / advance | `run list` | 1 |  |  |  |
| 52782644435 | Atomaton Merge Queue / advance | `workflow run` | 1 |  |  |  |
