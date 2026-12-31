import pathlib
def sub(p, old, new, count=1):
    f=pathlib.Path(p); t=f.read_text()
    assert t.count(old)==count, (p, old, t.count(old))
    f.write_text(t.replace(old,new))
p='src/workflows/atomaton-runner.wac.ts'
sub(p,'  TOOL_CACHE_INPUT,\n','  SHELL_BUN_CACHE_INPUT,\n  TOOL_CACHE_INPUT,\n')
sub(p,'''  // AFTER environment setup, because that is what installs the toolchain this
  // user then has to be able to reach.''','''  // AFTER the system setup, because that is what installs the toolchain this
  // user then has to be able to reach, and BEFORE the setup of the pull request's
  // tree, which runs as that user.''')
sub(p,'''# ORDER MATTERS, and this step is placed for it: every install this job performs
# has to have happened already. The MCP packages, the environment setup -- and the''','''# ORDER MATTERS, and this step is placed for it: every install this job performs
# with sudo has to have happened already. The MCP packages, the system setup -- and the''')
p='src/domain/delivery/environment-extras.ts'
sub(p,''' * `environment.setup_commands` runs on every job, so a heavy install there makes every
 * check, deployment and agent run pay for it.''',''' * `environment.system_commands` and `setup_commands` run on every job, so a heavy install
 * there makes every check, deployment and agent run pay for it.''')
p='src/entrypoints/tools/run_as_untrusted.sh'
sub(p,'''# a project adds, on the other uid.
#
# ## Why sudo''','''# a project adds, on the other uid. `run-environment-setup.ts` runs the setup of the
# pull request's tree through it too.
#
# ## Why sudo''')
