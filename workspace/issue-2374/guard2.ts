    test("stays a red verdict when a check failed beside it", () => {
      const v = runValidation({
        ...redVerdict,
        ciJobs: [stoppedAt("checks-w1 (test)", "Setup Bun"), stoppedAt("checks-w1 (lint)", "Run this check's commands", "failure")],
      });
      expect(v.comments.join("\n")).toContain("CI concluded failure");
      expect(v.comments.join("\n")).not.toContain("fetch");
    }, WAIT);
