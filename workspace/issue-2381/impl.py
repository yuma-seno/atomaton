def sub(p, old, new):
    s = open(p, encoding="utf-8").read()
    assert s.count(old) == 1, (p, old)
    open(p, "w", encoding="utf-8").write(s.replace(old, new))

shot = "src/content/skills/design/screenshot/scripts/shot.mjs"
sub(shot, " * Characters the page draws as an empty box, because no font it can reach\n * covers them.",
          " * Letters the page draws as an empty box, because no font it can reach covers\n * them, and the scripts they belong to.")
sub(shot, " * not drawn at all.\n */", """ * not drawn at all.
 *
 * Only letters are judged: a combining mark drawn on its own is not how the page
 * draws it.
 */""")
sub(shot, '''    const missingSignatures = new Map();
    const missing = [];
    const seen = new Set();
    let budget = 4000;
    for''', '''    const missingSignatures = new Map();
    const missing = new Set();
    const missingScripts = new Set();
    const seen = new Set();
    // The sample is capped per script, so that a page full of one script cannot
    // use it up before another is reached. There is no cap on the text read: the
    // renders are what cost, and this bounds them.
    const scripts = ("Latin Greek Cyrillic Armenian Hebrew Arabic Syriac Thaana Nko Devanagari Bengali " +
        "Gurmukhi Gujarati Oriya Tamil Telugu Kannada Malayalam Sinhala Thai Lao Tibetan Myanmar " +
        "Georgian Hangul Ethiopic Cherokee Canadian_Aboriginal Khmer Mongolian Hiragana Katakana " +
        "Bopomofo Han")
        .split(" ")
        .map((name) => [name, new RegExp(`\\\\p{Script_Extensions=${name}}`, "u")]);
    const sampled = new Map();
    for''')
sub(shot, '''        if (budget <= 0 || seen.size >= 64)
            break;
''', '')
sub(shot, '''        for (const ch of own.slice(0, budget)) {
            const key = `${family}\\u0000${ch}`;
            if (seen.has(key) || !/[\\u3040-\\u30ff\\u3400-\\u9fff]/.test(ch))
                continue;
            seen.add(key);
            if (signature(family, ch) === missingSignatures.get(family) && !missing.includes(ch))
                missing.push(ch);
            if (seen.size >= 64)
                break;
        }
        budget -= own.length;
    }
    return missing;
}''', '''        for (const ch of own) {
            const key = `${family}\\u0000${ch}`;
            if (seen.has(key) || !/\\p{L}/u.test(ch))
                continue;
            seen.add(key);
            const script = scripts.find(([, pattern]) => pattern.test(ch))?.[0] ?? "Other";
            const count = sampled.get(script) ?? 0;
            if (count >= 64)
                continue;
            sampled.set(script, count + 1);
            if (signature(family, ch) === missingSignatures.get(family)) {
                missing.add(ch);
                missingScripts.add(script);
            }
        }
    }
    return { chars: [...missing], scripts: [...missingScripts] };
}''')
sub(shot, 'else if (missing.length) {', 'else if (missing.chars.length) {')
sub(shot, '''            console.error(`warning: no font draws ${missing.slice(0, 8).join("")} — ${args.output} shows them as empty boxes.`);''',
'''            // One sample per script would need the pairs; the script names say which fonts to add.
            console.error(`warning: no font draws ${missing.chars.slice(0, 8).join("")} (${missing.scripts.join(", ")}) — ${args.output} shows them as empty boxes.`);''')
sub(shot, '            // One sample per script would need the pairs; the script names say which fonts to add.\n', '')
sub(shot, '''            console.error("  Debian/Ubuntu: sudo apt-get install -y fonts-noto-cjk");
            console.error("  macOS:         brew install --cask font-noto-sans-cjk");''',
'''            console.error("  Debian/Ubuntu: sudo apt-get install -y fonts-noto-cjk   # Japanese, Chinese, Korean");
            console.error("                 sudo apt-get install -y fonts-noto-core  # most other scripts");
            console.error("  macOS:         brew install --cask font-noto-sans-cjk   # or the font-noto-sans-* cask of the script");''')

skill = "src/content/skills/design/screenshot/SKILL.md"
sub(skill, "   HTML を作る(テンプレートは自己完結:インライン CSS、外部依存なし)。\n", """   HTML を作る(テンプレートは自己完結:インライン CSS、外部依存なし)。
   文章の言語を `lang` で指定する(`<html lang="ja">`、`ko`、`zh-CN`、
   `zh-TW`、`ar` など)。別の言語の文が混じるときは、その要素にも付ける。
   漢字は言語によって字形が違うので、指定のない中国語は日本の字形になる
   可能性がある。
""")
sub(skill, "日本語が豆腐(□)になっていれば", "どのフォントにも無い文字があれば")
sub(skill, "## 日本語が豆腐になるとき", "## 文字が豆腐になるとき")
sub(skill, "ときである。フォントの無い環境では、英数字だけの画像は正しく出て、日本語\nだけが空の箱になる。",
           "ときである。英数字は正しく出て、日本語やアラビア文字などだけが空の箱に\nなることがある。")
sub(skill, """`scripts/shot.mjs` はレンダリングのあとにページの日本語を 1 字ずつ描いて、
どのフォントにも無い字を検出する。見つけたら PNG を書いたうえで警告を出し、
終了コード 1 で止まる。""", """`scripts/shot.mjs` はレンダリングのあとにページの文字を 1 字ずつ描いて
(文字の種類ごとに 64 字まで)、どのフォントにも無い字を検出する。見つけたら
PNG を書いたうえで、その字と文字の種類を警告に出し、終了コード 1 で止まる。""")
sub(skill, "   - Debian/Ubuntu: `sudo apt-get install -y fonts-noto-cjk`\n   - macOS: `brew install --cask font-noto-sans-cjk`",
           "   - Debian/Ubuntu: 日中韓は `sudo apt-get install -y fonts-noto-cjk`、\n     その他の多くの文字は `fonts-noto-core`\n   - macOS: `brew install --cask font-noto-sans-cjk`(その他は文字ごとの\n     `font-noto-sans-*`)")

deps = "src/content/skills/docs/customer-doc/scripts/deps.mjs"
sub(deps, '''  if (existsSync("/usr/share/fonts/opentype/noto")) {''', '''  // Asked of fontconfig, as LibreOffice will see it (the same `HOME`): a Japanese
  // font in any directory counts, not only the one the distribution package uses.
  const listed = spawnSync("fc-list", [":lang=ja"], { encoding: "utf8", env: { ...process.env, HOME: CACHE_DIR } });
  if (listed.stdout?.trim()) {''')
