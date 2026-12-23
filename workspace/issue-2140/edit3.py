def sub(p, old, new):
    s=open(p).read(); assert s.count(old)==1,(p,old,s.count(old)); open(p,'w').write(s.replace(old,new))
R='src/domain/delivery/required-check.ts'
sub(R,"list is empty, the loop below would write nothing,","list is empty, validation would write nothing,")
sub(R,""" * The name is the machinery's own one (`CHECK_JOB_NAME`): the same name a shipped
 * ruleset requires, so the mirror a stacked base's verdict writes is the same kind of
 * fact main's ruleset would ask for — an unrequired check run on the head, and a
 * truthful one.
""",""" * It is the same name a shipped ruleset requires, so the mirror a stacked base's verdict
 * writes is the same kind of fact main's ruleset would ask for — an unrequired check run on
 * the head, and a truthful one.
""")
sub('src/entrypoints/machinery/validate-pull-request.ts','import { CHECK_JOB_NAME } from "../../domain/delivery/required-check.ts";','import { CHECK_JOB_NAME, mirrorNames } from "../../domain/delivery/required-check.ts";')
