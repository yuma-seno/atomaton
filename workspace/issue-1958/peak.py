import json,subprocess,collections
def show(p): return subprocess.check_output(["git","show","origin/atomaton-data:"+p]).decode()
rows=[]
def walk(x):
    if isinstance(x,dict):
        if "counts" in x and "at" in x: rows.append(x)
        else:
            for v in x.values(): walk(v)
    elif isinstance(x,list):
        for v in x: walk(v)
for p in subprocess.check_output(["git","ls-tree","-r","--name-only","origin/atomaton-data","metrics/ledger","metrics/records/calls"]).decode().split():
    walk(json.loads(show(p)))
print("records",len(rows), min(r["at"] for r in rows), max(r["at"] for r in rows))
def num(v): return sum(v.values()) if isinstance(v,dict) else (v or 0)
h=collections.defaultdict(lambda: collections.Counter())
peak=collections.Counter()
for r in rows:
    k=r["at"][:13]; c=h[k]
    t=sum(r["counts"].values()); c["records"]+=1
    u=r.get("coreUsed") or {}
    peak[k]=max(peak[k],u.get("end",0),u.get("start",0))
    if r.get("workflow")=="Atomaton Check": c["check"]+=t
    else:
        c["total"]+=t; c["304"]+=num(r.get("notModified")); c["graphql"]+=num(r.get("graphql"))
for k in sorted(h): print(k,dict(h[k]),"max core.used",peak[k])
