import json,urllib.request,datetime as d
out=[]
for p in (1,2):
    rs=json.load(urllib.request.urlopen(f"https://api.github.com/repos/yuma-seno/atomaton/pulls?state=closed&base=main&sort=updated&direction=desc&per_page=100&page={p}",timeout=30))
    out+=[(r["merged_at"],r["number"],r["user"]["login"]) for r in rs if r["merged_at"]]
T=lambda s:d.datetime.fromisoformat(s.replace("Z","+00:00"))
out.sort(reverse=True)
now=T(out[0][0])
for h in (6,12,24,48,72):
    l=[x for x in out if (now-T(x[0])).total_seconds()<=h*3600]
    print(h,"h:",len(l),"merges, mean interval",round(h*60/len(l),1),"min", "bot:",sum('bot' in x[2] for x in l))
print(now, "oldest fetched",out[-1][0])
