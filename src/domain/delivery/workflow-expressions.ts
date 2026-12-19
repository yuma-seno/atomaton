/**
 * workflow-expressions.ts — the `${{ }}` bodies a workflow holds, checked against the
 * language GitHub parses them with.
 *
 * ## Why a YAML parser is not enough
 *
 * `${{ fromJSON(needs.plan.outputs.wait_minutes) * 6 }}` is valid YAML, so every parser
 * in the tree accepts the file. GitHub does not: the expression language has no
 * arithmetic, so it refuses the whole FILE at load time and starts a run with zero
 * jobs, and no log line names the expression. #1361 is what that cost — a deploy
 * workflow that could not be dispatched at all, so every release behind it stopped.
 *
 * ## Tokens, not characters
 *
 * The operators are `!`, `<`, `<=`, `>`, `>=`, `==`, `!=`, `&&`, `||`, plus the
 * punctuation `(`, `)`, `[`, `]`, `.` and `,`. There is no arithmetic, so `+ - * / %`
 * cannot appear outside a string literal — but three of those characters are still
 * legal INSIDE a token: a property name may hold `-` (`needs.plan-deploy`), `*` after a
 * `.` is the object filter (`labels.*.name`), and `+`/`-` belong to a number's exponent.
 * That is why this scans tokens rather than searching for characters.
 *
 * A number a workflow needs is computed where the number is known and published as a
 * job output — `wave-plan.ts`'s `waitAttempts` is what that looks like.
 */

/** A `${{ }}` body, with everything between the braces. */
const EXPRESSION = /\$\{\{([\s\S]*?)\}\}/g;

/** The two-character operators. Everything else is one operator or punctuation. */
const PAIRS = new Set(["==", "!=", "<=", ">=", "&&", "||"]);

/** Operators and punctuation that stand alone. `!`, `<` and `>` are single-character. */
const SOLO = new Set(["(", ")", "[", "]", ".", ",", "!", "<", ">"]);

/** A workflow's shipped path, whose expressions GitHub will parse on an adopter's run. */
export const WORKFLOW_PATH = /^\.github\/workflows\/[^/]+\.ya?ml$/;

/**
 * Every expression in `text` that GitHub would reject, as one line per finding.
 *
 * `where` names the file — a manifest path or a path on disk — and each finding carries
 * the line it sits on, because that is what a person needs to go and fix.
 */
export function workflowExpressionProblems(where: string, text: string): string[] {
  const problems: string[] = [];
  let counted = 0;
  let line = 1;

  for (const match of text.matchAll(EXPRESSION)) {
    const start = match.index ?? 0;
    line += text.slice(counted, start).split("\n").length - 1;
    counted = start;

    const expression = match[1] ?? "";
    for (const problem of expressionProblems(expression)) {
      problems.push(`${where}:${line}: ${problem} in \`${expression.trim()}\``);
    }
  }

  return problems;
}

/** What GitHub would reject in one expression's body, as descriptions without the path. */
function expressionProblems(expression: string): string[] {
  const problems: string[] = [];
  /** The last thing scanned, which is what tells `.*` apart from a multiplication. */
  let previous = "";
  let i = 0;

  while (i < expression.length) {
    const char = expression[i] as string;
    const rest = expression.slice(i);

    if (/\s/.test(char)) {
      i += 1;
      continue;
    }

    if (char === "'") {
      const end = stringEnd(expression, i);
      if (end === -1) return [...problems, `the string literal at column ${i + 1} is never closed`];
      i = end;
      previous = "string";
      continue;
    }

    // A number, hex or decimal, with a sign only as part of the literal: `-1` and `1e+3`
    // are numbers, `1 - 1` is not an expression.
    const number = /^(0[xX][0-9a-fA-F]+|-?\d+(\.\d+)?([eE][+-]?\d+)?)/.exec(rest);
    if (number) {
      i += number[0].length;
      previous = "number";
      continue;
    }

    // Identifiers carry `-`, which is why `deployment.*` and `needs.plan-deploy` both
    // survive here and neither is arithmetic.
    const identifier = /^[A-Za-z_][A-Za-z0-9_-]*/.exec(rest);
    if (identifier) {
      i += identifier[0].length;
      previous = "identifier";
      continue;
    }

    const pair = rest.slice(0, 2);
    if (PAIRS.has(pair)) {
      i += 2;
      previous = "operator";
      continue;
    }

    if (SOLO.has(char)) {
      i += 1;
      previous = char;
      continue;
    }

    // The object filter is the one asterisk the language has.
    if (char === "*" && previous === ".") {
      i += 1;
      previous = "filter";
      continue;
    }

    problems.push(`\`${char}\` at column ${i + 1} is not a GitHub Actions operator`);
    i += 1;
  }

  return problems;
}

/** The index just past the string literal opened at `start`, or -1 if it never closes. */
function stringEnd(text: string, start: number): number {
  for (let i = start + 1; i < text.length; i += 1) {
    if (text[i] !== "'") continue;
    // In this language a quote is escaped by doubling it, not by a backslash.
    if (text[i + 1] === "'") {
      i += 1;
      continue;
    }
    return i + 1;
  }
  return -1;
}

/**
 * Every `if:` GitHub would read as a plain string, as one line per finding.
 *
 * A value that holds `${{` and is not wholly one `${{ }}` is mixed: GitHub then treats the
 * whole value as literal text, which is always truthy, and only an Actions warning says so.
 * The file is read as YAML, so a finding names the job and step rather than a line.
 */
export function workflowConditionProblems(where: string, text: string): string[] {
  let workflow: unknown;
  try {
    workflow = Bun.YAML.parse(text);
  } catch {
    // Not YAML is outside this rule: the byte comparison and the YAML parsers name that file.
    return [];
  }

  const problems: string[] = [];
  const check = (at: string, value: unknown): void => {
    if (typeof value !== "string" || !value.includes("${{")) return;
    if (value.replace(EXPRESSION, "").trim() === "") return;
    problems.push(
      `${where}: ${at}: \`if:\` mixes \`\${{ }}\` with text outside it, so GitHub reads it as always true: ${value.trim()}`,
    );
  };

  const jobs = (workflow as { jobs?: Record<string, { if?: unknown; steps?: unknown }> } | null)?.jobs ?? {};
  for (const [id, job] of Object.entries(jobs)) {
    check(`job ${id}`, job?.if);
    const steps = Array.isArray(job?.steps) ? (job.steps as { if?: unknown; name?: unknown }[]) : [];
    steps.forEach((step, n) => {
      const name = typeof step?.name === "string" ? ` "${step.name}"` : "";
      check(`job ${id} step ${n}${name}`, step?.if);
    });
  }
  return problems;
}
