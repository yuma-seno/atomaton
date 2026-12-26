#!/bin/bash
# run a command without this agent run's ATOMATON_*/GITHUB_* variables, as a CI job would
exec env -u BRANCH -u NOTIFY -u NUMBER -u TYPE -u AGENT $(env | grep -oE '^(ATOMATON|GITHUB|GH)_[A-Z_0-9]*' | grep -vx GITHUB_REPOSITORY | sed 's/^/-u /') "$@"
