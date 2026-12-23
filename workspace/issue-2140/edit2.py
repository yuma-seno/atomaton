def sub(p, old, new):
    s=open(p).read(); assert s.count(old)==1,(p,old,s.count(old)); open(p,'w').write(s.replace(old,new))
R='src/domain/delivery/required-check.ts'
P='src/entrypoints/machinery/patrol-turns.ts'
sub(R,"The name is the machinery's own one (see `required-check.ts`): the same name","The name is the machinery's own one (`CHECK_JOB_NAME`): the same name")
sub(P," * sees a person has already been told rather than telling them again every half hour.\n"," * sees a person has already been told rather than telling them again every half hour; it is also\n * the ending that gives the turn back (`escalationBody`).\n")
