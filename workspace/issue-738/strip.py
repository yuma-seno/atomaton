import re,sys

def strip_code(src):
    """The source with comments and string/template *text* removed, `${}` kept."""
    out = []
    i, n = 0, len(src)
    while i < n:
        c = src[i]
        nxt = src[i + 1] if i + 1 < n else ""
        if c == "/" and nxt == "/":
            while i < n and src[i] != "\n":
                i += 1
        elif c == "/" and nxt == "*":
            i += 2
            while i + 1 < n and not (src[i] == "*" and src[i + 1] == "/"):
                i += 1
            i += 2
        elif c in "\"'":
            q = c
            i += 1
            while i < n and src[i] != q:
                if src[i] == "\\":
                    i += 1
                i += 1
            i += 1
        elif c == "`":
            i += 1
            depth = 0
            while i < n:
                if src[i] == "\\":
                    i += 2
                    continue
                if depth == 0 and src[i] == "`":
                    i += 1
                    break
                if src[i] == "$" and i + 1 < n and src[i + 1] == "{":
                    depth += 1
                    out.append("${")
                    i += 2
                    continue
                if depth and src[i] == "{":
                    depth += 1
                elif depth and src[i] == "}":
                    depth -= 1
                    out.append("}")
                    i += 1
                    continue
                if depth:
                    out.append(src[i])
                i += 1
        else:
            out.append(c)
            i += 1
    return "".join(out)


def uses(code, name):
    return re.search(r"(?<![\w$.])" + re.escape(name) + r"(?![\w$])", code) is not None




text=open(sys.argv[1]).read()
out=strip_code(text)
print("orig",len(text),"stripped",len(out))
print("tail:",repr(out[-200:]))
for w in sys.argv[2:]:
    print(w, w in out)
