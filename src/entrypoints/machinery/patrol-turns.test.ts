import { turnCommentBody, turnHeader } from "../../adapters/github/turn-comment.ts";
import { queueRecordBody } from "../../adapters/github/merge-queue-thread.ts";
import { describe, expect, test } from "bun:test";
import { requestEntryOfBody } from "../../adapters/github/request-thread.ts";
import { requestOf } from "../../domain/work/request.ts";
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { eventOf, shapedThread, type IdentifiedComment } from "../../domain/work/thread.ts";
import { commandLinesIn } from "../../domain/work/comment-command.ts";
import { readers } from "../../adapters/github/thread.ts";
import { PATROL_STALL_MS } from "../../domain/work/patrol-restart.ts";
import { FREEZE_STOP_TAG, TOOK_TAG, withLLMContext, PARENT_ISSUE_TAG } from "../../adapters/github/tags.ts";
import { ciWaitSummary } from "../../domain/delivery/ci-wait.ts";
import { MIRROR_EXTERNAL_ID } from "../../domain/delivery/standing-verdict.ts";
import {
  escalationBody,
  PATROL_ATTEMPT_LIMIT,
  redispatchRecordBody,
  validationRecordBody,
} from "./patrol-turns.ts";
import { patrolRecords } from "./lib/restart-facts.ts";
import { checksWaitExpiredNotice } from "./expire-checks-wait.ts";
import {
  commentWrites,
  githubWrites,
  linkHistoryRule,
  makeConfigDir,
  nodeThreadRule,
  removeTemp,
  runWithFakeGh,
  scriptPath,
  type FakeGhRule,
} from "./testing/harness.ts";
import { addedLabels, removedLabels } from "./testing/label-writes.ts";

const REPO = "acme/repo";

/** A GitHub timestamp `hours` before now, as `created_at` carries it. */
function hoursAgo(hours: number): string {
  return new Date(Date.now() - hours * 3_600_000).toISOString();
}

/** The machinery's dispatch marker: the request shape a failed dispatch leaves behind. */
function marker(id: number, agent: string, hours: number) {
  return {
    id,
    body: `<!-- atomaton:dispatch=${agent} -->\nAtomaton: \`${agent}\` starting on this issue.`,
    user: { type: "Bot" },
    created_at: hoursAgo(hours),
  };
}

/** The marker a restart posts, in the shape `dispatchRunner` writes it with `restart` set. */
function restartMarker(agent: string, ask: number, attempt: number): string {
  return withLLMContext(
    "exclude",
    [
      `/${agent}`,
      `<!-- atomaton:dispatch=${agent} -->`,
      "<!-- atomaton:patrol=redispatched -->",
      `<!-- atomaton:dispatches=${ask} -->`,
      `Atomaton: nothing was going to start \`${agent}\` from [the request above](#issuecomment-${ask}), so the patrol started it (attempt ${attempt} of 3).`,
    ].join("\n"),
  );
}

/** The machinery's validation hold, as `create_pr` leaves it on a pull request. */
function validationHold(id: number, hours: number) {
  return {
    id,
    body: "<!-- atomaton:hold=validation -->\n\nAtomaton: validating this pull request.",
    user: { type: "Bot" },
    created_at: hoursAgo(hours),
  };
}

/** One of the patrol's own records, as a previous pass wrote it. */
function record(id: number, value: "redispatched" | "escalated", hours: number) {
  return {
    id,
    body: `<!-- atomaton:patrol=${value} -->\n\nAtomaton: the patrol did something. <!-- atomaton:llm-context=exclude -->`,
    user: { type: "Bot" },
    created_at: hoursAgo(hours),
  };
}

/**
 * A person's comment, as the REST API reports it. Whether they could start a run here is
 * the permission API's answer about `login` (`PERMISSION_RULES`), not a field on the comment.
 */
function comment(id: number, body: string, hours: number, login = "alice") {
  return { id, body, user: { type: "User", login }, created_at: hoursAgo(hours) };
}

/** `alice` can write; anybody else the API names has read access only. */
const PERMISSION_RULES: FakeGhRule[] = [
  { match: ["collaborators/alice/permission"], stdout: "write" },
  { match: ["/permission"], stdout: "read" },
];

/** The record a run that died before claiming leaves (#1966). */
function wrappedUp(id: number, ask: number, hours: number) {
  return {
    id,
    body:
      `<!-- atomaton:handover=wrapped-up ask=${ask} run=0 -->\n\nAtomaton: the request that was ` +
      "holding this node was never taken up, and no run is coming for it.",
    user: { type: "Bot" },
    created_at: hoursAgo(hours),
  };
}

/** A node after `attempts` re-dispatches: a marker and the patrol's record for each. */
function afterAttempts(attempts: number, newestHours = 2): Record<string, unknown>[] {
  const comments: Record<string, unknown>[] = [marker(900, "reviewer", 9)];
  let id = 901;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    const hours = newestHours + (attempts - attempt) * 0.5;
    comments.push(marker(id++, "reviewer", hours), record(id++, "redispatched", hours));
  }
  return comments;
}

/** The id of the request `afterAttempts` leaves standing; its attempt's record is the next one. */
const newestAsk = (attempts: number) => 899 + 2 * attempts;

/**
 * The fixtures above, shaped the way every thread reader shapes them.
 *
 * The fake `gh` holds no state, so a thread that a dispatch would leave cannot be produced
 * by running one — it is written out by hand (`afterAttempts`) and these assertions are
 * what keep the shape honest: the states the pass is judged on are the states the fold
 * really reads, not the ones the test author pictured.
 */
function shape(comments: readonly unknown[]): ReturnType<typeof shapedThread<IdentifiedComment>> {
  const entries: IdentifiedComment[] = comments.map((comment) => {
    const raw = comment as Record<string, unknown>;
    const user = (raw.user ?? {}) as { type?: string; login?: string };
    return {
      id: Number(raw.id),
      body: String(raw.body ?? ""),
      isHuman: user.type !== "Bot",
      authorLogin: user.login,
    };
  });
  return shapedThread(entries, readers);
}

/**
 * A comment carrying the id the fake gives the dispatch's own marker, already in the
 * listing. The fake holds no state, so this is how the marker is "visible" to the
 * freshness probe `dispatchRunner` makes after posting it. A plain notice in body, so it
 * is no request of its own.
 */
function markerVisible() {
  return {
    id: 1001,
    body: "Atomaton: a notice that is not a request.",
    user: { type: "Bot" },
    created_at: hoursAgo(10),
  };
}

/** An ending: the turn given back to a person, or moved on. */
function ending(id: number, verb: string, answers: number, hours: number) {
  return {
    id,
    body: `<!-- atomaton:ended=${verb} answers=${answers} run=42 -->\n\nAtomaton: the run finished.`,
    user: { type: "Bot" },
    created_at: hoursAgo(hours),
  };
}

/**
 * The link read's answer: what is open UNDER a node (#1176).
 *
 * `openUnderOf` folds two lists out of one GraphQL call — the sub-issues the node
 * launched and the pull requests it opened — so open work is spelled here as open
 * entries in each. A pull request's own links are the issues it closes and no children:
 * it is a leaf of the tree.
 */
function linksAnswer(
  open: { subIssues?: number[]; pullRequests?: number[]; pullRequest?: boolean; listed?: ListedPr[] } = {},
): string {
  const asPr = (number: number) => ({ number, title: `#${number}`, state: "OPEN", merged: false, body: "" });
  const issue = {
    __typename: "Issue",
    parent: null,
    subIssues: {
      nodes: (open.subIssues ?? []).map((number) => ({
        number,
        title: `#${number}`,
        state: "OPEN",
        labels: { nodes: [] },
      })),
    },
    closedByPullRequestsReferences: { nodes: (open.pullRequests ?? []).map(asPr) },
    timelineItems: { nodes: [] },
  };
  const pullRequest = { __typename: "PullRequest", closingIssuesReferences: { nodes: [] } };
  const listed = (open.listed ?? []).map((pr) => ({ ...asPr(pr.number), body: PARENT_ISSUE_TAG.write(pr.parent) }));
  return JSON.stringify({
    data: {
      repository: {
        issueOrPullRequest: open.pullRequest === true ? pullRequest : issue,
        pullRequests: { pageInfo: { hasNextPage: false, endCursor: null }, nodes: listed },
      },
    },
  });
}

/** A pull request in the repository's open list, tagged for `parent` and linked from nowhere. */
interface ListedPr {
  number: number;
  parent: number;
}

/**
 * The link histories the replay reads for a node and the sub-issues open under it.
 *
 * Each batched history query is answered whole by the first rule that matches it, so the
 * one answer here carries every alias (the node's and its children's) and sits behind a
 * rule for the first alias of each query the replay makes. The children were started
 * (by the machinery) after they were linked, so they count as launched work.
 * With no children it is the node alone, a root.
 */
function historyRules(node: number, children: number[] = []): FakeGhRule[] {
  if (children.length === 0) return [linkHistoryRule(node, null)];
  const started = {
    createdAt: "2026-06-01T00:00:00Z",
    body: "<!-- atomaton:dispatch=engineer -->\n<!-- atomaton:dispatched-by=atomaton -->",
    author: { __typename: "Bot", login: "atomaton" },
  };
  const repository = Object.assign(
    {},
    ...[linkHistoryRule(node, null), ...children.map((child) => linkHistoryRule(child, node, { comments: [started] }))].map(
      (rule) => JSON.parse(rule.stdout ?? "{}").data.repository,
    ),
  );
  const stdout = JSON.stringify({ data: { repository } });
  return [node, children[0]!].map((first) => ({
    match: ["graphql", `n${first}: issueOrPullRequest(number: ${first})`],
    stdout,
  }));
}

/** One open node, as the multi-node fake below needs it. */
interface NodeFixture {
  number: number;
  pullRequest?: boolean;
  comments: unknown[];
  /** The work open under it. Omitted is nothing open. */
  open?: { subIssues?: number[]; pullRequests?: number[]; listed?: ListedPr[] };
  /** The link read failed, which is not the same answer as "nothing is open". */
  unreadable?: boolean;
  /** The turn labels the node wears when the pass reads it. Omitted is none. */
  wearing?: string[];
}

/**
 * The fake `gh` for a pass over several open nodes at once.
 *
 * Same rule order as `rules()` — the more specific path first, because the fake matches
 * on substrings and `issues/5` is a prefix of `issues/5/comments` — with one set of
 * answers per node, and each node's link read keyed on its own number.
 */
function rulesForNodes(nodes: NodeFixture[]): FakeGhRule[] {
  const listing = nodes.map((node) =>
    node.pullRequest === true ? { number: node.number, pull_request: {} } : { number: node.number },
  );
  return [
    ...PERMISSION_RULES,
    { match: ["api", "issues?state=open"], stdout: JSON.stringify(listing) },
    ...nodes.flatMap((node) => (node.unreadable === true ? [] : historyRules(node.number, node.open?.subIssues))),
    ...nodes.flatMap((node): FakeGhRule[] => [
      node.unreadable === true
        ? { match: ["api", "graphql", `number=${node.number}`], code: 1, stderr: "gh: could not reach GitHub" }
        : {
            match: ["api", "graphql", `number=${node.number}`],
            stdout: linksAnswer({ ...node.open, pullRequest: node.pullRequest }),
          },
      { match: ["api", `issues/${node.number}/comments`, "POST"], stdout: "1001" },
      {
        match: ["api", `issues/${node.number}/comments`],
        stdout: JSON.stringify([markerVisible(), ...node.comments]),
      },
    ]),
    { match: ["issue", "comment"], stdout: "" },
    { match: ["label", "create"], stdout: "" },
    { match: ["api", "labels"], stdout: "" },
    ...nodes.map(
      (node): FakeGhRule => ({
        match: ["api", `issues/${node.number}`],
        stdout: JSON.stringify({
          state: "open",
          login: "alice",
          type: "User",
          labels: (node.wearing ?? []).map((name) => ({ name })),
        }),
      }),
    ),
    { match: ["run", "list"], stdout: "[]" },
    { match: ["workflow", "run"] },
  ];
}

/**
 * The fake `gh` for one pass over an issue whose thread is `comments`.
 *
 * The order is the rule the fake applies: the first match wins, so the comments read has
 * to be answered before the node read, which the same path is a prefix of. `extra` sits
 * between them because it is where a test overrides `run list` — the one answer the pass
 * asks three times, once per turn workflow.
 */
function rules(comments: unknown[], extra: FakeGhRule[] = []): FakeGhRule[] {
  return [
    // A test's own answers, FIRST: this is where one refuses a specific write — the marker
    // the dispatch posts, the record it leaves after it — and a rule placed after the
    // catch-alls below could never do that. `run list` overrides land here too.
    ...extra,
    ...PERMISSION_RULES,
    { match: ["api", "issues?state=open"], stdout: JSON.stringify([{ number: 5 }]) },
    { match: ["api", "issues/5/comments", "POST"], stdout: "1001" },
    { match: ["api", "issues/5/comments"], stdout: JSON.stringify(comments) },
    // The work under the node (#1176). Nothing open here, so every test that was written
    // before that rule keeps the answer it was written against: a node with no children
    // is re-dispatched exactly as it was.
    { match: ["api", "graphql"], stdout: linksAnswer() },
    // The writes that are not reads of the thread: `ops/comment.ts` posts with
    // `gh issue comment`, and the label writes are `gh label create` and the REST
    // labels endpoints (`lib/turn-labels.ts`, #1154).
    { match: ["issue", "comment"], stdout: "" },
    { match: ["label", "create"], stdout: "" },
    { match: ["api", "labels"], stdout: "" },
    { match: ["run", "list"], stdout: "[]" },
    // One answer for both readings of the node: `readTargetState` wants `state`, and
    // `resolveNotify` wants the requester, and neither is disturbed by the other's field.
    {
      match: ["api", "issues/5"],
      stdout: JSON.stringify({ state: "open", login: "alice", type: "User", labels: [] }),
    },
    { match: ["workflow", "run"] },
  ];
}

/**
 * `rules`, with the node read answering as a node wearing `labels`. The answer goes where
 * the plain node read sits, after the comments read: `issues/5` is a prefix of
 * `issues/5/comments`, so a wearing answer placed first would also answer the thread.
 */
function rulesWearing(comments: unknown[], labels: string[]): FakeGhRule[] {
  const base = rules(comments);
  const at = base.findIndex((rule) => rule.match[1] === "issues/5");
  base[at] = {
    match: ["api", "issues/5"],
    stdout: JSON.stringify({ state: "open", login: "alice", type: "User", labels: labels.map((name) => ({ name })) }),
  };
  return base;
}

/**
 * `ghRules` with the one-query read of each node (`NodeThread`) answering what its REST
 * comments list answers, so a fixture states a thread once. A refused list refuses it too.
 */
function withNodeThreads(ghRules: FakeGhRule[]): FakeGhRule[] {
  const threads: FakeGhRule[] = [];
  const listing = ghRules.find((rule) => rule.match[1] === "issues?state=open")?.stdout;
  const listed = JSON.parse(listing ?? "[]") as { number: number; pull_request?: unknown }[];
  const head = /"headRefOid":"([^"]+)"/.exec(ghRules.map((rule) => rule.stdout ?? "").join(""))?.[1] ?? "abc1234";
  for (const rule of ghRules) {
    const number = /^issues\/(\d+)\/comments$/.exec(rule.match[1] ?? "")?.[1];
    if (number === undefined || rule.match.includes("POST")) continue;
    const n = Number(number);
    if (rule.code !== undefined && rule.code !== 0) {
      threads.push({ match: ["graphql", "NodeThread", `number=${n}`], code: rule.code, stderr: rule.stderr });
      continue;
    }
    const state = ghRules.find((candidate) => candidate.match[1] === `issues/${n}`)?.stdout;
    threads.push(
      nodeThreadRule(n, JSON.parse(rule.stdout || "[]") as Parameters<typeof nodeThreadRule>[1], {
        closed: (JSON.parse(state ?? "{}") as { state?: string }).state === "closed",
        ...(listed.some((node) => node.number === n && node.pull_request !== undefined)
          ? { pullRequest: { head, base: "main" } }
          : {}),
      }),
    );
  }
  // A case's own answer for a later read of a thread goes ahead of the one derived here.
  const given = ghRules.filter((rule) => rule.match.includes("NodeThread") && rule.attempt !== undefined);
  return [...given, ...threads, ...ghRules];
}

function run(args: string[], ghRules: FakeGhRule[], config: Record<string, unknown> = { patrol: { mode: "on" } }) {
  const configDir = makeConfigDir(config);
  try {
    return runWithFakeGh(scriptPath("patrol-turns.ts"), args, { cwd: configDir, rules: withNodeThreads(ghRules) });
  } finally {
    removeTemp(configDir);
  }
}

const PASS = ["--repo", REPO];

/** The dispatch, if one was made: the `gh workflow run` argv. */
function dispatched(calls: readonly (readonly string[])[]): string | undefined {
  const call = calls.find((candidate) => candidate[0] === "workflow");
  return call === undefined ? undefined : call.join(" ");
}

/**
 * The dispatch markers the pass POSTED, as bodies — `commentOnWithId`'s wire shape
 * (`-f body=...`), which is not the `gh issue comment` one `posted` reads.
 */
function markersPosted(calls: readonly (readonly string[])[]): string[] {
  return calls.flatMap((call) => {
    if (!call.join(" ").includes("/comments") || !call.includes("POST")) return [];
    const raw = call.find((arg) => arg.startsWith("body=")) ?? "";
    return [raw.slice("body=".length)];
  });
}

/** Every dispatch the pass made, in order — a pass that starts one turn must show one. */
function dispatches(calls: readonly (readonly string[])[]): string[] {
  return calls.filter((call) => call[0] === "workflow").map((call) => call.join(" "));
}

/** The comments the pass posted, as bodies — `--body` is the one spelling `ops/comment.ts` writes. */
function posted(calls: readonly (readonly string[])[]): string[] {
  return calls.flatMap((call) => {
    const at = call.indexOf("--body");
    return at === -1 ? [] : [call[at + 1] ?? ""];
  });
}

describe("escalationBody without a refusal text", () => {
  test("says GitHub gave no reason and points at the dispatch workflow", () => {
    const body = escalationBody({ agent: "reviewer", type: "issue", attempts: 3, notify: "alice", ask: 900 });
    expect(body).toContain("GitHub gave no reason for the refusals. Check the dispatch workflow.");
  });

  test("for a validation says no verdict reached the head commit", () => {
    const body = escalationBody({ agent: "validation", type: "pr", attempts: 3, notify: "alice", ask: 900 });
    expect(body).toContain("no validation verdict reached the head commit");
  });
});

describe("the patrol's record is not a turn event", () => {
  /**
   * The patrol writes into the thread it judges, so its own comment must be invisible to
   * the fold. A record that read as a request would be an ask the next pass found
   * stranded and re-dispatched; one that read as an ending would move the turn. Both
   * failures are silent, and both are answered by the body's shape.
   */
  const markerEntry: IdentifiedComment = {
    id: 900,
    body: "<!-- atomaton:dispatch=reviewer -->",
    isHuman: false,
  };

  const bodies = [
    ["redispatched", redispatchRecordBody("reviewer", 1)],
    ["validation redispatched", validationRecordBody(1)],
    // What `dispatchPrValidation` leaves on a pull request when GitHub refuses CI.
    [
      "validation refusal",
      withLLMContext(
        "exclude",
        `<!-- atomaton:validation-refused=abc1234 -->\n\nAtomaton: GitHub refused to start CI.\n\n\`\`\`text\nHTTP 403\n\`\`\``,
      ),
    ],
  ] as const;

  for (const [name, body] of bodies) {
    test(`the ${name} record is no turn event, and leaves the thread where it was`, () => {
      const entry: IdentifiedComment = { id: 1001, body, isHuman: false };
      expect(eventOf(entry, readers)).toBeUndefined();

      const shaped = shapedThread([markerEntry, entry], readers);
      // The marker is still the newest word, the ball is still the machinery's, and the
      // request is still outstanding: nothing about the thread moved.
      expect(shaped.comments.map((comment) => comment.id)).toEqual([900, 1001]);
      expect(shaped.holder).toBe("machine");
      expect(shaped.events.at(-1)).toBe("asked");
    });

    test(`the ${name} record carries no command line`, () => {
      // A line of the record that a reader would take for `/agent` is a request the pass
      // posted at itself. Checked through the parser every thread reader uses.
      expect(commandLinesIn(body)).toEqual([]);
      expect(body).toContain("atomaton:llm-context=exclude");
    });
  }
});

/** The request still waiting for a run, as the guard and the patrol read it. */
function waitingRequest(thread: readonly unknown[]) {
  const comments = thread as readonly { id: number; body: string; isHuman?: boolean; user?: { type: string } }[];
  const request = requestOf(comments.map((c) => requestEntryOfBody(c.id, c.body, c.isHuman ?? c.user?.type !== "Bot")));
  return request?.state === "waiting" ? request : undefined;
}

describe("the patrol's notice to a person gives the turn back", () => {
  const request: IdentifiedComment = { id: 900, body: "<!-- atomaton:dispatch=reviewer -->", isHuman: false };

  for (const [name, recordFailed] of [["after the attempts ran out", false], ["after an unrecorded attempt", true]] as const) {
    test(`${name}, nothing is left asking for a run`, () => {
      const body = escalationBody({ agent: "reviewer", type: "issue", attempts: 3, notify: "alice", ask: 900, recordFailed, answers: 900 });
      const shaped = shapedThread([request, { id: 1001, body, isHuman: false }], readers);
      expect(shaped.holder).toBe("person");
      expect(waitingRequest([request, { id: 1001, body, isHuman: false }])).toBeUndefined();
      expect(body).toContain("atomaton:ended=done answers=900 run=0");
      expect(body).toContain("atomaton:llm-context=exclude");
      expect(commandLinesIn(body)).toEqual([]);
    });
  }
});

describe("patrolRecords", () => {
  const entry = (id: number, body: string, isHuman = false): IdentifiedComment => ({ id, body, isHuman });
  const redispatch = (id: number) => entry(id, "<!-- atomaton:patrol=redispatched -->");
  const escalate = (id: number) => entry(id, "<!-- atomaton:patrol=escalated -->");

  test("counts the re-dispatches since the last thing that made progress", () => {
    const records = patrolRecords([entry(1, "/engineer", true), redispatch(2), redispatch(3)]);
    expect(records).toEqual({ attempts: 2, escalated: false });
  });

  test("a person speaking again gives the node a fresh budget", () => {
    const records = patrolRecords([redispatch(2), redispatch(3), entry(4, "/engineer", true)]);
    expect(records.attempts).toBe(0);
  });

  test("a run that finished is progress, and one that only took the turn up is not", () => {
    // A run that claimed the ask and then vanished is the very restart being counted.
    const claimed = entry(4, "<!-- atomaton:took=900 run=42 -->");
    expect(patrolRecords([redispatch(2), redispatch(3), claimed]).attempts).toBe(2);
    const ended = entry(5, "<!-- atomaton:ended=done answers=900 run=42 -->");
    expect(patrolRecords([redispatch(2), redispatch(3), ended]).attempts).toBe(0);
  });

  test("a restart's record mentions nobody", () => {
    expect(redispatchRecordBody("reviewer", 1)).not.toContain("@");
    expect(validationRecordBody(1)).not.toContain("@");
  });

  test("the notice's own ending does not give the chain a fresh budget", () => {
    const notice = entry(5, escalationBody({ agent: "reviewer", type: "issue", attempts: 3, notify: "alice", ask: 900, answers: 900 }));
    expect(patrolRecords([redispatch(2), redispatch(3), redispatch(4), notice])).toEqual({ attempts: 3, escalated: true });
  });

  test("an escalation stands until something moves the thread on", () => {
    expect(patrolRecords([redispatch(2), redispatch(3), escalate(4)])).toEqual({
      attempts: 2,
      escalated: true,
    });
    expect(patrolRecords([escalate(4), entry(5, "/engineer", true)])).toEqual({ attempts: 0, escalated: false });
  });

  test("a quotation of a record is somebody else's words, not the patrol's", () => {
    const quoted: IdentifiedComment = {
      id: 9,
      body: "<!-- atomaton:patrol=redispatched -->",
      isHuman: false,
      quoted: true,
    };
    expect(patrolRecords([quoted]).attempts).toBe(0);
  });
});

describe("a restart's marker is a bot's request", () => {
  const body = restartMarker("reviewer", 900, 2);
  const botMarker: IdentifiedComment = { id: 950, body, isHuman: false };

  test("is read as the request for the agent, and counted as one attempt", () => {
    expect(eventOf(botMarker, readers)).toBe("asked");
    expect(readers.requestedAgent(body)).toBe("reviewer");
    expect(patrolRecords([botMarker]).attempts).toBe(1);
  });

  test("is no person's request: it does not reset the count a person's comment resets", () => {
    const first: IdentifiedComment = { id: 949, body: restartMarker("reviewer", 900, 1), isHuman: false };
    expect(patrolRecords([first, botMarker]).attempts).toBe(2);
    const person: IdentifiedComment = { id: 951, body: "/reviewer", isHuman: true };
    expect(patrolRecords([first, botMarker, person]).attempts).toBe(0);
  });

  test("a claim appended to it does not take the attempt away", () => {
    const claimed: IdentifiedComment = { id: 950, body: `${body}\n<!-- atomaton:took=950 run=7 -->`, isHuman: false };
    expect(patrolRecords([claimed]).attempts).toBe(1);
  });

  test("a restart's marker mentions nobody", () => {
    expect(body).not.toContain("@");
  });

  test("the patrol posts with the workflow's GITHUB_TOKEN and no personal token", () => {
    const workflow = readFileSync(new URL("../../workflows/atomaton-patrol.wac.ts", import.meta.url), "utf8");
    expect(workflow).toContain('GH_TOKEN: "${{ github.token }}"');
    expect(workflow).not.toMatch(/UPDATE_TOKEN|secrets\./);
  });
});

describe("a waiting request that expired", () => {
  /** A hand-off to an agent: the request `requestOf` returns as waiting. */
  function request(id: number, hours: number) {
    return {
      id,
      body: `<!-- atomaton:ended=handoff answers=1 run=42 to=agent -->\n<!-- atomaton:next=reviewer -->\n\nAtomaton: handed to reviewer.\n\n/reviewer`,
      user: { type: "Bot" },
      created_at: hoursAgo(hours),
    };
  }
  const returnedBodies = (calls: readonly (readonly string[])[]) =>
    [...new Set(posted(calls).filter((body) => body.includes("atomaton:ended=refused answers=900")))];

  test("is restarted, and the marker is what takes it", () => {
    const r = run(PASS, rules([markerVisible(), request(900, 3)]));
    expect(r.status).toBe(0);
    expect(returnedBodies(r.ghCalls)).toEqual([]);
    expect(dispatched(r.ghCalls)).toContain("agent=reviewer");
    expect(markersPosted(r.ghCalls)[0]).toContain("atomaton:dispatches=900");
  });

  test("is restarted again by the next pass when the restart did not start", () => {
    // Without `markerVisible` the dispatch cannot confirm its marker, takes it back and
    // records the attempt.
    const first = run(PASS, rules([request(900, 3)]));
    expect(first.status).toBe(0);
    expect(dispatched(first.ghCalls)).toBeUndefined();
    const left = [...new Set(posted(first.ghCalls))]
      .filter((body) => !body.includes("atomaton:dispatch="))
      .map((body, index) => ({ id: 950 + index, body, user: { type: "Bot" }, created_at: hoursAgo(1) }));
    expect(left.some((comment) => comment.body.includes("atomaton:patrol=redispatched"))).toBe(true);

    const second = run(PASS, rules([markerVisible(), request(900, 3), ...left]));
    expect(second.status).toBe(0);
    expect(dispatched(second.ghCalls)).toContain("agent=reviewer");
    expect(markersPosted(second.ghCalls)[0]).toContain("attempt 2 of 3");
    // The first pass waits out the marker read-back delays.
  }, 30_000);

  /** The claim path's marker for request 900, whose run died before claiming it (#2478). */
  const unclaimed = {
    id: 901,
    body: "<!-- atomaton:dispatch=reviewer -->\n<!-- atomaton:dispatches=900 -->\nAtomaton: `reviewer` starting on this issue.",
    user: { type: "Bot" },
    created_at: hoursAgo(2.9),
  };

  /**
   * A pass over `thread` where the read-back of the posted marker shows it: the node read
   * answers `thread` alone, and the comment list answers the pass's own restart marker too.
   */
  function restarting(thread: unknown[], attempt: number, extra: FakeGhRule[] = [], late: unknown[] = []) {
    const configDir = makeConfigDir({ patrol: { mode: "on" } });
    const posted = { ...markerVisible(), body: restartMarker("reviewer", 900, attempt), created_at: hoursAgo(0) };
    const readBack: FakeGhRule = { match: ["api", "issues/5/comments", "--paginate"], stdout: JSON.stringify([...thread, ...late, posted]) };
    try {
      return runWithFakeGh(scriptPath("patrol-turns.ts"), PASS, {
        cwd: configDir,
        rules: [readBack, ...withNodeThreads(rules(thread, extra))],
      });
    } finally {
      removeTemp(configDir);
    }
  }

  test("is restarted when the run its marker started died before claiming it", () => {
    const r = restarting([request(900, 3), unclaimed], 1);
    expect(dispatched(r.ghCalls)).toContain("agent=reviewer");
    expect(markersPosted(r.ghCalls)[0]).toContain("atomaton:dispatches=900");
  });

  test("is not restarted over a marker another dispatcher posted after the pass read the thread", () => {
    const r = restarting([request(900, 3)], 1, [], [{ ...unclaimed, created_at: hoursAgo(0) }]);
    expect(dispatched(r.ghCalls)).toBeUndefined();
  });

  test("is restarted a second time when the first restart's run died too", () => {
    const restart = { id: 902, body: restartMarker("reviewer", 900, 1), user: { type: "Bot" }, created_at: hoursAgo(2) };
    const r = restarting([request(900, 3), unclaimed, restart], 2);
    expect(dispatched(r.ghCalls)).toContain("agent=reviewer");
    expect(markersPosted(r.ghCalls)[0]).toContain("attempt 2 of 3");
  });

  test("on a commit's checks is started directly when the run judged for it died before claiming it", () => {
    const head = "abc1234def";
    const conditioned = {
      ...request(900, 3),
      body: request(900, 3).body.replace("to=agent", "to=agent when=checks@abc1234"),
    };
    const r = restarting(
      [conditioned, unclaimed],
      1,
      [
        // The head carries the verdict the dead run was started on.
        {
          match: ["api", `commits/${head}/check-runs`],
          stdout: JSON.stringify({ check_runs: [{ id: 1, name: "atomaton-check", status: "completed", conclusion: "success", external_id: MIRROR_EXTERNAL_ID }] }),
        },
        { match: ["api", "issues?state=open"], stdout: JSON.stringify([{ number: 5, pull_request: {} }]) },
        {
          match: ["pr", "view"],
          stdout: JSON.stringify({ headRefOid: head, headRefName: "atomaton/issue-1", baseRefName: "main", state: "OPEN", body: "", labels: [] }),
        },
      ],
    );
    expect(dispatched(r.ghCalls)).toContain("atomaton-runner.yml");
    expect(dispatched(r.ghCalls)).toContain("agent=reviewer");
  });

  test("is left waiting inside the grace", () => {
    const r = run(PASS, rules([request(900, 0.1)]));
    expect(r.status).toBe(0);
    expect(returnedBodies(r.ghCalls)).toEqual([]);
  });

  test("is not touched once a !stop withdrew it", () => {
    const r = run(PASS, rules([request(900, 3), ending(901, "stopped", 900, 2.9)]));
    expect(r.status).toBe(0);
    expect(returnedBodies(r.ghCalls)).toEqual([]);
  });

  /** A park on children, or the same ending as an old thread wrote it, with no launch recorded. */
  function park(id: number, hours: number, verb: "launched" | "waiting" = "launched") {
    return {
      id,
      body: `<!-- atomaton:ended=${verb} answers=1 run=42 -->\n\nAtomaton: waiting on the work under this node.`,
      user: { type: "Bot" },
      created_at: hoursAgo(hours),
    };
  }

  test("that waits on children when there are none is not returned: a person is told", () => {
    const r = run(PASS, rules([markerVisible(), park(900, 3)]));
    expect(r.status).toBe(0);
    expect(returnedBodies(r.ghCalls)).toEqual([]);
    expect(dispatched(r.ghCalls)).toBeUndefined();
    const told = posted(r.ghCalls).filter((body) => body.includes("atomaton:patrol=escalated"));
    expect(told.length).toBeGreaterThan(0);
    expect(told[0]).toContain("contradicts itself");
    expect(told[0]).toContain("@alice");
  });

  test("that records no launch of children has none to be missing, so nobody is told", () => {
    const r = run(PASS, rules([markerVisible(), park(900, 3, "waiting")]));
    expect(r.status).toBe(0);
    expect(posted(r.ghCalls).filter((body) => body.includes("atomaton:patrol="))).toEqual([]);
  });

  test("that waits on children when there are none is not told again once a person was told", () => {
    const told = record(950, "escalated", 2.5);
    const r = run(PASS, rules([markerVisible(), park(900, 3), told]));
    expect(r.status).toBe(0);
    expect(returnedBodies(r.ghCalls)).toEqual([]);
    expect(posted(r.ghCalls).filter((body) => body.includes("atomaton:patrol="))).toEqual([]);
  });

  test("a frozen node is told nothing and returned to nobody", () => {
    // escalate() asks `leftFrozen` before the notice: the Bot's freeze mark on the node
    // means no comment, no label, no dispatch.
    const freeze = { id: 920, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" }, created_at: hoursAgo(0.05) };
    const r = run(PASS, rules([markerVisible(), park(900, 3), freeze]));
    expect(r.status).toBe(0);
    expect(githubWrites(r.ghCalls)).toEqual([]);
  });

  test("is not returned by a pass that only reads it, when the patrol leaves it alone", () => {
    // A person spoke after the request, so the patrol declines to restart; the label
    // reconcile still reads the same facts and must write nothing.
    const r = run(PASS, rulesWearing([markerVisible(), request(900, 3), comment(901, "I will look at it myself", 2)], ["atomaton/in-progress"]));
    expect(r.status).toBe(0);
    expect(returnedBodies(r.ghCalls)).toEqual([]);
    expect(dispatched(r.ghCalls)).toBeUndefined();
  });

  /**
   * GitHub links a stacked pull request to its issue neither by a closing reference nor,
   * always, by a cross-reference, so the repository's open list is what shows it (#2351).
   */
  test("waits on an open pull request tagged for it, and only for it", () => {
    const listed = [{ number: 7, parent: 5 }];
    const r = run(
      PASS,
      rulesForNodes([
        { number: 5, comments: [park(900, 3)], open: { listed } },
        { number: 6, comments: [park(910, 3)], open: { listed } },
      ]),
    );
    expect(r.status).toBe(0);
    const escalatedOn = (number: number) =>
      r.ghCalls.filter((call) => {
        const line = call.join(" ");
        return new RegExp(`(issues/${number}/comments|issue comment ${number}\\b)`).test(line) && line.includes("atomaton:patrol=escalated");
      });
    expect(escalatedOn(5)).toEqual([]);
    expect(escalatedOn(6).length).toBeGreaterThan(0);
  });

  test("that waits on children that are open is left alone", () => {
    const r = run(PASS, rulesForNodes([{ number: 5, comments: [park(900, 3)], open: { subIssues: [7] } }]));
    expect(r.status).toBe(0);
    expect(returnedBodies(r.ghCalls)).toEqual([]);
    expect(posted(r.ghCalls).filter((body) => body.includes("atomaton:patrol=escalated"))).toEqual([]);
  });
});

describe("patrol-turns.ts", () => {
  /**
   * The state the whole pass exists for: an agent was asked for, the dispatch never took,
   * no run is queued or running, and nothing would ever look again.
   */
  test("a stranded ask is re-dispatched by one comment that is the request line, the mark and the record", () => {
    const r = run(PASS, rules([markerVisible(), marker(900, "reviewer", 3)]));
    expect(r.status).toBe(0);

    const dispatch = dispatched(r.ghCalls);
    expect(dispatch, "the agent the ask names is started").toBeDefined();
    expect(dispatch).toContain("agent=reviewer");
    expect(dispatch).toContain("number=5");
    expect(dispatch).toContain("type=issue");

    // One comment per restart: the marker is the request line, the dispatch's mark and the
    // record the next pass counts. A second comment would be counted twice.
    const [markerBody = ""] = markersPosted(r.ghCalls);
    expect(markerBody.split("\n").find((line) => !line.startsWith("<!--")), "the line a person would have written").toBe("/reviewer");
    expect(markerBody).toContain("atomaton:patrol=redispatched");
    expect(markerBody).toContain("attempt 1 of 3");
    expect(markerBody).not.toContain("@");
    expect([...markersPosted(r.ghCalls), ...posted(r.ghCalls)].filter((body) => body.includes("atomaton:patrol=redispatched"))).toHaveLength(1);
    expect(r.stderr).not.toContain("could not record");

    // #1299: the marker records the ask this pass re-dispatched FOR. The run it starts
    // claims the MARKER and its ending answers the marker, so the ask — which `release`
    // said nothing would ever take up — is spent by nothing else, and without this line
    // it stands for ever and the next validation starts the same agent again.
    expect(markerBody).toContain("atomaton:dispatch=reviewer");
    expect(markerBody, "the request this dispatch serves, on the marker").toContain("atomaton:dispatches=900");
  });

  test("a restart whose run never came is restarted again, counted as the second attempt", () => {
    const earlier = { id: 900, body: restartMarker("reviewer", 899, 1), user: { type: "Bot" }, created_at: hoursAgo(3) };
    const asked = {
      id: 899,
      body: "<!-- atomaton:ended=handoff answers=1 run=42 to=agent -->\n<!-- atomaton:next=reviewer -->\n\n/reviewer",
      user: { type: "Bot" },
      created_at: hoursAgo(4),
    };
    const r = run(PASS, rules([markerVisible(), asked, earlier]));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toContain("agent=reviewer");
    const [markerBody = ""] = markersPosted(r.ghCalls);
    expect(markerBody).toContain("attempt 2 of 3");
  });

  /**
   * #2095: the order seen on #2087 and #2085 — the pass started the run, and the same
   * dispatch then wrote that no run was coming for the request it had just restarted. That
   * receipt was the thread's newest word, so the node read as a person's.
   */
  test("a node the pass started a run on is not said to be free, nor handed to a person", () => {
    const stranded = marker(900, "engineer", 1.5);
    const askRead: FakeGhRule = {
      match: ["api", "issues/comments/900", "--jq"],
      stdout: JSON.stringify({ body: stranded.body, login: "atomaton", type: "Bot" }),
    };
    const first = run(PASS, rules([markerVisible(), stranded], [askRead]));
    expect(dispatched(first.ghCalls)).toBeDefined();
    expect(posted(first.ghCalls)).toEqual([]);

    // The thread as that pass left it, read again by the next one.
    const written = [...markersPosted(first.ghCalls), ...posted(first.ghCalls)].map((body, index) => ({
      id: 1002 + index,
      body,
      user: { type: "Bot" },
      created_at: hoursAgo(0),
    }));
    const next = run(PASS, rules([markerVisible(), stranded, ...written]));
    expect(next.status).toBe(0);
    expect(addedLabels(next.ghCalls)).not.toContain("atomaton/waiting-for-person");
  });

  // The #1207 arm, where the request is a person's command `refuseOutstandingRequest`
  // deliberately left on the thread: the same line is what stops it standing afterwards.
  test("a person's command the pass re-dispatches is named on the marker too", () => {
    const r = run(PASS, rulesForNodes([{ number: 5, comments: [comment(900, "/engineer", 3)] }]));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls), "the command's own agent is started").toBeDefined();
    const [markerBody = ""] = markersPosted(r.ghCalls);
    expect(markerBody).toContain("atomaton:dispatches=900");
  });

  /**
   * The shape #1176 is about. A parent that opened a pull request is WAITING on it, so the
   * request left on the parent is not a turn nobody is taking up — the park holds it. What
   * the pass must collect is the pull request's own stranded request, on the pull request:
   * one turn, on the node that can finish the work.
   *
   * Before this rule the parent was re-dispatched from its older request, and the parent's
   * runs could only hand off on the parent — while the same work's request on the pull
   * request was collected separately. Two runs, and only one of them able to merge.
   */
  test("a parent waiting on its open pull request is left alone, and the pull request's request is started", () => {
    const r = run(
      PASS,
      rulesForNodes([
        { number: 5, comments: [marker(900, "engineer", 6)], open: { pullRequests: [9] } },
        { number: 9, pullRequest: true, comments: [marker(901, "reviewer", 5)] },
      ]),
    );
    expect(r.status).toBe(0);

    const started = dispatches(r.ghCalls);
    expect(started.length, "one turn in the pass, and it is the child's").toBe(1);
    expect(started[0]).toContain("agent=reviewer");
    expect(started[0]).toContain("number=9");
    expect(started[0]).toContain("type=pr");
    expect(r.stdout).toContain("#5: 1 open item(s) under this node");
    expect(r.stdout).toContain("1 waiting on their children");
  });

  /**
   * A launched sub-issue parks the parent exactly as a pull request does, so the same rule
   * holds: nothing is re-dispatched on the parent while a child is open under it.
   */
  test("a parent waiting on an open sub-issue is left alone too", () => {
    const r = run(
      PASS,
      rulesForNodes([{ number: 5, comments: [marker(900, "engineer", 6)], open: { subIssues: [7] } }]),
    );
    expect(r.status).toBe(0);
    expect(dispatches(r.ghCalls)).toEqual([]);
    expect(r.stdout).toContain("1 open item(s) under this node");
  });

  /**
   * A person's own command is theirs to spend: they asked for a run on this node, and this
   * node is where it starts. The rule above is about what the machinery restarts, not about
   * what they asked for.
   */
  test("a person's own command on a parent with work under it still starts a run", () => {
    const r = run(
      PASS,
      rulesForNodes([
        { number: 5, comments: [comment(900, "/engineer", 3)], open: { pullRequests: [9] } },
      ]),
    );
    expect(r.status).toBe(0);
    const started = dispatches(r.ghCalls);
    expect(started.length, "the request the person made, on the node they made it on").toBe(1);
    expect(started[0]).toContain("number=5");
    expect(started[0]).toContain("type=issue");
  });

  /**
   * A link read that did not answer is not "nothing is open under this node". Restarting on
   * an unanswered read is the direction that creates the duplicate turn, so the pass holds
   * instead — the same way it holds a node whose thread it could not read.
   */
  test("a node whose work under it could not be read is not restarted", () => {
    const r = run(
      PASS,
      rulesForNodes([{ number: 5, comments: [marker(900, "engineer", 6)], unreadable: true }]),
    );
    expect(r.status).toBe(0);
    expect(dispatches(r.ghCalls)).toEqual([]);
    expect(r.stdout).toContain("#5: the work under this node could not be read");
  });

  /**
   * The grace is the dispatch hold's own (`ASK_RUN_GRACE_MINUTES`), measured from the
   * ask's `created_at`. A pass that acted sooner would dispatch and be refused by its own
   * dispatch, and a pull request's command legitimately shows no run for the whole of a
   * validation.
   */
  test("an ask younger than the grace is left as it is", () => {
    const r = run(PASS, rules([marker(900, "reviewer", 0.1)]));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();
    expect(posted(r.ghCalls)).toEqual([]);
  });

  /**
   * The pass after a re-dispatch. The marker that dispatch posted is a new ask with a new
   * clock, so the next pass finds a fresh request and stops — which is what keeps one
   * stranded turn from being dispatched twice in a row.
   */
  test("a node the last pass re-dispatched is left alone until that dispatch's own clock runs out", () => {
    const r = run(PASS, rules([markerVisible(), ...afterAttempts(1, 0.2)]));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();
    expect(posted(r.ghCalls)).toEqual([]);
  });

  test("three attempts end with a person being told", () => {
    const r = run(PASS, rules(afterAttempts(3)));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();
    const notice = posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=escalated"));
    expect(notice).toContain("@alice");
    expect(addedLabels(r.ghCalls)).toContain("atomaton/waiting-for-person");
  });

  const RATE_LIMITED = "gh: API rate limit exceeded for installation ID 1234. (HTTP 403)";

  test("a re-dispatch refused by a rate limit is not counted and leaves no record", () => {
    const r = run(
      PASS,
      rules([markerVisible(), marker(900, "reviewer", 3)], [
        // `--field` is only on the start call: `run list --workflow …` also contains both words.
        { match: ["workflow", "run", "--field"], code: 1, stdout: RATE_LIMITED },
      ]),
    );
    expect(r.status).toBe(0);
    expect(posted(r.ghCalls)).toEqual([]);
    expect(r.stdout).toContain("left for the next pass");
  });

  test("the marker of a restart refused by a rate limit is taken back, so it is never counted", () => {
    const r = run(
      PASS,
      rules([markerVisible(), marker(900, "reviewer", 3)], [{ match: ["workflow", "run", "--field"], code: 1, stdout: RATE_LIMITED }]),
    );
    // The start was reached: the marker had been posted and seen on the thread (id 1001).
    expect(r.stdout).toContain("left for the next pass");
    expect(r.ghCalls.some((call) => call.join(" ").includes("atomaton:patrol=redispatched"))).toBe(true);
    expect(r.ghCalls).toContainEqual(["api", "--method", "DELETE", "repos/acme/repo/issues/comments/1001"]);
  });

  // The run may be on its way, and it claims the marker: only the marker says the restarted
  // request was served.
  const lost = { match: ["workflow", "run", "--field"], code: 1, stdout: "HTTP 502: Bad Gateway" };
  for (const [what, answers] of [
    ["every answer was lost", [lost]],
    ["an answer was lost before a rate limit", [{ ...lost, attempt: 1 }, { ...lost, stdout: RATE_LIMITED }]],
  ] as const) {
    test(`the marker of a restart stays when ${what}`, () => {
      const r = run(PASS, rules([markerVisible(), marker(900, "reviewer", 3)], [...answers]));
      expect(r.stdout).toContain("left for the next pass");
      expect(r.ghCalls.filter((call) => call.includes("DELETE") && call.join(" ").includes("issues/comments"))).toEqual([]);
    }, 30_000);
  }

  test("a restart refused for now leaves the node waiting for the retry, and no person is asked", () => {
    const r = run(
      PASS,
      rulesWearing([markerVisible(), marker(900, "reviewer", 3)], ["atomaton/in-progress"]).concat([
        { match: ["workflow", "run", "--field"], code: 1, stdout: RATE_LIMITED },
      ]),
    );
    expect(r.status).toBe(0);
    expect(addedLabels(r.ghCalls)).toEqual(["atomaton/waiting-for-retry"]);
    expect(removedLabels(r.ghCalls)).toEqual(["atomaton/in-progress"]);
  });

  test("a person's own request after the stranded one is not a decision to leave it", () => {
    const r = run(PASS, rules([markerVisible(), marker(900, "reviewer", 3), comment(901, "/engineer", 2)]));
    expect(r.stdout).not.toContain("human-commented");
  });

  /** A run of the node that is over, as `gh run list` reports it. */
  const endedRun = (conclusion: string, hours: number): FakeGhRule => ({
    match: ["run", "list"],
    stdout: JSON.stringify([
      {
        databaseId: 42,
        displayTitle: "reviewer on #5",
        status: "completed",
        conclusion,
        createdAt: hoursAgo(hours),
        url: "https://example.test/runs/8",
      },
    ]),
  });
  const escalationOf = (r: ReturnType<typeof run>) =>
    posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=escalated"));

  test("a request hanging for over six hours goes to a person when its one restart is refused", () => {
    const refused = { match: ["workflow", "run", "--field"], code: 1, stdout: "gh: API rate limit exceeded for installation ID 1234. (HTTP 403)" };
    const r = run(PASS, rules([markerVisible(), marker(900, "reviewer", 7)], [refused]));
    expect(r.status).toBe(0);
    expect(escalationOf(r)).toContain("6 hours");
    expect(addedLabels(r.ghCalls)).toContain("atomaton/waiting-for-person");
  });

  test("a refusal GitHub will repeat goes to a person at once, without a record of an attempt", () => {
    const r = run(
      PASS,
      rules([markerVisible(), marker(900, "reviewer", 3)], [
        { match: ["workflow", "run", "--field"], code: 1, stdout: "gh: Not Found (HTTP 404)" },
      ]),
    );
    expect(r.status).toBe(0);
    const notice = escalationOf(r);
    expect(notice).toContain("HTTP 404");
    expect(notice).toContain("@alice");
    expect(posted(r.ghCalls).some((body) => body.includes("atomaton:patrol=redispatched"))).toBe(false);
    expect(addedLabels(r.ghCalls)).toContain("atomaton/waiting-for-person");
  });

  test("a runner that failed to start goes to a person at once", () => {
    const r = run(PASS, rules([markerVisible(), marker(900, "reviewer", 3)], [endedRun("startup_failure", 2.9)]));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();
    const notice = escalationOf(r);
    expect(notice).toContain("startup_failure");
    expect(notice).toContain("https://example.test/runs/8");
  });

  // Unverified before this test: a run cancelled while queued concludes `cancelled`, and the
  // patrol must read that as a person's decision, not as a request nothing took up.
  test("a run cancelled for the request is not started again, and nobody is told", () => {
    const r = run(PASS, rules([markerVisible(), marker(900, "reviewer", 3)], [endedRun("cancelled", 2.9)]));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();
    expect(posted(r.ghCalls)).toEqual([]);
    expect(r.stdout).toContain("cancelled");
  });

  describe("a run that took the request and vanished without an ending", () => {
    const took = (id: number, ask: number, hours: number) => ({
      id,
      body: `<!-- atomaton:took=${ask} run=42 -->`,
      user: { type: "Bot" },
      created_at: hoursAgo(hours),
    });
    const claimedAsk = () => [markerVisible(), marker(900, "reviewer", 3), took(901, 900, 2.9)];

    test("is restarted for the same agent and the same request, with a record that mentions nobody", () => {
      const r = run(PASS, rules(claimedAsk(), [endedRun("failure", 2.9)]));
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toBeDefined();
      const marked = markersPosted(r.ghCalls).join("\n");
      expect(marked).toContain("dispatch=reviewer");
      expect(marked).toContain("atomaton:dispatches=900");
      expect(marked).not.toContain("@");
    });

    test("is left alone when the run was cancelled", () => {
      const r = run(PASS, rules(claimedAsk(), [endedRun("cancelled", 2.9)]));
      expect(dispatched(r.ghCalls)).toBeUndefined();
      expect(posted(r.ghCalls)).toEqual([]);
    });

    test("is left alone when the run succeeded: only a failure is known to be mended by a restart", () => {
      const r = run(PASS, rules(claimedAsk(), [endedRun("success", 2.9)]));
      expect(dispatched(r.ghCalls)).toBeUndefined();
    });

    test("is left alone when its ending was written", () => {
      const r = run(PASS, rules([...claimedAsk(), ending(902, "done", 900, 2.8)], [endedRun("failure", 2.9)]));
      expect(dispatched(r.ghCalls)).toBeUndefined();
    });

    test("is left alone when a person commented after the request", () => {
      const r = run(PASS, rules([...claimedAsk(), comment(902, "hold on", 2.5)], [endedRun("failure", 2.9)]));
      expect(dispatched(r.ghCalls)).toBeUndefined();
      expect(posted(r.ghCalls)).toEqual([]);
    });

    test("goes to a person after three restarts whose runs vanished the same way", () => {
      const r = run(PASS, rules([...afterAttempts(3), took(950, newestAsk(3), 1.5)], [endedRun("failure", 1.4)]));
      expect(dispatched(r.ghCalls)).toBeUndefined();
      expect(escalationOf(r)).toBeDefined();
    });
  });

  test("a run cancelled before the request is another request's", () => {
    const r = run(PASS, rules([markerVisible(), marker(900, "reviewer", 3)], [endedRun("cancelled", 4)]));
    expect(dispatched(r.ghCalls), "the older cancel does not answer this request").toBeDefined();
  });

  test("a stop a person asked for after the request is not undone", () => {
    const stop = { ...record(901, "redispatched", 2), body: "<!-- atomaton:stop=requested -->\n\nAtomaton: stop requested." };
    const r = run(PASS, rules([markerVisible(), marker(900, "reviewer", 3), stop]));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();
    expect(posted(r.ghCalls)).toEqual([]);
  });

  test("a person's comment after the request is theirs to follow up", () => {
    const r = run(PASS, rules([markerVisible(), marker(900, "reviewer", 3), comment(901, "hold on, let me look", 2)]));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();
    expect(posted(r.ghCalls)).toEqual([]);
  });

  // A person's command is a request like any other: the patrol does not ask who wrote it. One
  // that no run took up, a while after it was written, is started again.
  test("a person's command after a restart marker that no run took up is restarted like any request", () => {
    const earlier = { id: 900, body: restartMarker("reviewer", 899, 2), user: { type: "Bot" }, created_at: hoursAgo(4) };
    const r = run(PASS, rules([markerVisible(), earlier, comment(901, "/reviewer", 2)]));
    expect(r.status).toBe(0);
    expect(dispatches(r.ghCalls)).toHaveLength(1);
  });

  // The other order: the person comments on a request the patrol's marker already stands for,
  // naming nothing. The pass leaves it to them.
  test("a person's remark after a restart marker starts nothing", () => {
    const earlier = { id: 900, body: restartMarker("reviewer", 899, 1), user: { type: "Bot" }, created_at: hoursAgo(4) };
    const r = run(PASS, rules([markerVisible(), earlier, comment(901, "wait, let me check", 2)]));
    expect(r.status).toBe(0);
    expect(dispatches(r.ghCalls)).toEqual([]);
    expect(markersPosted(r.ghCalls)).toEqual([]);
  });

  // The restart's marker IS the dispatch's only comment: when it cannot be posted nothing
  // is started, and the attempt is recorded on its own so the count still moves (#1185).
  test("a marker that cannot be posted starts nothing, and the attempt is recorded separately", () => {
    const r = run(
      PASS,
      rules([markerVisible(), marker(900, "reviewer", 3)], [
        { match: ["api", "issues/5/comments", "POST"], code: 1, stderr: "gh: Resource not accessible by integration (HTTP 403)" },
      ]),
    );
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls), "no marker, no run").toBeUndefined();
    expect(r.stderr).toContain("could not post the dispatch marker");
    expect(posted(r.ghCalls).some((body) => body.includes("atomaton:patrol=redispatched"))).toBe(true);
  });

  test("a run that took the turn and vanished does not reset the count", () => {
    const claimed = { id: 950, body: `<!-- atomaton:took=${newestAsk(3)} run=42 -->`, user: { type: "Bot" }, created_at: hoursAgo(1.5) };
    const r = run(PASS, rules([...afterAttempts(3), claimed]));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();
  });

  test("the limit escalates with the last refusal quoted as it arrived", () => {
    const comments = afterAttempts(3).map((entry) =>
      (entry.body as string).includes("patrol=redispatched") && entry.id === newestAsk(3) + 1
        ? { ...entry, body: redispatchRecordBody("reviewer", 3, RATE_LIMITED) }
        : entry,
    );
    const r = run(PASS, rules(comments));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();
    const notice = posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=escalated"));
    expect(notice).toBeDefined();
    expect(notice).toContain(RATE_LIMITED);
    expect(notice).toContain("@alice");
  });

  test("a refusal the record quotes is read back, and progress clears it", () => {
    const refused: IdentifiedComment = {
      id: 2,
      body: redispatchRecordBody("reviewer", 1, RATE_LIMITED),
      isHuman: false,
    };
    expect(patrolRecords([refused]).lastRefusal).toBe(RATE_LIMITED);
    expect(patrolRecords([refused, { id: 3, body: "/engineer", isHuman: true }]).lastRefusal).toBeUndefined();
    // A later attempt that was not refused is the last attempt, and says nothing.
    const clean: IdentifiedComment = { id: 4, body: redispatchRecordBody("reviewer", 2), isHuman: false };
    expect(patrolRecords([refused, clean]).lastRefusal).toBeUndefined();
  });

  /**
   * The count is the comments, so an attempt that cannot be recorded is an attempt nothing
   * can count: the next pass would read zero and dispatch again, for as long as the posting
   * keeps failing, and the limit above would never be reached (#1185).
   *
   * Measured on two pull requests whose marker the patrol was refused permission to post:
   * the dispatch failed, the record failed, and every pass after it tried the same thing
   * again. So an attempt that started nothing and could not be recorded is the last one this
   * chain gets, and the person is told in that same pass — in words that say the count is
   * what could not be kept, rather than claiming three tries this pass never saw.
   */
  test("a record that cannot be posted reaches a person in the same pass", () => {
    const r = run(
      PASS,
      rules([markerVisible(), marker(900, "reviewer", 3)], [
        // The 403 the reporter measured, on the dispatch's marker: without it in the thread
        // the dispatch stands down (`unconfirmed`), so nothing is started. This is the state
        // the whole test is about — an attempt that began no run and left no record.
        {
          match: ["api", "issues/5/comments", "POST"],
          code: 1,
          stderr: "gh: Resource not accessible by integration (HTTP 403)",
        },
        // The same refusal for the record alone: the tag is in the body, so this matches
        // the post that carries it and not the escalation's.
        {
          match: ["issue", "comment", "patrol=redispatched"],
          code: 1,
          stderr: "gh: Resource not accessible by integration (HTTP 403)",
        },
      ]),
    );
    expect(r.status).toBe(0);
    const notice = posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=escalated"));
    expect(notice, "one unrecorded attempt and a person is told, not a fourth attempt").toBeDefined();
    expect(notice).toContain("@alice");
    expect(notice).toContain("could not record the attempt");
    expect(addedLabels(r.ghCalls)).toContain("atomaton/waiting-for-person");
    // The notice is the chain's record now, which is what stops the next pass: the body it
    // carries reads, through the same fold every pass uses, as "a person has been told".
    const asRecord: IdentifiedComment = { id: 950, body: notice ?? "", isHuman: false };
    expect(patrolRecords([asRecord]).escalated).toBe(true);
  });

  /**
   * The boundary, stated rather than hidden: when the thread refuses every comment, no
   * comment can tell anybody anything. What the pass can still do is say so, in the one
   * place left — its own log — instead of looking like a pass that had nothing to report.
   */
  test("when no comment can be written at all, the pass says so", () => {
    const r = run(
      PASS,
      rules([markerVisible(), marker(900, "reviewer", 3)], [
        {
          match: ["api", "issues/5/comments", "POST"],
          code: 1,
          stderr: "gh: Resource not accessible by integration (HTTP 403)",
        },
        // Every post the ship makes, and not the thread READ: that one is `gh api` and
        // matches "issue" and "comment" by substring, so `--repo` is what tells the two
        // apart.
        {
          match: ["issue", "comment", "--repo"],
          code: 1,
          stderr: "gh: Resource not accessible by integration (HTTP 403)",
        },
      ]),
    );
    expect(r.status).toBe(0);
    expect(r.stderr).toContain("could not record on #5");
    expect(r.stdout).toContain("nothing on this thread will stop the next pass");
  });

  test("a run that is queued or running is a run that may still come", () => {
    const live: FakeGhRule = {
      match: ["run", "list"],
      stdout: JSON.stringify([{ databaseId: 7, displayTitle: "reviewer on #5", status: "in_progress" }]),
    };
    const r = run(PASS, rules([marker(900, "reviewer", 3)], [live]));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();
  });

  test("a person's /reviewer run on a pull request is the node's live run, so the request is not re-dispatched", () => {
    const live: FakeGhRule = {
      match: ["run", "list"],
      stdout: JSON.stringify([{ databaseId: 7, displayTitle: "#5 [manual-comment]", status: "in_progress" }]),
    };
    const r = run(PASS, rules([marker(900, "reviewer", 3)], [live]));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();
  });

  test("the run listing is read once per workflow however many nodes are open", () => {
    const stale = [marker(900, "reviewer", 3)];
    // Every node has a live run, so each is judged and none is re-dispatched: a dispatch
    // reads the listing for itself, and this counts the patrol's own judgement.
    const runListings = (count: number) => {
      const numbers = Array.from({ length: count }, (_, at) => 10 + at);
      const live: FakeGhRule = {
        match: ["run", "list"],
        stdout: JSON.stringify(
          numbers.map((number) => ({ databaseId: number, displayTitle: `reviewer on #${number}`, status: "in_progress" })),
        ),
      };
      const rulesFor = [live, ...rulesForNodes(numbers.map((number) => ({ number, comments: stale })))];
      return run(PASS, rulesFor).ghCalls.filter((call) => call[0] === "run" && call[1] === "list").length;
    };
    const one = runListings(1);
    expect(one).toBeGreaterThan(0);
    expect(runListings(4)).toBe(one);
  });

  /**
   * The one rule the dispatch hold's judgement cannot give on its own: a node whose last
   * word gave the turn back to a person is nobody's to start, however stale the request
   * behind that word is. The stranded-ask verdict answers `release` here — the older ask
   * nothing answered looks exactly like a stranded one — so the holder is what stops it.
   */
  test("a node whose turn a run gave back to a person is not started", () => {
    // The contrast that makes the exception above narrow: the fold reads both states as a
    // person's turn, and only one of them has a request waiting under it.
    const shaped = shape([marker(900, "reviewer", 3), ending(901, "done", 890, 2)]);
    expect(shaped.holder).toBe("person");
    expect(shaped.events[shaped.events.length - 1]).toBe("returned");
    const r = run(PASS, rules([marker(900, "reviewer", 3), ending(901, "done", 890, 2)]));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();
    // The listing is read only for the label sweep; nothing is started from it.
    expect(r.ghCalls.some((call) => call[0] === "run" && call[1] === "workflow")).toBe(false);
  });

  /**
   * The trust boundary. A person may open issues and comment freely, and this pass reads
   * their comment off the thread and starts a run from it — so only a request from
   * somebody with write access to the repository may be acted on. The entry points ask the
   * same question in a job's `if:`; a comment is the one way an outside contributor could
   * otherwise reach the same dispatch.
   */
  test("a request from an outside contributor starts nothing", () => {
    const r = run(PASS, rules([comment(900, "/engineer", 3, "outsider")]));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();
    expect(posted(r.ghCalls)).toEqual([]);
    // And a machinery marker from somebody's hands is not a back door either: the same
    // read that refuses the command is not from somebody who can write, so nothing is started.
    const forged = run(PASS, rules([comment(901, "<!-- atomaton:dispatch=engineer -->", 3, "outsider")]));
    expect(dispatched(forged.ghCalls)).toBeUndefined();
  });

  test("a member's request is re-dispatched", () => {
    const r = run(PASS, rules([markerVisible(), comment(900, "/engineer", 3)]));
    expect(r.status).toBe(0);
    const dispatch = dispatched(r.ghCalls);
    expect(dispatch, "a member's command is a request the pass may act on").toBeDefined();
    expect(dispatch).toContain("agent=engineer");
  });

  /**
   * Checks belong to a pull request, so a validation hold on an issue is a mis-parked turn
   * that no verdict will ever end — open children included. Past a validation's start-up
   * window with no run for the node, the pass hands it to a person.
   */
  test("a node waiting for an open environment issue is neither restarted nor handed to a person", () => {
    const parked = ending(800, "waiting", 600, 30);
    parked.body += "\n<!-- atomaton:awaits=40 -->";
    const env = (state: string): FakeGhRule => ({ match: ["api", "issues/40"], stdout: JSON.stringify({ state }) });
    const comments = [parked, marker(900, "engineer", 6)];

    const waiting = run(PASS, [env("open"), ...rulesWearing(comments, ["atomaton/in-progress"])]);
    expect(waiting.status).toBe(0);
    expect(dispatched(waiting.ghCalls)).toBeUndefined();
    expect(waiting.stdout).toContain("1 open item(s) under this node");
    expect(waiting.ghCalls.some((call) => call.join(" ").includes("atomaton/waiting-for-person"))).toBe(false);

    // The control: with that issue closed, the same thread is the pass's to act on again. The
    // request is past the stall limit, so it gets its one restart, refused here.
    const refused = { match: ["workflow", "run", "--field"], code: 1, stdout: "gh: API rate limit exceeded for installation ID 1234. (HTTP 403)" };
    const over = run(PASS, [env("closed"), ...rules([markerVisible(), ...comments], [refused])]);
    expect(over.stdout).not.toContain("open item(s) under this node");
    expect(over.stdout).toContain("1 escalated");
  });

  test("a stale hold on an issue is released to a person", () => {
    const comments = [marker(900, "reviewer", 3), validationHold(902, 1)];
    const r = run(PASS, rules(comments));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();
    expect(posted(r.ghCalls).some((body) => body.includes("atomaton:patrol=escalated"))).toBe(true);
  });

  test("a recent hold on an issue is left alone", () => {
    const r = run(PASS, rules([marker(900, "reviewer", 3), validationHold(902, 0.1)]));
    expect(dispatched(r.ghCalls)).toBeUndefined();
    expect(posted(r.ghCalls)).toEqual([]);
  });

  describe("a pull request held for a validation that produced no CI run", () => {
    const HEAD = "abc1234def5678";

    /** A pull request whose head has `checkRuns` on it, and whose run listings are `liveRuns`. */
    function pullRequestRules(
      comments: unknown[],
      options: {
        checkRuns?: unknown[];
        /** CI's own runs of the check workflow, as the workflow's run listing reports them. */
        ciRuns?: unknown[];
        liveValidation?: boolean;
        /** A validation run queued 16 minutes ago (inside the hold's 20-minute window), with this many jobs. */
        queuedValidation?: { jobs: number };
        /** The listing's view of the pull request: who opened it and when. */
        listed?: { body?: string; created_at?: string };
        /** When the head commit was made. */
        headCommittedAt?: string;
        /** The pull request's head branch is in a fork. */
        fork?: boolean;
        /** Replaces the answer to the validation dispatch. */
        dispatchAnswer?: Partial<FakeGhRule>;
        /** The newest `Atomaton PR Entry` run's URL when it was a `startup_failure`; the fake does not run `--jq`. */
        entryFailureUrl?: string;
      } = {},
    ): FakeGhRule[] {
      const queued = options.queuedValidation;
      return rules(comments, [
        // First: the generic `actions/runs` rule below also matches a run's jobs URL.
        ...(queued === undefined
          ? []
          : [{ match: ["api", "actions/runs/77/jobs"], stdout: JSON.stringify({ total_count: queued.jobs, jobs: [] }) } as FakeGhRule]),
        // What `--jq` leaves of the listing: empty unless the newest run was a startup_failure.
        { match: ["api", "atomaton-pr-entry.yml/runs"], stdout: options.entryFailureUrl ?? "" },
        { match: ["api", "issues?state=open"], stdout: JSON.stringify([{ number: 5, pull_request: {}, ...options.listed }]) },
        ...(options.dispatchAnswer === undefined ? [] : [{ match: ["workflow", "run"], notMatch: ["list", "api"], ...options.dispatchAnswer } as FakeGhRule]),
        {
          match: ["pr", "view"],
          stdout: JSON.stringify({
            headRefOid: HEAD,
            headRefName: "atomaton/issue-1",
            baseRefName: "main",
            state: "OPEN",
            isCrossRepository: options.fork === true,
            mergeStateStatus: "BLOCKED",
            body: "",
            labels: [],
          }),
        },
        { match: ["api", `commits/${HEAD}/check-runs`], stdout: JSON.stringify({ check_runs: options.checkRuns ?? [] }) },
        { match: ["api", "actions/runs"], stdout: JSON.stringify({ workflow_runs: [] }) },
        { match: ["api", "actions/workflows"], stdout: JSON.stringify({ workflow_runs: options.ciRuns ?? [] }) },
        {
          match: ["run", "list", "atomaton-validate-pr.yml"],
          stdout: JSON.stringify(
            options.liveValidation === true
              ? [{ databaseId: 77, displayTitle: "#5", status: "in_progress", createdAt: hoursAgo(0.1) }]
              : queued === undefined
                ? []
                : [{ databaseId: 77, displayTitle: "#5", status: "queued", conclusion: "", createdAt: hoursAgo(16 / 60) }],
          ),
        },
        // Last: the check-runs read's URL contains `commits/<head>` too, and the first rule
        // that matches answers.
        ...(options.headCommittedAt === undefined
          ? []
          : [{ match: ["api", `repos/${REPO}/commits/${HEAD}`], stdout: options.headCommittedAt } as FakeGhRule]),
      ]);
    }

    /** The mirror a validation waiting on CI leaves, `since` being when it started to. */
    const waiting = (hours: number) => ({
      id: 1,
      name: "atomaton-check",
      status: "in_progress",
      conclusion: null,
      external_id: MIRROR_EXTERNAL_ID,
      output: {
        summary: ciWaitSummary({ pr: 5, branch: "atomaton/issue-1", ask: "902", askedByPerson: false, since: hoursAgo(hours) }),
      },
    });
    const ciRun = (status: string, conclusion: string | null) => ({
      id: 4242,
      status,
      conclusion,
      event: "workflow_dispatch",
      head_sha: "defaultbranchsha",
      display_title: `Atomaton Check on ${HEAD}`,
      created_at: hoursAgo(0.1),
    });

    test("a waiting validation whose CI concluded without resuming it is started again with that run", () => {
      const r = run(PASS, pullRequestRules([], { checkRuns: [waiting(0.2)], ciRuns: [ciRun("completed", "failure")] }));
      expect(r.status).toBe(0);
      const dispatch = dispatched(r.ghCalls);
      expect(dispatch).toContain("ci_run=4242");
      expect(dispatch).toContain("ask=902");
    });

    // #2195: a failed validation ended the turn for this head. Restarting it would take the
    // turn back from the person it was just given to.
    test.each([
      ["a hold", [validationHold(902, 2)], []],
      ["no hold", [], []],
      ["a wait record on the head", [validationHold(902, 2)], [waiting(0.2)]],
    ])("a head a failed validation handed to a person is not validated again, over %s", (_name, before, checkRuns) => {
      const handedOver = {
        id: 903,
        body: `<!-- atomaton:ended=done answers=0 run=0 -->\n<!-- atomaton:validation-refused=${HEAD} -->\nnot validated`,
        user: { type: "Bot" },
        created_at: hoursAgo(1),
      };
      // An agent's pull request, which the patrol validates even with no hold on it.
      const r = run(
        PASS,
        pullRequestRules([...before, handedOver], {
          checkRuns,
          ciRuns: [ciRun("completed", "failure")],
          listed: { body: "Delivers #1.\n<!-- atomaton:origin-agent=engineer -->", created_at: hoursAgo(3) },
          headCommittedAt: hoursAgo(3),
        }),
      );
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toBeUndefined();
    });

    test("a waiting validation whose CI is still going is left alone", () => {
      const r = run(PASS, pullRequestRules([validationHold(902, 2)], { checkRuns: [waiting(0.2)], ciRuns: [ciRun("in_progress", null)] }));
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toBeUndefined();
    });

    // The pending check a died validation leaves on the head is not work in progress: the
    // patrol does not sit out the six hours on it.
    test("a waiting check left on the head does not hold back the next attempt", () => {
      const r = run(
        PASS,
        pullRequestRules([validationHold(902, 2), record(910, "redispatched", 1)], {
          checkRuns: [waiting(0.2)],
          ciRuns: [ciRun("completed", "success")],
        }),
      );
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toContain("ci_run=4242");
      const recorded = posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=redispatched"));
      expect(recorded).toContain(`attempt 2 of ${PATROL_ATTEMPT_LIMIT}`);
    });

    test("a waiting check is handed to a person after the last attempt, and left there", () => {
      const spent = [validationHold(902, 3), record(910, "redispatched", 2.5), record(911, "redispatched", 2), record(912, "redispatched", 1.5)];
      const options = { checkRuns: [waiting(2)], ciRuns: [ciRun("completed", "success")] };
      const first = run(PASS, pullRequestRules(spent, options));
      expect(dispatched(first.ghCalls)).toBeUndefined();
      const notice = posted(first.ghCalls).find((body) => body.includes("atomaton:patrol=escalated")) ?? "";
      expect(notice).toContain("atomaton:ended=done answers=902 run=0");

      const thread = [...spent, { id: 1002, body: notice, user: { type: "Bot" }, created_at: hoursAgo(0.5) }];
      const next = run(PASS, pullRequestRules(thread, { ...options, listed: { labels: [{ name: "atomaton/in-progress" }] } as never }));
      expect(next.status).toBe(0);
      expect(dispatched(next.ghCalls)).toBeUndefined();
      expect(posted(next.ghCalls)).toEqual([]);
      expect(addedLabels(next.ghCalls)).toContain("atomaton/waiting-for-person");
      expect(addedLabels(next.ghCalls)).not.toContain("atomaton/in-progress");
    });

    test("is validated again for its head commit, and the attempt is recorded", () => {
      const r = run(PASS, pullRequestRules([validationHold(902, 2)]));
      expect(r.status).toBe(0);
      const dispatch = dispatched(r.ghCalls);
      expect(dispatch, "the validation is started again").toContain("atomaton-validate-pr.yml");
      expect(dispatch).toContain("number=5");
      expect(dispatch).toContain("branch=atomaton/issue-1");
      const record = posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=redispatched"));
      expect(record, "the next pass counts attempts from this").toContain(`attempt 1 of ${PATROL_ATTEMPT_LIMIT}`);
    });

    // A hold is given 20 minutes; a run GitHub queued with no job is dead at 15 and the wait
    // is released then, rather than the window being sat out.
    test("a hold whose validation run is queued with no jobs is validated again before its window ends", () => {
      const r = run(PASS, pullRequestRules([validationHold(902, 17 / 60)], { queuedValidation: { jobs: 0 } }));
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls), "the validation is started again").toContain("number=5");
    });

    test("a hold whose validation run is queued with jobs, waiting for a runner, is left alone", () => {
      const r = run(PASS, pullRequestRules([validationHold(902, 17 / 60)], { queuedValidation: { jobs: 1 } }));
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toBeUndefined();
    });

    const AGENT_BODY = "Delivers #1.\n<!-- atomaton:origin-agent=engineer -->";

    test("an agent's pull request with no hold and no CI is validated again, and the attempt is recorded", () => {
      const r = run(
        PASS,
        pullRequestRules([], {
          listed: { body: AGENT_BODY, created_at: hoursAgo(1) },
          headCommittedAt: hoursAgo(1),
        }),
      );
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toContain("number=5");
      const record = posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=redispatched"));
      expect(record).toContain(`attempt 1 of ${PATROL_ATTEMPT_LIMIT}`);
    });

    test("a pull request with no hold and no origin tag is validated again too", () => {
      const r = run(
        PASS,
        pullRequestRules([], {
          listed: { body: "<!-- atomaton:auto-merge=update -->", created_at: hoursAgo(1) },
          headCommittedAt: hoursAgo(1),
        }),
      );
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toContain("number=5");
      const record = posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=redispatched"));
      expect(record).not.toContain("startup_failure");
    });

    const ENTRY_URL = "https://github.com/o/r/actions/runs/123";

    test("a pull request whose PR Entry run was a startup_failure is validated again, and the run is named", () => {
      const r = run(
        PASS,
        pullRequestRules([], {
          listed: { body: "Mine.", created_at: hoursAgo(1) },
          headCommittedAt: hoursAgo(1),
          entryFailureUrl: ENTRY_URL,
        }),
      );
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls), "headStarted stays false for that run").toContain("number=5");
      const record = posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=redispatched"));
      expect(record).toContain(ENTRY_URL);
      expect(record).toContain("Actions settings");
    });

    test("the notice to a person names the failed PR Entry run", () => {
      const r = run(
        PASS,
        pullRequestRules(
          [record(910, "redispatched", 2.5), record(911, "redispatched", 2), record(912, "redispatched", 1.5)],
          {
            listed: { body: "Mine.", created_at: hoursAgo(4) },
            headCommittedAt: hoursAgo(4),
            entryFailureUrl: ENTRY_URL,
          },
        ),
      );
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toBeUndefined();
      const notice = posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=escalated"));
      expect(notice).toContain(ENTRY_URL);
      expect(notice).toContain("Actions settings");
    });

    test("an agent's pull request whose head was just pushed is left its start-up window", () => {
      const r = run(
        PASS,
        pullRequestRules([], {
          listed: { body: AGENT_BODY, created_at: hoursAgo(1) },
          headCommittedAt: hoursAgo(0.05),
        }),
      );
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toBeUndefined();
    });

    test("a refused restart puts GitHub's words on the pull request and in the attempt's record", () => {
      const r = run(
        PASS,
        pullRequestRules([], {
          listed: { body: AGENT_BODY, created_at: hoursAgo(1) },
          headCommittedAt: hoursAgo(1),
          dispatchAnswer: { code: 1, stdout: "HTTP 403: Resource not accessible by integration" },
        }),
      );
      expect(r.status).toBe(0);
      const bodies = posted(r.ghCalls);
      expect(bodies.find((body) => body.includes("atomaton:validation-refused=" + HEAD))).toContain(
        "Resource not accessible by integration",
      );
      expect(bodies.find((body) => body.includes("atomaton:patrol=redispatched"))).toContain(
        "Resource not accessible by integration",
      );
    });

    /** The reviewer's handoff to the engineer, left unanswered for hours. */
    function reviewerHandoff() {
      return {
        id: 920,
        body: "One thing to fix.\n\n/engineer\n<!-- atomaton:agent=reviewer -->\n<!-- atomaton:ended=handoff answers=1 run=11 to=agent -->",
        user: { type: "Bot" },
        created_at: hoursAgo(2),
      };
    }
    const FAILED = [{ name: "atomaton-check", status: "completed", conclusion: "failure", external_id: "atomaton-mirror", completed_at: hoursAgo(2) }];

    test("an agent's pull request whose CI already ran still has its unanswered handoff picked up", () => {
      const r = run(
        PASS,
        pullRequestRules([markerVisible(), reviewerHandoff()], {
          listed: { body: AGENT_BODY, created_at: hoursAgo(3) },
          headCommittedAt: hoursAgo(3),
          checkRuns: FAILED,
        }),
      );
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toContain("agent=engineer");
      expect(markersPosted(r.ghCalls).some((body) => body.includes("atomaton:patrol=redispatched"))).toBe(true);
    });

    test("the same pull request with a run still live starts nothing", () => {
      const r = run(
        PASS,
        pullRequestRules([markerVisible(), reviewerHandoff()], {
          listed: { body: AGENT_BODY, created_at: hoursAgo(3) },
          headCommittedAt: hoursAgo(3),
          checkRuns: FAILED,
          liveValidation: true,
        }),
      );
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toBeUndefined();
    });

    test("whose hold is fresh is left alone", () => {
      const r = run(PASS, pullRequestRules([validationHold(902, 0.1)]));
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toBeUndefined();
    });

    test("with a validation still running is left alone", () => {
      const r = run(PASS, pullRequestRules([validationHold(902, 2)], { liveValidation: true }));
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toBeUndefined();
    });

    // #2203: the validation was cancelled after CI started, so nothing it owes the head exists.
    test("whose CI finished and left no verdict and no wait record is validated again", () => {
      const r = run(
        PASS,
        pullRequestRules([validationHold(902, 2)], {
          checkRuns: [{ name: "atomaton-check", status: "completed", conclusion: "success", external_id: "a-job-uuid", completed_at: hoursAgo(1) }],
          ciRuns: [ciRun("completed", "success")],
        }),
      );
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toContain("number=5");
    });

    test("whose head is a fork's is not validated", () => {
      const r = run(PASS, pullRequestRules([validationHold(902, 2)], { fork: true }));
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toBeUndefined();
    });

    const PASSED = [{ name: "atomaton-check", status: "completed", conclusion: "success", external_id: "atomaton-mirror", completed_at: hoursAgo(1) }];

    test("whose hold outlived a verdict on the head is validated again", () => {
      const r = run(PASS, pullRequestRules([validationHold(902, 2)], { checkRuns: PASSED }));
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toContain("number=5");
    });

    test("with no hold and a verdict on the head is left alone", () => {
      const r = run(
        PASS,
        pullRequestRules([], { listed: { body: AGENT_BODY, created_at: hoursAgo(3) }, headCommittedAt: hoursAgo(3), checkRuns: PASSED }),
      );
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toBeUndefined();
    });

    /** A CI run for the head, as the workflow's run listing names it. */
    const listedCiRun = (status: string) => [
      { name: "Atomaton Check", status, conclusion: status === "completed" ? "success" : null, display_title: `Atomaton Check on ${HEAD}` },
    ];

    for (const [name, comments] of [
      ["a stale hold", [validationHold(902, 2), record(910, "redispatched", 1)]],
      ["no hold", [record(910, "redispatched", 1)]],
    ] as const) {
      test(`with ${name}, a finished CI run and no check on the head gets attempt 2`, () => {
        const r = run(
          PASS,
          pullRequestRules([...comments], {
            listed: { body: AGENT_BODY, created_at: hoursAgo(3) },
            headCommittedAt: hoursAgo(3),
            ciRuns: listedCiRun("completed"),
          }),
        );
        expect(r.status).toBe(0);
        expect(dispatched(r.ghCalls)).toContain("number=5");
        const recorded = posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=redispatched"));
        expect(recorded).toContain(`attempt 2 of ${PATROL_ATTEMPT_LIMIT}`);
      });
    }

    test("whose CI is still running on the head is waited for", () => {
      const r = run(PASS, pullRequestRules([validationHold(902, 2)], { ciRuns: listedCiRun("in_progress") }));
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toBeUndefined();
      expect(posted(r.ghCalls)).toEqual([]);
    });

    test("whose CI has run past six hours is handed to a person", () => {
      const r = run(PASS, pullRequestRules([validationHold(902, 7)], { ciRuns: listedCiRun("in_progress") }));
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toBeUndefined();
      const notice = posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=escalated"));
      expect(notice).toContain("still unfinished after 6 hours");
      expect(notice).toContain("@alice");
    });

    test("is told to a person once, and the next pass leaves the turn there", () => {
      const spent = [validationHold(902, 3), record(910, "redispatched", 2.5), record(911, "redispatched", 2), record(912, "redispatched", 1.5)];
      const first = run(PASS, pullRequestRules(spent));
      const notice = posted(first.ghCalls).find((body) => body.includes("atomaton:patrol=escalated")) ?? "";
      expect(notice).toContain("atomaton:ended=done answers=902 run=0");

      const thread = [...spent, { id: 1002, body: notice, user: { type: "Bot" }, created_at: hoursAgo(0.5) }];
      const next = run(PASS, pullRequestRules(thread, { listed: { labels: [{ name: "atomaton/in-progress" }] } as never }));
      expect(next.status).toBe(0);
      expect(dispatched(next.ghCalls)).toBeUndefined();
      expect(posted(next.ghCalls)).toEqual([]);
      expect(addedLabels(next.ghCalls)).toContain("atomaton/waiting-for-person");
      expect(addedLabels(next.ghCalls)).not.toContain("atomaton/in-progress");
      // What the comment guard reads: no request is waiting for a run.
      expect(waitingRequest(thread)).toBeUndefined();
    });

    // A person's Re-run changes CI's run and leaves nothing on the head, so the mirror
    // written for the first attempt is all the head carries.
    const MIRROR_FAILED = [
      { name: "atomaton-check", status: "completed", conclusion: "failure", external_id: "atomaton-mirror", output: { title: "CI: failure" } },
    ];
    const CI_RUN_NOW = (conclusion: string) => [
      {
        name: "Atomaton Check",
        status: "completed",
        conclusion,
        display_title: `Atomaton Check on ${HEAD}`,
        created_at: hoursAgo(5),
        run_started_at: hoursAgo(1),
      },
    ];

    test("whose CI run was re-run to a different conclusion than its mirror is validated again", () => {
      const r = run(
        PASS,
        pullRequestRules([validationHold(902, 2)], { checkRuns: MIRROR_FAILED, ciRuns: CI_RUN_NOW("success") }),
      );
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toContain("number=5");
    });

    test("with no hold, whose mirror agrees with CI's run, is left alone", () => {
      const r = run(
        PASS,
        pullRequestRules([], {
          listed: { body: AGENT_BODY, created_at: hoursAgo(3) },
          headCommittedAt: hoursAgo(3),
          checkRuns: MIRROR_FAILED,
          ciRuns: CI_RUN_NOW("failure"),
        }),
      );
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toBeUndefined();
    });

    test("is not started a fourth time: a person is told instead", () => {
      const r = run(
        PASS,
        pullRequestRules([
          validationHold(902, 3),
          record(910, "redispatched", 2.5),
          record(911, "redispatched", 2),
          record(912, "redispatched", 1.5),
        ]),
      );
      expect(r.status).toBe(0);
      expect(dispatched(r.ghCalls)).toBeUndefined();
      const notice = posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=escalated"));
      expect(notice, "the escalation names the person and carries the record that stops the next pass").toContain("@alice");
    });

    describe("when GitHub's API limit (HTTP 403) refused the validation dispatch", () => {
      const LIMITED = "gh: API rate limit exceeded for installation ID 1234. (HTTP 403)";
      const listed = { body: AGENT_BODY, created_at: hoursAgo(1) };
      /** An attempt a previous pass recorded, quoting the refusal as `validationRecordBody` does. */
      const refusedAttempt = (id: number, attempt: number, hours: number) => ({
        ...record(id, "redispatched", hours),
        body: validationRecordBody(attempt, LIMITED),
      });
      const quota = (remaining: number): FakeGhRule => ({
        match: ["api", "rate_limit"],
        stdout: JSON.stringify({ resources: { core: { limit: 5000, used: 5000 - remaining, remaining, reset: 1_800_000_000 } } }),
      });

      test("a pull request with no hold is dispatched again by the next pass, counted as the next attempt", () => {
        const r = run(
          PASS,
          pullRequestRules([refusedAttempt(910, 1, 1)], { listed, headCommittedAt: hoursAgo(1) }),
        );
        expect(r.status).toBe(0);
        expect(dispatched(r.ghCalls)).toContain("number=5");
        const recorded = posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=redispatched"));
        expect(recorded).toContain(`attempt 2 of ${PATROL_ATTEMPT_LIMIT}`);
      });

      test("the third refusal tells a person, with the refusal quoted, through the same escalation as an agent's", () => {
        const r = run(
          PASS,
          pullRequestRules([refusedAttempt(910, 1, 3), refusedAttempt(911, 2, 2), refusedAttempt(912, 3, 1)], {
            listed: { ...listed, created_at: hoursAgo(4) },
            headCommittedAt: hoursAgo(4),
          }),
        );
        expect(r.status).toBe(0);
        expect(dispatched(r.ghCalls)).toBeUndefined();
        const notice = posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=escalated"));
        expect(notice).toContain("@alice");
        expect(notice).toContain("API rate limit exceeded");
      });

      test("a pass deferred for low quota starts nothing, and the next pass does", () => {
        const comments = [refusedAttempt(910, 1, 1)];
        const options = { listed, headCommittedAt: hoursAgo(1) };
        const deferred = run(PASS, [quota(150), ...pullRequestRules(comments, options)]);
        expect(deferred.ghCalls).toEqual([["api", "rate_limit"]]);
        const next = run(PASS, [quota(4000), ...pullRequestRules(comments, options)]);
        expect(dispatched(next.ghCalls)).toContain("number=5");
      });
    });
  });

  /**
   * Three attempts and no progress is the point at which the machinery stops guessing and
   * says so. The notice mentions the person `notify` resolves, and the labels move the
   * turn onto them, so the state a reader finds is "a person has this" rather than "a
   * request nobody is working on".
   */
  test("after the third re-dispatch a person is told, and the turn moves to them", () => {
    const r = run(
      PASS,
      rules([
        marker(900, "reviewer", 3),
        record(910, "redispatched", 2.5),
        record(911, "redispatched", 2),
        record(912, "redispatched", 1.5),
      ]),
    );
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();

    const notice = posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=escalated"));
    expect(notice, "one notice, carrying the record that stops the next one").toBeDefined();
    expect(notice).toContain("@alice");
    expect(notice).toContain(`${PATROL_ATTEMPT_LIMIT} times`);
    expect(r.stderr).not.toContain("could not record");
    expect(addedLabels(r.ghCalls)).toContain("atomaton/waiting-for-person");
  });

  test("an agent's request the patrol gave up on stays with the person on the next pass", () => {
    const spent = afterAttempts(PATROL_ATTEMPT_LIMIT);
    const first = run(PASS, rules(spent));
    const notice = posted(first.ghCalls).find((body) => body.includes("atomaton:patrol=escalated")) ?? "";
    const thread = [...spent, { id: 1002, body: notice, user: { type: "Bot" }, created_at: hoursAgo(0.5) }];
    expect(shape(thread).holder).toBe("person");

    const next = run(PASS, rulesWearing(thread, ["atomaton/in-progress"]));
    expect(dispatched(next.ghCalls)).toBeUndefined();
    expect(posted(next.ghCalls)).toEqual([]);
    expect(addedLabels(next.ghCalls)).toContain("atomaton/waiting-for-person");
    expect(addedLabels(next.ghCalls)).not.toContain("atomaton/in-progress");
    expect(waitingRequest(thread)).toBeUndefined();
  });

  /**
   * The listing the pass walked is one read, and a node can close after it (#1208): another
   * run closes the issue, or a pull request merges, while this pass is still on an earlier
   * node. The pass's own read of the node is at the top and passes `nodeClosed: false` on
   * purpose (#352: `applyTurnLabels` strips both labels off a closed target), so the only
   * read left that says whether this node is still anybody's turn is the handover's own —
   * and it has to make it. Without it, a person is told to start work on a node nobody can
   * work, and the label move that follows strips both labels, leaving a thread whose words
   * say "a person has this" on a node wearing neither.
   */
  test("a node that closes after the listing gets no notice and no label move", () => {
    const thread = [
      markerVisible(),
      marker(900, "reviewer", 3),
      record(910, "redispatched", 2.5),
      record(911, "redispatched", 2),
      record(912, "redispatched", 1.5),
    ];
    // Open when the pass reads the node, closed when the handover reads it again.
    const closed = { match: ["api", "issues/5"], notMatch: ["comments", "labels"], stdout: JSON.stringify({ state: "closed", state_reason: "completed", login: "alice", type: "User", labels: [] }) };
    const r = run(PASS, rules(thread.slice(1), [{ ...nodeThreadRule(5, thread), attempt: 1 }, closed]));
    expect(r.status).toBe(0);
    expect(posted(r.ghCalls), "nothing is written on a node that closed under the pass").toEqual([]);
    expect(addedLabels(r.ghCalls)).toEqual([]);
    expect(r.stdout).toContain("the escalation stands down");
    expect(r.stdout).toContain("the node is closed");
  });

  test("a node a person has already been told about is not told again", () => {
    const r = run(
      PASS,
      rules([
        marker(900, "reviewer", 3),
        record(910, "redispatched", 2.5),
        record(911, "redispatched", 2),
        record(912, "redispatched", 1.5),
        record(913, "escalated", 1),
      ]),
    );
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();
    expect(posted(r.ghCalls)).toEqual([]);
  });

  /**
   * A person's turn is nobody's: the ball is theirs and the pass must not see it at all.
   */
  test("a node with no request and a person's last word is left alone", () => {
    const r = run(PASS, rules([comment(900, "I will look at this tomorrow.", 3)]));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeUndefined();
    expect(r.ghCalls.some((call) => call[0] === "run" && call[1] === "workflow")).toBe(false);
  });

  /**
   * The catch-all for a run whose ending never reached the label (#1769): the sweep makes
   * the labels say what the thread says, starts nothing, and tells nobody.
   */
  test("a node a person holds that still wears in-progress is relabelled, and nothing is started", () => {
    const r = run(PASS, rulesWearing([marker(900, "reviewer", 3), ending(901, "done", 900, 2)], ["atomaton/in-progress"]));
    expect(r.status).toBe(0);
    expect(removedLabels(r.ghCalls)).toEqual(["atomaton/in-progress"]);
    expect(addedLabels(r.ghCalls)).toEqual(["atomaton/waiting-for-person"]);
    expect(dispatched(r.ghCalls)).toBeUndefined();
    expect(posted(r.ghCalls)).toEqual([]);
  });

  /**
   * A parent whose last ending is a `waiting` for its subtree is waiting on that work, not
   * on a person: the sweep takes the person's label off and puts the guard on.
   */
  test("a parent waiting on its subtree is not given waiting-for-person by the sweep", () => {
    const r = run(
      PASS,
      [
        ...rulesForNodes([
          {
            number: 5,
            comments: [marker(900, "engineer", 3), ending(901, "waiting", 900, 2)],
            open: { subIssues: [7] },
            wearing: ["atomaton/waiting-for-person"],
          },
        ]),
      ],
    );
    expect(r.status).toBe(0);
    expect(addedLabels(r.ghCalls)).not.toContain("atomaton/waiting-for-person");
    expect(addedLabels(r.ghCalls)).toContain("atomaton/in-progress");
    expect(removedLabels(r.ghCalls)).toEqual(["atomaton/waiting-for-person"]);
  });

  // The children are what says it, not the thread: its last ending is a plain `done`.
  test("a parent with an open child is not given waiting-for-person by the sweep", () => {
    const r = run(
      PASS,
      rulesForNodes([
        {
          number: 5,
          comments: [marker(900, "engineer", 3), ending(901, "done", 900, 2)],
          open: { subIssues: [7] },
          wearing: ["atomaton/in-progress"],
        },
      ]),
    );
    expect(r.status).toBe(0);
    expect(addedLabels(r.ghCalls)).not.toContain("atomaton/waiting-for-person");
    expect(removedLabels(r.ghCalls)).not.toContain("atomaton/in-progress");
  });

  /**
   * A node nobody ever started on: the sweep must not put a turn label on it, and takes
   * off what an earlier sweep put there.
   */
  test("a node with no turn event gets no label, and loses a turn label it wears", () => {
    for (const thread of [[], [comment(900, "I will look at this tomorrow.", 3)]]) {
      const r = run(PASS, [
        { match: ["api", "issues?state=open"], stdout: JSON.stringify([{ number: 5, labels: [{ name: "atomaton/waiting-for-person" }] }]) },
        ...rulesWearing(thread, ["atomaton/waiting-for-person"]),
      ]);
      expect(r.status).toBe(0);
      expect(addedLabels(r.ghCalls)).toEqual([]);
      expect(removedLabels(r.ghCalls)).toEqual(["atomaton/waiting-for-person"]);
      expect(r.ghCalls.some((call) => call[0] === "label" && call[1] === "create")).toBe(false);
    }
  });

  /**
   * The switch a project turns the pass off with. Not by deleting the workflow — that
   * file belongs to the release — so the run has to read it and stop before it lists
   * anything.
   */
  test("`patrol.mode: off` lists nothing and starts nothing", () => {
    const r = run(PASS, rules([marker(900, "reviewer", 3)]), { patrol: { mode: "off" } });
    expect(r.status).toBe(0);
    expect(r.ghCalls).toEqual([]);
  });
});

describe("a closed node that still wears a turn label (#2008)", () => {
  test("loses it, found by a closed listing filtered on the label", () => {
    const r = run(PASS, [
      { match: ["api", "issues?state=closed", "labels=atomaton%2Fin-progress"], stdout: JSON.stringify([{ number: 9 }]) },
      {
        match: ["api", "issues/9"],
        stdout: JSON.stringify({ state: "closed", login: "alice", type: "User", labels: [{ name: "atomaton/in-progress" }] }),
      },
      ...rules([]),
    ]);
    expect(r.status).toBe(0);
    expect(removedLabels(r.ghCalls)).toEqual(["atomaton/in-progress"]);
    expect(addedLabels(r.ghCalls)).toEqual([]);
  });
});

describe("a frozen closed node that still wears a turn label", () => {
  test("keeps it", () => {
    const r = run(PASS, [
      { match: ["api", "issues?state=closed", "labels=atomaton%2Fin-progress"], stdout: JSON.stringify([{ number: 9 }]) },
      { match: ["api", "issues/9/comments"], stdout: JSON.stringify([{ id: 1, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" } }]) },
      {
        match: ["api", "issues/9"],
        stdout: JSON.stringify({ state: "closed", login: "alice", type: "User", labels: [{ name: "atomaton/in-progress" }] }),
      },
      ...rules([]),
    ]);
    expect(r.status).toBe(0);
    expect(removedLabels(r.ghCalls)).toEqual([]);
  });
});

describe("a low API quota defers the pass", () => {
  const quota = (remaining: number) => ({
    match: ["api", "rate_limit"],
    stdout: JSON.stringify({ resources: { core: { limit: 5000, used: 5000 - remaining, remaining, reset: 1_800_000_000 } } }),
  });
  const config = (deferBelow?: number) => ({ patrol: { mode: "on" }, ...(deferBelow === undefined ? {} : { api_quota: { defer_below: deferBelow } }) });

  test("below the default threshold it reads only rate_limit and logs why", () => {
    const r = run(PASS, [quota(150), ...rules([marker(900, "reviewer", 3)])], config());
    expect(r.status).toBe(0);
    expect(r.ghCalls).toEqual([["api", "rate_limit"]]);
    expect(r.stdout).toContain("this patrol pass skipped: core.remaining=150 is below api_quota.defer_below=200");
  });

  test("at the threshold it runs as before", () => {
    const r = run(PASS, [quota(200), ...rules([])], config());
    expect(r.ghCalls.length).toBeGreaterThan(1);
    expect(r.stdout).not.toContain("skipped");
  });

  test("an exhausted GraphQL bucket defers too, from the same one read", () => {
    const bucket = (remaining: number) => ({ limit: 5000, used: 5000 - remaining, remaining, reset: 1_800_000_000 });
    const answer = { match: ["api", "rate_limit"], stdout: JSON.stringify({ resources: { core: bucket(4000), graphql: bucket(0) } }) };
    const r = run(PASS, [answer, ...rules([markerVisible(), marker(900, "reviewer", 3)])], config());
    expect(r.ghCalls).toEqual([["api", "rate_limit"]]);
    expect(r.stdout).toContain("graphql.remaining=0 is below api_quota.defer_below=200");
  });

  test("the threshold is the project's to set", () => {
    expect(run(PASS, [quota(500), ...rules([])], config(1000)).ghCalls).toEqual([["api", "rate_limit"]]);
    expect(run(PASS, [quota(150), ...rules([])], config(100)).ghCalls.length).toBeGreaterThan(1);
  });
});

describe("the label reconcile reaches only nodes with a turn history", () => {
  const RATE_LIMITED = "gh: API rate limit exceeded for installation ID 1234. (HTTP 403)";
  /** The listing's own answer for node 5, which is where the labels are read from. */
  const listed = (node: Record<string, unknown>): FakeGhRule => ({
    match: ["api", "issues?state=open"],
    stdout: JSON.stringify([{ number: 5, ...node }]),
  });
  test("a node with no turn label and no comment is not read again for its labels", () => {
    const silent = run(PASS, rules([], [listed({ comments: 0, labels: [{ name: "bug" }] })]));
    const spoken = run(PASS, rules([], [listed({ comments: 1, labels: [{ name: "bug" }] })]));
    expect(silent.status).toBe(0);
    const threadReads = (calls: readonly (readonly string[])[]) => calls.filter((c) => c.some((a) => a.includes("query NodeThread")));
    expect(threadReads(silent.ghCalls)).toHaveLength(1);
    // Nothing was written on it, so the node that has a thread is not read a second time either.
    expect(threadReads(spoken.ghCalls)).toHaveLength(1);
    expect(addedLabels(silent.ghCalls)).toEqual([]);
    expect(removedLabels(silent.ghCalls)).toEqual([]);
  });

  test("a node with no turn label whose thread shows no turn is read and not written", () => {
    const r = run(PASS, rules([], [listed({ comments: 1, labels: [] })]));
    expect(r.status).toBe(0);
    expect(addedLabels(r.ghCalls)).toEqual([]);
    expect(removedLabels(r.ghCalls)).toEqual([]);
  });

  test("a turn label the thread does not support is taken off", () => {
    const r = run(PASS, [listed({ comments: 1, labels: [{ name: "atomaton/in-progress" }] }), ...rulesWearing([], ["atomaton/in-progress"])]);
    expect(removedLabels(r.ghCalls)).toEqual(["atomaton/in-progress"]);
  });

  test("labels that already say what the thread says are not written", () => {
    const r = run(PASS, [
      listed({ comments: 1, labels: [{ name: "atomaton/in-progress" }] }),
      ...rulesWearing([marker(900, "reviewer", 0.1)], ["atomaton/in-progress"]),
    ]);
    expect(r.status).toBe(0);
    expect(addedLabels(r.ghCalls)).toEqual([]);
    expect(removedLabels(r.ghCalls)).toEqual([]);
  });

  test("a label write refused by a rate limit is made by the next pass", () => {
    const labels = [{ name: "atomaton/in-progress" }];
    const refused = run(PASS, [
      { match: ["api", "labels", "DELETE"], code: 1, stdout: RATE_LIMITED },
      listed({ comments: 1, labels }),
      ...rulesWearing([], ["atomaton/in-progress"]),
    ]);
    expect(refused.status).toBe(0);
    const next = run(PASS, [listed({ comments: 1, labels }), ...rulesWearing([], ["atomaton/in-progress"])]);
    expect(removedLabels(next.ghCalls)).toEqual(["atomaton/in-progress"]);
  });

  test("a pass deferred for low quota writes no label, and the next pass does", () => {
    const labels = [{ name: "atomaton/in-progress" }];
    const quota = (remaining: number): FakeGhRule => ({
      match: ["api", "rate_limit"],
      stdout: JSON.stringify({ resources: { core: { limit: 5000, used: 5000 - remaining, remaining, reset: 1_800_000_000 } } }),
    });
    const body = [listed({ comments: 1, labels }), ...rulesWearing([], ["atomaton/in-progress"])];
    const deferred = run(PASS, [quota(150), ...body]);
    expect(removedLabels(deferred.ghCalls)).toEqual([]);
    const next = run(PASS, [quota(4000), ...body]);
    expect(removedLabels(next.ghCalls)).toEqual(["atomaton/in-progress"]);
  });

  test("a write refused by a rate limit is left to the next pass, not raised", () => {
    const r = run(PASS, [
      { match: ["api", "labels", "DELETE"], code: 1, stdout: RATE_LIMITED },
      listed({ comments: 1, labels: [{ name: "atomaton/in-progress" }] }),
      ...rulesWearing([], ["atomaton/in-progress"]),
    ]);
    expect(r.status).toBe(0);
    expect(r.stderr).toContain("left for the next pass");
  });
});

describe("a run that failed on a temporary provider fault and left its ask unanswered", () => {
  const bot = (id: number, body: string, hours: number) => ({ id, body, user: { type: "Bot" }, created_at: hoursAgo(hours) });
  const took = (id: number, ask: number, hours: number) => bot(id, `<!-- atomaton:took=${ask} run=42 -->`, hours);
  const transient = (id: number, hours: number, answers = 900, run = 42) =>
    bot(id, `<!-- atomaton:left-for-patrol answers=${answers} run=${run} -->\n\nAtomaton: \`reviewer\` failed on a temporary provider error.`, hours);
  const failedRun = (conclusion: string, hours: number): FakeGhRule => ({
    match: ["run", "list"],
    stdout: JSON.stringify([
      {
        databaseId: 42,
        displayTitle: "reviewer on #5",
        status: "completed",
        conclusion,
        createdAt: hoursAgo(hours),
        url: "https://example.test/runs/8",
      },
    ]),
  });
  const escalationOf = (r: ReturnType<typeof run>) =>
    posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=escalated"));

  const claimed = () => [markerVisible(), marker(900, "reviewer", 3), took(901, 900, 2.9)];
  const claimedThenFailed = () => [markerVisible(), marker(900, "reviewer", 3), took(901, 900, 2.9), transient(902, 2.8)];

  test("is resumed for the same request, with nobody mentioned", () => {
    const r = run(PASS, rules(claimedThenFailed(), [failedRun("success", 2.9)]));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeDefined();
    const marked = markersPosted(r.ghCalls).join("\n");
    expect(marked).toContain("atomaton:dispatches=900");
    expect(marked).not.toContain("@");
    expect(escalationOf(r)).toBeUndefined();
  });

  test("is resumed on the last attempt the budget allows", () => {
    const thread = [markerVisible(), ...afterAttempts(PATROL_ATTEMPT_LIMIT - 1), took(950, newestAsk(PATROL_ATTEMPT_LIMIT - 1), 1.5), transient(951, 1.4, newestAsk(PATROL_ATTEMPT_LIMIT - 1))];
    const r = run(PASS, rules(thread, [failedRun("success", 1.5)]));
    expect(dispatched(r.ghCalls)).toBeDefined();
    expect(escalationOf(r)).toBeUndefined();
  });

  test("goes to a person, mentioned, when the restarts reach the limit", () => {
    const thread = [...afterAttempts(PATROL_ATTEMPT_LIMIT), took(950, newestAsk(PATROL_ATTEMPT_LIMIT), 1.5), transient(951, 1.4, newestAsk(PATROL_ATTEMPT_LIMIT))];
    const r = run(PASS, rules(thread, [failedRun("success", 1.5)]));
    expect(dispatched(r.ghCalls)).toBeUndefined();
    expect(escalationOf(r)).toContain("@alice");
    expect(addedLabels(r.ghCalls)).toContain("atomaton/waiting-for-person");
  });

  /** A request past the stall limit, and whatever the patrol recorded of it. */
  const pastStall = (records: unknown[], extra: FakeGhRule[] = []) => {
    const stalled = PATROL_STALL_MS / 3_600_000 + 1;
    const thread = [markerVisible(), marker(900, "reviewer", stalled), took(901, 900, stalled - 0.1), transient(902, stalled - 0.2), ...records];
    return run(PASS, rules(thread, [...extra, failedRun("success", stalled - 0.1)]));
  };

  test("a request past the stall limit that was never restarted is restarted once", () => {
    const r = pastStall([]);
    expect(dispatches(r.ghCalls), r.stderr).toHaveLength(1);
    expect(escalationOf(r)).toBeUndefined();
  });

  test("when that one restart is refused for a reason that can pass, a person is told", () => {
    const refused = { match: ["workflow", "run", "--field"], code: 1, stdout: "gh: API rate limit exceeded for installation ID 1234. (HTTP 403)" };
    const r = pastStall([], [refused]);
    expect(escalationOf(r), r.stderr).toContain("@alice");
    expect(escalationOf(r)).toContain("API rate limit exceeded");
  });

  test("past the stall limit, a request already restarted goes to a person without another", () => {
    const r = pastStall([record(903, "redispatched", 6.5)]);
    expect(dispatches(r.ghCalls)).toEqual([]);
    expect(escalationOf(r), r.stderr).toContain("@alice");
  });

  test("a run that was cancelled is left alone", () => {
    const r = run(PASS, rules(claimedThenFailed(), [failedRun("cancelled", 2.9)]));
    expect(dispatched(r.ghCalls)).toBeUndefined();
    expect(posted(r.ghCalls)).toEqual([]);
  });

  test("a stop that ended the run is not undone", () => {
    const stopped = ending(903, "stopped", 900, 2.7);
    const r = run(PASS, rules([...claimedThenFailed(), stopped], [failedRun("success", 2.9)]));
    expect(dispatched(r.ghCalls)).toBeUndefined();
    expect(posted(r.ghCalls)).toEqual([]);
  });

  const resumes = (thread: unknown[]) => dispatched(run(PASS, rules(thread, [failedRun("success", 2.9)])).ghCalls) !== undefined;

  test("another run's record does not resume it", () => {
    expect(resumes(claimedThenFailed())).toBe(true);
    expect(resumes([...claimed(), transient(902, 2.8, 900, 43)])).toBe(false);
  });

  test("a person's comment after the request is not overridden", () => {
    const spoke = { id: 903, body: "wait", user: { type: "User", login: "alice" }, created_at: hoursAgo(2.7) };
    expect(resumes(claimedThenFailed())).toBe(true);
    expect(resumes([...claimedThenFailed(), spoke])).toBe(false);
  });

  test("a run whose runner vanished, ending `failure` with no record, is resumed", () => {
    const r = run(PASS, rules(claimed(), [failedRun("failure", 2.9)]));
    expect(dispatched(r.ghCalls)).toBeDefined();
  });

  test("a failure that is not temporary carries its ending and mention, and is not resumed", () => {
    const failed = { ...ending(902, "done", 900, 2.8), body: "<!-- atomaton:ended=done answers=900 run=42 -->\n\nAtomaton: failed. @alice" };
    const r = run(PASS, rules([markerVisible(), marker(900, "reviewer", 3), took(901, 900, 2.9), failed], [failedRun("success", 2.9)]));
    expect(dispatched(r.ghCalls)).toBeUndefined();
    expect(posted(r.ghCalls)).toEqual([]);
  });
});

/**
 * #1966: a run that fails before it takes a request (a GitHub 5xx, a 429) leaves a
 * `wrapped-up` record, which used to make the request read as settled and never re-dispatched.
 * A settlement is not a report: the request stands, nothing reported, no run is going.
 */
describe("a person's request whose run died before taking it", () => {
  const failedRun = (conclusion: string, hours: number): FakeGhRule => ({
    match: ["run", "list"],
    stdout: JSON.stringify([
      { databaseId: 8, displayTitle: "engineer on #5", status: "completed", conclusion, createdAt: hoursAgo(hours), url: "https://example.test/runs/8" },
    ]),
  });
  const escalationOf = (r: ReturnType<typeof run>) =>
    posted(r.ghCalls).find((body) => body.includes("atomaton:patrol=escalated"));
  const settled = () => [comment(900, "/engineer", 3), wrappedUp(901, 900, 2.8)];

  test("a failed run after the ask, nothing running: re-dispatched as attempt 1, nobody mentioned", () => {
    const r = run(PASS, rules([markerVisible(), ...settled()], [failedRun("failure", 2.9)]));
    expect(r.status).toBe(0);
    expect(dispatched(r.ghCalls)).toBeDefined();
    const marked = markersPosted(r.ghCalls).join("\n");
    expect(marked).toContain("atomaton:patrol=redispatched");
    expect(marked).toContain(`attempt 1 of ${PATROL_ATTEMPT_LIMIT}`);
    expect(marked).not.toContain("@");
    expect(escalationOf(r)).toBeUndefined();
  });

  test("a run that was cancelled is left alone", () => {
    const r = run(PASS, rules([markerVisible(), ...settled()], [failedRun("cancelled", 2.9)]));
    expect(dispatched(r.ghCalls)).toBeUndefined();
  });

  // #2141: the thread of a turn that waited for CI, the wait never collected, then a command.
  test.each([
    ["left no record", []],
    ["left a settlement", [wrappedUp(901, 900, 2.8)]],
  ])("a command written under a wait that died is re-dispatched, not the request before it: its run %s", (_, after) => {
    const thread = [
      markerVisible(),
      marker(880, "reviewer", 20),
      { ...marker(881, "reviewer", 20), body: "<!-- atomaton:took=880 run=42 -->" },
      ending(882, "waiting", 880, 19),
      comment(900, "/engineer", 3),
      ...after,
    ];
    const claimRunOver = { match: ["api", "actions/runs/42"], stdout: JSON.stringify({ status: "completed", conclusion: "success" }) };
    const r = run(PASS, rules(thread, [claimRunOver, failedRun("failure", 2.9)]));
    expect(r.status).toBe(0);
    expect(dispatches(r.ghCalls)).toHaveLength(1);
    expect(markersPosted(r.ghCalls).join("\n")).toContain("atomaton:dispatches=900");
    expect(dispatches(r.ghCalls)[0]).toContain("engineer");
  });

  // #2206: an earlier request was taken up and ended waiting for CI, so the command after it
  // is the one the pass restarts and, past the stall limit, names.
  const afterWaitingEngineer = (commandHours: number) => [
    markerVisible(),
    marker(880, "engineer", 13),
    { ...marker(881, "engineer", 12.9), body: "<!-- atomaton:took=880 run=42 -->" },
    ending(882, "waiting", 880, 12.8),
    comment(900, "/reviewer", commandHours),
  ];
  const afterCommand = (commandHours: number, extra: FakeGhRule[] = []) => {
    const claimRunOver = { match: ["api", "actions/runs/42"], stdout: JSON.stringify({ status: "completed", conclusion: "success" }) };
    const reviewerFailed = {
      match: ["run", "list"],
      stdout: JSON.stringify([
        { databaseId: 8, displayTitle: "reviewer on #5", status: "completed", conclusion: "failure", createdAt: hoursAgo(commandHours - 0.1), url: "https://example.test/runs/8" },
      ]),
    };
    return run(PASS, rules(afterWaitingEngineer(commandHours), [...extra, claimRunOver, reviewerFailed]));
  };

  test("a command within the stall limit, after a request that ended waiting, is re-dispatched", () => {
    const r = afterCommand(3);
    expect(dispatches(r.ghCalls)).toHaveLength(1);
    expect(dispatches(r.ghCalls)[0]).toContain("reviewer");
    expect(markersPosted(r.ghCalls).join("\n")).toContain("atomaton:dispatches=900");
    expect(escalationOf(r)).toBeUndefined();
  });

  test("a command past the stall limit, after a request that ended waiting, is the one the notice names", () => {
    const refused = { match: ["workflow", "run", "--field"], code: 1, stdout: "gh: API rate limit exceeded for installation ID 1234. (HTTP 403)" };
    const r = afterCommand(PATROL_STALL_MS / 3_600_000 + 1, [refused]);
    const notice = escalationOf(r);
    expect(notice).toContain("`reviewer` has been needed");
    expect(notice).toContain("[this comment](#issuecomment-900)");
    expect(notice).toContain("API rate limit exceeded");
    expect(notice).not.toContain("engineer");
  });

  test("after three re-dispatches a person is mentioned", () => {
    const spent = Array.from({ length: PATROL_ATTEMPT_LIMIT }, (_, i) => record(910 + i, "redispatched", 2.7 - i * 0.1));
    const r = run(PASS, rules([markerVisible(), ...settled(), ...spent], [failedRun("failure", 2.9)]));
    expect(dispatched(r.ghCalls)).toBeUndefined();
    expect(escalationOf(r)).toContain("@alice");
  });
});

describe("a pull request queued to merge (#2190)", () => {
  const QUEUED_HEAD = "a".repeat(40);
  const queued = {
    id: 700,
    body: queueRecordBody(
      { kind: "entered", head: QUEUED_HEAD, base: "main", approvedAt: 2_000_000_000 },
      turnCommentBody({ ended: "launched", audience: "model", agent: "reviewer", body: "LGTM" }),
    ),
    user: { login: "github-actions[bot]", type: "Bot" },
    created_at: hoursAgo(3),
  };
  const pass = (head: string) =>
    run(
      PASS,
      rules(
        [queued],
        [
          { match: ["api", "issues?state=open"], stdout: JSON.stringify([{ number: 5, pull_request: {} }]) },
          {
            match: ["pr", "view", "5", "state,body,headRefOid"],
            stdout: JSON.stringify({ state: "OPEN", body: "", headRefOid: head, headRefName: "atomaton/issue-4", baseRefName: "main" }),
          },
          { match: ["commits/", ".commit.committer.date"], stdout: hoursAgo(3) },
          { match: ["pr", "view", "5", "headRefOid,state"], stdout: JSON.stringify({ headRefOid: head, state: "OPEN" }) },
          { match: ["check-runs"], stdout: JSON.stringify({ check_runs: [] }) },
        ],
      ),
    );
  const left = (calls: string[][]) => posted(calls).filter((body) => body.includes("atomaton:queue=left"));
  const walked = (calls: string[][]) => calls.some((c) => c[0] === "workflow" && c.includes("atomaton-merge-queue.yml"));

  test("has the queue of its base walked when nothing is running", () => {
    const result = pass(QUEUED_HEAD);
    expect(walked(result.ghCalls), result.stderr).toBe(true);
    expect(left(result.ghCalls)).toEqual([]);
  });

  test("leaves the queue for its author once its head is no longer the queued one", () => {
    const result = pass("b".repeat(40));
    expect(left(result.ghCalls), result.stderr).toHaveLength(1);
    expect(walked(result.ghCalls)).toBe(false);
  });
});

describe("a `!stop` that did not take effect", () => {
  const receipt = (minutes: number) => ({
    id: 910,
    body: `<!-- atomaton:stop=requested -->\nAtomaton: stop requested.`,
    user: { type: "Bot" },
    created_at: hoursAgo(minutes / 60),
  });
  const claim = {
    id: 900,
    body: "<!-- atomaton:dispatch=reviewer -->\n<!-- atomaton:took=900 run=42 -->\nAtomaton: `reviewer` starting.",
    user: { type: "Bot" },
    created_at: hoursAgo(1),
  };
  const runRead = (status: string, startedHours = 1): FakeGhRule => ({
    match: ["api", "actions/runs/42"],
    stdout: JSON.stringify({ status, run_started_at: hoursAgo(startedHours) }),
  });
  const cancels = (calls: readonly (readonly string[])[]) => calls.filter((c) => c[0] === "run" && c[1] === "cancel");

  test("cancels the claim's run alone and says so on the thread", () => {
    // Another run is listed for the node, as a validation would be.
    const other: FakeGhRule = {
      match: ["run", "list"],
      stdout: JSON.stringify([{ databaseId: 43, status: "in_progress", displayTitle: "#5", createdAt: hoursAgo(1) }]),
    };
    const r = run(PASS, rules([claim, receipt(20)], [runRead("in_progress"), other, { match: ["run", "cancel"] }]));
    expect(r.status).toBe(0);
    expect(cancels(r.ghCalls).map((c) => c[2])).toEqual(["42"]);
    const [body = ""] = posted(r.ghCalls);
    expect(body).toContain("`!stop` did not take effect");
    expect(body).not.toContain("atomaton:ended");
    expect(body.split("\n").some((line) => line.startsWith("/"))).toBe(false);
  });

  test("a frozen node's overdue run is not cancelled", () => {
    // cancelUnstoppedRun asks `leftFrozen` before `gh run cancel`: the Bot's freeze mark on
    // the node leaves the run alone, and nothing is written.
    const freeze = { id: 920, body: "<!-- atomaton:freeze=requested -->", user: { type: "Bot" }, created_at: hoursAgo(0.05) };
    const r = run(PASS, rules([claim, receipt(20), freeze], [runRead("in_progress"), { match: ["run", "cancel"] }]));
    expect(r.status).toBe(0);
    expect(cancels(r.ghCalls)).toEqual([]);
    expect(githubWrites(r.ghCalls)).toEqual([]);
  });

  test.each([
    ["the stop is younger than 15 minutes", [claim, receipt(10)], runRead("in_progress")],
    ["the stop is older than the run", [claim, receipt(90)], runRead("in_progress")],
    ["the run is over", [claim, receipt(20)], runRead("completed")],
    ["a person only quoted the tag", [claim, { ...receipt(20), user: { type: "User" } }], runRead("in_progress")],
  ])("cancels nothing when %s", (_name, comments, read) => {
    const r = run(PASS, rules(comments, [read]));
    expect(r.status).toBe(0);
    expect(cancels(r.ghCalls)).toEqual([]);
  });
});

describe("a pass over more nodes than one run may reach (#2163)", () => {
  const stranded = () => [5, 7].map((number) => ({ number, comments: [marker(900 + number, "reviewer", 3)] }));
  const pass = (env: Record<string, string>, extra: FakeGhRule[] = []) => {
    const configDir = makeConfigDir({ patrol: { mode: "on" } });
    try {
      const rules = [...extra, ...rulesForNodes(stranded())];
      return runWithFakeGh(scriptPath("patrol-turns.ts"), PASS, { cwd: configDir, rules: withNodeThreads(rules), env });
    } finally {
      removeTemp(configDir);
    }
  };
  const restarted = (calls: readonly (readonly string[])[]) =>
    dispatches(calls).map((call) => (/=(5|7)\b/.exec(call) ?? [])[1]);

  test("visits every node once, from the top without a run number", () => {
    expect(restarted(pass({ GITHUB_RUN_NUMBER: "" }).ghCalls)).toEqual(["5", "7"]);
  });

  test("starts where the run number says and wraps around", () => {
    expect(restarted(pass({ GITHUB_RUN_NUMBER: "1" }).ghCalls)).toEqual(["7", "5"]);
  });

  test("out of time, it still strips closed nodes, tallies, and says what it missed", () => {
    const r = pass({ ATOMATON_PATROL_BUDGET_MS: "0" }, [
      { match: ["api", "issues?state=closed", "labels=atomaton%2Fin-progress"], stdout: JSON.stringify([{ number: 9 }]) },
      {
        match: ["api", "issues/9"],
        stdout: JSON.stringify({ state: "closed", login: "alice", type: "User", labels: [{ name: "atomaton/in-progress" }] }),
      },
    ]);
    expect(r.status).toBe(0);
    expect(dispatches(r.ghCalls)).toEqual([]);
    expect(removedLabels(r.ghCalls)).toEqual(["atomaton/in-progress"]);
    expect(r.stdout).toContain("out of time: 2 open node(s) not reached");
    expect(r.stdout).toContain("2 open node(s): 0 left alone");
  });
});

/**
 * A run that hands on before the head's checks leave a request open, and a hand-back to a
 * person written after it — the checks wait running out, or a validation failure that
 * answers no ask — gives the turn back. The label then shows the person's turn, whichever
 * hand-off the request was (#1872).
 */
describe("a hand-back to a person after a request for an agent shows the person's turn (#1872)", () => {
  const head = "abc123def4567890abcdef1234567890abcdef12";
  const bot = { type: "Bot", login: "atomaton" };

  /** The comments Post result comment writes for a run that ended while the head's checks still run. */
  function endingWhileChecksRun(prior: unknown[], agent: string, answer: string): string[] {
    const dir = makeConfigDir({});
    try {
      writeFileSync(join(dir, "output.txt"), answer);
      const r = runWithFakeGh(
        scriptPath("post-result-comment.ts"),
        ["--number", "5", "--type", "pr", "--agent", agent, "--run-url", "http://example.com/run/42",
          "--output", join(dir, "output.txt"), "--run-id", "42", "--ask", "900", "--outcome", "success"],
        {
          env: { GITHUB_REPOSITORY: REPO },
          rules: [
            { match: ["comments", "POST"], stdout: "950" },
            { match: [`repos/${REPO}/issues/5/comments`, "--paginate"], stdout: JSON.stringify(prior) },
            { match: [`commits/${head}/check-runs`], stdout: JSON.stringify({ check_runs: [] }) },
            { match: [`actions/runs?head_sha=${head}`], stdout: JSON.stringify({ workflow_runs: [{ name: "Check", status: "in_progress" }] }) },
            { match: ["pr", "view", "5", "headRefOid"], stdout: JSON.stringify({ headRefOid: head, baseRefName: "main" }) },
            { match: ["pr", "view", "5"], stdout: JSON.stringify({ headRefOid: head, baseRefName: "main", body: "" }) },
            { match: [`repos/${REPO}/rules/branches/main`], stdout: "[]" },
          ],
        },
      );
      expect(r.status, r.stderr).toBe(0);
      return commentWrites(r.ghCalls).map((write) => write.body);
    } finally {
      removeTemp(dir);
    }
  }

  const endings = {
    "the reviewer calls itself back": { agent: "reviewer", answer: "The checks are still running.\n\n/reviewer\nLook again." },
    "the engineer hands to the reviewer": { agent: "engineer", answer: "Pushed.\n\n/reviewer\nPlease review." },
  } as const;
  const handBacks = {
    "the checks wait ran out, the claim answered": checksWaitExpiredNotice({ notify: "alice", why: "not-armed", number: 5, repo: REPO, head, claim: { state: "answered", ask: 900 }, agent: "reviewer" }),
    "the checks wait ran out, no claim": checksWaitExpiredNotice({ notify: "alice", why: "not-armed", number: 5, repo: REPO, head, claim: { state: "none" }, agent: "reviewer" }),
    "the validation failed, answering no ask": [
      ...turnHeader({ ended: "done", audience: "person" }),
      "Atomaton: the validation of this pull request failed: x.",
      "",
      "@alice Nothing is running now and the turn is yours.",
    ].join("\n"),
  } as const;
  const stays: { added: string[]; removed: string[] } = { added: [], removed: [] };
  const toPerson = { added: ["atomaton/waiting-for-person"], removed: ["atomaton/in-progress"] };
  const person = "atomaton/waiting-for-person";
  const running = "atomaton/in-progress";
  // A person's label is never taken off. A running one moves to the person after any
  // hand-back: the label says what `standNode` says.
  const rows: [keyof typeof endings, keyof typeof handBacks, string, typeof stays][] = [
    ["the reviewer calls itself back", "the checks wait ran out, the claim answered", person, stays],
    ["the reviewer calls itself back", "the checks wait ran out, the claim answered", running, toPerson],
    ["the reviewer calls itself back", "the checks wait ran out, no claim", person, stays],
    ["the reviewer calls itself back", "the checks wait ran out, no claim", running, toPerson],
    ["the reviewer calls itself back", "the validation failed, answering no ask", person, stays],
    ["the reviewer calls itself back", "the validation failed, answering no ask", running, toPerson],
    ["the engineer hands to the reviewer", "the checks wait ran out, the claim answered", person, stays],
    ["the engineer hands to the reviewer", "the checks wait ran out, the claim answered", running, toPerson],
    ["the engineer hands to the reviewer", "the checks wait ran out, no claim", person, stays],
    ["the engineer hands to the reviewer", "the checks wait ran out, no claim", running, toPerson],
    ["the engineer hands to the reviewer", "the validation failed, answering no ask", person, stays],
    ["the engineer hands to the reviewer", "the validation failed, answering no ask", running, toPerson],
  ];

  test.each(rows)("%s, then %s, wearing %s", (ending, handBack, worn, expected) => {
    const ask = { id: 900, body: "/reviewer", user: { type: "User", login: "alice" }, created_at: hoursAgo(6) };
    const took = { id: 901, body: TOOK_TAG.write({ ask: 900, run: 42 }), user: bot, created_at: hoursAgo(6) };
    const { agent, answer } = endings[ending];
    const ended = endingWhileChecksRun([ask, took], agent, answer).map((body, index) => ({
      id: 902 + index,
      body,
      user: bot,
      created_at: hoursAgo(5),
    }));
    const back = { id: 920, body: handBacks[handBack], user: bot, created_at: hoursAgo(4) };
    const r = run(PASS, rulesWearing([ask, took, ...ended, back], [worn]));
    expect(r.status, r.stderr).toBe(0);
    expect(dispatches(r.ghCalls)).toEqual([]);
    expect({ added: addedLabels(r.ghCalls), removed: removedLabels(r.ghCalls) }).toEqual(expected);
  }, 60_000);

  // The turn while the reviewer's call to itself is pending is the machinery's: CI is running,
  // then the named reviewer is. Both label writers that visit such a node must say so.
  describe("a reviewer that called itself back wears the machine's turn", () => {
    const ask = { id: 900, body: "/reviewer", user: { type: "User", login: "alice" }, created_at: hoursAgo(1) };
    const took = { id: 901, body: TOOK_TAG.write({ ask: 900, run: 42 }), user: bot, created_at: hoursAgo(1) };
    const asked = () => [
      ask,
      took,
      ...endingWhileChecksRun([ask, took], "reviewer", endings["the reviewer calls itself back"].answer).map((body, index) => ({
        id: 902 + index,
        body,
        user: bot,
        created_at: hoursAgo(0.3),
      })),
    ];
    const launched = () => [
      ...asked(),
      marker(930, "reviewer", 0.2),
      { id: 931, body: TOOK_TAG.write({ ask: 930, run: 43 }), user: bot, created_at: hoursAgo(0.1) },
    ];
    const over = { match: ["api", "actions/runs/42"], stdout: JSON.stringify({ status: "completed", conclusion: "success" }) };
    const alive = { match: ["api", "actions/runs/43"], stdout: JSON.stringify({ status: "in_progress", run_started_at: hoursAgo(0.1) }) };
    const noRunsSince = { match: ["api", "actions/runs?created="], stdout: JSON.stringify({ total_count: 0, workflow_runs: [] }) };
    const writers = {
      patrol: (ghRules: FakeGhRule[]) => run(PASS, ghRules),
      "the run's end": (ghRules: FakeGhRule[]) => {
        const dir = makeConfigDir({});
        try {
          return runWithFakeGh(
            scriptPath("manage-turn-labels.ts"),
            ["--act", "reconciling", "--number", "5", "--repo", REPO, "--ask", "900", "--run-id", "42"],
            { cwd: dir, rules: withNodeThreads(ghRules) },
          );
        } finally {
          removeTemp(dir);
        }
      },
    };

    test.each([
      ["while CI runs", "patrol", asked],
      ["while CI runs", "the run's end", asked],
      ["once it is started", "patrol", launched],
      ["once it is started", "the run's end", launched],
    ] as const)("%s, written by %s", (_, writer, thread) => {
      const r = writers[writer]([over, alive, noRunsSince, ...rulesWearing(thread(), [person])]);
      expect(r.status, r.stderr).toBe(0);
      expect({ added: addedLabels(r.ghCalls), removed: removedLabels(r.ghCalls) }).toEqual({ added: [running], removed: [person] });
    }, 60_000);
  });
});

describe("a request the quota left with no dispatch mark (#2301)", () => {
  const LIMITED = "gh: API rate limit exceeded for installation ID 1234. (HTTP 403)";

  /** The claim the run that handed off took its ask with. */
  const claimed = { id: 901, body: "<!-- atomaton:claim ask=900 run=42 -->", user: { type: "Bot" }, created_at: hoursAgo(2.9) };

  /** A run's closing comment as the hand-off writes it, with the call spelled `line`. */
  const handoff = (line: string) => ({
    id: 902,
    body: `<!-- atomaton:agent=engineer -->\n<!-- atomaton:ended=handoff answers=900 run=42 to=agent -->\n<!-- atomaton:next=reviewer -->\n\nDone.\n\n${line}`,
    user: { type: "Bot" },
    created_at: hoursAgo(2),
  });

  for (const line of ["/reviewer", "- /reviewer", "`/reviewer`", "**/reviewer**"]) {
    test(`a hand-off written \`${line}\` is started by the patrol`, () => {
      const r = run(PASS, rules([markerVisible(), marker(900, "engineer", 3), claimed, handoff(line)]));
      expect(dispatches(r.ghCalls), r.stderr).toHaveLength(1);
      expect(dispatches(r.ghCalls)[0]).toContain("agent=reviewer");
    });
  }

  /** One instant for the issue and its entry run: a run even 1ms older than the issue is not its entry. */
  const OPENED = hoursAgo(1);
  /** An issue nobody has written on: the whole request is its body. */
  const untaken = (over: Record<string, unknown> = {}) => ({
    number: 5,
    state: "open",
    body: "/engineer\nDo the thing.",
    comments: 0,
    created_at: OPENED,
    user: { login: "alice", type: "User" },
    ...over,
  });
  const pass = (node: Record<string, unknown>, extra: FakeGhRule[] = []) =>
    run(PASS, rules([markerVisible()], [{ match: ["api", "issues?state=open"], stdout: JSON.stringify([node]) }, ...extra]));

  test("the entry that could not read a new issue leaves nothing on it", () => {
    const configDir = makeConfigDir({});
    try {
      const r = runWithFakeGh(scriptPath("resolve-entry-agent.ts"), [], {
        cwd: configDir,
        env: { NUMBER: "5", GITHUB_REPOSITORY: REPO, SENDER: "alice" },
        rules: [{ match: ["api"], code: 1, stderr: LIMITED }],
      });
      expect(r.status).not.toBe(0);
      expect(r.ghCalls.filter((call) => call.includes("POST"))).toEqual([]);
    } finally {
      removeTemp(configDir);
    }
  });

  test("the patrol starts the agent the body of an untaken issue names", () => {
    const r = pass(untaken());
    expect(dispatches(r.ghCalls), r.stderr).toHaveLength(1);
    expect(dispatches(r.ghCalls)[0]).toContain("agent=engineer");
  });

  test("the patrol marks an untaken issue's dispatch as serving the body so entry cannot duplicate it (#2565)", () => {
    const r = pass(untaken());
    const marker = r.ghCalls.find((call) => call.includes("POST") && call.join(" ").includes("issues/5/comments")) ?? [];
    expect(marker.join(" ")).toContain("<!-- atomaton:dispatches=0 -->");
  });

  const left: [string, Record<string, unknown>][] = [
    ["written by a bot, whose dispatch is its creator's", { user: { login: "github-actions[bot]", type: "Bot" } }],
    ["written by somebody who cannot write", { user: { login: "mallory", type: "User" } }],
    ["naming no agent", { body: "It is broken." }],
    ["still inside the entry's start-up time", { created_at: hoursAgo(0.05) }],
    ["older than the stall limit", { created_at: hoursAgo(PATROL_STALL_MS / 3_600_000 + 1) }],
    ["somebody has written on", { comments: 1 }],
  ];
  for (const [what, over] of left) {
    test(`an issue ${what} is not started from its body`, () => {
      expect(dispatches(pass(untaken(over)).ghCalls)).toEqual([]);
    });
  }

  for (const [what, status, conclusion] of [
    ["still going", "in_progress", ""],
    ["cancelled", "completed", "cancelled"],
  ] as const) {
    test(`an issue whose entry run is ${what} is not started from its body`, () => {
      const listed = {
        match: ["run", "list", "atomaton-entry.yml"],
        stdout: JSON.stringify([
          { databaseId: 9, displayTitle: "#5", status, conclusion, createdAt: OPENED, url: "https://example.test/runs/9" },
        ]),
      };
      expect(dispatches(pass(untaken(), [listed]).ghCalls)).toEqual([]);
    });
  }
});

describe("the patrol around a freeze", () => {
  const bot = (id: number, body: string, hours: number) => ({ id, body, user: { type: "Bot" }, created_at: hoursAgo(hours) });
  const freeze = bot(920, "<!-- atomaton:freeze=requested -->", 3);

  test("tells a run the freeze missed to stop", () => {
    const claim = bot(900, "<!-- atomaton:dispatch=reviewer -->\n<!-- atomaton:took=900 run=42 -->", 4);
    const runRead: FakeGhRule = {
      match: ["api", "actions/runs/42"],
      stdout: JSON.stringify({ status: "in_progress", run_started_at: hoursAgo(4) }),
    };

    const r = run(PASS, rules([claim, freeze], [runRead]));

    expect(r.status).toBe(0);
    expect(posted(r.ghCalls).map((body) => FREEZE_STOP_TAG.readProse(body))).toEqual([{ freeze: 920, agent: "reviewer" }]);
  });

  test("starts nothing for a command typed during the freeze, once `!unfreeze` has refused it", () => {
    const command = { id: 930, body: "/engineer", user: { type: "User", login: "alice" }, created_at: hoursAgo(2) };
    const refused = bot(940, "<!-- atomaton:ended=refused answers=930 run=0 -->", 1);
    const lifted = bot(950, "<!-- atomaton:unfreeze=requested -->", 1);

    // Without the refusal the pass takes the command up, which is what makes its silence mean something.
    expect(dispatches(run(PASS, rules([freeze, command, lifted, markerVisible()])).ghCalls)).toHaveLength(1);
    expect(dispatches(run(PASS, rules([freeze, command, refused, lifted, markerVisible()])).ghCalls)).toEqual([]);
  });
});

