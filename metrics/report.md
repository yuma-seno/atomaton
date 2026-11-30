# Agent metrics

Read from the sessions stored on this branch. Nothing here is recorded specially: every number is something the agents already wrote down while working.

Generated 2026-11-30.

A session appears in a dated window only if it recorded when its runs ended. Sessions from before run recording existed are counted under All time alone, so the dated windows are thinner than the project was — that gap closes as new sessions arrive, not by anything changing here.

## Runs

| window | runs | gave up | median seconds | longest | median round trips | median seconds each |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Last 7 days | 299 | 12.4% | 141 | 3,219 | 10 | 10.2 |
| Last 30 days | 688 | 11.8% | 222 | 6,099 | 10 | 17.1 |
| Last year | 1,128 | 9.5% | 237 | 10,246 | 12 | 17.3 |
| All time | 1,128 | 9.5% | 237 | 10,246 | 12 | 17.3 |

**Gave up** is every ending that is not `completed` — a ceiling reached, a person asking, a provider hanging up, a loop cut short. Each one is a mechanism deciding the run should not continue, which is worth watching whether or not it was right.

What is left over is not the same as work delivered. `completed` is the core saying its own loop ended rather than being stopped — it says nothing about whether the run produced a report. **Ran to an end without a report**, in each window below, is that question asked separately.

| ended because | runs |
| --- | ---: |
| `completed` | 1,021 |
| `failed` | 96 |
| `stopped` | 11 |

## Last 7 days

134 sessions.

**Ran to an end without a report:** 41 of 132 sessions whose last run the core recorded as `completed` — 31.1%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**168,658,234 tokens** over 125 runs that reported them, **98.5% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**91.4% of that prompt was served from cache**, over the runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 860,048 | 2,879,093 | 6,301,416 | 8,244,501 | 168,658,234 |
| messages per session | 92 | 232 | 293 | 315 | 15,009 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 48 | 35.8% |
| `atomaton` | 44 | 32.8% |
| `engineer` | 42 | 31.3% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 2,673 | 54 | 46 | 2% |
| `read` | 1,763 | 12 | 0 | 0.7% |
| `grep` | 1,134 | 21 | 4 | 1.9% |
| `edit` | 681 | 20 | 0 | 2.9% |
| `load_skill` | 175 | 0 | 0 | 0% |
| `fetch` | 140 | 4 | 0 | 2.9% |
| `get_issue` | 126 | 0 | 0 | 0% |
| `get_issue_comments` | 122 | 0 | 0 | 0% |
| `list` | 121 | 2 | 0 | 1.7% |
| `get_check_runs` | 115 | 5 | 0 | 4.3% |
| `get_pr` | 113 | 1 | 0 | 0.9% |
| `glob` | 92 | 0 | 0 | 0% |
| `commit_and_push` | 84 | 4 | 0 | 4.8% |
| `check_merge_readiness` | 77 | 0 | 0 | 0% |
| `search_code` | 75 | 0 | 0 | 0% |
| `create_pr` | 73 | 14 | 0 | 19.2% |
| `get_pr_reviews` | 54 | 0 | 0 | 0% |
| `get_branch` | 53 | 0 | 0 | 0% |
| `write` | 53 | 1 | 0 | 1.9% |
| `request_close_issue` | 50 | 0 | 0 | 0% |
| `get_pr_diff` | 45 | 0 | 0 | 0% |
| `merge_pr` | 41 | 0 | 0 | 0% |
| `search_issues` | 40 | 0 | 0 | 0% |
| `list_pr_review_comments` | 33 | 0 | 0 | 0% |
| `create_sub_issue` | 23 | 0 | 0 | 0% |
| `delegate_readonly` | 19 | 0 | 0 | 0% |
| `list_prs` | 16 | 0 | 0 | 0% |
| `create_root_issue` | 12 | 0 | 0 | 0% |
| `launch_sub_agent` | 11 | 0 | 0 | 0% |
| `delegate` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `merge_base_into_branch` | 6 | 2 | 0 | 33.3% |
| `search_remote_code` | 6 | 3 | 0 | 50% |
| `delegate_large` | 5 | 0 | 0 | 0% |
| `sync_branch` | 5 | 2 | 0 | 40% |
| `list_issues` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 1,950 | 73% |
| `edit` | 317 | 11.9% |
| `search` | 252 | 9.4% |
| `verify` | 83 | 3.1% |
| `open` | 71 | 2.7% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 97 | 55.4% |
| `japanese` | 74 | 42.3% |
| `on-demand-audit` | 1 | 0.6% |
| `pipeline-setup` | 1 | 0.6% |
| `project/conventions` | 1 | 0.6% |
| `web-search` | 1 | 0.6% |

## Last 30 days

264 sessions.

**Ran to an end without a report:** 60 of 255 sessions whose last run the core recorded as `completed` — 23.5%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**644,909,036 tokens** over 293 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94% of that prompt was served from cache**, over the 291 of 293 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 997,550 | 5,813,909 | 20,308,488 | 29,805,044 | 644,909,036 |
| messages per session | 111 | 284 | 408 | 439 | 37,032 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 101 | 38.3% |
| `engineer` | 93 | 35.2% |
| `atomaton` | 69 | 26.1% |
| `architect` | 1 | 0.4% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 6,903 | 153 | 105 | 2.2% |
| `read` | 4,227 | 24 | 0 | 0.6% |
| `grep` | 3,289 | 64 | 17 | 1.9% |
| `edit` | 1,405 | 34 | 0 | 2.4% |
| `fetch` | 751 | 62 | 0 | 8.3% |
| `list` | 273 | 4 | 0 | 1.5% |
| `load_skill` | 273 | 7 | 0 | 2.6% |
| `get_pr` | 259 | 1 | 0 | 0.4% |
| `get_check_runs` | 255 | 8 | 0 | 3.1% |
| `glob` | 242 | 0 | 0 | 0% |
| `get_issue_comments` | 233 | 0 | 0 | 0% |
| `get_issue` | 220 | 1 | 0 | 0.5% |
| `commit_and_push` | 180 | 6 | 0 | 3.3% |
| `check_merge_readiness` | 169 | 0 | 0 | 0% |
| `create_pr` | 153 | 40 | 0 | 26.1% |
| `write` | 146 | 2 | 0 | 1.4% |
| `get_branch` | 123 | 0 | 0 | 0% |
| `get_pr_reviews` | 108 | 0 | 0 | 0% |
| `search_code` | 103 | 0 | 0 | 0% |
| `request_close_issue` | 98 | 0 | 0 | 0% |
| `get_pr_diff` | 97 | 0 | 0 | 0% |
| `merge_pr` | 75 | 0 | 0 | 0% |
| `list_pr_review_comments` | 72 | 0 | 0 | 0% |
| `search_issues` | 66 | 0 | 0 | 0% |
| `create_sub_issue` | 41 | 0 | 0 | 0% |
| `list_prs` | 40 | 0 | 0 | 0% |
| `atoma_builtin__load_skill` | 39 | 1 | 0 | 2.6% |
| `search_remote_code` | 31 | 14 | 0 | 45.2% |
| `delegate_readonly` | 27 | 0 | 0 | 0% |
| `create_root_issue` | 24 | 0 | 0 | 0% |
| `launch_sub_agent` | 24 | 0 | 0 | 0% |
| `delegate` | 17 | 0 | 0 | 0% |
| `delegate_large` | 10 | 0 | 0 | 0% |
| `sync_branch` | 10 | 6 | 0 | 60% |
| `merge_base_into_branch` | 9 | 2 | 0 | 22.2% |
| `list_issues` | 8 | 0 | 0 | 0% |
| `delegate_readonly_large` | 7 | 0 | 0 | 0% |
| `publish_draft` | 7 | 0 | 0 | 0% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |
| `attach_file` | 2 | 2 | 0 | 100% |
| `bun` | 1 | 1 | 0 | 100% |
| `reload_environment` | 1 | 0 | 0 | 0% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 5,550 | 80.4% |
| `edit` | 665 | 9.6% |
| `search` | 391 | 5.7% |
| `open` | 191 | 2.8% |
| `verify` | 106 | 1.5% |

| skill | loads | share |
| --- | ---: | ---: |
| `conventions` | 97 | 31.1% |
| `project/conventions` | 88 | 28.2% |
| `japanese` | 74 | 23.7% |
| `writing/japanese` | 33 | 10.6% |
| `research/web-search` | 7 | 2.2% |
| `delivery/pipeline-setup` | 3 | 1% |
| `docs/customer-doc` | 3 | 1% |
| `engineering/secrets-in-a-check` | 3 | 1% |
| `engineering/environment` | 1 | 0.3% |
| `on-demand-audit` | 1 | 0.3% |
| `pipeline-setup` | 1 | 0.3% |
| `web-search` | 1 | 0.3% |

## Last year

455 sessions.

**Ran to an end without a report:** 102 of 440 sessions whose last run the core recorded as `completed` — 23.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

**1,302,900,699 tokens** over 533 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.6% of that prompt was served from cache**, over the 531 of 533 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,149,579 | 5,619,407 | 21,812,397 | 73,718,100 | 1,302,900,699 |
| messages per session | 113 | 299 | 571 | 731 | 68,384 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 182 | 40% |
| `engineer` | 148 | 32.5% |
| `atomaton` | 124 | 27.3% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,203 | 226 | 174 | 2% |
| `read` | 8,234 | 46 | 8 | 0.6% |
| `grep` | 6,104 | 133 | 25 | 2.2% |
| `edit` | 2,911 | 58 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,196 | 102 | 0 | 8.5% |
| `list` | 512 | 7 | 0 | 1.4% |
| `get_issue` | 491 | 14 | 5 | 2.9% |
| `get_issue_comments` | 483 | 0 | 10 | 0% |
| `get_pr` | 477 | 10 | 3 | 2.1% |
| `get_check_runs` | 469 | 18 | 0 | 3.8% |
| `glob` | 423 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 298 | 0 | 0 | 0% |
| `commit_and_push` | 291 | 14 | 0 | 4.8% |
| `load_skill` | 275 | 9 | 0 | 3.3% |
| `get_branch` | 266 | 0 | 0 | 0% |
| `write` | 258 | 3 | 0 | 1.2% |
| `create_pr` | 254 | 72 | 0 | 28.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 188 | 3 | 0 | 1.6% |
| `search_issues` | 174 | 0 | 3 | 0% |
| `request_close_issue` | 161 | 1 | 0 | 0.6% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_pr_reviews` | 145 | 0 | 0 | 0% |
| `search_code` | 127 | 0 | 0 | 0% |
| `merge_pr` | 112 | 0 | 0 | 0% |
| `list_pr_review_comments` | 101 | 0 | 0 | 0% |
| `list_prs` | 84 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 54 | 20 | 0 | 37% |
| `delegate_readonly` | 48 | 0 | 0 | 0% |
| `create_root_issue` | 47 | 1 | 0 | 2.1% |
| `create_sub_issue` | 45 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate` | 37 | 0 | 0 | 0% |
| `launch_sub_agent` | 37 | 2 | 0 | 5.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_readonly_large` | 14 | 0 | 3 | 0% |
| `delegate_large` | 13 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 2 | 0 | 18.2% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `publish_draft` | 9 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `attach_file` | 2 | 2 | 0 | 100% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 8,752 | 78.1% |
| `edit` | 988 | 8.8% |
| `search` | 789 | 7% |
| `open` | 344 | 3.1% |
| `verify` | 330 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 49.7% |
| `conventions` | 97 | 20% |
| `japanese` | 74 | 15.3% |
| `writing/japanese` | 33 | 6.8% |
| `delivery/pipeline-setup` | 10 | 2.1% |
| `research/web-search` | 10 | 2.1% |
| `engineering/environment` | 7 | 1.4% |
| `engineering/secrets-in-a-check` | 6 | 1.2% |
| `docs/customer-doc` | 3 | 0.6% |
| `docs/design-doc` | 1 | 0.2% |
| `on-demand-audit` | 1 | 0.2% |
| `pipeline-setup` | 1 | 0.2% |
| `web-search` | 1 | 0.2% |

## All time

478 sessions.

**Ran to an end without a report:** 102 of 440 sessions whose last run the core recorded as `completed` — 23.2%. These are not runs that gave up: nothing stopped them, they simply ended without writing a closing line, so the work is in a saved session and nowhere a person or the next agent reads.

Neither figure covers 23 sessions with no run record at all — without one, neither question can be asked. Everything from before atoma recorded its runs is in there.

**1,302,900,699 tokens** over 533 runs that reported them, **97.8% of it prompt** — what the agents were made to read, not what they wrote. Anything spent on making runs cheaper belongs on that side. No money here, deliberately: of the four providers only one reports a cost, and a price table goes quietly stale and then prints confident wrong numbers.

**94.6% of that prompt was served from cache**, over the 531 of 533 runs whose provider reported it. A cached prompt token costs a fraction of a fresh one, so this is most of what separates the counts above from the bill — and it is the figure that moves when what gets resent changes.

| | p50 | p90 | p99 | max | total |
| --- | ---: | ---: | ---: | ---: | ---: |
| tokens per run | 1,149,579 | 5,619,407 | 21,812,397 | 73,718,100 | 1,302,900,699 |
| messages per session | 109 | 293 | 571 | 731 | 68,523 |

| agent | sessions | share |
| --- | ---: | ---: |
| `reviewer` | 188 | 39.3% |
| `engineer` | 161 | 33.7% |
| `atomaton` | 128 | 26.8% |
| `architect` | 1 | 0.2% |

**Refused** is the machinery saying no — a denylist, an allowlist, a hook. A guard working is not a tool breaking, and a reader cannot act on the two the same way, so they are counted apart. **Failed** is everything else that came back as an error, by string match, so it is an estimate.

| tool | calls | failed | refused | failure rate |
| --- | ---: | ---: | ---: | ---: |
| `bash` | 11,203 | 226 | 174 | 2% |
| `read` | 8,234 | 46 | 8 | 0.6% |
| `grep` | 6,104 | 133 | 25 | 2.2% |
| `edit` | 2,911 | 58 | 0 | 2% |
| `shell__shell_execute` | 1,548 | 19 | 22 | 1.2% |
| `fetch` | 1,196 | 102 | 0 | 8.5% |
| `list` | 512 | 7 | 0 | 1.4% |
| `get_issue` | 491 | 14 | 5 | 2.9% |
| `get_issue_comments` | 483 | 0 | 10 | 0% |
| `get_pr` | 477 | 10 | 3 | 2.1% |
| `get_check_runs` | 469 | 18 | 0 | 3.8% |
| `glob` | 423 | 1 | 1 | 0.2% |
| `check_merge_readiness` | 298 | 0 | 0 | 0% |
| `commit_and_push` | 291 | 14 | 0 | 4.8% |
| `load_skill` | 275 | 9 | 0 | 3.3% |
| `get_branch` | 266 | 0 | 0 | 0% |
| `write` | 258 | 3 | 0 | 1.2% |
| `create_pr` | 254 | 72 | 0 | 28.3% |
| `atoma_builtin__load_skill` | 210 | 1 | 0 | 0.5% |
| `get_pr_diff` | 188 | 3 | 0 | 1.6% |
| `search_issues` | 174 | 0 | 3 | 0% |
| `request_close_issue` | 161 | 1 | 0 | 0.6% |
| `web__fetch` | 148 | 10 | 0 | 6.8% |
| `get_pr_reviews` | 145 | 0 | 0 | 0% |
| `search_code` | 127 | 0 | 0 | 0% |
| `merge_pr` | 112 | 0 | 0 | 0% |
| `list_pr_review_comments` | 101 | 0 | 0 | 0% |
| `list_prs` | 84 | 0 | 0 | 0% |
| `github__get_issue` | 68 | 0 | 0 | 0% |
| `github__get_issue_comments` | 64 | 0 | 0 | 0% |
| `search_remote_code` | 54 | 20 | 0 | 37% |
| `delegate_readonly` | 48 | 0 | 0 | 0% |
| `create_root_issue` | 47 | 1 | 0 | 2.1% |
| `create_sub_issue` | 45 | 0 | 0 | 0% |
| `search__search_issues` | 43 | 0 | 0 | 0% |
| `delegate` | 37 | 0 | 0 | 0% |
| `launch_sub_agent` | 37 | 2 | 0 | 5.4% |
| `github__get_check_runs` | 35 | 0 | 0 | 0% |
| `github__get_branch` | 32 | 0 | 0 | 0% |
| `github__get_pr` | 30 | 3 | 0 | 10% |
| `github__list_prs` | 27 | 0 | 0 | 0% |
| `list_issues` | 21 | 0 | 0 | 0% |
| `sync_branch` | 21 | 9 | 0 | 42.9% |
| `github__create_issue` | 19 | 0 | 0 | 0% |
| `create_issue` | 15 | 4 | 0 | 26.7% |
| `github__check_merge_readiness` | 15 | 0 | 0 | 0% |
| `delegate_readonly_large` | 14 | 0 | 3 | 0% |
| `delegate_large` | 13 | 0 | 0 | 0% |
| `github__get_pr_diff` | 11 | 0 | 0 | 0% |
| `github__list_issues` | 11 | 0 | 0 | 0% |
| `merge_base_into_branch` | 11 | 2 | 0 | 18.2% |
| `github__commit_and_push` | 10 | 1 | 0 | 10% |
| `github__get_pr_reviews` | 10 | 0 | 0 | 0% |
| `publish_draft` | 9 | 0 | 0 | 0% |
| `github__create_pr` | 8 | 2 | 0 | 25% |
| `github__list_pr_review_comments` | 8 | 0 | 0 | 0% |
| `probe` | 8 | 0 | 0 | 0% |
| `atomaton__request_close_issue` | 6 | 1 | 0 | 16.7% |
| `atomaton__launch_sub_agent` | 5 | 0 | 0 | 0% |
| `close_issue` | 5 | 0 | 0 | 0% |
| `delegate_readonly__run` | 4 | 0 | 0 | 0% |
| `open_base_edit_pr` | 3 | 1 | 0 | 33.3% |
| `search__search_code` | 3 | 0 | 0 | 0% |
| `attach_file` | 2 | 2 | 0 | 100% |
| `delegate__run` | 2 | 0 | 0 | 0% |
| `github__close_issue` | 2 | 0 | 0 | 0% |
| `github__merge_pr` | 2 | 0 | 0 | 0% |
| `github__search_code` | 2 | 0 | 0 | 0% |
| `bun` | 1 | 1 | 0 | 100% |
| `dev_null` | 1 | 1 | 0 | 100% |
| `github__sync_branch` | 1 | 0 | 0 | 0% |
| `reload_environment` | 1 | 0 | 0 | 0% |
| `render</｜｜DSML｜｜ parameter>
<｜｜DSML｜｜ parameter name=` | 1 | 1 | 0 | 100% |
| `shell__execute_code` | 1 | 1 | 0 | 100% |
| `shell_execute` | 1 | 1 | 0 | 100% |

What the agents do when they reach for a shell. `search` without a matching `open` is the shape that produced this project's most expensive runs; `edit` against `verify` is the shape that turned out not to occur at all.

| act | calls | share |
| --- | ---: | ---: |
| `other` | 8,752 | 78.1% |
| `edit` | 988 | 8.8% |
| `search` | 789 | 7% |
| `open` | 344 | 3.1% |
| `verify` | 330 | 2.9% |

| skill | loads | share |
| --- | ---: | ---: |
| `project/conventions` | 241 | 49.7% |
| `conventions` | 97 | 20% |
| `japanese` | 74 | 15.3% |
| `writing/japanese` | 33 | 6.8% |
| `delivery/pipeline-setup` | 10 | 2.1% |
| `research/web-search` | 10 | 2.1% |
| `engineering/environment` | 7 | 1.4% |
| `engineering/secrets-in-a-check` | 6 | 1.2% |
| `docs/customer-doc` | 3 | 0.6% |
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
