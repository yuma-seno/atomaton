import { describe, expect, test } from "bun:test";
import { addresseeName } from "./addressee.ts";
import { claimHandledAtHead, contextsPassed, REFUSED_WORKFLOW, decideValidationOutcome, handsToPerson, noConclusionLead, owedToPerson } from "./pr-validation.ts";
import { addressed } from "./testing/addressee.ts";
import type { ThreadHold } from "./thread.ts";

/**
 * The request the routing hands the turn to, and the agent that opened the pull
 * request, named once: every case here routes between the same pair.
 *
 * The claim rides with the destination (#1230) — a comment's id here, the body in the
 * pull request that has no comment to name. These cases are about WHO runs, so the
 * carrier is one fixed comment.
 */
const requested = (agent: string) => ({ agent: addressed(agent), claim: { kind: "comment" as const, id: 1 } });
const agents = { reviewerRequest: requested("reviewer"), engineerAgent: addressed("engineer") };

/**
 * The hold every case shares unless it says otherwise. A thread whose newest word
 * is an ask nobody took up is the state a green verdict may act in: the standing
 * request is waiting for exactly this delivery.
 */
const free: ThreadHold = { kind: "free" };

const decide = (conclusion: string, hold: ThreadHold = free) =>
  decideValidationOutcome({ conclusion, ...agents, hold });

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

  // Red takes the same gate as green: a call already waiting for this answer gets
  // the fix run. The automatic retry this replaced started the OPENER without a
  // call, on a verdict nobody had asked it to act on -- and more than once, while
  // its own report was still being written. Neither of those is this: the agent
  // started here is the one the thread asked for, and it is asked for once.
  test("a failing run hands the fix to the call the thread is waiting with", () => {
    const outcome = decide("failure");
    expect(outcome.verdict).toBe("failed");
    expect(contextsPassed(outcome.verdict)).toBe(false);
    expect(outcome.next && addresseeName(outcome.next.agent)).toBe("reviewer");
    expect(outcome.summary).toContain("failure");
  });

  // A person who asked for the engineer asked for the engineer, not for whichever
  // agent opened the pull request: the name is the thread's, not a role default.
  test("a red verdict starts the agent the thread named, not the opener", () => {
    const outcome = decideValidationOutcome({
      conclusion: "failure",
      reviewerRequest: requested("engineer"),
      engineerAgent: addressed("atomaton"),
      hold: { kind: "free" },
    });
    expect(outcome.next && addresseeName(outcome.next.agent)).toBe("engineer");
  });

  // A draft opened with the failing tests alone is red on purpose and is meant for the
  // reviewer. The verdict never looks at draft state, so red goes to the named reviewer
  // and the opener (the engineer) is not dispatched, draft or not.
  test("a red verdict goes to the named reviewer and not back to the engineer", () => {
    const outcome = decideValidationOutcome({
      conclusion: "failure",
      reviewerRequest: requested("reviewer"),
      engineerAgent: addressed("engineer"),
      hold: { kind: "free" },
    });
    expect(outcome.verdict).toBe("failed");
    expect(outcome.next && addresseeName(outcome.next.agent)).toBe("reviewer");
  });

  // The dispatch context is the brief the run starts with, so a line addressed to
  // a person there is read by the agent instead.
  test("a dispatched red verdict's brief invites nobody", () => {
    expect(decide("failure").summary).not.toContain("Comment /");
  });

  test("a red verdict nobody is waiting for names the agent a person can ask", () => {
    const outcome = decide("failure", { kind: "with-person" });
    expect(outcome.next).toBeUndefined();
    expect(outcome.summary).toContain("/engineer");
  });

  test("cancelled and timed_out are red verdicts, not no-conclusion", () => {
    for (const conclusion of ["cancelled", "timed_out"]) {
      expect(decide(conclusion).verdict, conclusion).toBe("failed");
    }
  });

  // No conclusion means the run never reported -- it timed out here, or could not
  // be found. There is no defect for an engineer to fix, and dispatching one
  // spends a model run to discover that. Block the merge and stop: not even a
  // waiting call changes this, because there is nothing to hand it.
  test("no conclusion writes a failing check but dispatches nobody", () => {
    for (const hold of [free, { kind: "parked" } as const, { kind: "with-person" } as const]) {
      const outcome = decide("", hold);
      expect(outcome.verdict, hold.kind).toBe("no-conclusion");
      expect(contextsPassed(outcome.verdict), hold.kind).toBe(false);
      expect(outcome.next, hold.kind).toBeUndefined();
    }
    // What the brief owes a person (#1158): what happened, that the machinery is what
    // closed the check, that no agent was started, and what to do about it.
    const { summary } = decide("");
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
 * The hold is the whole gate on a green verdict: machinery starts an agent only
 * where a call is waiting. Every other state hands the verdict to a mention --
 * which is the rule the routing it replaced broke, by re-starting whoever made
 * the newest ask while that ask's own run was still reporting.
 */
describe("where the ball sits decides whether a green verdict starts anything", () => {
  // The create_pr shape: the run parked the turn on the pull request it opened,
  // and the machinery is the promised collector. The standing request runs.
  test("a parked turn is the machinery keeping its own promise", () => {
    const outcome = decide("success", { kind: "parked" });
    expect(outcome.next && addresseeName(outcome.next.agent)).toBe("reviewer");
  });

  // A run is still working on this node. Starting another over it is what put two
  // runs on #536's thread; the mention waits instead.
  test("a run in flight starts nothing", () => {
    const outcome = decide("success", { kind: "in-flight" });
    expect(outcome.verdict).toBe("passed");
    expect(outcome.next).toBeUndefined();
    expect(outcome.summary).toContain("already holds");
  });

  // The chain named this node's next agent; that call is the chain's to carry.
  test("a hand-off the chain owns starts nothing here", () => {
    const outcome = decide("success", { kind: "chain" });
    expect(outcome.next).toBeUndefined();
    expect(outcome.summary).toContain("chain");
  });

  // The run handed the turn back to a person. Reviving the standing request
  // behind that handback's back is deciding for the person.
  test("a turn handed back to a person starts nothing", () => {
    const outcome = decide("success", { kind: "with-person" });
    expect(outcome.next).toBeUndefined();
    expect(outcome.summary).toContain("person");
  });

  // The thread could not be read. The conservative answer when nobody can tell
  // is the one that starts nothing -- the guard's rule.
  test("an unreadable thread starts nothing", () => {
    const outcome = decide("success", { kind: "unreadable" });
    expect(outcome.next).toBeUndefined();
  });

  // An absent hold is a caller that could not answer, which reads as the state
  // that starts nothing -- the direction that cannot start a run nobody asked for.
  test("an absent hold reads as the ball being with a person", () => {
    const outcome = decideValidationOutcome({ conclusion: "success", ...agents });
    expect(outcome.next).toBeUndefined();
  });
});

/**
 * Red and green read the same gate.
 *
 * A red verdict used to dispatch nobody on purpose and tell a person instead, so
 * the gate only ever had to hold for green. Now that a failure hands the fix to the
 * call the thread is making, every state that must not start a run has to hold for
 * red too -- and where the thread names nobody, the failure comment is what carries
 * the name a person can ask.
 */
/**
 * #1852: a hand-off written after a push is held for the head's CI. Green starts the agent
 * it named; red goes back to the agent that pushed, because the reviewer was promised a
 * green head.
 */
describe("a hand-off held for the head's checks", () => {
  const held = (conclusion: string) =>
    decideValidationOutcome({
      conclusion,
      reviewerRequest: requested("reviewer"),
      heldFrom: addressed("engineer"),
      engineerAgent: addressed("engineer"),
      hold: { kind: "parked" },
    });

  test("starts the named agent on green", () => {
    const outcome = held("success");
    expect(outcome.verdict).toBe("passed");
    expect(outcome.next && addresseeName(outcome.next.agent)).toBe("reviewer");
  });

  test("goes back to the agent that pushed on red, and does not start the reviewer", () => {
    const outcome = held("failure");
    expect(outcome.verdict).toBe("failed");
    expect(outcome.next && addresseeName(outcome.next.agent)).toBe("engineer");
  });

  test("a call that was not held keeps its named agent on red", () => {
    const outcome = decide("failure", { kind: "parked" });
    expect(outcome.next && addresseeName(outcome.next.agent)).toBe("reviewer");
  });
});

describe("a red verdict meets the same gate as a green one", () => {
  test("a run in flight, a chain, or a person holding the turn starts nothing", () => {
    const holds = [
      { kind: "in-flight" as const },
      { kind: "chain" as const },
      { kind: "with-person" as const },
      { kind: "unreadable" as const },
    ];
    for (const hold of holds) {
      const outcome = decide("failure", hold);
      expect(outcome.verdict, hold.kind).toBe("failed");
      expect(outcome.next, hold.kind).toBeUndefined();
      // The failure comment still names who a person can ask for the fix.
      expect(outcome.summary, hold.kind).toContain("/engineer");
    }
  });

  // #1539: "Nobody was dispatched" alone left a person guessing which condition stopped it.
  test("the failure comment says which condition stopped the dispatch, in one line", () => {
    const reasons: Record<string, string> = {
      "in-flight": "a run already holds this pull request",
      chain: "handed the work to another agent",
      "with-person": "handed the turn back to a person",
      unreadable: "could not be read",
    };
    for (const [kind, reason] of Object.entries(reasons)) {
      const { summary, handOver } = decide("failure", { kind } as ThreadHold);
      expect(summary, kind).toContain(`Nobody was dispatched to fix it. Why: `);
      expect(summary, kind).toContain(reason);
      expect(handOver?.clause, kind).toContain(reason);
      expect(summary, kind).not.toContain("\n");
    }
    const noName = decideValidationOutcome({ conclusion: "failure", engineerAgent: addressed("engineer"), hold: free });
    expect(noName.summary).toContain("the thread names no agent to start");
  });

  test("a parked turn is collected on red as it is on green", () => {
    expect(addresseeName(decide("failure", { kind: "parked" }).next!.agent)).toBe("reviewer");
  });

  test("a call that names nobody starts nobody", () => {
    const outcome = decideValidationOutcome({
      conclusion: "failure",
      reviewerRequest: undefined,
      engineerAgent: addressed("engineer"),
      hold: free,
    });
    expect(outcome.verdict).toBe("failed");
    expect(outcome.next).toBeUndefined();
    expect(outcome.summary).toContain("/engineer");
  });
});

/**
 * The verdict a call that was already served leaves behind (#1402).
 *
 * A pull request is opened naming an agent in its body, and the first dispatch serves
 * that line once. From then on the routing's input is what an ordinary thread leaves: no
 * standing request, because the run that went last asked for nobody. This is the pair the
 * decision has to keep agreeing — nobody is started, and the turn is not left hanging: on
 * green `handsToPerson` is true, which is what writes a park off and moves the label
 * (#1347), and on red the brief is what carries the name a person can ask.
 */
describe("a call the thread has already served", () => {
  const nobodyAsked = { reviewerRequest: undefined, engineerAgent: addressed("engineer") };

  test("green starts nobody, and hands the turn to a person", () => {
    for (const hold of [{ kind: "free" as const }, { kind: "parked" as const }]) {
      const outcome = decideValidationOutcome({ conclusion: "success", ...nobodyAsked, hold });
      expect(outcome.verdict, hold.kind).toBe("passed");
      expect(outcome.next, hold.kind).toBeUndefined();
      expect(handsToPerson(outcome, hold), hold.kind).toBe(true);
      expect(outcome.summary, hold.kind).toContain("nothing was dispatched");
    }
  });

  test("red starts nobody, and the brief names who a person can ask", () => {
    const outcome = decideValidationOutcome({ conclusion: "failure", ...nobodyAsked, hold: free });
    expect(outcome.verdict).toBe("failed");
    expect(outcome.next).toBeUndefined();
    expect(outcome.handOver?.clause).toContain("/engineer");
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

  const decideWith = (machineryProblems: string[], conclusion = "", hold: ThreadHold = free) =>
    decideValidationOutcome({ conclusion, ...agents, hold, machineryProblems });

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
      hold: free,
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
    const dispatched = decideValidationOutcome({ conclusion: "success", ...agents, hold: free, deliverableExempt: exempt });
    expect(dispatched.verdict).toBe("passed");
    expect(dispatched.summary).toContain("CI concluded success.");
    expect(dispatched.summary).toContain("The deliverable check did not run:");
    expect(dispatched.summary).toContain(exempt);

    // Same for the green verdict that dispatches nobody, and nothing is added when the
    // check did run.
    const parked = decideValidationOutcome({
      conclusion: "success",
      ...agents,
      hold: { kind: "with-person" },
      deliverableExempt: exempt,
    });
    expect(parked.summary).toContain("did not run");
    const checked = decideValidationOutcome({ conclusion: "success", ...agents, hold: free });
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
      hold: free,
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

  const decideWith = (deliverableProblems: string[], conclusion = "", hold: ThreadHold = free) =>
    decideValidationOutcome({
      conclusion,
      ...agents,
      hold,
      deliverableProblems,
    });

  test("blocks the merge, and hands the fix to a waiting call like any other red", () => {
    const outcome = decideWith(problems);
    expect(outcome.verdict).toBe("deliverable-invalid");
    expect(contextsPassed(outcome.verdict)).toBe(false);
    expect(outcome.next && addresseeName(outcome.next.agent)).toBe("reviewer");
    // The dispatched run's brief carries the count and no instruction to a person;
    // the problems themselves are the failure comment's.
    expect(outcome.summary).not.toContain("Comment /");
  });

  test("dispatches nobody where no call is waiting", () => {
    const outcome = decideWith(problems, "", { kind: "with-person" });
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
    expect(decideWith(problems, "", { kind: "with-person" }).summary).toContain("/engineer");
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
    const outcome = decideValidationOutcome({ conclusion: "", ...agents, hold: free, dispatchRefused: reason });
    expect(outcome.verdict).toBe("dispatch-refused");
    expect(contextsPassed(outcome.verdict)).toBe(false);
    expect(outcome.next && addresseeName(outcome.next.agent)).toBe("reviewer");
    expect(outcome.summary).toContain("does not declare the pr_head input");
    expect(outcome.summary).not.toContain("internally consistent");
  });

  test("an empty conclusion is not read as a run that never reported", () => {
    expect(decideValidationOutcome({ conclusion: "", ...agents, hold: free }).verdict).toBe("no-conclusion");
  });

  test("where nobody is waiting, the reason names who can be asked", () => {
    const outcome = decideValidationOutcome({
      conclusion: "",
      ...agents,
      hold: { kind: "with-person" },
      dispatchRefused: reason,
    });
    expect(outcome.next).toBeUndefined();
    expect(outcome.summary).toContain("/engineer");
  });

  test("whitespace is not a reason", () => {
    expect(decideValidationOutcome({ conclusion: "", ...agents, hold: free, dispatchRefused: "  " }).verdict).toBe(
      "no-conclusion",
    );
  });

  test("a deliverable problem still reads as the deliverable's", () => {
    const outcome = decideValidationOutcome({
      conclusion: "",
      ...agents,
      hold: free,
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
    const outcome = decideValidationOutcome({ conclusion: "", ...agents, hold: free, cannotCheck: reason });
    expect(outcome.verdict).toBe("deliverable-unchecked");
    expect(contextsPassed(outcome.verdict)).toBe(false);
    expect(outcome.next).toBeUndefined();
  });

  // The reason IS the brief: whoever reads the pull request next needs the sentence the
  // check could not answer with, and the agent a person can ask for.
  test("the summary carries the reason, and names who a person can ask", () => {
    const outcome = decideValidationOutcome({ conclusion: "", ...agents, hold: free, cannotCheck: reason });
    expect(outcome.summary).toContain(reason);
    expect(outcome.summary).toContain("/engineer");
    expect(outcome.summary).not.toContain("internally consistent");
  });

  test("whitespace is not a reason", () => {
    expect(decideValidationOutcome({ conclusion: "", ...agents, hold: free, cannotCheck: "  " }).verdict).toBe(
      "no-conclusion",
    );
  });

  // A tree that cannot be judged is not a tree with problems: the check never produced a
  // list, so a verdict claiming one would send its reader to a problem that does not exist.
  test("it is not read as a tree with problems", () => {
    const outcome = decideValidationOutcome({
      conclusion: "",
      ...agents,
      hold: free,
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
 * in the type, and so does the input: `reviewerRequest` is a resolved destination or it
 * is not there at all. The `""` and the whitespace-only name it used to be tested with
 * are now `nobody` at the resolution (`domain/work/addressee.test.ts`), so they cannot
 * reach this function to be spelled as a name.
 */
describe("a role with nobody in it", () => {
  test("hands off to nobody rather than to an agent called \"\"", () => {
    const outcome = decideValidationOutcome({
      conclusion: "success",
      reviewerRequest: undefined,
      engineerAgent: addressed("engineer"),
      hold: free,
    });
    expect(outcome.verdict).toBe("passed");
    expect(outcome.next).toBeUndefined();
  });

  test("a name nothing could resolve is not one either", () => {
    const outcome = decideValidationOutcome({
      conclusion: "failure",
      reviewerRequest: requested("reviewer"),
      engineerAgent: undefined,
      hold: { kind: "with-person" },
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
 * The state this names is one: green, nobody to dispatch, and a thread whose ball is
 * free or parked. The pull request `create_pr` opens with `reviewer: ""` is exactly
 * that, and the label is what says so where a filter or a board reads it.
 *
 * Everything else is `false`, and two of the arms are why this is tested as a table
 * rather than left inside the workflow's `if:`. A red verdict would run
 * `ensureMergeableAtHandoff` on a head whose required check is failing — a validation
 * per write, whose verdict lands here again: a loop. And a hold that names a run, a
 * chain or a person means somebody else took the turn; the label would claim a
 * hand-over the validation never made.
 */
describe("a verdict that hands the pull request to a person", () => {
  const nobodyToStart = (conclusion: string, hold: ThreadHold = free) =>
    decideValidationOutcome({ conclusion, reviewerRequest: undefined, engineerAgent: addressed("engineer"), hold });

  test("green with nobody named, on a free thread", () => {
    expect(handsToPerson(nobodyToStart("success"), free)).toBe(true);
  });

  // The `create_pr` shape: this validation is the collection of the park, and the park
  // promised the machinery would come back. It did, and nobody is left to run.
  test("green with nobody named, collecting a parked turn", () => {
    expect(handsToPerson(nobodyToStart("success", { kind: "parked" }), { kind: "parked" })).toBe(true);
  });

  test("red is not this state, whatever the thread says", () => {
    for (const hold of [free, { kind: "parked" as const }] as ThreadHold[]) {
      expect(handsToPerson(nobodyToStart("failure", hold), hold), hold.kind).toBe(false);
    }
  });

  test("a run that never reported is not this state", () => {
    expect(handsToPerson(nobodyToStart("", { kind: "free" }), free)).toBe(false);
  });

  test("a deliverable that cannot start a run is not this state", () => {
    const outcome = decideValidationOutcome({
      conclusion: "success",
      reviewerRequest: undefined,
      engineerAgent: addressed("engineer"),
      hold: free,
      deliverableProblems: ["engineer.md: mcp_servers 'shell': not found in tools file"],
    });
    expect(handsToPerson(outcome, free)).toBe(false);
  });

  // Somebody else holds the ball: a run, a chain, a person, or a thread nobody could
  // read. The label records a turn an actor took, and none of these is this one.
  test("a thread whose ball is elsewhere is not this state", () => {
    for (const kind of ["in-flight", "chain", "with-person", "unreadable"] as const) {
      const outcome = nobodyToStart("success", { kind });
      expect(handsToPerson(outcome, { kind }), kind).toBe(false);
    }
  });

  // Green with an agent named is the ordinary dispatch: that agent takes the turn, and
  // no label says a person holds it.
  test("green with an agent to start is not this state", () => {
    const outcome = decide("success");
    expect(outcome.next && addresseeName(outcome.next.agent)).toBe("reviewer");
    expect(handsToPerson(outcome, free)).toBe(false);
  });
});

/**
 * Whether a verdict that starts nobody leaves a person a turn they have not been told
 * about. Wider than `handsToPerson` because it only mentions, which starts nothing.
 */
describe("a verdict that owes a person a mention", () => {
  const nobodyToStart = (conclusion: string, hold: ThreadHold = free) =>
    decideValidationOutcome({ conclusion, reviewerRequest: undefined, engineerAgent: addressed("engineer"), hold });

  test("nobody to start, on a free or parked thread, whatever CI concluded", () => {
    for (const conclusion of ["success", "failure", ""]) {
      for (const hold of [free, { kind: "parked" as const }] as ThreadHold[]) {
        const outcome = nobodyToStart(conclusion, hold);
        // Only the verdicts that start nobody are asked about; a red one may name the engineer.
        expect(owedToPerson(outcome, hold), `${conclusion || "no conclusion"} on ${hold.kind}`).toBe(outcome.next === undefined);
      }
    }
  });

  test("a thread whose ball is elsewhere is not owed a mention", () => {
    for (const kind of ["in-flight", "chain", "with-person", "unreadable"] as const) {
      expect(owedToPerson(nobodyToStart("success", { kind }), { kind }), kind).toBe(false);
    }
  });

  test("an agent to start is not owed a mention", () => {
    const outcome = decide("success");
    expect(owedToPerson(outcome, free)).toBe(false);
  });
});


/** A red update pull request: the one red that starts the engineer unasked, and once (#1749). */
describe("an update pull request whose CI is red", () => {
  const update = { updatePull: true, repairAgent: addressed("engineer"), engineerAgent: undefined };
  const red = (extra: object = {}, hold: ThreadHold = free) =>
    decideValidationOutcome({ conclusion: "failure", ...update, hold, ...extra });

  test("starts the repair agent the first time, under free and parked alike", () => {
    for (const hold of [free, { kind: "parked" } as ThreadHold]) {
      const outcome = red({}, hold);
      expect(outcome.verdict, hold.kind).toBe("failed");
      expect(outcome.repair && addresseeName(outcome.repair), hold.kind).toBe("engineer");
      expect(outcome.handOver, hold.kind).toBeUndefined();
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

  test("starts nobody where the thread is not waiting for the work", () => {
    for (const kind of ["in-flight", "chain", "with-person", "unreadable"] as const) {
      expect(red({}, { kind }).repair, kind).toBeUndefined();
    }
  });

  test("starts the repair agent for an inconsistent .github/atomaton/, once", () => {
    const problems = { deliverableProblems: ["models.yaml is missing"] };
    expect(red(problems).verdict).toBe("deliverable-invalid");
    expect(red(problems).repair).toBeDefined();
    expect(red({ ...problems, repairCalled: true }).repair).toBeUndefined();
  });

  test("leaves a request the thread already carries to be the one that runs", () => {
    const outcome = red({ reviewerRequest: requested("reviewer") });
    expect(outcome.repair).toBeUndefined();
    expect(outcome.next && addresseeName(outcome.next.agent)).toBe("reviewer");
  });

  test("never starts it for a machinery mismatch, no conclusion, or an unchecked deliverable", () => {
    expect(red({ machineryProblems: ["x"] }).repair).toBeUndefined();
    expect(red({ conclusion: "" }).repair).toBeUndefined();
    expect(red({ cannotCheck: "no rules" }).repair).toBeUndefined();
  });

  test("a pull request that is not an update is judged exactly as before", () => {
    const plain = decideValidationOutcome({ conclusion: "failure", repairAgent: addressed("engineer"), engineerAgent: addressed("engineer"), hold: free });
    expect(plain.repair).toBeUndefined();
    expect(plain.next).toBeUndefined();
    expect(plain.summary).toBe(
      "CI concluded failure. Nobody was dispatched to fix it. Why: the thread names no agent to start. Comment /engineer on this pull request to ask for it.",
    );
  });
});

describe("a request that already ran on this commit", () => {
  const handledAtHead = { run: 99 };
  const decideRepeat = (conclusion: string, hold: ThreadHold = free, extra = {}) =>
    decideValidationOutcome({ conclusion, ...agents, hold, handledAtHead, ...extra });

  test("the first red verdict starts the agent", () => {
    expect(decide("failure").next).toBeDefined();
  });

  test("a second red verdict starts nobody, hands over with the reason, and owes a person a mention", () => {
    for (const hold of [free, { kind: "parked" } as ThreadHold]) {
      const outcome = decideRepeat("failure", hold);
      expect(outcome.verdict).toBe("failed");
      expect(outcome.next).toBeUndefined();
      expect(outcome.handOver?.clause).toContain("did not move");
      expect(owedToPerson(outcome, hold)).toBe(true);
    }
  });

  test("the other red verdicts stop the same way", () => {
    const deliverable = decideRepeat("failure", free, { deliverableProblems: ["x"] });
    expect(deliverable.verdict).toBe("deliverable-invalid");
    expect(deliverable.next).toBeUndefined();
    expect(deliverable.summary).toContain("did not move");
    const machinery = decideRepeat("failure", free, { machineryProblems: ["x"] });
    expect(machinery.verdict).toBe("machinery-mismatch");
    expect(machinery.next).toBeUndefined();
  });

  test("a green verdict still hands the turn back to the agent", () => {
    expect(addresseeName(decideRepeat("success").next!.agent)).toBe("reviewer");
  });

  test("a run in flight is not rewritten as a repeat", () => {
    const outcome = decideRepeat("failure", { kind: "in-flight" } as ThreadHold);
    expect(outcome.summary).not.toContain("did not move");
  });
});

describe("claimHandledAtHead", () => {
  const claims = [{ ask: 5, run: 1 }, { ask: 5, run: 2, head: "abc1234" }, { ask: 6, run: 3, head: "abc1234" }];
  test("matches the same ask on the same head only", () => {
    expect(claimHandledAtHead(claims, 5, "abc1234")?.run).toBe(2);
    expect(claimHandledAtHead(claims, 5, "def5678")).toBeUndefined();
    expect(claimHandledAtHead(claims, 7, "abc1234")).toBeUndefined();
  });
  test("a claim from before heads were recorded never matches", () => {
    expect(claimHandledAtHead([{ ask: 5, run: 1 }], 5, "abc1234")).toBeUndefined();
  });
});
