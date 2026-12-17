/**
 * A pull request whose head commit never had CI started, and the validation started again
 * for it.
 *
 * Two ways in reach the same state. The hold is posted once the validation's dispatch was
 * accepted, and the validation then makes its own request for CI; a refusal there — a rate
 * limit — leaves the hold standing, and every reader takes it for a validation in flight
 * (`standingAskOn` leaves no ask at all under a hold). Or the first dispatch — `create_pr`'s
 * or `commit_and_push`'s — was refused outright and no hold was ever written. Either way
 * the pull request has no check, no run and nobody scheduled, and nothing else was going to
 * look. The pull requests in scope are the ones with a hold, and the ones an agent opened
 * (`atomaton:origin-agent`): a person's pull request gets its CI from GitHub's own
 * `pull_request` event, and it is only an agent's push, made with `GITHUB_TOKEN`, that
 * raises none. All of these must hold, and each is a read rather than a guess:
 *
 *   - the clock has run past a validation's start-up window (`VALIDATION_HOLD_STALE_MINUTES`,
 *     the number `check_merge_readiness` judges by): from the newest hold when there is one,
 *     else from the later of the pull request's creation and its head commit;
 *   - no run for the node is queued or running, a validation included (`liveRunForNode`);
 *   - nothing was ever started for the head commit (`headStarted`).
 *
 * Whose turn it is does not enter, except for a hold: starting CI takes nobody's turn, and a
 * head with no required check cannot be merged whoever holds it.
 *
 * `undefined` is "not this": the pass goes on to the ordinary judgement. A read that did not
 * answer is `skipped` — not an empty one — so a failed listing never starts a second
 * validation beside a live one.
 *
 * The validation is dispatched by `dispatchPrValidation`, the function `create_pr` uses, and
 * named for the head so a validation already live for it is reused rather than cancelled. Its
 * attempts are counted and escalated by the same records as an agent's.
 */
function patrolUnvalidatedHead(repo: string, node: OpenNode, standing: ReadableStanding): Verdict | undefined {
  const number = node.number;
  const heldAt = newestValidationHoldAt(listComments(repo, number));
  if (heldAt !== undefined && standing.holder !== "machine") return undefined;
  const agentOpened = ORIGIN_AGENT_TAG.readProse(node.body ?? "") !== undefined;
  if (heldAt === undefined && !agentOpened) return undefined;
  const startedAt = heldAt ?? Date.parse(node.created_at ?? "");
  if (!Number.isFinite(startedAt) || !validationHoldStale(startedAt, Date.now())) return undefined;

  const live = liveRunForNode(repo, number, undefined);
  if (!live.read) {
    log(`#${number}: the run listing did not answer (${live.why}), so an unvalidated head is not restarted`);
    return "skipped";
  }
  if (live.live) return "skipped";

  const { standing: pullRequest, refs } = gatherMergeSignals(repo, number, (why) => {
    throw new Error(why);
  });
  if (!pullRequest.isOpen || pullRequest.headStarted) return "skipped";
  // A push that just moved the head has not had its window yet. Without a hold nothing dates
  // the wait but the pull request's creation, which a later push does not move.
  if (heldAt === undefined) {
    const pushedAt = headCommitTime(repo, refs.headRefOid);
    if (pushedAt === undefined) {
      log(`#${number}: the head commit's time could not be read, so an unvalidated head is not restarted`);
      return "skipped";
    }
    if (!validationHoldStale(pushedAt, Date.now())) return "skipped";
  }

  const records = patrolRecords(standing.comments);
  if (records.escalated) return "skipped";
  // The request this chain stands on: the hold, else the refusal the last dispatch left,
  // else the newest thing on the thread. A pull request with no comment at all is anchored
  // to its own number, which no claim names — the escalation's guard then finds nothing to
  // stand it down, which is the truth.
  const hold = standing.comments.findLast((entry) => !entry.isHuman && HOLD_TAG.hasProse(entry.body));
  const refused = standing.comments.findLast((entry) => !entry.isHuman && VALIDATION_REFUSED_TAG.hasProse(entry.body));
  const anchor = hold?.id ?? refused?.id ?? standing.comments.at(-1)?.id ?? number;
  const agent = "validation";
  if (records.attempts >= PATROL_ATTEMPT_LIMIT) {
    const told = escalate({
      repo,
      number,
      type: "pr",
      agent,
      attempts: records.attempts,
      ask: anchor,
      lastRefusal: records.lastRefusal ?? (refused === undefined ? undefined : REFUSAL_FENCE.exec(refused.body)?.[1]),
    });
    log(
      `#${number}: ${records.attempts} validation restarts and no CI run, so ` +
        `${told ? "a person was told" : "nothing was written"}`,
    );
    return told ? "escalated" : "skipped";
  }

  let refusal: string | undefined;
  const started = dispatchPrValidation(repo, number, refs.headRefName, {
    head: refs.headRefOid,
    onRefused: (cause) => {
      refusal = cause;
    },
  });
  const attempt = records.attempts + 1;
  return recordAttempt({
    repo,
    number,
    type: "pr",
    agent,
    ask: anchor,
    attempt,
    started,
    body: validationRecordBody(attempt, refusal),
    lastRefusal: refusal,
    done: started ? "validation started again for the head commit" : "validation attempted and the dispatch was refused",
  });
}

/** When the head commit was made, in epoch milliseconds; `undefined` when GitHub did not say. */
function headCommitTime(repo: string, sha: string): number | undefined {
  if (sha === "") return undefined;
  const read = ghRead("api", `repos/${repo}/commits/${sha}`, "--jq", ".commit.committer.date");
  if (read.code !== 0) return undefined;
  const at = Date.parse(read.stdout.trim());
  return Number.isFinite(at) ? at : undefined;
}

