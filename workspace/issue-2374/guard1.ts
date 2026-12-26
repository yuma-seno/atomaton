    test("problems the release's verifier did report are still reported as an inconsistency", () => {
      const v = runValidation({
        asked: false,
        update,
        results: { machinery: "success", definitions: "failure" },
        definitionsProblems: "agent-definitions/engineer.md names a tool that does not exist",
      });
      expect(v.comments.join("\n")).toContain("not internally consistent");
    }, WAIT);
