#!/usr/bin/env python3
"""Generates assets/docs/*.svg (light + dark). Usage: gen_docs_figs.py OUTDIR"""
import sys, os

SANS = "Inter, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif"
MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace"

THEMES = {
    "light": dict(bg="#f7f7f5", ink="#1b1b1f", muted="#555a66", card="#ffffff", line="#b9bdc7",
                  accent="#1f5fd6", accent_bg="#e8f0fe", need="#b45309", run="#1f5fd6",
                  open="#555a66", done="#15803d"),
    "dark": dict(bg="#0d1117", ink="#e8eaee", muted="#a3a9b5", card="#161b22", line="#4a5262",
                 accent="#7db0ff", accent_bg="#1b2a44", need="#f0b429", run="#7db0ff",
                 open="#a3a9b5", done="#4ade80"),
}


def head(t, w, h, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" role="img">\n'
            f'<title>{title}</title>\n'
            f'<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" '
            f'orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="{t["ink"]}"/></marker></defs>\n'
            f'<rect width="{w}" height="{h}" fill="{t["bg"]}"/>\n')


def box(t, x, y, w, h, lines, accent=False, rx=12):
    """lines: list of (text, kind) kind in title|sub|mono"""
    fill = t["accent_bg"] if accent else t["card"]
    stroke = t["accent"] if accent else t["line"]
    s = f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}" stroke="{stroke}" stroke-width="2"/>\n'
    n = len(lines)
    step = 30
    y0 = y + h / 2 - (n - 1) * step / 2 + 7
    for i, (txt, kind) in enumerate(lines):
        yy = y0 + i * step
        if kind == "title":
            s += f'<text x="{x + w/2}" y="{yy:.0f}" text-anchor="middle" font-family="{SANS}" font-size="24" font-weight="700" fill="{t["ink"]}">{txt}</text>\n'
        elif kind == "mono":
            s += f'<text x="{x + w/2}" y="{yy:.0f}" text-anchor="middle" font-family="{MONO}" font-size="18" fill="{t["accent"]}">{txt}</text>\n'
        else:
            s += f'<text x="{x + w/2}" y="{yy:.0f}" text-anchor="middle" font-family="{SANS}" font-size="20" fill="{t["muted"]}">{txt}</text>\n'
    return s


def line(t, d):
    return f'<path d="{d}" fill="none" stroke="{t["ink"]}" stroke-width="3" stroke-linejoin="round" marker-end="url(#ah)"/>\n'


def label(t, x, y, txt, anchor="middle", mono=False):
    fam = MONO if mono else SANS
    return f'<text x="{x}" y="{y}" text-anchor="{anchor}" font-family="{fam}" font-size="20" fill="{t["muted"]}">{txt}</text>\n'


def architecture(t):
    s = head(t, 1000, 380, "Atomaton architecture: an issue or comment naming /agent starts Atomaton Entry, then atomaton-runner runs the agent, which comments or calls the next agent")
    # row 1
    s += box(t, 25, 70, 200, 110, [("Issue or comment", "title"), ("/engineer fix it", "mono")])
    s += box(t, 275, 70, 200, 110, [("Atomaton Entry", "title"), ("members only", "sub"), ("atomaton-entry", "mono")], accent=True)
    s += box(t, 525, 70, 200, 110, [("Atomaton Runner", "title"), ("starts the agent", "sub"), ("atomaton-runner", "mono")], accent=True)
    s += box(t, 775, 70, 200, 110, [("Agent", "title"), ("reads, edits, runs", "sub"), ("one turn", "sub")])
    for x in (225, 475, 725):
        s += line(t, f"M{x+2} 125 H{x+48}")
    # outputs
    s += box(t, 775, 270, 200, 80, [("Comment", "title"), ("the result", "sub")])
    s += box(t, 525, 270, 200, 80, [("Next agent", "title"), ("/name in the reply", "sub")])
    s += line(t, "M875 182 V268")
    s += line(t, "M815 182 V226 H625 V268")
    s += line(t, "M523 310 H375 V182")
    s += label(t, 449, 296, "starts again", "middle")
    s += "</svg>\n"
    return s


def setup_flow(t):
    s = head(t, 1040, 430, "Setup: add files and commit, five GitHub settings, one credential, first issue")
    cols = [(30, 200), (260, 310), (600, 200), (830, 180)]
    heads = ["Add files", "Five GitHub settings", "One credential", "First issue"]
    for i, ((x, w), hd) in enumerate(zip(cols, heads)):
        s += f'<rect x="{x}" y="40" width="{w}" height="350" rx="12" fill="{t["card"]}" stroke="{t["line"]}" stroke-width="2"/>\n'
        s += f'<circle cx="{x+40}" cy="86" r="20" fill="{t["accent"]}"/>\n'
        s += f'<text x="{x+40}" y="94" text-anchor="middle" font-family="{SANS}" font-size="24" font-weight="700" fill="{t["bg"]}">{i+1}</text>\n'
        s += f'<text x="{x+20}" y="150" font-family="{SANS}" font-size="23" font-weight="700" fill="{t["ink"]}">{hd}</text>\n'
    s += label(t, 50, 200, "The release zip,", "start") + label(t, 50, 230, "unpacked into", "start")
    s += f'<text x="50" y="264" font-family="{MONO}" font-size="20" fill="{t["accent"]}">.github/</text>\n'
    s += label(t, 50, 308, "then commit it.", "start")
    items = ["Allow Actions workflows", "Let Actions open PRs", "Import ruleset main.json", "Merge commits only", "Auto-delete branches"]
    for j, it in enumerate(items):
        yy = 204 + j * 36
        s += f'<circle cx="290" cy="{yy-6}" r="5" fill="{t["accent"]}"/>\n'
        s += f'<text x="308" y="{yy}" font-family="{SANS}" font-size="21" fill="{t["ink"]}">{it}</text>\n'
    s += label(t, 620, 200, "Add one secret", "start") + label(t, 620, 230, "for your provider,", "start") + label(t, 620, 260, "for example", "start")
    s += f'<text x="620" y="298" font-family="{MONO}" font-size="17" fill="{t["accent"]}">ORCAROUTER_</text>\n'
    s += f'<text x="620" y="322" font-family="{MONO}" font-size="17" fill="{t["accent"]}">API_KEY</text>\n'
    s += label(t, 850, 200, "Open an issue", "start") + label(t, 850, 230, "that begins with", "start")
    s += f'<text x="850" y="264" font-family="{MONO}" font-size="20" fill="{t["accent"]}">/atomaton</text>\n'
    s += label(t, 850, 308, "and wait for", "start") + label(t, 850, 338, "the reply.", "start")
    for x in (230, 570, 800):
        s += line(t, f"M{x+2} 215 H{x+28}")
    s += "</svg>\n"
    return s


def provider_choice(t):
    s = head(t, 1000, 560, "Choosing a provider: API key means OrcaRouter, Claude subscription means claude-code, Google subscription means antigravity, OpenAI API key means codex")
    s += f'<text x="30" y="44" font-family="{SANS}" font-size="24" font-weight="700" fill="{t["ink"]}">What do you have?</text>\n'
    s += f'<text x="440" y="44" font-family="{SANS}" font-size="24" font-weight="700" fill="{t["ink"]}">Provider and the secret to set</text>\n'
    rows = [("An API key", "OrcaRouter (default)", "orcarouter", "ORCAROUTER_API_KEY", True),
            ("A Claude subscription", "Claude Code login", "claude-code", "CLAUDE_CODE_OAUTH_TOKEN", False),
            ("A Google subscription", "Antigravity login", "antigravity", "ANTIGRAVITY_OAUTH_TOKEN_FILE", False),
            ("An OpenAI API key", "Codex CLI with the key", "codex", "CODEX_API_KEY", False)]
    for i, (a, a2, prov, sec, acc) in enumerate(rows):
        y = 70 + i * 110
        s += box(t, 30, y, 330, 90, [(a, "title"), (a2, "sub")])
        s += line(t, f"M362 {y+45} H418")
        s += f'<rect x="420" y="{y}" width="550" height="90" rx="12" fill="{t["accent_bg"] if acc else t["card"]}" stroke="{t["accent"] if acc else t["line"]}" stroke-width="2"/>\n'
        s += f'<text x="444" y="{y+38}" font-family="{MONO}" font-size="24" font-weight="700" fill="{t["ink"]}">{prov}</text>\n'
        s += f'<text x="444" y="{y+70}" font-family="{MONO}" font-size="19" fill="{t["accent"]}">{sec}</text>\n'
    s += label(t, 30, 530, "One secret is enough. Only claude-code and antigravity take a subscription login.", "start")
    s += "</svg>\n"
    return s


def issue_tree(t):
    W = 1000
    s = head(t, W, 600, "Issue tree dashboard: a parent issue with child issues and pull requests under it, each with a state")
    s += f'<rect x="20" y="20" width="960" height="560" rx="14" fill="{t["card"]}" stroke="{t["line"]}" stroke-width="2"/>\n'
    s += f'<text x="48" y="66" font-family="{SANS}" font-size="26" font-weight="700" fill="{t["ink"]}">Issue tree</text>\n'
    # legend
    lx = 520
    for word, key in (("needs you", "need"), ("running", "run"), ("open", "open"), ("done", "done")):
        s += f'<circle cx="{lx}" cy="58" r="7" fill="{t[key]}"/>\n'
        s += f'<text x="{lx+16}" y="65" font-family="{SANS}" font-size="20" fill="{t["muted"]}">{word}</text>\n'
        lx += 16 + len(word) * 11 + 28
    s += f'<path d="M20 90 H980" stroke="{t["line"]}" stroke-width="2"/>\n'
    # rows: (depth, kind, num, title, state key, state word, agent)
    rows = [
        (0, "issue", "#40", "Add search to the docs", "run", "running", "atomaton"),
        (1, "issue", "#41", "Design the page layout", "done", "done", "architect"),
        (1, "issue", "#42", "Build the search index", "run", "running", "engineer"),
        (2, "pr", "PR #45", "Search index", "open", "open", ""),
        (1, "issue", "#43", "Write the how-to page", "need", "needs you", "engineer"),
        (2, "pr", "PR #46", "How-to page", "need", "review", ""),
    ]
    y = 100
    rh = 62
    for d, kind, num, title, key, word, agent in rows:
        x = 48 + d * 44
        cy = y + rh / 2
        if d > 0:
            s += f'<path d="M{x-22} {y} V{cy:.0f} H{x-6}" fill="none" stroke="{t["line"]}" stroke-width="2"/>\n'
        if kind == "pr":
            s += f'<rect x="{x}" y="{cy-12:.0f}" width="22" height="24" rx="5" fill="none" stroke="{t[key]}" stroke-width="3"/>\n'
        else:
            s += f'<circle cx="{x+11}" cy="{cy:.0f}" r="9" fill="{t[key]}"/>\n'
        nx = x + 34
        s += f'<text x="{nx}" y="{cy+7:.0f}" font-family="{MONO}" font-size="19" fill="{t["muted"]}">{num}</text>\n'
        tx = nx + (len(num) * 12) + 14
        s += f'<text x="{tx}" y="{cy+8:.0f}" font-family="{SANS}" font-size="22" font-weight="{600 if kind == "issue" else 400}" fill="{t["ink"]}">{title}</text>\n'
        s += f'<text x="840" y="{cy+7:.0f}" text-anchor="end" font-family="{SANS}" font-size="20" font-weight="700" fill="{t[key]}">{word}</text>\n'
        if agent:
            s += f'<text x="955" y="{cy+7:.0f}" text-anchor="end" font-family="{MONO}" font-size="18" fill="{t["muted"]}">{agent}</text>\n'
        y += rh
    # fix: vertical rails drawn per child by the elbow above; add vertical continuation
    s += f'<text x="48" y="552" font-family="{SANS}" font-size="19" fill="{t["muted"]}">Illustrative example. Circles are issues, squares are pull requests.</text>\n'
    s += "</svg>\n"
    return s


def main():
    out = sys.argv[1]
    os.makedirs(out, exist_ok=True)
    for name, fn in (("architecture", architecture), ("setup-flow", setup_flow),
                     ("provider-choice", provider_choice), ("issue-tree", issue_tree)):
        for mode, t in THEMES.items():
            with open(os.path.join(out, f"{name}-{mode}.svg"), "w") as f:
                f.write(fn(t))


main()
