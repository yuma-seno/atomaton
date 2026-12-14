// Render an HTML file to a PNG at a fixed size using playwright-core and a
// system Chrome. Usage:
//   bun run scripts/shot.mjs <input.html> <output.png> [--width N] [--height N]
//                          [--full-page] [--wait-ms N]
// If playwright-core or Chrome is missing, the doctor message below says
// what to install. No other dependencies.
function parseArgs(argv) {
    let input = null;
    let output = null;
    let width = 1200;
    let height = 630;
    let fullPage = false;
    let waitMs = 100;
    for (let i = 0; i < argv.length; i++) {
        const a = argv[i] ?? "";
        switch (a) {
            case "--width": {
                const n = argv[i + 1];
                width = typeof n === "string" ? Number(n) : NaN;
                if (!Number.isFinite(width) || width <= 0) {
                    console.error("--width must be a positive number");
                    return null;
                }
                i++;
                break;
            }
            case "--height": {
                const n = argv[i + 1];
                height = typeof n === "string" ? Number(n) : NaN;
                if (!Number.isFinite(height) || height <= 0) {
                    console.error("--height must be a positive number");
                    return null;
                }
                i++;
                break;
            }
            case "--full-page":
                fullPage = true;
                break;
            case "--wait-ms": {
                const n = argv[i + 1];
                waitMs = typeof n === "string" ? Number(n) : NaN;
                if (!Number.isFinite(waitMs) || waitMs < 0) {
                    console.error("--wait-ms must be a non-negative number");
                    return null;
                }
                i++;
                break;
            }
            case "-h":
            case "--help":
                console.log("usage: bun run scripts/shot.mjs <input.html> <output.png> [--width N] [--height N] [--full-page] [--wait-ms N]");
                return null;
            default:
                if (input === null)
                    input = a;
                else if (output === null)
                    output = a;
                else {
                    console.error(`unexpected argument "${a}"`);
                    return null;
                }
        }
    }
    if (input === null || output === null) {
        console.log("usage: bun run scripts/shot.mjs <input.html> <output.png> [--width N] [--height N] [--full-page] [--wait-ms N]");
        return null;
    }
    return { input, output, width, height, fullPage, waitMs };
}
function doctor(why) {
    console.error(`cannot launch a browser: ${why}`);
    console.error("");
    console.error("The screenshot skill renders HTML with playwright-core plus a system Chrome.");
    console.error("To fix this:");
    console.error("  1. bun add playwright-core        # install the library (npm package)");
    console.error("  2. install Chrome if it is not present, e.g.:");
    console.error("       - Ubuntu/Debian: sudo apt-get install chromium-browser (or download google-chrome-stable)");
    console.error("       - macOS: brew install --cask google-chrome");
    console.error("  3. re-run this script");
    process.exit(1);
}
/**
 * Characters the page draws as an empty box, because no font it can reach
 * covers them. This runs in the page, so it sees @font-face too.
 *
 * Widths cannot decide it: a full-width CJK font measures a missing glyph and a
 * real one at the same 1em. Comparing rendered pixels against a private-use code
 * point that nothing covers can -- a glyph that draws identically to that one is
 * not drawn at all.
 */
function findMissingGlyphs() {
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    // An SVG document's createElement makes SVG elements, which have no 2d
    // context; without one there is nothing to scan.
    const ctx = canvas.getContext ? canvas.getContext("2d") : null;
    if (!ctx)
        return [];
    // An SVG opened directly is an XML document: it has no <body>, so the
    // computed style and the text both fall back to the root element.
    const root = document.body ?? document.documentElement;
    if (!root)
        return [];
    const family = getComputedStyle(root).fontFamily || "sans-serif";
    const signature = (ch) => {
        ctx.clearRect(0, 0, 64, 64);
        ctx.fillStyle = "#000";
        ctx.font = `48px ${family}`;
        ctx.fillText(ch, 4, 50);
        const data = ctx.getImageData(0, 0, 64, 64).data;
        let hash = 2166136261;
        for (let i = 3; i < data.length; i += 4) {
            if (data[i]) {
                hash ^= data[i];
                hash = Math.imul(hash, 16777619);
            }
        }
        return hash >>> 0;
    };
    const missingSignature = signature("\uE000");
    const missing = [];
    const seen = new Set();
    for (const ch of ((document.body?.innerText ?? document.documentElement?.textContent) || "").slice(0, 4000)) {
        if (seen.has(ch) || !/[\u3040-\u30ff\u3400-\u9fff]/.test(ch))
            continue;
        seen.add(ch);
        if (signature(ch) === missingSignature)
            missing.push(ch);
        if (seen.size >= 64)
            break;
    }
    return missing;
}
async function main() {
    const args = parseArgs(process.argv.slice(2));
    if (!args)
        process.exit(1);
    let pw;
    try {
        const specifier = "playwright-core";
        pw = await import(specifier);
    }
    catch (e) {
        doctor(`playwright-core is not installed (${e.message.split("\n")[0] ?? "unknown error"})`);
    }
    const playwright = pw;
    let browser = null;
    const channels = ["chrome", "chromium"];
    let lastError = "";
    for (const channel of channels) {
        try {
            browser = (await playwright.chromium.launch({ channel, args: ["--no-sandbox"] }));
            break;
        }
        catch (e) {
            lastError = e.message.split("\n")[0] ?? "";
        }
    }
    if (!browser)
        doctor(lastError || "no chromium launch succeeded");
    const active = browser;
    try {
        const page = (await active.newPage());
        await page.setViewportSize({ width: args.width, height: args.height });
        const url = new URL(`file://${args.input.startsWith("/") ? args.input : process.cwd() + "/" + args.input}`).href;
        await page.goto(url, { waitUntil: "load", timeout: 30000 });
        await page.waitForLoadState("load");
        if (args.waitMs > 0)
            await new Promise((r) => setTimeout(r, args.waitMs));
        const missing = await page.evaluate(findMissingGlyphs);
        const png = await page.screenshot({ path: args.output, fullPage: args.fullPage });
        console.log(`wrote ${args.output} (${png.length} bytes)`);
        // The file is written first, so it can still be looked at; the exit code
        // is what stops an agent that cannot see the image from shipping boxes.
        if (missing.length) {
            console.error("");
            console.error(`warning: no font draws ${missing.slice(0, 8).join("")} — ${args.output} shows them as empty boxes.`);
            console.error("Install a font that covers them, or embed one with @font-face in the HTML:");
            console.error("  Debian/Ubuntu: sudo apt-get install -y fonts-noto-cjk");
            console.error("  macOS:         brew install --cask font-noto-sans-cjk");
            console.error("Do not deliver the PNG until those characters render.");
            process.exitCode = 1;
        }
    }
    finally {
        await active.close();
    }
}
main().catch((e) => {
    console.error(e.message);
    process.exit(1);
});
