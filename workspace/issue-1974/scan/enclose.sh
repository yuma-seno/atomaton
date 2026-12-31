#!/bin/bash
# usage: enclose.sh file line -> prints enclosing top-level-ish function header (nearest preceding line at indent<=2 that starts a function)
f="$1"; l="$2"
awk -v L="$l" 'NR<=L && /^(export )?(async )?function |^(export )?const [A-Za-z_]+ *= *(async )?\(|^  (const|async|function) [A-Za-z_]+ *(=|\()/ {last=NR": "$0} NR==L{print last}' "$f" | cut -c1-170
