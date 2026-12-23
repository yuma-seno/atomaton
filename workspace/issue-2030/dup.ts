for (const t of ["a: 1\na: 2\n", "a: [1\n", "a:\n\tb: 1\n"]) { try { console.log(JSON.stringify(Bun.YAML.parse(t))) } catch (e) { console.log("throws", (e as Error).message) } }
