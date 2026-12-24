def sub(p, old, new, count=1):
    s = open(p).read()
    assert s.count(old) >= 1, (p, old)
    s = s.replace(old, new, count)
    open(p, 'w').write(s)

d = 'src/entrypoints/machinery/'
p = d + 'validate-pull-request.ts'
sub(p, ''' * Send one check-run write — a `POST` that creates it or a `PATCH` that moves the one
 * already there — retrying a failed write after each of `writeBackoffSeconds`. Returns
 * whether it landed.''', ''' * Send one check-run write — a `POST` that creates it or a `PATCH` that moves the one
 * already there — retrying a failed write after each of `writeBackoffSeconds`. Returns
 * GitHub's refusal, or "" where the write landed.''')
sub(p, '''  fields: CheckRunFields,
): boolean {''', '''  fields: CheckRunFields,
): string {''')
sub(p, '''      `::error::could not write the required check "${name}" on ${headSha.slice(0, 7)}: ` +
        `${written.stderr || written.stdout}`,
    );
    return false;
  }''', '''      `::error::could not write the required check "${name}" on ${headSha.slice(0, 7)}: ` +
        `${written.stderr || written.stdout}`,
    );
    return written.stderr || written.stdout || "gh said nothing";
  }''')
sub(p, '''as ${conclusion}`);
  return true;
}''', '''as ${conclusion}`);
  return "";
}''')
sub(p, 'name: string, conclusion: string, ciConclusion: string): boolean {', 'name: string, conclusion: string, ciConclusion: string): string {')
sub(p, '''    return landed.every(Boolean);
  }''', '''    return landed.find(Boolean) ?? "";
  }''')
sub(p, '''on ${headSha.slice(0, 7)}`);
    return true;
  }

  return sendCheckRun(''', '''on ${headSha.slice(0, 7)}`);
    return "";
  }

  return sendCheckRun(''')
sub(p, ''' * Write the pending wait on the head's mirror, creating one where there is none. Returns
 * whether it landed.''', ''' * Write the pending wait on the head's mirror, creating one where there is none. Returns
 * GitHub's refusal, or "" where it landed.''')
sub(p, 'function recordCiWait(repo: string, headSha: string, summary: string): boolean {', 'function recordCiWait(repo: string, headSha: string, summary: string): string {')
sub(p, '''    )
    .every(Boolean);
}''', '''    )
    .find(Boolean) ?? "";
}''')
sub(p, '''    if (!recordCiWait(repo, headSha, summary)) {
      // Nothing could resume this validation.
      throw new ValidationFailed("the record that resumes it after CI could not be written", "The run's log has the refusal.");
    }''', '''    const refusal = recordCiWait(repo, headSha, summary);
    if (refusal) {
      // Nothing could resume this validation.
      throw new ValidationFailed("the record that resumes it after CI could not be written", refusal);
    }''')
sub(p, '''  // Every name is attempted; whether all of them landed decides the exit code at the end.
  const mirrorsLanded = mirrorNames(requiredContexts)
    .map((name) => writeCheckRun(repo, headSha, name, conclusionForContexts, conclusion))
    .every(Boolean);''', '''  // Every name is attempted; a refusal fails the run at the end.
  const mirrorRefusal = mirrorNames(requiredContexts)
    .map((name) => writeCheckRun(repo, headSha, name, conclusionForContexts, conclusion))
    .find(Boolean);''')
sub(p, '''  // Red only now, with everything above written: a run that ends green while the head
  // carries no required check is how #1987 hid a rate limit. The outputs and comments are
  // already out, so the failure costs the steps gated on a green step, not the record.
  if (!mirrorsLanded) process.exitCode = 1;''', '''  // Red only now, with everything above written: a run that ends green while the head
  // carries no required check is how #1987 hid a rate limit. The outputs and comments are
  // already out, so the failure costs the steps gated on a green step, not the record.
  // Those steps are what would have started somebody, so the turn goes to a person.
  if (mirrorRefusal) throw new ValidationFailed("the required check could not be written", mirrorRefusal);''')
sub(p, '/** Why this run stops before any verdict; `main` reports it on the pull request. */', '/** Why this run fails; `main` reports it on the pull request. */')
sub(p, 'log(`::error::cannot validate: ${why}: ${cause}`);', 'log(`::error::validation failed: ${why}: ${cause}`);')

sub(d + 'lib/validation-failure.ts', '''      `Atomaton: this pull request was not validated: ${why}. No verdict was reached.` +''', '''      // Says nothing about a verdict: some failures come after one.
      `Atomaton: the validation of this pull request failed: ${why}.` +''')
sub(d + 'lib/validation-failure.ts', ' * validation-failure.ts — a validation that ended without a verdict says why on the pull\n * request', ' * validation-failure.ts — a validation that failed says why on the pull\n * request')

t = d + 'validate-pull-request.test.ts'
s = open(t).read().replace('"was not validated"', '"validation of this pull request failed"')
s = s.replace('a validation that reaches no verdict (#2195)', 'a validation that fails (#2195)')
open(t, 'w').write(s)
sub(t, '''    test("a report that cannot be posted is an error''', '''    test("a required check that cannot be written is quoted and the turn goes to a person, green verdict or not", () => {
      const v = runValidation({
        existing: ciActionRun("completed", "success"),
        exit: 1,
        thread: [waiting],
        extraRules: [{ match: ["POST", "check-runs"], code: 1, stderr: RATE_LIMITED }, ...readable],
      });
      expect(v.out.failure_reported).toBe("true");
      const body = report(v.comments) ?? "";
      expect(body).toContain("the required check could not be written");
      expect(body).toContain(RATE_LIMITED);
      expect(body).toContain("atomaton:ended=done");
      expect(judgedByGuard([waiting, { id: 700, body, user: { type: "Bot" } }, person(701, "/reviewer")], 701).removed).toBe(false);
    }, WAIT);

    test("a report that cannot be posted is an error''')

w = 'src/workflows/atomaton-validate-pr.wac.ts'
sub(w, '''        // A verdict or a parked wait is already somebody's next move, whatever failed after it.
''', '''        // Not after a parked wait, which CI's end resumes. A verdict is no such promise: the
        // step that acts on it may be the one that failed.
''')
sub(w, ''' && ${validateStep.rawOutputs.conclusion} == '' && ${validateStep.rawOutputs.parked} != 'true'`,''', ''' && ${validateStep.rawOutputs.parked} != 'true'`,''')
