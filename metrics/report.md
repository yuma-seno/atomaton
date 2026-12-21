# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-12-21.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 1,543 | 0.5% | 35 | 4,391 | 6 | 7.0 |
| Last 30 days | 3,752 | 3.5% | 93 | 5,108 | 9 | 10.0 |
| Last year | 4,535 | 4.2% | 131 | 10,246 | 10 | 11.2 |
| All time | 4,535 | 4.2% | 131 | 10,246 | 10 | 11.2 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 4,346 |
| `failed` | 141 |
| `stopped` | 37 |
| `context_limit` | 11 |

## Last 7 days

688 sessions.

**Ran to an end without a report:** 141 of 687 sessions whose last run the core recorded as `completed` — 20.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| messages per session | 41 | 135 | 294 | 345 | 40,769 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 235 | 34.2% |
| `engineer` | 228 | 33.1% |
| `atomaton` | 157 | 22.8% |
| `architect` | 62 | 9% |
| `designer` | 6 | 0.9% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,453 | 255 | 112 | 4% |
| `read` | 2,998 | 95 | 3 | 3.2% |
| `grep` | 1,804 | 132 | 4 | 7.3% |
| `edit` | 975 | 21 | 1 | 2.2% |
| `create_pr` | 404 | 123 | 3 | 30.4% |
| `check_merge_readiness` | 402 | 10 | 0 | 2.5% |
| `commit_and_push` | 380 | 21 | 2 | 5.5% |
| `load_skill` | 253 | 2 | 2 | 0.8% |
| `request_close_issue` | 230 | 0 | 0 | 0% |
| `get_issue` | 208 | 2 | 0 | 1% |
| `get_pr` | 207 | 3 | 2 | 1.4% |
| `merge_pr` | 191 | 1 | 0 | 0.5% |
| `get_issue_comments` | 187 | 4 | 2 | 2.1% |
| `fetch` | 186 | 8 | 0 | 4.3% |
| `write` | 181 | 4 | 0 | 2.2% |
| `get_check_runs` | 177 | 7 | 0 | 4% |
| `create_sub_issue` | 154 | 5 | 2 | 3.2% |
| `search_code` | 144 | 1 | 0 | 0.7% |
| `get_pr_diff` | 139 | 0 | 0 | 0% |
| `get_branch` | 121 | 1 | 0 | 0.8% |
| `render` | 112 | 1 | 0 | 0.9% |
| `search_issues` | 106 | 1 | 0 | 0.9% |
| `launch_sub_agent` | 105 | 7 | 1 | 6.7% |
| `glob` | 103 | 2 | 0 | 1.9% |
| `merge_base_into_branch` | 86 | 28 | 3 | 32.6% |
| `update_pr` | 84 | 7 | 0 | 8.3% |
| `get_job_log` | 83 | 4 | 1 | 4.8% |
| `get_workflow_run` | 80 | 3 | 2 | 3.8% |
| `delegate` | 73 | 1 | 0 | 1.4% |
| `list_workflow_runs` | 73 | 0 | 0 | 0% |
| `list` | 66 | 1 | 0 | 1.5% |
| `delegate_readonly_large` | 56 | 0 | 0 | 0% |
| `delegate_readonly` | 43 | 0 | 0 | 0% |
| `get_pr_reviews` | 41 | 1 | 0 | 2.4% |
| `delegate_large` | 35 | 1 | 0 | 2.9% |
| `list_prs` | 24 | 0 | 0 | 0% |
| `sync_branch` | 20 | 10 | 0 | 50% |
| `reload_environment` | 15 | 0 | 0 | 0% |
| `publish_draft` | 14 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `list_pr_review_comments` | 11 | 0 | 0 | 0% |
| `search_remote_code` | 9 | 5 | 0 | 55.6% |
| `list_issues` | 5 | 0 | 0 | 0% |
| `close_sub_issue` | 4 | 1 | 0 | 25% |
| `edit_sub_issue_body` | 4 | 0 | 1 | 0% |
| `read_public_thread` | 3 | 0 | 0 | 0% |
| `open_base_edit_pr` | 2 | 1 | 0 | 50% |
| `search_public_issues` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 4,560 | 70.7% |
| `edit` | 1,007 | 15.6% |
| `search` | 393 | 6.1% |
| `open` | 330 | 5.1% |
| `verify` | 163 | 2.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 129 | 51% |
| `japanese` | 103 | 40.7% |
| `invariant-shape` | 7 | 2.8% |
| `reference-repos` | 4 | 1.6% |
| `vector-design` | 3 | 1.2% |
| `web-search` | 3 | 1.2% |
| `environment` | 2 | 0.8% |
| `agent-prompt-surface` | 1 | 0.4% |
| `visual-design` | 1 | 0.4% |

## Last 30 days

1,667 sessions.

**Ran to an end without a report:** 439 of 1,627 sessions whose last run the core recorded as `completed` — 27%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| messages per session | 80 | 227 | 343 | 598 | 172,280 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 599 | 35.9% |
| `engineer` | 560 | 33.6% |
| `atomaton` | 429 | 25.7% |
| `architect` | 71 | 4.3% |
| `designer` | 8 | 0.5% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 32,139 | 798 | 480 | 2.5% |
| `read` | 19,567 | 222 | 17 | 1.1% |
| `grep` | 10,032 | 224 | 23 | 2.2% |
| `edit` | 5,702 | 139 | 1 | 2.4% |
| `load_skill` | 1,403 | 2 | 2 | 0.1% |
| `fetch` | 1,367 | 97 | 1 | 7.1% |
| `check_merge_readiness` | 1,152 | 20 | 0 | 1.7% |
| `get_pr` | 1,112 | 7 | 4 | 0.6% |
| `get_check_runs` | 1,102 | 41 | 0 | 3.7% |
| `get_issue_comments` | 1,102 | 5 | 3 | 0.5% |
| `commit_and_push` | 1,052 | 70 | 2 | 6.7% |
| `get_issue` | 950 | 3 | 2 | 0.3% |
| `create_pr` | 865 | 167 | 3 | 19.3% |
| `write` | 736 | 12 | 0 | 1.6% |
| `get_branch` | 637 | 5 | 0 | 0.8% |
| `list` | 618 | 5 | 0 | 0.8% |
| `get_pr_diff` | 591 | 1 | 0 | 0.2% |
| `glob` | 583 | 2 | 1 | 0.3% |
| `request_close_issue` | 551 | 4 | 0 | 0.7% |
| `merge_pr` | 496 | 3 | 0 | 0.6% |
| `get_pr_reviews` | 464 | 1 | 0 | 0.2% |
| `search_code` | 389 | 1 | 2 | 0.3% |
| `search_issues` | 359 | 1 | 0 | 0.3% |
| `create_sub_issue` | 283 | 10 | 2 | 3.5% |
| `update_pr` | 265 | 21 | 0 | 7.9% |
| `list_pr_review_comments` | 251 | 0 | 0 | 0% |
| `launch_sub_agent` | 173 | 7 | 1 | 4% |
| `merge_base_into_branch` | 158 | 32 | 3 | 20.3% |
| `render` | 133 | 1 | 0 | 0.8% |
| `list_prs` | 131 | 0 | 4 | 0% |
| `delegate` | 123 | 3 | 0 | 2.4% |
| `search_remote_code` | 115 | 35 | 0 | 30.4% |
| `delegate_readonly` | 93 | 0 | 0 | 0% |
| `get_job_log` | 83 | 4 | 1 | 4.8% |
| `get_workflow_run` | 80 | 3 | 2 | 3.8% |
| `delegate_readonly_large` | 73 | 0 | 0 | 0% |
| `list_workflow_runs` | 73 | 0 | 0 | 0% |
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
| `other` | 23,362 | 72.7% |
| `edit` | 3,577 | 11.1% |
| `search` | 2,729 | 8.5% |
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

1,969 sessions.

**Ran to an end without a report:** 494 of 1,916 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| messages per session | 88 | 242 | 403 | 731 | 223,839 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 723 | 36.7% |
| `engineer` | 657 | 33.4% |
| `atomaton` | 509 | 25.9% |
| `architect` | 72 | 3.7% |
| `designer` | 8 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,415 | 966 | 601 | 2.4% |
| `read` | 25,729 | 254 | 17 | 1% |
| `grep` | 14,817 | 336 | 43 | 2.3% |
| `edit` | 7,862 | 174 | 1 | 2.2% |
| `fetch` | 2,409 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,487 | 11 | 2 | 0.7% |
| `get_pr` | 1,462 | 16 | 4 | 1.1% |
| `get_issue_comments` | 1,457 | 5 | 13 | 0.3% |
| `get_check_runs` | 1,441 | 54 | 0 | 3.7% |
| `check_merge_readiness` | 1,359 | 20 | 0 | 1.5% |
| `get_issue` | 1,314 | 17 | 7 | 1.3% |
| `commit_and_push` | 1,248 | 79 | 2 | 6.3% |
| `create_pr` | 1,035 | 222 | 3 | 21.4% |
| `list` | 988 | 10 | 0 | 1% |
| `write` | 935 | 14 | 0 | 1.5% |
| `glob` | 902 | 3 | 2 | 0.3% |
| `get_branch` | 842 | 5 | 0 | 0.6% |
| `get_pr_diff` | 730 | 4 | 0 | 0.5% |
| `request_close_issue` | 654 | 5 | 0 | 0.8% |
| `merge_pr` | 561 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 546 | 1 | 0 | 0.2% |
| `search_issues` | 491 | 1 | 3 | 0.2% |
| `search_code` | 441 | 1 | 2 | 0.2% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 305 | 10 | 2 | 3.3% |
| `update_pr` | 265 | 21 | 0 | 7.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `launch_sub_agent` | 199 | 9 | 1 | 4.5% |
| `list_prs` | 198 | 0 | 4 | 0% |
| `merge_base_into_branch` | 162 | 32 | 3 | 19.8% |
| `search_remote_code` | 158 | 49 | 0 | 31% |
| `delegate` | 152 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 122 | 0 | 0 | 0% |
| `create_root_issue` | 89 | 2 | 0 | 2.2% |
| `get_job_log` | 83 | 4 | 1 | 4.8% |
| `delegate_readonly_large` | 80 | 0 | 3 | 0% |
| `get_workflow_run` | 80 | 3 | 2 | 3.8% |
| `list_workflow_runs` | 73 | 0 | 0 | 0% |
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
| `other` | 29,975 | 74.2% |
| `edit` | 4,209 | 10.4% |
| `search` | 3,256 | 8.1% |
| `open` | 1,619 | 4% |
| `verify` | 1,356 | 3.4% |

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

2,088 sessions.

**Ran to an end without a report:** 494 of 1,916 sessions whose last run the core recorded as `completed` — 25.8%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 119 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| messages per session | 82 | 239 | 402 | 731 | 224,339 |

| agent | sessions | share |
| --- | ---: | ---: |
| `engineer` | 742 | 35.5% |
| `reviewer` | 732 | 35.1% |
| `atomaton` | 533 | 25.5% |
| `architect` | 72 | 3.4% |
| `designer` | 8 | 0.4% |
| `atoma` | 1 | 0% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 40,415 | 966 | 601 | 2.4% |
| `read` | 25,729 | 254 | 17 | 1% |
| `grep` | 14,817 | 336 | 43 | 2.3% |
| `edit` | 7,862 | 174 | 1 | 2.2% |
| `fetch` | 2,409 | 195 | 1 | 8.1% |
| `shell__shell_execute` | 1,548 | 19 | 20 | 1.2% |
| `load_skill` | 1,487 | 11 | 2 | 0.7% |
| `get_pr` | 1,462 | 16 | 4 | 1.1% |
| `get_issue_comments` | 1,457 | 5 | 13 | 0.3% |
| `get_check_runs` | 1,441 | 54 | 0 | 3.7% |
| `check_merge_readiness` | 1,359 | 20 | 0 | 1.5% |
| `get_issue` | 1,314 | 17 | 7 | 1.3% |
| `commit_and_push` | 1,248 | 79 | 2 | 6.3% |
| `create_pr` | 1,035 | 222 | 3 | 21.4% |
| `list` | 988 | 10 | 0 | 1% |
| `write` | 935 | 14 | 0 | 1.5% |
| `glob` | 902 | 3 | 2 | 0.3% |
| `get_branch` | 842 | 5 | 0 | 0.6% |
| `get_pr_diff` | 730 | 4 | 0 | 0.5% |
| `request_close_issue` | 654 | 5 | 0 | 0.8% |
| `merge_pr` | 561 | 3 | 0 | 0.5% |
| `get_pr_reviews` | 546 | 1 | 0 | 0.2% |
| `search_issues` | 491 | 1 | 3 | 0.2% |
| `search_code` | 441 | 1 | 2 | 0.2% |
| `list_pr_review_comments` | 313 | 0 | 0 | 0% |
| `create_sub_issue` | 305 | 10 | 2 | 3.3% |
| `update_pr` | 265 | 21 | 0 | 7.9% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `launch_sub_agent` | 199 | 9 | 1 | 4.5% |
| `list_prs` | 198 | 0 | 4 | 0% |
| `merge_base_into_branch` | 162 | 32 | 3 | 19.8% |
| `search_remote_code` | 158 | 49 | 0 | 31% |
| `delegate` | 152 | 3 | 0 | 2% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `render` | 133 | 1 | 0 | 0.8% |
| `delegate_readonly` | 122 | 0 | 0 | 0% |
| `create_root_issue` | 89 | 2 | 0 | 2.2% |
| `get_job_log` | 83 | 4 | 1 | 4.8% |
| `delegate_readonly_large` | 80 | 0 | 3 | 0% |
| `get_workflow_run` | 80 | 3 | 2 | 3.8% |
| `list_workflow_runs` | 73 | 0 | 0 | 0% |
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
| `other` | 29,975 | 74.2% |
| `edit` | 4,209 | 10.4% |
| `search` | 3,256 | 8.1% |
| `open` | 1,619 | 4% |
| `verify` | 1,356 | 3.4% |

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
| 2026-12-21 | `github` | 3 | 1 | CI validation for PR #N was NOT dispatched after this push: the push is out on atomaton/issue-N, but nothing validates i |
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
