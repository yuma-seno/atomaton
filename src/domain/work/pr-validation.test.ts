import { describe, expect, test } from "bun:test";
import { addresseeName } from "./addressee.ts";
import { contextsPassed, REFUSED_WORKFLOW, decideValidationOutcome, handsToPerson, noConclusionLead, owedToPerson, requestToStart, type ValidationRequest } from "./pr-validation.ts";
import { addressed } from "./testing/addressee.ts";

/**
 * The request waiting for this commit's checks, named once: it starts the agent it names
 * (the reviewer), whether CI answered green, red or nothing.
 *
 * The claim rides with the destination (#1230) -- the ask's comment id. These cases are
 * about WHO runs, so the carrier is one fixed comment.
 */
const request: ValidationRequest = {
  claim: { kind: "comment", id: 1 },
  to: "agent",
  addressee: addressed("reviewer"),
};
const agents = { request, engineerAgent: addressed("engineer") };

const decide = (conclusion: string, ...asked: [] | [ValidationRequest | undefined]) =>
  decideValidationOutcome({ conclusion, request: asked.length === 0 ? request : asked[0], engineerAgent: addressed("engineer") });

describe("decideValidationOutcome", () => {
  test("a successful run writes passing checks and hands to the agent the calls name", () => {
    const outcome = decide("success");
    expect(outcome.verdict).toBe("passed");
    expect(contextsPassed(outcome.verdict)).toBe(true);
    expect(outcome.next && addresseeName(outcome.next.agent)).toBe("reviewer");
    // The dispatched run's brief says what happened, and carries no line addressed
    // to a person: the agent reads that context, not a person on the pull request.
    expect(outcome.summary).not.toContain("Comment /");
  });

  // GitHub's own list of conclusions that satisfy a required check, so a job the
  // repository chose to skip must not read as a defect to fix.
  test("skipped and neutral pass like success", () => {
    for (const conclusion of ["skipped", "neutral"]) {
      const outcome = decide(conclusion);
      expect(outcome.verdict, conclusion).toBe("passed");
      expect(outcome.next && addresseeName(outcome.next.agent), conclusion).toBe("reviewer");
      expect(contextsPassed(outcome.verdict), conclusion).toBe(true);
    }
  });

  // The reviewer reads why it is red and decides where it goes next.
  test("a failing run starts the agent the request names", () => {
    const outcome = decide("failure");
    expect(outcome.verdict).toBe("failed");
    expect(contextsPassed(outcome.verdict)).toBe(false);
    expect(outcome.next && addresseeName(outcome.next.agent)).toBe("reviewer");
    expect(outcome.next?.claim).toEqual({ kind: "comment", id: 1 });
    expect(outcome.summary).toContain("failure");
  });

  // The dispatch context is the brief the run starts with, so a line addressed to
  // a person there is read by the agent instead.
  test("a dispatched red verdict's brief invites nobody", () => {
    expect(decide("failure").summary).not.toContain("Comment /");
  });

  test("a red verdict nobody is waiting for names the agent a person can ask", () => {
    const outcome = decide("failure", undefined);
    expect(outcome.next).toBeUndefined();
    expect(outcome.summary).toContain("/engineer");
  });

  test("cancelled and timed_out are red verdicts, not no-conclusion", () => {
    for (const conclusion of ["cancelled", "timed_out"]) {
      expect(decide(conclusion).verdict, conclusion).toBe("failed");
    }
  });

  // Nothing was judged, so neither side of the request applies and a person takes the turn.
  test("no conclusion writes a failing check, starts nobody and is owed to a person", () => {
    for (const conclusion of ["", "cancelled"]) {
      const outcome = decide(conclusion);
      expect(contextsPassed(outcome.verdict), conclusion).toBe(false);
      expect(outcome.next, conclusion).toBeUndefined();
      expect(outcome.handOver, conclusion).toBeDefined();
      expect(owedToPerson(outcome, request), conclusion).toBe(true);
    }
    expect(decide("").verdict).toBe("no-conclusion");
  });

  describe("a request naming who starts on red", () => {
    const split: ValidationRequest = { ...request, onRed: addressed("engineer") };
    const started = (conclusion: string, asked: ValidationRequest) => {
      const next = decide(conclusion, asked).next;
      return next && addresseeName(next.agent);
    };

    test("starts the green agent on green and the red agent on red", () => {
      expect(started("success", split)).toBe("reviewer");
      expect(started("failure", split)).toBe("engineer");
      expect(started("timed_out", split)).toBe("engineer");
    });

    test("starts nobody on red when nothing defines the red agent, rather than the green one", () => {
      expect(started("failure", { ...request, onRed: undefined })).toBeUndefined();
      expect(started("success", { ...request, onRed: undefined })).toBe("reviewer");
    });

    test("starts nobody when CI was cancelled", () => {
      expect(started("cancelled", split)).toBeUndefined();
    });
  });

  test("a request that waited for an older commit starts nobody and says why", () => {
    const stale: ValidationRequest = { claim: { kind: "comment", id: 1 }, to: "agent", staleSha: "0123456789abcdef" };
    const outcome = decide("success", stale);
    expect(outcome.next).toBeUndefined();
    expect(outcome.summary).toContain("0123456");
    expect(handsToPerson(outcome, stale)).toBe(true);
  });

  test("no conclusion with nobody to start says so to a person", () => {
    for (const asked of [undefined, { claim: { kind: "comment", id: 1 }, to: "person" } as ValidationRequest]) {
      expect(decide("", asked).next).toBeUndefined();
    }
    // What the brief owes a person (#1158): what happened, that the machinery is what
    // closed the check, that no agent was started, and what to do about it.
    const { summary } = decide("", undefined);
    expect(summary).toContain("could not be found");
    expect(summary).toContain("recorded a failing check on this commit");
    expect(summary).toContain("No agent was started");
    expect(summary).toContain("Comment `/<agent>`");
  });

  /**
   * The wait's own status, in the wait's own words (#1158).
   *
   * A run GitHub still had queued had never started, and one that was still going had;
   * an empty conclusion cannot tell them apart, and the sentence that named both at once
   * ("a run that was still going, or one that never reported") was wrong about whichever
   * was true. This is the input that makes the brief say the one that happened.
   */
  test("the brief says what the wait saw, in the run's own status word", () => {
    expect(noConclusionLead("queued")).toContain("never started");
    expect(noConclusionLead("queued")).toContain("`queued`");
    expect(noConclusionLead("queued")).not.toContain("still going");
    expect(noConclusionLead("in_progress")).toContain("still going");
    expect(noConclusionLead("in_progress")).not.toContain("never started");
    // The words GitHub may use for "asked for, not begun" all land on the same sentence.
    for (const status of ["requested", "pending", "waiting"]) {
      expect(noConclusionLead(status), status).toContain("never started");
    }
    // No run found is a third event, not any of those — and the one case where nothing may
    // be said about a run's state at all.
    expect(noConclusionLead("")).toContain("could not be found");
    expect(noConclusionLead("completed")).toContain("finished without recording a conclusion");
    expect(noConclusionLead("completed")).not.toContain("could not be found");
    expect(noConclusionLead("completed")).not.toContain("still");
  });

  /**
   * The reason `verdict` exists, and why the check runs are no longer built here.
   *
   * `validate-pull-request.ts` used to ask `checks.every((c) => c.conclusion ===
   * "success")` of a list this function returned, one entry per required context.
   * An empty array answers `true` — so a failing run on a base branch requiring no
   * checks posted no failure comment and dispatched the engineer with no brief.
   *
   * The list is gone: it restated the verdict once per context, and a field
   * derivable from another field is a second answer to one question. Which
   * contexts exist is the caller's to know; whether they pass is this.
   */
  test("how many contexts there are does not reach this decision at all", () => {
    expect(contextsPassed(decide("failure").verdict)).toBe(false);
    expect(decide("failure").verdict).toBe("failed");
  });

  test("conclusions are matched case- and space-insensitively", () => {
    expect(decide("  SUCCESS ").next && addresseeName(decide("  SUCCESS ").next!.agent)).toBe("reviewer");
  });
});

/**
 * The request is the whole gate: machinery starts an agent only for a request waiting for
 * this commit's checks. With none, or one that names nobody who can be started, nothing is
 * dispatched and the summary says which.
 */
describe("a request waiting for the checks decides who is started", () => {
  test("green hands the request to the agent it names, and claims its comment", () => {
    const outcome = decide("success");
    expect(outcome.next && addresseeName(outcome.next.agent)).toBe("reviewer");
    expect(outcome.next?.claim).toEqual({ kind: "comment", id: 1 });
  });

  test("with no request, green starts nobody and says why", () => {
    const outcome = decide("success", undefined);
    expect(outcome.verdict).toBe("passed");
    expect(outcome.next).toBeUndefined();
    expect(outcome.summary).toContain("nothing was dispatched");
    expect(outcome.summary).toContain("no request on the thread is waiting for this commit's checks");
    expect(handsToPerson(outcome, undefined)).toBe(false);
  });

  test("with no request, red starts nobody, and the brief names who a person can ask", () => {
    const outcome = decide("failure", undefined);
    expect(outcome.verdict).toBe("failed");
    expect(outcome.next).toBeUndefined();
    expect(outcome.handOver?.clause).toContain("Nobody was dispatched to fix it. Why: no request on the thread is waiting");
    expect(outcome.handOver?.clause).toContain("/engineer");
    expect(outcome.summary).not.toContain("\n");
  });

  test("a request to a person hands green to the person", () => {
    const toPerson: ValidationRequest = { claim: { kind: "comment", id: 4 }, to: "person" };
    const outcome = decide("success", toPerson);
    expect(outcome.verdict).toBe("passed");
    expect(outcome.next).toBeUndefined();
    expect(outcome.summary).toContain("names nobody who can be started");
    expect(handsToPerson(outcome, toPerson)).toBe(true);
    expect(owedToPerson(outcome, toPerson)).toBe(true);
  });

  test("a request to the subtree starts nobody and is not owed to a person", () => {
    const toSubtree: ValidationRequest = { claim: { kind: "comment", id: 4 }, to: "subtree" };
    const outcome = decide("success", toSubtree);
    expect(outcome.next).toBeUndefined();
    expect(handsToPerson(outcome, toSubtree)).toBe(false);
    expect(owedToPerson(outcome, toSubtree)).toBe(false);
  });

  test("a request that names no agent starts nobody on green, and the brief says so", () => {
    const outcome = decide("success", { claim: { kind: "comment", id: 1 }, to: "agent" });
    expect(outcome.next).toBeUndefined();
    expect(outcome.summary).toContain("the request waiting for this commit's checks names nobody who can be started");
  });

  test("a request that names no agent starts nobody on red, and the brief names who a person can ask", () => {
    const outcome = decide("failure", { claim: { kind: "comment", id: 1 }, to: "agent" });
    expect(outcome.verdict).toBe("failed");
    expect(outcome.next).toBeUndefined();
    expect(outcome.summary).toContain("names nobody who can be started");
    expect(outcome.summary).toContain("/engineer");
  });

  test("every red verdict starts the agent the request names", () => {
    for (const extra of [{ deliverableProblems: ["x"] }, { machineryProblems: ["x"] }, {}]) {
      const outcome = decideValidationOutcome({ conclusion: "failure", ...agents, ...extra });
      expect(outcome.next && addresseeName(outcome.next.agent), outcome.verdict).toBe("reviewer");
      expect(outcome.next?.claim, outcome.verdict).toEqual({ kind: "comment", id: 1 });
    }
  });
});

describe("a red verdict that starts nobody", () => {
  // #1539: "Nobody was dispatched" alone left a person guessing which condition stopped it.
  test("the failure comment says which condition stopped the dispatch, in one line", () => {
    const { summary, handOver } = decide("failure", undefined);
    expect(summary).toContain(`Nobody was dispatched to fix it. Why: `);
    expect(summary).toContain("no request on the thread is waiting for this commit's checks");
    expect(handOver?.clause).toContain("no request on the thread is waiting");
    expect(summary).not.toContain("\n");
  });
});

/**
 * An update pull request whose machinery is not the release's (#1373).
 *
 * The same shape as a broken deliverable — CI was not run, the merge is blocked, the
 * fix goes to whoever is waiting — and a sentence of its own, because the one that
 * verdict renders is a claim about `.github/atomaton/` and this one is about code the
 * pull request would deploy.
 */
describe("machinery that is not the release it overwrote from's", () => {
  const differences = [
    ".github/atomaton-runtime/scripts/aggregate-sub-issues.ts differs from v0.43.0's release",
    ".github/workflows/atomaton-validate-pr.yml differs from v0.43.0's release",
  ];

  const decideWith = (machineryProblems: string[], conclusion = "", ...asked: [] | [ValidationRequest | undefined]) =>
    decideValidationOutcome({ conclusion, request: asked.length === 0 ? request : asked[0], engineerAgent: addressed("engineer"), machineryProblems });

  test("blocks the merge and hands the fix on, like any other red", () => {
    const outcome = decideWith(differences);
    expect(outcome.verdict).toBe("machinery-mismatch");
    expect(contextsPassed(outcome.verdict)).toBe(false);
    expect(outcome.next && addresseeName(outcome.next.agent)).toBe("reviewer");
  });

  test("says which code it is about, and counts the paths", () => {
    const outcome = decideWith(differences);
    expect(outcome.summary).toContain("(2 differences)");
    expect(outcome.summary).toContain("machinery");
    expect(outcome.summary).not.toContain(".github/atomaton/ is not internally consistent");
    expect(outcome.summary).not.toContain("\n");
  });

  test("a release with refused workflows is not called different, and no edit is asked for", () => {
    const refused = [`v0.45.21${REFUSED_WORKFLOW}.github/workflows/atomaton-patrol.yml: \`env\` reads \`runner\``];
    const nobodyNamed = decideValidationOutcome({
      conclusion: "",
      engineerAgent: agents.engineerAgent,
      request: undefined,
      machineryProblems: refused,
    });
    expect(nobodyNamed.summary).toBe(
      "the release this pull request takes ships workflows GitHub would not load (1 problem), so CI was not run. " +
        "Editing this pull request cannot fix that: it needs a fixed release.",
    );
    expect(contextsPassed(nobodyNamed.verdict)).toBe(false);
  });

  test("one difference is not pluralised", () => {
    expect(decideWith([differences[0] as string]).summary).toContain("(1 difference)");
  });

  /**
   * The green verdict is the only place the exemption can be said (#1373). CI concluded
   * and the check on `.github/atomaton/` never ran; a reader of the green check — a
   * person approving the governed-path merge, or the agent this verdict dispatches —
   * has nothing else to go on.
   */
  test("a green verdict carries why the deliverable check did not run", () => {
    const exempt = "the machinery this pull request carries is v0.43.0's, byte for byte (3 path(s))";
    const dispatched = decideValidationOutcome({ conclusion: "success", ...agents, deliverableExempt: exempt });
    expect(dispatched.verdict).toBe("passed");
    expect(dispatched.summary).toContain("CI concluded success.");
    expect(dispatched.summary).toContain("The deliverable check did not run:");
    expect(dispatched.summary).toContain(exempt);

    // Same for the green verdict that dispatches nobody, and nothing is added when the
    // check did run.
    const parked = decideValidationOutcome({
      conclusion: "success",
      request: undefined,
      engineerAgent: addressed("engineer"),
      deliverableExempt: exempt,
    });
    expect(parked.summary).toContain("did not run");
    const checked = decideValidationOutcome({ conclusion: "success", ...agents });
    expect(checked.summary).not.toContain("did not run");
  });

  /**
   * The two refusals cannot both be true of one tree — the update check writes one of
   * them — and if they ever are, the machinery is the one that says the code is wrong,
   * which is what the definitions would otherwise be blamed for.
   */
  test("is judged before a broken deliverable, and an empty list changes nothing", () => {
    const both = decideValidationOutcome({
      conclusion: "",
      ...agents,
      machineryProblems: differences,
      deliverableProblems: ["engineer.md: mcp_servers 'shell': not found in tools file"],
    });
    expect(both.verdict).toBe("machinery-mismatch");
    expect(decideWith([], "success").verdict).toBe("passed");
  });
});

/**
 * A pull request whose own `.github/atomaton/` cannot start a run.
 *
 * Judged before the CI conclusion, and treated as a red CI run rather than as a
 * broken job: failing checks so the merge is blocked, and a person told, naming
 * the opener -- the author of what it broke. The alternative — a failed workflow
 * step — writes no check at all, which leaves the required context pending forever
 * and dispatches nobody.
 */
describe("a deliverable that cannot start a run", () => {
  const problems = ["engineer.md: mcp_servers 'shell': not found in tools file"];

  const decideWith = (deliverableProblems: string[], conclusion = "", ...asked: [] | [ValidationRequest | undefined]) =>
    decideValidationOutcome({
      conclusion,
      request: asked.length === 0 ? request : asked[0],
      engineerAgent: addressed("engineer"),
      deliverableProblems,
    });

  test("blocks the merge, and starts the named agent like any other red", () => {
    const outcome = decideWith(problems);
    expect(outcome.verdict).toBe("deliverable-invalid");
    expect(contextsPassed(outcome.verdict)).toBe(false);
    expect(outcome.next && addresseeName(outcome.next.agent)).toBe("reviewer");
    // The dispatched run's brief carries the count and no instruction to a person;
    // the problems themselves are the failure comment's.
    expect(outcome.summary).not.toContain("Comment /");
  });

  test("dispatches nobody where no call is waiting", () => {
    const outcome = decideWith(problems, "", undefined);
    expect(outcome.verdict).toBe("deliverable-invalid");
    expect(outcome.next).toBeUndefined();
  });

  // The count belongs in the summary; the problems themselves travel in the
  // comment. `summary` is also a step output, which is one line by construction.
  test("the summary names the count and stays one line", () => {
    const outcome = decideWith([...problems, "chain.labels.launched must be a non-empty label name."]);
    expect(outcome.summary).toContain("(2 problems)");
    expect(outcome.summary).not.toContain("\n");
  });

  test("one problem is not pluralised", () => {
    expect(decideWith(problems).summary).toContain("(1 problem)");
  });

  /**
   * The ordering that matters. CI was never dispatched, so `conclusion` is empty —
   * which on its own means `no-conclusion`, a verdict that deliberately dispatches
   * NOBODY because there is no defect to hand anyone. Here there is one, and its
   * author is the agent that just wrote it.
   */
  test("an empty conclusion is not read as a run that never reported", () => {
    expect(decideWith(problems, "").verdict).toBe("deliverable-invalid");
    expect(decideWith([], "").verdict).toBe("no-conclusion");
  });

  // A green CI run cannot rescue it: what CI checked is the repository's own code,
  // and what is broken is the machinery the NEXT run loads.
  test("a passing CI conclusion does not override it", () => {
    expect(decideWith(problems, "success").verdict).toBe("deliverable-invalid");
  });

  // Nobody was dispatched, so the failure comment is the whole message: it names
  // the agent that wrote the breakage, which is who a person asks for the fix.
  test("the mention names the agent that wrote what is broken", () => {
    expect(decideWith(problems, "", undefined).summary).toContain("/engineer");
  });

  test("an empty list is the normal case and changes nothing", () => {
    expect(decideWith([], "success").verdict).toBe("passed");
    expect(decideWith([], "failure").verdict).toBe("failed");
  });
});

/**
 * A check workflow that cannot be dispatched, so there is no run and no conclusion.
 *
 * The same outcome as a broken deliverable -- failing checks, so the merge is blocked,
 * and a brief -- but not the same sentence: this fault is one the pull request's own
 * `.github/atomaton/` has nothing to do with, and a headline saying it is internally
 * inconsistent sends whoever reads it to the wrong tree.
 */
describe("a dispatch no form could make", () => {
  const reason =
    "the default branch's atomaton-check.yml does not declare the pr_head input, so nothing can check 4f2a1c0 out.";

  test("blocks the merge, and says the reason rather than a deliverable defect", () => {
    const outcome = decideValidationOutcome({ conclusion: "", ...agents, dispatchRefused: reason });
    expect(outcome.verdict).toBe("dispatch-refused");
    expect(contextsPassed(outcome.verdict)).toBe(false);
    expect(outcome.next && addresseeName(outcome.next.agent)).toBe("reviewer");
    expect(outcome.summary).toContain("does not declare the pr_head input");
    expect(outcome.summary).not.toContain("internally consistent");
  });

  test("an empty conclusion is not read as a run that never reported", () => {
    expect(decideValidationOutcome({ conclusion: "", ...agents }).verdict).toBe("no-conclusion");
  });

  test("where nobody is waiting, the reason names who can be asked", () => {
    const outcome = decideValidationOutcome({
      conclusion: "",
      request: undefined,
      engineerAgent: addressed("engineer"),
      dispatchRefused: reason,
    });
    expect(outcome.next).toBeUndefined();
    expect(outcome.summary).toContain("/engineer");
  });

  test("whitespace is not a reason", () => {
    expect(decideValidationOutcome({ conclusion: "", ...agents, dispatchRefused: "  " }).verdict).toBe(
      "no-conclusion",
    );
  });

  test("a deliverable problem still reads as the deliverable's", () => {
    const outcome = decideValidationOutcome({
      conclusion: "",
      ...agents,
      deliverableProblems: ["engineer.md: mcp_servers 'shell': not found in tools file"],
    });
    expect(outcome.verdict).toBe("deliverable-invalid");
  });
});

/**
 * A deliverable check that could not be performed at all (#1185).
 *
 * The tree is a release whose rules cannot be established — an asset that carries no
 * config declaration — so nothing about it was checked. That is nobody's defect and it is
 * still nobody's pass: the merge is blocked, and the thread is told why by the brief and by
 * the take-down, which is the part that was missing when the job simply died.
 */
describe("a deliverable check that could not be performed", () => {
  const reason = "v0.37.0's release asset carries no .github/atomaton-runtime/config-declaration.json";

  test("blocks the merge, and dispatches nobody: there is no defect for an agent to fix", () => {
    const outcome = decideValidationOutcome({ conclusion: "", ...agents, cannotCheck: reason });
    expect(outcome.verdict).toBe("deliverable-unchecked");
    expect(contextsPassed(outcome.verdict)).toBe(false);
    expect(outcome.next).toBeUndefined();
  });

  // The reason IS the brief: whoever reads the pull request next needs the sentence the
  // check could not answer with, and the agent a person can ask for.
  test("the summary carries the reason, and names who a person can ask", () => {
    const outcome = decideValidationOutcome({ conclusion: "", ...agents, cannotCheck: reason });
    expect(outcome.summary).toContain(reason);
    expect(outcome.summary).toContain("/engineer");
    expect(outcome.summary).not.toContain("internally consistent");
  });

  test("whitespace is not a reason", () => {
    expect(decideValidationOutcome({ conclusion: "", ...agents, cannotCheck: "  " }).verdict).toBe(
      "no-conclusion",
    );
  });

  // A tree that cannot be judged is not a tree with problems: the check never produced a
  // list, so a verdict claiming one would send its reader to a problem that does not exist.
  test("it is not read as a tree with problems", () => {
    const outcome = decideValidationOutcome({
      conclusion: "",
      ...agents,
      cannotCheck: reason,
      deliverableProblems: ["engineer.md: mcp_servers 'shell': not found in tools file"],
    });
    expect(outcome.verdict).toBe("deliverable-unchecked");
  });
});

/**
 * A role nobody is configured for.
 *
 * `nextAgent: string` could hold `""` and did at every hand-back, so a role left
 * unnamed produced the same value as a deliberate stop — and the only thing
 * separating them was a `!= ''` in the workflow. `next` being absent says it once,
 * in the type, and so does the input: `request` is a resolved request or it
 * is not there at all. The `""` and the whitespace-only name it used to be tested with
 * are now `nobody` at the resolution (`domain/work/addressee.test.ts`), so they cannot
 * reach this function to be spelled as a name.
 */
describe("a role with nobody in it", () => {
  test("hands off to nobody rather than to an agent called \"\"", () => {
    const outcome = decideValidationOutcome({
      conclusion: "success",
      request: undefined,
      engineerAgent: addressed("engineer"),
    });
    expect(outcome.verdict).toBe("passed");
    expect(outcome.next).toBeUndefined();
  });

  test("a name nothing could resolve is not one either", () => {
    const outcome = decideValidationOutcome({
      conclusion: "failure",
      request: { ...request, addressee: undefined },
      engineerAgent: undefined,
    });
    expect(outcome.verdict).toBe("failed");
    expect(outcome.next).toBeUndefined();
    // And the mention suggests nobody: there is no name to suggest.
    expect(outcome.summary).not.toContain("/engineer");
  });
});

/**
 * Whether the turn labels move to a person when a verdict lands (#821).
 *
 * The state this names is one: green, and a request waiting for this commit's checks that
 * no agent can take. The pull request `create_pr` opens with `reviewer: ""` is exactly
 * that, and the label is what says so where a filter or a board reads it.
 *
 * Everything else is `false`, and two of the arms are why this is tested as a table
 * rather than left inside the workflow's `if:`. A red verdict would run
 * `ensureMergeableAtHandoff` on a head whose required check is failing -- a validation
 * per write, whose verdict lands here again: a loop. And with no request waiting, the
 * labels record a turn some other actor took, which this validation must not overwrite.
 */
describe("a verdict that hands the pull request to a person", () => {
  const toPerson: ValidationRequest = { claim: { kind: "comment", id: 1 }, to: "person" };
  const toPersonVerdict = (conclusion: string, extra: object = {}) =>
    decideValidationOutcome({ conclusion, request: toPerson, engineerAgent: addressed("engineer"), ...extra });

  test("green with a request that names a person", () => {
    expect(handsToPerson(toPersonVerdict("success"), toPerson)).toBe(true);
  });

  test("red is not this state", () => {
    expect(handsToPerson(toPersonVerdict("failure"), toPerson)).toBe(false);
  });

  test("a run that never reported is not this state", () => {
    expect(handsToPerson(toPersonVerdict(""), toPerson)).toBe(false);
  });

  test("a deliverable that cannot start a run is not this state", () => {
    const outcome = toPersonVerdict("success", { deliverableProblems: ["engineer.md: mcp_servers 'shell': not found in tools file"] });
    expect(handsToPerson(outcome, toPerson)).toBe(false);
  });

  test("green with no request waiting is not this state", () => {
    expect(handsToPerson(decide("success", undefined), undefined)).toBe(false);
  });

  // Green with an agent named is the ordinary dispatch: that agent takes the turn, and
  // no label says a person holds it.
  test("green with an agent to start is not this state", () => {
    const outcome = decide("success");
    expect(outcome.next && addresseeName(outcome.next.agent)).toBe("reviewer");
    expect(handsToPerson(outcome, request)).toBe(false);
  });
});

/**
 * Whether a verdict that starts nobody leaves a person a turn they have not been told
 * about. Wider than `handsToPerson` because it only mentions, which starts nothing.
 */
describe("a verdict that owes a person a mention", () => {
  const toPerson: ValidationRequest = { claim: { kind: "comment", id: 1 }, to: "person" };

  test("a request to a person, whatever CI concluded", () => {
    for (const conclusion of ["success", "failure", ""]) {
      const outcome = decide(conclusion, toPerson);
      expect(outcome.next, conclusion || "no conclusion").toBeUndefined();
      expect(owedToPerson(outcome, toPerson), conclusion || "no conclusion").toBe(true);
    }
  });

  test("no request waiting for the checks is owed nothing", () => {
    for (const conclusion of ["success", "failure", ""]) {
      expect(owedToPerson(decide(conclusion, undefined), undefined), conclusion || "no conclusion").toBe(false);
    }
  });

  test("an agent to start is not owed a mention", () => {
    expect(owedToPerson(decide("success"), request)).toBe(false);
  });
});

/** A red update pull request: the one red that starts the engineer unasked, and once (#1749). */
describe("an update pull request whose CI is red", () => {
  const update = {
    updatePull: true,
    repairAgent: addressed("engineer"),
    engineerAgent: undefined,
    hold: { kind: "free" as const },
  };
  const red = (extra: object = {}) => decideValidationOutcome({ conclusion: "failure", ...update, ...extra });

  test("starts the repair agent the first time", () => {
    const outcome = red();
    expect(outcome.verdict).toBe("failed");
    expect(outcome.repair && addresseeName(outcome.repair)).toBe("engineer");
    expect(outcome.handOver).toBeUndefined();
  });

  test("starts nobody where the thread is not waiting for the work", () => {
    for (const kind of ["in-flight", "with-person", "unreadable"] as const) {
      expect(red({ hold: { kind } }).repair, kind).toBeUndefined();
    }
    expect(red({ hold: { kind: "parked" } }).repair).toBeDefined();
  });

  test("starts the repair agent where the request names a person or the subtree", () => {
    for (const to of ["person", "subtree"] as const) {
      expect(red({ request: { claim: { kind: "comment", id: 1 }, to } }).repair, to).toBeDefined();
    }
  });

  test("mentions a person instead once it has been called", () => {
    const outcome = red({ repairCalled: true });
    expect(outcome.repair).toBeUndefined();
    expect(outcome.next).toBeUndefined();
    expect(outcome.handOver?.clause).toContain("Nobody was dispatched");
  });

  test("mentions a person when the definitions have no engineer", () => {
    expect(red({ repairAgent: undefined }).repair).toBeUndefined();
  });

  test("starts the repair agent for an inconsistent .github/atomaton/, once", () => {
    const problems = { deliverableProblems: ["models.yaml is missing"] };
    expect(red(problems).verdict).toBe("deliverable-invalid");
    expect(red(problems).repair).toBeDefined();
    expect(red({ ...problems, repairCalled: true }).repair).toBeUndefined();
  });

  test("leaves a request the thread already carries to be the one that runs", () => {
    const outcome = red({ request });
    expect(outcome.repair).toBeUndefined();
    expect(outcome.next && addresseeName(outcome.next.agent)).toBe("reviewer");
  });

  test("never starts it for a machinery mismatch, no conclusion, or an unchecked deliverable", () => {
    expect(red({ machineryProblems: ["x"] }).repair).toBeUndefined();
    expect(red({ conclusion: "" }).repair).toBeUndefined();
    expect(red({ cannotCheck: "no rules" }).repair).toBeUndefined();
  });

  test("a pull request that is not an update is judged exactly as before", () => {
    const plain = decideValidationOutcome({ conclusion: "failure", repairAgent: addressed("engineer"), engineerAgent: addressed("engineer") });
    expect(plain.repair).toBeUndefined();
    expect(plain.next).toBeUndefined();
    expect(plain.summary).toBe(
      "CI concluded failure. Nobody was dispatched to fix it. Why: no request on the thread is waiting for this commit's checks. Comment /engineer on this pull request to ask for it.",
    );
  });
});

describe("requestToStart", () => {
  const recorded: ValidationRequest = { claim: { kind: "comment", id: 10 }, to: "person" };
  const written: ValidationRequest = { claim: { kind: "comment", id: 11 }, to: "agent", addressee: addressed("reviewer")! };

  test("takes the record over a written line, and the line when there is no record", () => {
    expect(requestToStart(recorded, written, { kind: "free" })).toBe(recorded);
    expect(requestToStart(undefined, written, { kind: "free" })).toBe(written);
  });

  test("starts no written line the thread has moved past", () => {
    for (const kind of ["in-flight", "with-person", "unreadable"] as const) {
      expect(requestToStart(undefined, written, { kind }), kind).toBeUndefined();
    }
  });
});

describe("an update pull request whose release changed the agent instructions", () => {
  const update = {
    updatePull: true,
    instructionsChanged: true,
    repairAgent: addressed("engineer"),
    engineerAgent: undefined,
    hold: { kind: "free" as const },
  };
  const judged = (conclusion: string, extra: object = {}) => decideValidationOutcome({ conclusion, ...update, ...extra });
  const started = (outcome: ReturnType<typeof judged>) => [
    outcome.adopt && addresseeName(outcome.adopt),
    outcome.repair && addresseeName(outcome.repair),
  ];

  test("starts the engineer on green, and on red together with the repair", () => {
    expect(started(judged("success"))).toEqual(["engineer", undefined]);
    expect(started(judged("failure"))).toEqual(["engineer", "engineer"]);
    expect(started(judged("failure", { deliverableProblems: ["x"] }))).toEqual(["engineer", "engineer"]);
    expect(judged("failure").handOver).toBeUndefined();
  });

  test("once: a later red is still owed the one repair", () => {
    expect(started(judged("success"))).toEqual(["engineer", undefined]);
    expect(started(judged("success", { adoptCalled: true }))).toEqual([undefined, undefined]);
    expect(started(judged("failure", { adoptCalled: true }))).toEqual([undefined, "engineer"]);
  });

  test("starts nobody where the thread is not waiting for the work", () => {
    expect(started(judged("success", { hold: { kind: "parked" } }))[0]).toBe("engineer");
    for (const kind of ["in-flight", "with-person", "unreadable"] as const) {
      expect(judged("success", { hold: { kind } }).adopt, kind).toBeUndefined();
    }
  });

  test("says so where there is no engineer to start", () => {
    expect(judged("success", { repairAgent: undefined }).adoptUnstarted).toBe(true);
    expect(judged("failure", { repairAgent: undefined }).adoptUnstarted).toBe(true);
  });

  test("starts nobody without a change, or for a pull request that is not an update", () => {
    expect(judged("success").adopt).toBeDefined();
    expect(judged("success", { instructionsChanged: false }).adopt).toBeUndefined();
    expect(judged("success", { updatePull: false }).adopt).toBeUndefined();
  });
});
