import re, sys, json

path = "src/entrypoints/tools/mcp/github.ts"
lines = open(path).read().split("\n")
N = len(lines)

decl_re = re.compile(r"^(?:export\s+)?(?:async\s+)?(?:function|const|let|type|interface|class)\s+([A-Za-z_$][\w$]*)")
decls = []
for i, line in enumerate(lines):
    m = decl_re.match(line)
    if m:
        decls.append({"name": m.group(1), "start": i + 1, "sig": line.strip()})

# extend start upward over preceding comment block
for d in decls:
    s = d["start"] - 1  # 0-based index of decl line
    j = s - 1
    while j >= 0 and (lines[j].strip().startswith("*") or lines[j].strip().startswith("/**") or lines[j].strip().startswith("//") or lines[j].strip() == ""):
        if lines[j].strip() == "" and not (j > 0 and (lines[j-1].strip().startswith("*") or lines[j-1].strip().startswith("/**") or lines[j-1].strip().startswith("//"))):
            break
        j -= 1
    d["cstart"] = j + 2  # 1-based first line of decl incl. comments

for idx, d in enumerate(decls):
    d["end"] = (decls[idx + 1]["cstart"] - 1) if idx + 1 < len(decls) else N

names = [d["name"] for d in decls]
out = {}
for d in decls:
    body = "\n".join(lines[d["cstart"] - 1 : d["end"]])
    edges = []
    for n in names:
        if n == d["name"]:
            continue
        c = len(re.findall(r"(?<![\w$.])" + re.escape(n) + r"(?![\w$])", body))
        if c:
            edges.append([n, c])
    out[d["name"]] = {"cstart": d["cstart"], "end": d["end"], "sig": d["sig"], "edges": edges}

json.dump(out, sys.stdout, indent=0)
