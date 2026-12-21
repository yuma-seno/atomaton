# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-21.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,565 | 0.5% | 35 | 4,391 | 6 | 7.2 |
| Last 30 days | 3,775 | 3.4% | 93 | 5,108 | 9 | 10.0 |
| Last year | 4,562 | 4.1% | 129 | 10,246 | 10 | 11.2 |
| All time | 4,562 | 4.1% | 129 | 10,246 | 10 | 11.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,373 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

692 sessions.

**Ran to an end without a report:** 147 of 691 sessions whose last run the core recorded as `completed` — 21.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**553,327,837 tokens** over 868 runs that reported them, **99.3% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93% of that prompt was served from cache**, over the 847 of 868 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 267,553 | 1,479,151 | 6,215,889 | 11,424,370 | 553,327,837 |
| messages per session | 41 | 132 | 294 | 345 | 40,686 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 236 | 34.1% |
| `engineer` | 229 | 33.1% |
| `atomaton` | 159 | 23% |
| `architect` | 62 | 9% |
| `designer` | 6 | 0.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,407 | 249 | 113 | 3.9% |
| `read` | 2,953 | 94 | 3 | 3.2% |
| `grep` | 1,788 | 130 | 4 | 7.3% |
| `edit` | 983 | 21 | 1 | 2.1% |
| `check_merge_readiness` | 414 | 9 | 0 | 2.2% |
| `create_pr` | 405 | 124 | 3 | 30.6% |
| `commit_and_push` | 382 | 22 | 2 | 5.8% |
| `load_skill` | 250 | 3 | 2 | 1.2% |
| `request_close_issue` | 234 | 0 | 0 | 0% |
| `get_pr` | 211 | 5 | 2 | 2.4% |
| `get_issue` | 201 | 3 | 0 | 1.5% |
| `merge_pr` | 192 | 1 | 0 | 0.5% |
| `get_issue_comments` | 184 | 4 | 2 | 2.2% |
| `fetch` | 183 | 8 | 0 | 4.4% |
| `write` | 178 | 4 | 0 | 2.2% |
| `get_check_runs` | 173 | 7 | 0 | 4% |
| `create_sub_issue` | 151 | 5 | 2 | 3.3% |
| `search_code` | 144 | 1 | 0 | 0.7% |
| `get_pr_diff` | 138 | 0 | 0 | 0% |
| `get_branch` | 124 | 1 | 0 | 0.8% |
| `render` | 112 | 1 | 0 | 0.9% |
| `search_issues` | 107 | 1 | 0 | 0.9% |
| `glob` | 103 | 3 | 0 | 2.9% |
| `launch_sub_agent` | 99 | 6 | 1 | 6.1% |
| `merge_base_into_branch` | 97 | 29 | 3 | 29.9% |
| `get_job_log` | 84 | 4 | 1 | 4.8% |
| `update_pr` | 84 | 7 | 0 | 8.3% |
| `get_workflow_run` | 81 | 4 | 2 | 4.9% |
| `delegate` | 76 | 1 | 0 | 1.3% |
| `list_workflow_runs` | 74 | 0 | 0 | 0% |
| `list` | 65 | 1 | 0 | 1.5% |
| `delegate_readonly_large` | 56 | 0 | 0 | 0% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `get_pr_reviews` | 40 | 1 | 0 | 2.5% |
| `delegate_large` | 35 | 1 | 0 | 2.9% |
| `list_prs` | 24 | 0 | 0 | 0% |
| `sync_branch` | 20 | 10 | 0 | 50% |
| `reload_environment` | 15 | 0 | 0 | 0% |
| `publish_draft` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `list_pr_review_comments` | 11 | 0 | 0 | 0% |
| `search_remote_code` | 10 | 5 | 0 | 50% |
| `list_issues` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `edit_sub_issue_body` | 4 | 0 | 1 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,523 | 70.6% |
| `edit` | 1,005 | 15.7% |
| `search` | 395 | 6.2% |
| `open` | 327 | 5.1% |
| `verify` | 157 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 128 | 51.2% |
| `japanese` | 101 | 40.4% |
| `invariant-shape` | 7 | 2.8% |
| `reference-repos` | 4 | 1.6% |
| `vector-design` | 3 | 1.2% |
| `web-search` | 3 | 1.2% |
| `environment` | 2 | 0.8% |
| `agent-prompt-surface` | 1 | 0.4% |
| `visual-design` | 1 | 0.4% |

## Last 30 days

1,674 sessions.

**Ran to an end without a report:** 446 of 1,634 sessions whose last run the core recorded as `completed` — 27.3%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**2,588,321,391 tokens** over 1,817 runs that reported them, **99.1% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.2% of that prompt was served from cache**, over the 1,796 of 1,817 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 601,324 | 3,331,928 | 10,570,996 | 35,882,108 | 2,588,321,391 |
| messages per session | 80 | 227 | 343 | 598 | 172,724 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 601 | 35.9% |
| `engineer` | 562 | 33.6% |
| `atomaton` | 432 | 25.8% |
| `architect` | 71 | 4.2% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 32,208 | 792 | 483 | 2.5% |
| `read` | 19,577 | 222 | 17 | 1.1% |
| `grep` | 10,037 | 222 | 23 | 2.2% |
| `edit` | 5,716 | 139 | 1 | 2.4% |
| `load_skill` | 1,403 | 3 | 2 | 0.2% |
| `fetch` | 1,367 | 97 | 1 | 7.1% |
| `check_merge_readiness` | 1,167 | 19 | 0 | 1.6% |
| `get_pr` | 1,118 | 9 | 4 | 0.8% |
| `get_check_runs` | 1,103 | 41 | 0 | 3.7% |
| `get_issue_comments` | 1,103 | 5 | 3 | 0.5% |
| `commit_and_push` | 1,058 | 72 | 2 | 6.8% |
| `get_issue` | 951 | 4 | 2 | 0.4% |
| `create_pr` | 868 | 168 | 3 | 19.4% |
| `write` | 736 | 12 | 0 | 1.6% |
| `get_branch` | 641 | 5 | 0 | 0.8% |
| `list` | 618 | 5 | 0 | 0.8% |
| `get_pr_diff` | 592 | 1 | 0 | 0.2% |
| `glob` | 583 | 3 | 1 | 0.5% |
| `request_close_issue` | 557 | 4 | 0 | 0.7% |
| `merge_pr` | 497 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 464 | 1 | 0 | 0.2% |
| `search_code` | 389 | 1 | 2 | 0.3% |
| `search_issues` | 360 | 1 | 0 | 0.3% |
| `create_sub_issue` | 283 | 10 | 2 | 3.5% |
| `update_pr` | 266 | 21 | 0 | 7.9% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `launch_sub_agent` | 173 | 7 | 1 | 4% |
| `merge_base_into_branch` | 169 | 33 | 3 | 19.5% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 131 | 0 | 4 | 0% |
| `delegate` | 126 | 3 | 0 | 2.4% |
| `search_remote_code` | 116 | 35 | 0 | 30.2% |
| `delegate_readonly` | 93 | 0 | 0 | 0% |
| `get_job_log` | 84 | 4 | 1 | 4.8% |
| `get_workflow_run` | 81 | 4 | 2 | 4.9% |
| `list_workflow_runs` | 74 | 0 | 0 | 0% |
| `delegate_readonly_large` | 73 | 0 | 0 | 0% |
| `delegate_large` | 62 | 3 | 0 | 4.8% |
| `create_root_issue` | 56 | 1 | 0 | 1.8% |
| `sync_branch` | 51 | 21 | 0 | 41.2% |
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
| `other` | 23,414 | 72.7% |
| `edit` | 3,590 | 11.1% |
| `search` | 2,733 | 8.5% |
| `open` | 1,356 | 4.2% |
| `verify` | 1,115 | 3.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 742 | 52.9% |
| `japanese` | 587 | 41.8% |
| `invariant-shape` | 20 | 1.4% |
| `web-search` | 16 | 1.1% |
| `project/conventions` | 15 | 1.1% |
| `environment` | 4 | 0.3% |
| `reference-repos` | 4 | 0.3% |
| `vector-design` | 4 | 0.3% |
| `pipeline-setup` | 3 | 0.2% |
| `visual-design` | 3 | 0.2% |
| `research/web-search` | 2 | 0.1% |
| `agent-prompt-surface` | 1 | 0.1% |
| `atomaton-surface` | 1 | 0.1% |
| `on-demand-audit` | 1 | 0.1% |

## Last year

1,976 sessions.

**Ran to an end without a report:** 501 of 1,923 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**3,703,343,879 tokens** over 2,210 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 2,187 of 2,210 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 699,510 | 3,818,849 | 12,578,255 | 73,718,100 | 3,703,343,879 |
| messages per session | 88 | 242 | 403 | 731 | 224,283 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 725 | 36.7% |
| `engineer` | 659 | 33.4% |
| `atomaton` | 512 | 25.9% |
| `architect` | 72 | 3.6% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,484 | 960 | 604 | 2.4% |
| `read` | 25,739 | 254 | 17 | 1% |
| `grep` | 14,822 | 334 | 43 | 2.3% |
| `edit` | 7,876 | 174 | 1 | 2.2% |
| `fetch` | 2,409 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,487 | 12 | 2 | 0.8% |
| `get_pr` | 1,468 | 18 | 4 | 1.2% |
| `get_issue_comments` | 1,458 | 5 | 13 | 0.3% |
| `get_check_runs` | 1,442 | 54 | 0 | 3.7% |
| `check_merge_readiness` | 1,374 | 19 | 0 | 1.4% |
| `get_issue` | 1,315 | 18 | 7 | 1.4% |
| `commit_and_push` | 1,254 | 81 | 2 | 6.5% |
| `create_pr` | 1,038 | 223 | 3 | 21.5% |
| `list` | 988 | 10 | 0 | 1% |
| `write` | 935 | 14 | 0 | 1.5% |
| `glob` | 902 | 4 | 2 | 0.4% |
| `get_branch` | 846 | 5 | 0 | 0.6% |
| `get_pr_diff` | 731 | 4 | 0 | 0.5% |
| `request_close_issue` | 660 | 5 | 0 | 0.8% |
| `merge_pr` | 562 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 546 | 1 | 0 | 0.2% |
| `search_issues` | 492 | 1 | 3 | 0.2% |
| `search_code` | 441 | 1 | 2 | 0.2% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 305 | 10 | 2 | 3.3% |
| `update_pr` | 266 | 21 | 0 | 7.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `launch_sub_agent` | 199 | 9 | 1 | 4.5% |
| `list_prs` | 198 | 0 | 4 | 0% |
| `merge_base_into_branch` | 173 | 33 | 3 | 19.1% |
| `search_remote_code` | 159 | 49 | 0 | 30.8% |
| `delegate` | 155 | 3 | 0 | 1.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 122 | 0 | 0 | 0% |
| `create_root_issue` | 89 | 2 | 0 | 2.2% |
| `get_job_log` | 84 | 4 | 1 | 4.8% |
| `get_workflow_run` | 81 | 4 | 2 | 4.9% |
| `delegate_readonly_large` | 80 | 0 | 3 | 0% |
| `list_workflow_runs` | 74 | 0 | 0 | 0% |
| `delegate_large` | 70 | 3 | 0 | 4.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `sync_branch` | 67 | 28 | 0 | 41.8% |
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
| `other` | 30,027 | 74.2% |
| `edit` | 4,222 | 10.4% |
| `search` | 3,260 | 8.1% |
| `open` | 1,619 | 4% |
| `verify` | 1,356 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 742 | 43.7% |
| `japanese` | 587 | 34.6% |
| `project/conventions` | 241 | 14.2% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 20 | 1.2% |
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

2,095 sessions.

**Ran to an end without a report:** 501 of 1,923 sessions whose last run the core recorded as `completed` — 26.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 119 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**3,703,343,879 tokens** over 2,210 runs that reported them, **98.7% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**93.8% of that prompt was served from cache**, over the 2,187 of 2,210 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 699,510 | 3,818,849 | 12,578,255 | 73,718,100 | 3,703,343,879 |
| messages per session | 81 | 238 | 402 | 731 | 224,783 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 744 | 35.5% |
| `reviewer` | 734 | 35% |
| `atomaton` | 536 | 25.6% |
| `architect` | 72 | 3.4% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,484 | 960 | 604 | 2.4% |
| `read` | 25,739 | 254 | 17 | 1% |
| `grep` | 14,822 | 334 | 43 | 2.3% |
| `edit` | 7,876 | 174 | 1 | 2.2% |
| `fetch` | 2,409 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,487 | 12 | 2 | 0.8% |
| `get_pr` | 1,468 | 18 | 4 | 1.2% |
| `get_issue_comments` | 1,458 | 5 | 13 | 0.3% |
| `get_check_runs` | 1,442 | 54 | 0 | 3.7% |
| `check_merge_readiness` | 1,374 | 19 | 0 | 1.4% |
| `get_issue` | 1,315 | 18 | 7 | 1.4% |
| `commit_and_push` | 1,254 | 81 | 2 | 6.5% |
| `create_pr` | 1,038 | 223 | 3 | 21.5% |
| `list` | 988 | 10 | 0 | 1% |
| `write` | 935 | 14 | 0 | 1.5% |
| `glob` | 902 | 4 | 2 | 0.4% |
| `get_branch` | 846 | 5 | 0 | 0.6% |
| `get_pr_diff` | 731 | 4 | 0 | 0.5% |
| `request_close_issue` | 660 | 5 | 0 | 0.8% |
| `merge_pr` | 562 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 546 | 1 | 0 | 0.2% |
| `search_issues` | 492 | 1 | 3 | 0.2% |
| `search_code` | 441 | 1 | 2 | 0.2% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 305 | 10 | 2 | 3.3% |
| `update_pr` | 266 | 21 | 0 | 7.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `launch_sub_agent` | 199 | 9 | 1 | 4.5% |
| `list_prs` | 198 | 0 | 4 | 0% |
| `merge_base_into_branch` | 173 | 33 | 3 | 19.1% |
| `search_remote_code` | 159 | 49 | 0 | 30.8% |
| `delegate` | 155 | 3 | 0 | 1.9% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 122 | 0 | 0 | 0% |
| `create_root_issue` | 89 | 2 | 0 | 2.2% |
| `get_job_log` | 84 | 4 | 1 | 4.8% |
| `get_workflow_run` | 81 | 4 | 2 | 4.9% |
| `delegate_readonly_large` | 80 | 0 | 3 | 0% |
| `list_workflow_runs` | 74 | 0 | 0 | 0% |
| `delegate_large` | 70 | 3 | 0 | 4.3% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `sync_branch` | 67 | 28 | 0 | 41.8% |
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
| `other` | 30,027 | 74.2% |
| `edit` | 4,222 | 10.4% |
| `search` | 3,260 | 8.1% |
| `open` | 1,619 | 4% |
| `verify` | 1,356 | 3.3% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 742 | 43.7% |
| `japanese` | 587 | 34.6% |
| `project/conventions` | 241 | 14.2% |
| `writing/japanese` | 33 | 1.9% |
| `invariant-shape` | 20 | 1.2% |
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
