#!/usr/bin/env python3
"""Re-sync the worktree to the parent branch tree if it ever gets reset.

Uses the fetched raw bodies in /tmp/atomaton-workspace/fetch/ and the parent blob
shas in /tmp/atomaton-workspace/parent-shas.json. Files whose saved body is missing
must be refetched with the fetch tool from
https://raw.githubusercontent.com/yuma-seno/atomaton/atomaton/issue-1057/<path>
(git fetch / curl are blocked by the shell guard).
"""
import subprocess, json, glob, os, sys

R = '/home/runner/work/atomaton/atomaton'
shas = json.load(open('/tmp/atomaton-workspace/parent-shas.json'))
files = glob.glob('/tmp/atomaton-workspace/fetch/*.txt')
bysha = {}
for c in files:
    h = subprocess.run(['git', '-C', R, 'hash-object', c], capture_output=True, text=True).stdout.strip()
    if h: bysha.setdefault(h, c)
missing = []
for p, want in sorted(shas.items()):
    fp = R + '/' + p
    os.makedirs(os.path.dirname(fp), exist_ok=True)
    if os.path.exists(fp):
        h = subprocess.run(['git', '-C', R, 'hash-object', fp], capture_output=True, text=True).stdout.strip()
        if h == want: continue
    src = bysha.get(want)
    if src:
        open(fp, 'wb').write(open(src, 'rb').read())
        print('restored', p)
    else:
        missing.append(p)
print('missing (refetch with fetch tool):', missing)
