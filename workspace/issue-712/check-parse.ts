import { parseCommentCommand } from "/home/runner/work/atomaton/atomaton/src/domain/work/comment-command.ts";
import { stopReachedNotice } from "/home/runner/work/atomaton/atomaton/src/domain/work/work-tree.ts";
for (const line of ["/stop", "/resume", "/upgrade", "!stop", "!resume", "!upgrade"]) {
  console.log(line, JSON.stringify(parseCommentCommand(line)));
}
console.log("---");
console.log(stopReachedNotice(712));
