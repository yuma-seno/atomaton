#!/bin/bash
# prints, per file, the function headers and tagged READ/WRITE lines in order
for f in "$@"; do
awk -v F="$f" '
/^(export )?(async )?function |^(export )?const [A-Za-z_]+ *= *(async )?\(|^  (const|async|function) [A-Za-z_]+ *(=|\()/ { hdr=substr($0,1,90) }
/(readThread|restand\(|restandWear|readNodeSnapshot|readTargetState|ghRead\(|ghJson\(|readThreads|lastEnding|readWorkTree|standNode|listLiveRuns|reportedChildren|findSubIssueReport|pullRequestsFrom|collectIssueBranches|runFinished|readRunState|liveRun\(|issueLinks\(|readNodeSnapshot|ghGraphql|ghPaginated|readComments|listComments|commentsOf|readBody|thread\(|readRun|viewIssue|\bcomments\()/ { if ($0 !~ /^\s*(import|export)/) printf "%s:%d R  %s\n", F, NR, substr($0,1,150) }
/(commentOn[A-Za-z]*\(|postTurnComment|dispatchWorkflow[A-Za-z]*\(|dispatchRunner\(|dispatchOrchestrator[A-Za-z]*\(|reportSubIssueToParent\(|mergeProgressIntoReport\(|closeSubtreeUnder\(|requestStopAcross\(|handOffAfterMerge\(|updateCommentDetailed\(|"--method"|"close"|"reopen"|"merge"|"edit"|"create"|"cancel"|applyTurnLabels\()/ { if ($0 !~ /^\s*(import|export|\*|\/\/)/ && $0 !~ /export function/) printf "%s:%d W  [%s] %s\n", F, NR, hdr, substr($0,1,150) }
' "$f"
done
