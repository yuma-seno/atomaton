def sub(p, old, new):
    s = open(p).read()
    assert s.count(old) == 1, (p, old, s.count(old))
    open(p, "w").write(s.replace(old, new))
r = "src/adapters/github/removed-comment.ts"
sub(r, " * ## Two closings, one question", " * ## The closings, one question")
sub(r, """ *     closes nothing.
 *   - everything else comes down.""", """ *     closes nothing.
 *   - a hand-over to the auto-merge job leaves it too, and answers it with an ending. No
 *     run takes the ask, but the job may still refuse the pull request, and a command
 *     still unanswered then is one the patrol starts and the guard deletes comments over.
 *   - everything else comes down.""")
sub(r, "import { HOLD_TAG, LLM_CONTEXT_TAG,", "import { ENDED_TAG, HOLD_TAG, LLM_CONTEXT_TAG,")
sub(r, """ * Two kinds, because they are two different facts, and the second one is not the
 * caller's to soften into the first: only a newer command can close an ask in favour
 * of itself, and only a caller can know something the thread will never record.
 */""", """ * Separate kinds because they are separate facts, not to be softened into one another:
 * only a newer command can close an ask in favour of itself, and only a caller can know
 * something the thread will never record.
 */""")
sub(r, """  | { readonly kind: "never-run"; readonly reason: string };
""", """  | { readonly kind: "never-run"; readonly reason: string }
  /** The validation handed the pull request to the auto-merge job, which starts no agent. */
  | { readonly kind: "auto-merge" };
""")
sub(r, """  let reason: string;
  if (opts.closing.kind === "replaced") {""", """  if (opts.closing.kind === "auto-merge") {
    // Only the newest request: an ending posted over a newer one would read as that one's
    // turn coming back.
    if (standing !== "newest") {
      log(`comment #${opts.askId} on #${opts.number} is not the newest request; nothing closed`);
      return "kept";
    }
    const record = [
      LLM_CONTEXT_TAG.write("exclude"),
      ENDED_TAG.write({ verb: "done", answers: opts.askId, run: 0 }),
      `${mentionPrefix(comment.login)}Your \\`${commands[0]}\\` command was not run: this pull request went to the auto-merge job, which merges it or leaves it to a person.`,
      "",
      "Comment again if you still want that run.",
    ].join("\\n");
    const posted = repo !== "" ? commentOn(repo, opts.number, record) : gh("issue", "comment", String(opts.number), "--body", record).code === 0;
    if (!posted) log(`could not record comment #${opts.askId} on #${opts.number} as answered; it still reads as a request`);
    return posted ? "left" : "failed";
  }
  let reason: string;
  if (opts.closing.kind === "replaced") {""")

v = "src/entrypoints/machinery/validate-pull-request.ts"
sub(v, """  //
  // Not the auto-merge job's either: it can still refuse an eligible pull request (behind
  // its base, say), and nothing here knows that yet. A command left on a merged pull request
  // costs nothing; one removed before a refusal has to be written again.
  if (!autoMerge && outcome.next === undefined && isTrue(values["asked-by-person"]) && Number.isInteger(askId) && askId > 0) {
    closeAsk({ repo, number: values.number ?? "", askId, closing: { kind: "never-run", reason: outcome.summary }, log });
  }
""", """  //
  // For the auto-merge job's the comment is kept and only answered: the job can still refuse
  // the pull request (behind its base, say), and nothing here knows that yet.
  if (outcome.next === undefined && isTrue(values["asked-by-person"]) && Number.isInteger(askId) && askId > 0) {
    const closing = autoMerge ? ({ kind: "auto-merge" } as const) : ({ kind: "never-run", reason: outcome.summary } as const);
    closeAsk({ repo, number: values.number ?? "", askId, closing, log });
  }
""")

t = "src/entrypoints/machinery/validate-pull-request.test.ts"
sub(t, """    test("a pull request handed to the auto-merge job keeps the person's command, which the job may yet refuse", () => {""", """    test("a pull request handed to the auto-merge job keeps the person's command and answers it", () => {""")
sub(t, """      expect(v.out.auto_merge).toBe("true");
      expect(removed(v.ghCalls)).toBe(false);
    }, WAIT);
""", """      expect(v.out.auto_merge).toBe("true");
      expect(removed(v.ghCalls)).toBe(false);
      // Asked of the thread as the patrol and the guard read it: the job may yet refuse.
      const record = v.comments.find((body) => body.includes("auto-merge job")) ?? "";
      const thread = [
        { id: 9, body: "/reviewer", isHuman: true },
        { id: 10, body: record, isHuman: false },
      ];
      expect(askStanding(thread, readers, 9)).toBe("answered");
      expect(latestRequest("", thread, readers)).toBeUndefined();
      expect(requestOutstanding(shapedThread(thread, readers).events)).toBe(false);
    }, WAIT);
""")
