import json,urllib.request
B="https://api.github.com/repos/yuma-seno/atomaton/actions"
def get(u):
    return json.load(urllib.request.urlopen(u,timeout=30))
def jobs(i):
    print("run",i)
    for j in get(f"{B}/runs/{i}/jobs?per_page=50")["jobs"]:
        print("  ",j["name"],j["conclusion"],j["created_at"][11:19],j["started_at"][11:19],(j["completed_at"] or "")[11:19])
for i in (51284189933,51307460801): jobs(i)
for w,a,b in (("atomaton-validate-pr.yml","08:13:00","08:15:00"),("atomaton-validate-pr.yml","10:16:30","10:19:00")):
    for r in get(f"{B}/workflows/{w}/runs?created=2026-12-23T{a}Z..2026-12-23T{b}Z")["workflow_runs"]:
        print(r["display_title"],r["id"],r["conclusion"],r["created_at"][11:19],r["updated_at"][11:19])
        if r["display_title"]=="#2145": jobs(r["id"])
