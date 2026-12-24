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
print(sorted({k for r in rows for k in r}))
h=collections.defaultdict(lambda:{"core":0,"gql":0})
for r in rows:
    k=r["at"][:13]
    if k<"2026-12-24": continue
    for f,n in (("coreUsed","core"),("graphqlUsed","gql")):
        u=r.get(f) or {}
        h[k][n]=max(h[k][n],u.get("start",0),u.get("end",0))
for k in sorted(h): print(k,h[k])
