exec(open('/tmp/atomaton-workspace/timing.py').read().split('for i in (')[0])
for sha,a,b in (("62a27777","08:13:00","08:45:00"),("a62042d3","10:16:30","10:48:00")):
    print("== ",sha)
    for w in ("atomaton-check.yml","atomaton-validate-pr.yml"):
        for page in (1,2,3):
            rs=get(f"{B}/workflows/{w}/runs?created=2026-12-23T{a}Z..2026-12-23T{b}Z&per_page=100&page={page}")["workflow_runs"]
            for r in rs:
                if sha in r["display_title"] or r["display_title"]=="#2145":
                    print(r["display_title"],r["id"],r["conclusion"],r["created_at"][11:19],r["updated_at"][11:19])
                    jobs(r["id"])
            if len(rs)<100: break
