cd /home/runner/work/atomaton/atomaton
D=$(mktemp -d); mkdir -p $D/m/.github/atomaton/agent-definitions
ln -s $PWD/.github/atomaton-runtime $D/m/.github/atomaton-runtime
printf -- '---\nname: engineer\n---\n' > $D/m/.github/atomaton/agent-definitions/engineer.md
printf 'agents:\n  engineer:\n    models:\n      - { provider: orcarouter, model: m }\n' > $D/m/.github/atomaton/models.yaml
RUNNER_TEMP=$D GITHUB_ENV=$D/env ATOMATON_MACHINERY_ROOT=$D/m bun run $D/m/.github/atomaton-runtime/scripts/compose-agent-def.ts --agent engineer --present ORCAROUTER_API_KEY --out $D/o/engineer.md 2>&1 | tail -8
