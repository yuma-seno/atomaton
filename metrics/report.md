# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-22.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,596 | 0.5% | 34 | 4,391 | 6 | 7.0 |
| Last 30 days | 3,918 | 3.3% | 89 | 5,108 | 9 | 10.0 |
| Last year | 4,710 | 4% | 120 | 10,246 | 10 | 11.2 |
| All time | 4,710 | 4% | 120 | 10,246 | 10 | 11.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,521 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

693 sessions.

**Ran to an end without a report:** 155 of 692 sessions whose last run the core recorded as `completed` — 22.4%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**490,351,498 tokens** over 898 runs that reported them, **99.4% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**92.4% of that prompt was served from cache**, over the 877 of 898 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 265,172 | 1,175,623 | 4,714,238 | 10,378,153 | 490,351,498 |
| messages per session | 40 | 125 | 272 | 345 | 39,357 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 242 | 34.9% |
| `engineer` | 224 | 32.3% |
| `atomaton` | 160 | 23.1% |
| `architect` | 62 | 8.9% |
| `designer` | 5 | 0.7% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 5,934 | 248 | 115 | 4.2% |
| `read` | 2,596 | 91 | 5 | 3.5% |
| `grep` | 1,675 | 139 | 6 | 8.3% |
| `edit` | 868 | 20 | 1 | 2.3% |
| `check_merge_readiness` | 447 | 6 | 1 | 1.3% |
| `create_pr` | 423 | 133 | 3 | 31.4% |
| `commit_and_push` | 388 | 25 | 2 | 6.4% |
| `request_close_issue` | 248 | 2 | 0 | 0.8% |
| `load_skill` | 209 | 5 | 2 | 2.4% |
| `get_pr` | 208 | 7 | 2 | 3.4% |
| `merge_pr` | 200 | 1 | 0 | 0.5% |
| `get_issue` | 183 | 3 | 0 | 1.6% |
| `write` | 164 | 4 | 0 | 2.4% |
| `create_sub_issue` | 160 | 7 | 2 | 4.4% |
| `get_issue_comments` | 155 | 6 | 2 | 3.9% |
| `fetch` | 148 | 7 | 0 | 4.7% |
| `search_code` | 144 | 0 | 0 | 0% |
| `get_check_runs` | 143 | 5 | 0 | 3.5% |
| `get_pr_diff` | 141 | 0 | 0 | 0% |
| `merge_base_into_branch` | 137 | 36 | 8 | 26.3% |
| `get_branch` | 129 | 3 | 0 | 2.3% |
| `render` | 112 | 1 | 0 | 0.9% |
| `launch_sub_agent` | 105 | 10 | 1 | 9.5% |
| `search_issues` | 105 | 1 | 0 | 1% |
| `glob` | 94 | 2 | 0 | 2.1% |
| `get_job_log` | 93 | 7 | 1 | 7.5% |
| `list_workflow_runs` | 91 | 1 | 0 | 1.1% |
| `get_workflow_run` | 90 | 1 | 3 | 1.1% |
| `update_pr` | 82 | 6 | 0 | 7.3% |
| `delegate` | 81 | 1 | 0 | 1.2% |
| `delegate_readonly_large` | 57 | 0 | 0 | 0% |
| `list` | 52 | 0 | 0 | 0% |
| `delegate_readonly` | 45 | 0 | 0 | 0% |
| `delegate_large` | 38 | 1 | 0 | 2.6% |
| `list_prs` | 24 | 0 | 0 | 0% |
| `sync_branch` | 24 | 10 | 0 | 41.7% |
| `get_pr_reviews` | 23 | 1 | 0 | 4.3% |
| `reload_environment` | 15 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `search_remote_code` | 12 | 5 | 0 | 41.7% |
| `publish_draft` | 10 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `edit_sub_issue_body` | 4 | 0 | 1 | 0% |
| `list_pr_review_comments` | 3 | 0 | 0 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `list_issues` | 2 | 0 | 0 | 0% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,147 | 69.9% |
| `edit` | 983 | 16.6% |
| `search` | 336 | 5.7% |
| `open` | 320 | 5.4% |
| `verify` | 148 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 108 | 51.7% |
| `japanese` | 84 | 40.2% |
| `invariant-shape` | 6 | 2.9% |
| `reference-repos` | 3 | 1.4% |
| `vector-design` | 3 | 1.4% |
| `web-search` | 3 | 1.4% |
| `agent-prompt-surface` | 1 | 0.5% |
| `environment` | 1 | 0.5% |

## Last 30 days

1,712 sessions.

**Ran to an end without a report:** 461 of 1,672 sessions whose last run the core recorded as `completed` — 27.6%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,630,398,759 tokens** over 1,903 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.1% of that prompt was served from cache**, over the 1,882 of 1,903 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 576,522 | 3,250,135 | 10,378,153 | 35,882,108 | 2,630,398,759 |
| messages per session | 79 | 225 | 340 | 598 | 175,258 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 617 | 36% |
| `engineer` | 573 | 33.5% |
| `atomaton` | 442 | 25.8% |
| `architect` | 72 | 4.2% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 32,604 | 818 | 495 | 2.5% |
| `read` | 19,576 | 220 | 19 | 1.1% |
| `grep` | 10,071 | 233 | 25 | 2.3% |
| `edit` | 5,764 | 141 | 1 | 2.4% |
| `load_skill` | 1,406 | 5 | 2 | 0.4% |
| `fetch` | 1,357 | 97 | 1 | 7.1% |
| `check_merge_readiness` | 1,229 | 16 | 1 | 1.3% |
| `get_pr` | 1,144 | 11 | 4 | 1% |
| `get_issue_comments` | 1,109 | 7 | 3 | 0.6% |
| `get_check_runs` | 1,106 | 40 | 0 | 3.6% |
| `commit_and_push` | 1,093 | 75 | 2 | 6.9% |
| `get_issue` | 962 | 4 | 2 | 0.4% |
| `create_pr` | 903 | 178 | 3 | 19.7% |
| `write` | 743 | 13 | 0 | 1.7% |
| `get_branch` | 656 | 7 | 0 | 1.1% |
| `get_pr_diff` | 609 | 1 | 0 | 0.2% |
| `list` | 605 | 4 | 0 | 0.7% |
| `request_close_issue` | 582 | 6 | 0 | 1% |
| `glob` | 579 | 2 | 1 | 0.3% |
| `merge_pr` | 512 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 464 | 1 | 0 | 0.2% |
| `search_code` | 394 | 0 | 2 | 0% |
| `search_issues` | 363 | 1 | 0 | 0.3% |
| `create_sub_issue` | 293 | 12 | 2 | 4.1% |
| `update_pr` | 278 | 21 | 0 | 7.6% |
| `list_pr_review_comments` | 250 | 0 | 0 | 0% |
| `merge_base_into_branch` | 212 | 40 | 8 | 18.9% |
| `launch_sub_agent` | 180 | 11 | 1 | 6.1% |
| `delegate` | 134 | 3 | 0 | 2.2% |
| `list_prs` | 134 | 0 | 4 | 0% |
| `render` | 133 | 1 | 0 | 0.8% |
| `search_remote_code` | 116 | 33 | 0 | 28.4% |
| `delegate_readonly` | 96 | 0 | 0 | 0% |
| `get_job_log` | 93 | 7 | 1 | 7.5% |
| `list_workflow_runs` | 91 | 1 | 0 | 1.1% |
| `get_workflow_run` | 90 | 1 | 3 | 1.1% |
| `delegate_readonly_large` | 74 | 0 | 0 | 0% |
| `delegate_large` | 65 | 3 | 0 | 4.6% |
| `create_root_issue` | 57 | 1 | 0 | 1.8% |
| `sync_branch` | 55 | 21 | 0 | 38.2% |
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
| `other` | 23,713 | 72.7% |
| `edit` | 3,652 | 11.2% |
| `search` | 2,739 | 8.4% |
| `open` | 1,375 | 4.2% |
| `verify` | 1,125 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 748 | 53.2% |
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

2,017 sessions.

**Ran to an end without a report:** 516 of 1,964 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,757,732,953 tokens** over 2,299 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,276 of 2,299 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 666,047 | 3,762,597 | 12,578,255 | 73,718,100 | 3,757,732,953 |
| messages per session | 87 | 241 | 402 | 731 | 227,378 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 743 | 36.8% |
| `engineer` | 671 | 33.3% |
| `atomaton` | 522 | 25.9% |
| `architect` | 73 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,951 | 986 | 616 | 2.4% |
| `read` | 25,867 | 253 | 19 | 1% |
| `grep` | 14,927 | 345 | 45 | 2.3% |
| `edit` | 7,938 | 176 | 1 | 2.2% |
| `fetch` | 2,410 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,496 | 20 | 4 | 1.3% |
| `load_skill` | 1,494 | 14 | 2 | 0.9% |
| `get_issue_comments` | 1,466 | 7 | 13 | 0.5% |
| `get_check_runs` | 1,452 | 53 | 0 | 3.7% |
| `check_merge_readiness` | 1,439 | 16 | 1 | 1.1% |
| `get_issue` | 1,327 | 18 | 7 | 1.4% |
| `commit_and_push` | 1,290 | 85 | 2 | 6.6% |
| `create_pr` | 1,073 | 233 | 3 | 21.7% |
| `list` | 989 | 9 | 0 | 0.9% |
| `write` | 943 | 15 | 0 | 1.6% |
| `glob` | 902 | 3 | 2 | 0.3% |
| `get_branch` | 864 | 7 | 0 | 0.8% |
| `get_pr_diff` | 749 | 4 | 0 | 0.5% |
| `request_close_issue` | 685 | 7 | 0 | 1% |
| `merge_pr` | 577 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 547 | 1 | 0 | 0.2% |
| `search_issues` | 495 | 1 | 3 | 0.2% |
| `search_code` | 446 | 0 | 2 | 0% |
| `create_sub_issue` | 315 | 12 | 2 | 3.8% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 278 | 21 | 0 | 7.6% |
| `merge_base_into_branch` | 216 | 40 | 8 | 18.5% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `launch_sub_agent` | 206 | 13 | 1 | 6.3% |
| `list_prs` | 201 | 0 | 4 | 0% |
| `delegate` | 163 | 3 | 0 | 1.8% |
| `search_remote_code` | 161 | 49 | 0 | 30.4% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_job_log` | 93 | 7 | 1 | 7.5% |
| `create_root_issue` | 91 | 2 | 0 | 2.2% |
| `list_workflow_runs` | 91 | 1 | 0 | 1.1% |
| `get_workflow_run` | 90 | 1 | 3 | 1.1% |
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
| `other` | 30,374 | 74.2% |
| `edit` | 4,307 | 10.5% |
| `search` | 3,266 | 8% |
| `open` | 1,638 | 4% |
| `verify` | 1,366 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 748 | 43.9% |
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

2,136 sessions.

**Ran to an end without a report:** 516 of 1,964 sessions whose last run the core recorded as `completed` — 26.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 119 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,757,732,953 tokens** over 2,299 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.7% of that prompt was served from cache**, over the 2,276 of 2,299 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 666,047 | 3,762,597 | 12,578,255 | 73,718,100 | 3,757,732,953 |
| messages per session | 81 | 237 | 401 | 731 | 227,878 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 756 | 35.4% |
| `reviewer` | 752 | 35.2% |
| `atomaton` | 546 | 25.6% |
| `architect` | 73 | 3.4% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,951 | 986 | 616 | 2.4% |
| `read` | 25,867 | 253 | 19 | 1% |
| `grep` | 14,927 | 345 | 45 | 2.3% |
| `edit` | 7,938 | 176 | 1 | 2.2% |
| `fetch` | 2,410 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `get_pr` | 1,496 | 20 | 4 | 1.3% |
| `load_skill` | 1,494 | 14 | 2 | 0.9% |
| `get_issue_comments` | 1,466 | 7 | 13 | 0.5% |
| `get_check_runs` | 1,452 | 53 | 0 | 3.7% |
| `check_merge_readiness` | 1,439 | 16 | 1 | 1.1% |
| `get_issue` | 1,327 | 18 | 7 | 1.4% |
| `commit_and_push` | 1,290 | 85 | 2 | 6.6% |
| `create_pr` | 1,073 | 233 | 3 | 21.7% |
| `list` | 989 | 9 | 0 | 0.9% |
| `write` | 943 | 15 | 0 | 1.6% |
| `glob` | 902 | 3 | 2 | 0.3% |
| `get_branch` | 864 | 7 | 0 | 0.8% |
| `get_pr_diff` | 749 | 4 | 0 | 0.5% |
| `request_close_issue` | 685 | 7 | 0 | 1% |
| `merge_pr` | 577 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 547 | 1 | 0 | 0.2% |
| `search_issues` | 495 | 1 | 3 | 0.2% |
| `search_code` | 446 | 0 | 2 | 0% |
| `create_sub_issue` | 315 | 12 | 2 | 3.8% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `update_pr` | 278 | 21 | 0 | 7.6% |
| `merge_base_into_branch` | 216 | 40 | 8 | 18.5% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `launch_sub_agent` | 206 | 13 | 1 | 6.3% |
| `list_prs` | 201 | 0 | 4 | 0% |
| `delegate` | 163 | 3 | 0 | 1.8% |
| `search_remote_code` | 161 | 49 | 0 | 30.4% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 125 | 0 | 0 | 0% |
| `get_job_log` | 93 | 7 | 1 | 7.5% |
| `create_root_issue` | 91 | 2 | 0 | 2.2% |
| `list_workflow_runs` | 91 | 1 | 0 | 1.1% |
| `get_workflow_run` | 90 | 1 | 3 | 1.1% |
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
| `other` | 30,374 | 74.2% |
| `edit` | 4,307 | 10.5% |
| `search` | 3,266 | 8% |
| `open` | 1,638 | 4% |
| `verify` | 1,366 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 748 | 43.9% |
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
| 2026-12-10 | `github` | 2 | 2 | could not post the push comment, so the dispatched run would have no ask to claim; validation was NOT dispatched |
| 2026-12-03 | `search` | 12 | 9 | could not save the search index; every search from here rebuilds it |
| 2026-12-03 | `search` | 3 | 3 | could not preload the reranker (EACCES), results are first-stage ordered |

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
