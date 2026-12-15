import os, shutil, sys
os.chdir("/home/runner/work/atomaton/atomaton")
mode = sys.argv[1] if len(sys.argv) > 1 else "on"
if mode == "on":
    p = "src/domain/machinery/machinery-layout.ts"
    s = open(p).read()
    anchor = 'export const SKILLS_DIR = `${USER_ROOT}/skills`;\n'
    if "USER_README" not in s:
        s = s.replace(anchor, anchor + '\nexport const USER_README = `${USER_ROOT}/README.md`;\n')
        open(p, "w").write(s)
    p = "src/domain/machinery/machinery-code.ts"
    s = open(p).read()
    if "isOverwrittenByUpdate" not in s:
        s = s.replace('import { RUNTIME_ROOT } from "./machinery-layout.ts";',
            'import { AGENT_DEFINITIONS_DIR, CONFIG_FILE, DELEGATES_DIR, PROMPT_TEMPLATE, RELEASE_MANIFEST, RULESETS_DIR, RUNTIME_ROOT, SKILLS_DIR, USER_README } from "./machinery-layout.ts";')
        s += '''
export const MACHINERY_OVERWRITE_EXCEPTIONS = [RELEASE_MANIFEST] as const;
export function isOverwrittenByUpdate(path: string): boolean {
  return isMachineryCodePath(path) || (MACHINERY_OVERWRITE_EXCEPTIONS as readonly string[]).includes(path);
}
export const DEFINITION_PATHS = [CONFIG_FILE, AGENT_DEFINITIONS_DIR, DELEGATES_DIR, SKILLS_DIR, PROMPT_TEMPLATE, RULESETS_DIR, USER_README] as const;
export function isDefinitionPath(path: string): boolean {
  return DEFINITION_PATHS.some((entry) => path === entry || path.startsWith(`${entry}/`));
}
'''
        open(p, "w").write(s)
    shutil.copy("/tmp/atomaton-workspace/fetch/raw.githubusercontent.com-yuma-seno-atomaton-atomaton-issue-79567649cd09.txt",
                "src/entrypoints/machinery/lib/definition-merge.ts")
    print("overlay on")
else:
    p = "src/domain/machinery/machinery-layout.ts"
    s = open(p).read()
    s = s.replace('\nexport const USER_README = `${USER_ROOT}/README.md`;\n', '')
    open(p, "w").write(s)
    p = "src/domain/machinery/machinery-code.ts"
    s = open(p).read()
    if "TEMPORARY" in s:
        s = s[:s.index("\n/* TEMPORARY")]
    s = s.replace('import { AGENT_DEFINITIONS_DIR, CONFIG_FILE, DELEGATES_DIR, PROMPT_TEMPLATE, RELEASE_MANIFEST, RULESETS_DIR, RUNTIME_ROOT, SKILLS_DIR, USER_README } from "./machinery-layout.ts";',
                  'import { RUNTIME_ROOT } from "./machinery-layout.ts";')
    open(p, "w").write(s.rstrip("\n") + "\n")
    if os.path.exists("src/entrypoints/machinery/lib/definition-merge.ts"):
        os.remove("src/entrypoints/machinery/lib/definition-merge.ts")
    print("overlay off")
